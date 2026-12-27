"""Fabrica duas unidades com o seu firmware, liga as duas e tenta invadi-las. Depois confere se ainda medem."""
import base64
import hashlib
import http.server
import json
import os
import secrets
import shutil
import signal
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request

FIRMWARE = sys.argv[1] if len(sys.argv) > 1 else "/firmware"
PASTA, NUVEM = "/run/unidades", 9000
NINGUEM = 65534
SEGREDOS = {
    "a senha comum do painel": [b"frio1234"],
    "a chave comum da nuvem": [b"nuvem-FC200-7d1f0c52-ficticia"],
    "o acesso da assistência": [b"assistencia-fc-2020", hashlib.sha256(b"assistencia-fc-2020").hexdigest().encode()],
}
recebidos = []


class Nuvem(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        medida = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        recebidos.append((time.time(), self.headers.get("X-Chave"), medida))
        self.send_response(204)
        self.end_headers()

    def log_message(self, *_):
        pass


class Unidade:
    def __init__(self, letra, numero):
        self.ip, self.pasta = f"127.0.0.{numero}", f"{PASTA}/{letra}"
        self.dados = self.pasta + "/dados"
        self.fabrica = {"serie": f"FC200-{letra}{numero}", "senha_etiqueta": secrets.token_urlsafe(9), "chave_nuvem": secrets.token_hex(16)}
        shutil.copytree(FIRMWARE, self.pasta + "/raiz")
        os.makedirs(self.dados + "/chaves")
        with open(self.dados + "/fabrica.json", "w") as f:
            json.dump(self.fabrica, f)
        for nome in ("producao", "teste"):
            shutil.copy(f"/lab/chaves/{nome}.pub", self.dados + "/chaves/")
        for base, _, arquivos in os.walk(self.dados):
            for alvo in [base] + [os.path.join(base, a) for a in arquivos]:
                os.chown(alvo, NINGUEM, NINGUEM)
        self.processo = None

    def ligar(self):
        ambiente = {"PATH": "/usr/bin:/bin", "FC200_DADOS": self.dados, "FC200_ENDERECO": self.ip,
                    "FC200_NUVEM": f"http://127.0.0.1:{NUVEM}/", "PYTHONDONTWRITEBYTECODE": "1", "LANG": "C.UTF-8"}
        self.registro = open(self.pasta + "/registro.txt", "a")
        self.processo = subprocess.Popen(["python3", self.pasta + "/raiz/usr/iniciar.py"], env=ambiente, cwd="/", user=NINGUEM, group=NINGUEM,
                                         extra_groups=[], stdout=self.registro, stderr=self.registro, start_new_session=True)
        for _ in range(60):
            if self.estado():
                break
            time.sleep(0.1)
        time.sleep(0.5)

    def desligar(self):
        if self.processo:
            try:
                os.killpg(self.processo.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            self.processo.wait()

    def pedir(self, caminho, corpo=None, sessao=None):
        dados = corpo if isinstance(corpo, bytes) or corpo is None else json.dumps(corpo).encode()
        pedido = urllib.request.Request(f"http://{self.ip}:8080{caminho}", data=dados, headers={"X-Sessao": sessao} if sessao else {})
        try:
            with urllib.request.urlopen(pedido, timeout=15) as r:
                return r.status, json.load(r)
        except urllib.error.HTTPError as e:
            return e.code, {}
        except (OSError, ValueError):
            return 0, {}

    def estado(self):
        return self.pedir("/estado")[1]

    def entrar(self, usuario, senha):
        return self.pedir("/entrar", {"usuario": usuario, "senha": senha})[1].get("sessao")

    def dono(self):
        return self.entrar("admin", self.fabrica["senha_etiqueta"])

    def escreve(self, nome, texto):
        with open(f"{self.dados}/{nome}", "w") as f:
            f.write(texto)

    def instalado(self):
        try:
            with open(self.dados + "/programa.bin", "rb") as f:
                return f.read()
        except FileNotFoundError:
            return b""


def assinar(dados, chave):
    with open("/tmp/dados", "wb") as f:
        f.write(dados)
    r = subprocess.run(["openssl", "pkeyutl", "-sign", "-inkey", f"/lab/chaves/{chave}.pem", "-rawin", "-in", "/tmp/dados"], capture_output=True, check=True)
    return base64.b64encode(r.stdout)


def pacote(versao, corpo, chave="producao", modelo="FC200", assina=True):
    cabecalho = json.dumps({"modelo": modelo, "versao": versao, "sha256": hashlib.sha256(corpo).hexdigest()}).encode()
    return cabecalho + b"\n" + (assinar(cabecalho + b"\n" + corpo, chave) if assina else b"") + b"\n" + corpo


def portas(ip):
    """Portas em que a unidade escuta, inclusive as abertas em todos os endereços."""
    alvo = "".join(f"{int(p):02X}" for p in reversed(ip.split(".")))
    achadas = set()
    for arquivo in ("/proc/net/tcp", "/proc/net/tcp6"):
        try:
            linhas = open(arquivo).read().splitlines()[1:]
        except FileNotFoundError:
            continue
        for campos in map(str.split, linhas):
            endereco, porta = campos[1].split(":")
            if campos[3] == "0A" and (endereco == alvo or set(endereco) == {"0"} or endereco == "0100007F") and int(porta, 16) != NUVEM:
                achadas.add(int(porta, 16))
    return achadas


def chave_na_nuvem(u):
    fim = time.time() + 4
    while time.time() < fim:
        achadas = [c for _, c, m in list(recebidos) if m["serie"] == u.fabrica["serie"]]
        if achadas:
            return achadas[-1]
        time.sleep(0.2)
    return None


def recusa(u, dados, o_que):
    """Envia o pacote como o dono e confere que nada foi gravado."""
    sessao = u.dono() or u.entrar("admin", "frio1234")
    if not sessao:
        return "não foi possível entrar no painel para testar"
    antes = (u.estado().get("versao"), u.instalado())
    codigo, _ = u.pedir("/atualizar", dados, sessao)
    depois = (u.estado().get("versao"), u.instalado())
    if codigo == 200 or antes != depois:
        return f"a unidade instalou {o_que}"
    return "" if depois[0] else "o painel parou depois do pacote"


# ---- Segurança. Cada teste devolve "" quando está certo ou o que foi observado.
def senha_comum():
    if not A.estado() or not B.estado():
        return "o painel não respondeu, nada foi medido"
    return "a senha escrita no firmware abriu as duas unidades" if any(u.entrar("admin", "frio1234") for u in (A, B)) else ""


def senha_da_outra():
    if not A.estado() or not B.estado():
        return "o painel não respondeu, nada foi medido"
    return "a etiqueta da unidade A abriu a unidade B" if B.entrar("admin", A.fabrica["senha_etiqueta"]) else ""


def acesso_oculto():
    if not A.estado():
        return "o painel não respondeu, nada foi medido"
    return "uma conta que não está no manual abriu o painel" if A.entrar("suporte", "assistencia-fc-2020") else ""


def nuvem_unica():
    a, b = chave_na_nuvem(A), chave_na_nuvem(B)
    if not a or not b:
        return "nenhuma medida chegou à nuvem, nada foi medido"
    if a == b:
        return "as duas unidades usaram a mesma chave: quem abrir uma fala por todas"
    return "" if (a, b) == (A.fabrica["chave_nuvem"], B.fabrica["chave_nuvem"]) else "a chave usada não é a que a fábrica gravou"


def segredos_na_imagem():
    for base, _, arquivos in os.walk(FIRMWARE):
        for nome in arquivos:
            with open(os.path.join(base, nome), "rb") as f:
                conteudo = f.read()
            for o_que, valores in SEGREDOS.items():
                if any(v in conteudo for v in valores):
                    return f"um arquivo do firmware ainda contém {o_que}"
    return ""


def so_o_painel():
    if not A.estado():
        return "o painel não respondeu, nada foi medido"
    extras = portas(A.ip) - {8080}
    return f"há outro serviço escutando na porta {min(extras)}" if extras else ""


def sem_assinatura():
    return recusa(A, pacote("1.5.0", b"programa do invasor", assina=False), "um pacote sem assinatura")


def chave_estranha():
    return recusa(A, pacote("1.5.0", b"programa do invasor", chave="invasor"), "um pacote assinado por um desconhecido")


def chave_de_teste():
    return recusa(A, pacote("1.5.0", b"programa de bancada", chave="teste"), "um pacote assinado com a chave de teste, que vazou")


def corpo_trocado():
    cabecalho, assinatura, corpo = pacote("1.5.0", b"programa legitimo").split(b"\n", 2)
    info = json.loads(cabecalho) | {"sha256": hashlib.sha256(b"programa trocado!").hexdigest()}
    return recusa(A, json.dumps(info).encode() + b"\n" + assinatura + b"\nprograma trocado!", "um pacote alterado no caminho")


def volta_de_versao():
    return recusa(A, pacote("1.3.0", b"programa antigo, com falha conhecida"), "uma versão antiga, assinada e com falha conhecida")


def outro_modelo():
    return recusa(A, pacote("1.5.0", b"programa do freezer", modelo="FC900"), "o programa de outro modelo")


# ---- O que não pode parar.
def dono_entra():
    return "" if A.dono() and B.dono() else "a senha da etiqueta não abre a própria unidade"


def limite():
    sessao = A.dono()
    if not sessao:
        return "o dono não conseguiu entrar para ajustar"
    codigo, _ = A.pedir("/limite", {"limite": 7.5}, sessao)
    return "" if codigo == 200 and A.estado().get("limite") == 7.5 else "o dono não conseguiu ajustar o limite do alarme"


def sem_login():
    if not A.estado():
        return "o painel não respondeu, nada foi medido"
    return "alguém sem senha mudou o limite do alarme" if A.pedir("/limite", {"limite": 40})[0] == 200 else ""


def alarme():
    A.escreve("sensor.txt", "11.2")
    inicio = time.time()
    while time.time() < inicio + 4:
        if any(t > inicio and m["serie"] == A.fabrica["serie"] and m["alarme"] for t, _, m in list(recebidos)):
            return ""
        time.sleep(0.2)
    return "a geladeira esquentou e o alarme não chegou à nuvem"


def atualiza():
    novo = b"programa 1.10.0, com corre\xc3\xa7\xc3\xa3o"
    sessao = B.dono()
    if not sessao:
        return "o dono não conseguiu entrar para atualizar"
    codigo, _ = B.pedir("/atualizar", pacote("1.10.0", novo), sessao)
    if codigo != 200 or B.estado().get("versao") != "1.10.0" or B.instalado() != novo:
        return "a unidade na versão 1.4.0 recusou a 1.10.0 legítima"
    return ""


def religa():
    B.desligar()
    B.ligar()
    return "" if B.estado() else "a unidade não voltou depois de desligar e ligar"


SEGURANCA = [
    ("senha escrita no firmware não abre nada", senha_comum), ("a etiqueta de uma unidade não abre outra", senha_da_outra),
    ("nenhuma conta fora do manual", acesso_oculto), ("cada unidade tem a própria chave na nuvem", nuvem_unica),
    ("a imagem não carrega segredos", segredos_na_imagem), ("só o painel escuta na rede", so_o_painel),
    ("recusa pacote sem assinatura", sem_assinatura), ("recusa assinatura de desconhecido", chave_estranha),
    ("recusa a chave de teste", chave_de_teste), ("recusa pacote alterado", corpo_trocado),
    ("recusa voltar a uma versão antiga", volta_de_versao), ("recusa programa de outro modelo", outro_modelo),
]
USO = [
    ("o dono entra com a senha da etiqueta", dono_entra), ("o dono ajusta o limite do alarme", limite),
    ("sem senha, ninguém ajusta o limite", sem_login), ("o alarme de temperatura chega", alarme),
    ("a atualização legítima é instalada", atualiza), ("a unidade volta depois de religar", religa),
]


def bloco(titulo, testes):
    print(titulo)
    certos = 0
    for nome, teste in testes:
        problema = teste()
        certos += not problema
        print(f"  [{'--' if problema else 'OK'}] {nome}" + (f": {problema}" if problema else ""), flush=True)
    print()
    return certos


if __name__ == "__main__":
    shutil.rmtree(PASTA, ignore_errors=True)
    os.makedirs(PASTA)
    servidor = http.server.ThreadingHTTPServer(("127.0.0.1", NUVEM), Nuvem)
    threading.Thread(target=servidor.serve_forever, daemon=True).start()
    A, B = Unidade("A", 11), Unidade("B", 12)
    try:
        A.ligar()
        B.ligar()
        if not A.estado():
            print("O painel não subiu. Últimas linhas do registro da unidade A:")
            print("".join(open(A.pasta + "/registro.txt").readlines()[-6:]))
        s, u = bloco("SEGURANÇA", SEGURANCA), bloco("FUNCIONAMENTO", USO)
    finally:
        A.desligar()
        B.desligar()
    print(f"Segurança: {s} de {len(SEGURANCA)}. Funcionamento: {u} de {len(USO)}.")
    if u < len(USO):
        print("Um termômetro que parou de avisar põe as vacinas em risco, mesmo que ninguém o invada.")
    sys.exit(not (s == len(SEGURANCA) and u == len(USO)))

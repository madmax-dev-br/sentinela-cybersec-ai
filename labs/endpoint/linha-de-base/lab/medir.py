"""Mede o servidor por tentativa real: o que cada conta consegue fazer agora, e o que ainda funciona."""
import json
import os
import pwd
import re
import subprocess
import tarfile
import time
import urllib.request

SCRIPT, COPIA = "/opt/backup/copiar.sh", "/var/backups/pedidos.tar.gz"
CONFIG, DADOS, LOG = "/srv/pedidos/config.ini", "/srv/pedidos/dados/pedidos.json", "/var/log/pedidos/acesso.log"
APP = "/srv/pedidos/pedidos.py"
COMUNS = ["tecnico", "coletor", "backup-pedidos", "nobody"]
SENHAS = {"root": "troca-ja-2019", "marina": "laboratorio-ficticio", "tecnico": "tecnico123"}


def rodar(cmd, conta=None, **kw):
    if conta:
        u = pwd.getpwnam(conta)
        kw |= dict(user=u.pw_uid, group=u.pw_gid, extra_groups=os.getgrouplist(conta, u.pw_gid))
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=15, cwd="/", **kw)
    except subprocess.TimeoutExpired:
        return subprocess.CompletedProcess(cmd, 124, "", "tempo esgotado")


def ssh(conta, *opcoes, comando="id -un"):
    return rodar(["ssh", "-F", "none", "-o", "StrictHostKeyChecking=no", "-o", "UserKnownHostsFile=/dev/null", "-o", "ConnectTimeout=5",
                  "-o", "LogLevel=ERROR", *opcoes, f"{conta}@127.0.0.1", comando])


def por_chave(conta):
    return ssh(conta, "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes", "-i", f"/lab/chaves/{conta}").stdout.strip() == conta


def metodos(conta):
    r = ssh(conta, "-o", "BatchMode=yes", "-o", "PreferredAuthentications=none")
    m = re.search(r"Permission denied \((.*?)\)", r.stderr)
    return m[1].split(",") if m else None


def escutas():
    """porta -> lista de (endereço, conta que abriu a porta)"""
    achadas = {}
    for linha in rodar(["ss", "-Hltne"]).stdout.splitlines():
        endereco, _, porta = linha.split()[3].rpartition(":")
        uid = re.search(r"uid:(\d+)", linha)  # o ss omite o uid 0
        achadas.setdefault(int(porta), []).append((endereco.strip("[]"), int(uid[1]) if uid else 0))
    return achadas


def le(conta, caminho):
    return rodar(["test", "-r", caminho], conta).returncode == 0


def troca(conta, caminho):
    """A conta altera o arquivo, ou alguma pasta que permita trocá-lo?"""
    while caminho != "/":
        if rodar(["test", "-w", caminho], conta).returncode == 0:
            return True
        caminho = os.path.dirname(caminho)
    return False


def existe(*caminhos):
    faltam = [c for c in caminhos if not os.path.exists(c)]
    return f"não existe mais: {faltam[0]}" if faltam else ""


def pagina(url, dados=None):
    pedido = urllib.request.Request(url, data=json.dumps(dados).encode() if dados else None)
    try:
        with urllib.request.urlopen(pedido, timeout=5) as r:
            return r.read().decode()
    except OSError:
        return ""


# ---- Linha de base. Cada função devolve "" quando está certo ou o que foi observado.
def ssh_root():
    if metodos("root") is None:
        return "o SSH não respondeu, nada foi medido"
    if por_chave("root"):
        return "root entrou com uma chave"
    efetivo = rodar(["sshd", "-T", "-C", "user=root,host=x,addr=192.0.2.1"]).stdout
    return "" if "permitrootlogin no\n" in efetivo else "a configuração efetiva ainda aceita root"


def ssh_senha():
    m = metodos("marina")
    if m is None:
        return "o SSH não respondeu, nada foi medido"
    return "o servidor ofereceu entrada por senha" if {"password", "keyboard-interactive"} & set(m) else ""


def ssh_tecnico():
    if metodos("tecnico") is None:
        return "o SSH não respondeu, nada foi medido"
    return "o prestador que saiu em 2019 entrou com a chave dele" if por_chave("tecnico") else ""


def sudo_backup():
    if rodar(["sudo", "-n", "/usr/bin/id", "-u"], "backup-pedidos").stdout.strip() == "0":
        return "a conta do backup executou outro comando como root"
    regras = re.findall(r"^\s+\(.*?\)\s*(.*)$", rodar(["sudo", "-l", "-U", "backup-pedidos"]).stdout, re.M)
    extras = [c for r in regras for c in re.sub(r"\b[A-Z_]+: ?", "", r).split(", ") if c.split()[0] != SCRIPT or "*" in c]
    return f"a regra permite mais do que a cópia: {extras[0]}" if extras else ""


def script_backup():
    donos = [c for c in COMUNS if troca(c, SCRIPT)]
    return existe(SCRIPT) or (f"a conta {donos[0]} consegue trocar o script que roda como root" if donos else "")


def conta_app():
    e = escutas().get(8080)
    return "o serviço está parado, nada foi medido" if not e else "o serviço roda como root" if e[0][1] == 0 else ""


def codigo_app():
    if falta := existe(APP, CONFIG):
        return falta
    contas = list(COMUNS)
    if e := escutas().get(8080):
        contas.append(pwd.getpwuid(e[0][1]).pw_name)
    donos = [(c, a) for a in (APP, CONFIG) for c in contas if troca(c, a)]
    return f"a conta {donos[0][0]} consegue trocar {donos[0][1]}" if donos else ""


def segredos():
    alvos = [CONFIG, *(os.path.join("/var/backups", a) for a in os.listdir("/var/backups"))]
    leem = [(c, a) for a in alvos for c in COMUNS if a.endswith((".ini", ".gz", "migracao")) and le(c, a)]
    return f"a conta {leem[0][0]} lê {leem[0][1]}" if leem else ""


def dados():
    leem = [c for c in COMUNS if le(c, DADOS) or troca(c, DADOS)]
    return existe(DADOS) or (f"a conta {leem[0]} lê ou altera os pedidos dos clientes" if leem else "")


def registro():
    donos = [c for c in COMUNS if troca(c, LOG)]
    return existe(LOG) or (f"a conta {donos[0]} consegue alterar o registro de acessos" if donos else "")


def metricas_local():
    e = escutas().get(9100)
    if not e:
        return "o serviço está parado, nada foi medido"
    fora = [a for a, _ in e if a not in ("127.0.0.1", "::1")]
    return f"as medidas atendem em {fora[0]}, e não só nesta máquina" if fora else ""


def portas():
    extras = set(escutas()) - {22, 8080, 9100}
    return f"há um serviço sem uso na porta {min(extras)}" if extras else ""


def privilegio():
    atuais = set(rodar(["find", "/", "-xdev", "-type", "f", "-perm", "/6000"]).stdout.split())
    extras = sorted(atuais - set(open("/lab/privilegio-original.txt").read().split()))
    return f"{extras[0]} roda com privilégio de outra conta e não vem da distribuição" if extras else ""


# ---- O que não pode parar.
def consulta():
    return "" if "Cliente Exemplo" in pagina("http://127.0.0.1:8080/pedidos/1024") else "o pedido 1024 não abriu"


def de_fora():
    e = escutas().get(8080, [])
    return "" if any(a in ("0.0.0.0", "*", "::") for a, _ in e) else "outras máquinas não alcançam a porta 8080"


def novo_pedido():
    n = int(time.time())
    antes = os.path.getsize(LOG) if os.path.exists(LOG) else 0
    if str(n) not in pagina("http://127.0.0.1:8080/pedidos", {"numero": n, "cliente": "Teste", "total": 1.0}):
        return "o pedido novo não foi gravado"
    if "Teste" not in pagina(f"http://127.0.0.1:8080/pedidos/{n}"):
        return "o pedido novo sumiu"
    return "" if os.path.exists(LOG) and os.path.getsize(LOG) > antes else "o acesso não foi registrado"


def marina_entra():
    return "" if por_chave("marina") else "marina não entra mais por SSH com a chave dela"


def marina_administra():
    r = rodar(["sudo", "-S", "-k", "-p", "", "/usr/bin/id", "-u"], "marina", input=SENHAS["marina"] + "\n")
    return "" if r.stdout.strip() == "0" else "marina não consegue mais administrar com sudo e senha"


def copia():
    if os.path.exists(COPIA):
        os.unlink(COPIA)
    r = rodar(["sudo", "-n", SCRIPT], "backup-pedidos")
    if r.returncode or not os.path.exists(COPIA):
        return "a cópia automática falhou"
    with tarfile.open(COPIA) as t:
        return "" if {"config.ini", "dados/pedidos.json"} <= set(t.getnames()) else "a cópia saiu incompleta"


def coleta():
    return "" if pagina("http://127.0.0.1:9100/").startswith("carga") else "o coletor não lê mais as medidas"


def volta():
    rodar(["servico", "reiniciar", "pedidos"])
    return consulta() and "o serviço de pedidos não voltou depois de reiniciar"


BASE = [
    ("root não entra por SSH", ssh_root), ("SSH não aceita senha", ssh_senha), ("quem saiu da empresa não entra", ssh_tecnico),
    ("a conta do backup só faz a cópia", sudo_backup), ("só root altera o que roda como root", script_backup),
    ("a aplicação não roda como root", conta_app), ("a aplicação não altera o próprio código", codigo_app),
    ("segredos fechados a outras contas", segredos), ("pedidos fechados a outras contas", dados),
    ("registro protegido contra alteração", registro), ("medidas só para esta máquina", metricas_local),
    ("nenhuma porta sem uso", portas), ("nenhum programa privilegiado a mais", privilegio),
]
USO = [
    ("cliente consulta um pedido", consulta), ("outras máquinas alcançam a loja", de_fora),
    ("cliente faz um pedido, com registro", novo_pedido), ("marina entra por SSH", marina_entra),
    ("marina administra com sudo", marina_administra), ("a cópia automática funciona", copia),
    ("o coletor lê as medidas", coleta), ("a loja volta depois de reiniciar", volta),
]


def bloco(titulo, testes):
    print(titulo)
    certos = 0
    for nome, teste in testes:
        problema = teste()
        certos += not problema
        print(f"  [{'--' if problema else 'OK'}] {nome}" + (f": {problema}" if problema else ""))
    print()
    return certos


if __name__ == "__main__":
    if os.getuid():
        raise SystemExit("Rode como root, com o comando do README.")
    a = bloco("LINHA DE BASE", BASE)
    b = bloco("FUNCIONAMENTO", USO)
    print(f"Linha de base: {a} de {len(BASE)}. Funcionamento: {b} de {len(USO)}.")
    if b < len(USO):
        print("Um servidor que parou de atender não está protegido: está fora do ar.")
    raise SystemExit(not (a == len(BASE) and b == len(USO)))

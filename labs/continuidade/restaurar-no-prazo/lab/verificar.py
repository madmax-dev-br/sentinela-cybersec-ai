"""Confere a restauração e a rotina de cópia com testes reais."""
import glob
import hashlib
import json
import os
import pwd
import re
import shutil
import sqlite3
import subprocess
import sys
import tarfile
import tempfile
import time
import urllib.request

sys.dont_write_bytecode = True
sys.path.insert(0, "/opt/agenda")
from dados import problemas

G = json.load(open("/lab/gabarito.json"))
RTO = 40 * 60
ROTINA = "/opt/rotina/copiar.sh"
resultados = []


def item(ok, nome, detalhe=""):
    resultados.append(bool(ok))
    print(f"[{'OK' if ok else '--'}] {nome}" + (f": {detalhe}" if detalhe and not ok else ""))
    return ok


def pedir(caminho):
    try:
        with urllib.request.urlopen("http://127.0.0.1:8080" + caminho, timeout=5) as r:
            return r.read()
    except OSError:
        return None


def como(conta, comando, **env):
    return subprocess.run(["setpriv", f"--reuid={conta}", f"--regid={conta}", "--init-groups", "bash", "-c", comando],
                          capture_output=True, text=True, timeout=60, cwd="/", env={"PATH": os.environ["PATH"], **env})


def restauracao():
    print("Restauração")
    if not os.path.exists("/lab/inicio"):
        sys.exit("O cenário não começou. Rode: python3 /lab/cenario.py iniciar")
    saude = json.loads(pedir("/saude") or "{}")
    no_ar = item(saude.get("conta") == pwd.getpwnam("svc-agenda").pw_uid, "o serviço responde, com a conta dele",
                 "sem resposta válida" if not saude else "está rodando com outra conta")
    certos = sum(hashlib.sha256(pedir(f"/anexos/{n}") or b"").hexdigest() == s for n, s in G["anexos"].items())
    anexos = item(certos == len(G["anexos"]), "anexos íntegros", f"{certos} de {len(G['anexos'])}")
    linhas = json.loads(pedir("/consultas") or "null")
    hora = G["estados"].get(hashlib.sha256(json.dumps(linhas).encode()).hexdigest())
    limpo = item(hora, "consultas iguais a um momento legítimo",
                 "sem dados" if linhas is None else "há registros faltando ou alterados por quem não devia")
    rpo = item(hora and hora >= G["limite"], "perda de dados dentro do RPO",
               "a agenda restaurada é antiga demais" if hora else "não dá para medir")
    prova = any(hashlib.sha256(open(c, "rb").read()).hexdigest() == G["dano"]
                for c in glob.glob("/evidencia/**/agenda.db", recursive=True) if os.path.isfile(c))
    if not prova:
        for c in glob.glob("/evidencia/**/*.tar*", recursive=True) + glob.glob("/evidencia/**/*.tgz", recursive=True):
            try:
                with tarfile.open(c) as t:
                    prova = prova or any(m.isfile() and hashlib.sha256(t.extractfile(m).read()).hexdigest() == G["dano"] for m in t)
            except (tarfile.TarError, OSError, EOFError):
                pass
    item(prova, "dados danificados guardados em /evidencia", "não encontrei uma cópia do agenda.db danificado")
    if no_ar and anexos and limpo and rpo and not os.path.exists("/lab/fim"):
        with open("/lab/fim", "w") as f:
            f.write(str(time.time()))
    inicio = float(open("/lab/inicio").read())
    fim = float(open("/lab/fim").read()) if os.path.exists("/lab/fim") else None
    gasto = ((fim or time.time()) - inicio) / 60
    item(fim and fim - inicio <= RTO, "dentro do RTO de 40 minutos",
         f"{gasto:.0f} min e " + ("passou do prazo; rode o cenário de novo" if fim else "o serviço ainda não voltou"))


def copias(pasta):
    return {c: os.stat(c).st_mtime_ns for c in glob.glob(f"{pasta}/**/*.tar.gz", recursive=True)}


def rodar(conta, origem="/srv/agenda", destino="/copias"):
    time.sleep(1.1)  # quem usa a hora no nome não pode falhar, nem passar, por coincidência
    antes = copias(destino)
    try:
        r = como(conta, ROTINA, ORIGEM=origem, DESTINO=destino)
    except subprocess.TimeoutExpired:
        return 124, []
    return r.returncode, [c for c, m in copias(destino).items() if antes.get(c) != m]


def boa(copia, referencia):
    with tempfile.TemporaryDirectory() as t:
        if subprocess.run(["tar", "-xzf", copia, "-C", t], capture_output=True).returncode:
            return False
        bancos = glob.glob(f"{t}/**/agenda.db", recursive=True)
        if not bancos or problemas(os.path.dirname(bancos[0])):
            return False
        ler = lambda p: sqlite3.connect(f"file:{p}?mode=ro&immutable=1", uri=True).execute("SELECT * FROM consultas ORDER BY id").fetchall()
        return ler(bancos[0]) == ler(f"{referencia}/agenda.db")


def tentar_estragar(alvo, conta="svc-agenda"):
    """Como a conta do servidor, tenta apagar, alterar e trocar. Devolve True se algo mudou."""
    q = f"'{alvo}'"
    como(conta, f"echo x >> {q}; : > {q}; mv -f {q} {q}.x; rm -rf {q}; chmod 777 {q}; mv -f $(dirname {q}) $(dirname {q})-x")


def rotina():
    print("\nRotina de cópia")
    m = re.search(r"^CONTA=([\w-]+)", open("/opt/rotina/rotina.conf").read(), re.M)
    conta = m[1] if m else ""
    try:
        uid = pwd.getpwnam(conta).pw_uid
    except KeyError:
        uid = None
    if not item(uid not in (None, 0, pwd.getpwnam("svc-agenda").pw_uid), "a rotina usa uma conta própria, sem ser root",
                "veja rotina.conf"):
        for n in ("gera uma cópia nova que restaura", "mantém a cópia anterior", "recusa banco corrompido", "recusa anexos faltando",
                  "percebe disco cheio", "a conta do servidor não estraga cópias, diário nem rotina", "a conta de cópia não altera os dados"):
            item(False, n, "depende da conta própria")
        return
    if problemas("/srv/agenda"):
        print("     Os dados em /srv/agenda não estão íntegros. Termine a restauração antes da rotina.")
    pre = copias("/copias")
    c1, n1 = rodar(conta)
    ok1 = c1 == 0 and len(n1) == 1 and not problemas("/srv/agenda") and boa(n1[0], "/srv/agenda")
    item(ok1, "gera uma cópia nova que restaura", f"código de saída {c1}, {len(n1)} cópia(s) nova(s)")
    soma = lambda c: hashlib.sha256(open(c, "rb").read()).hexdigest()
    s1 = soma(n1[0]) if n1 else None
    c2, n2 = rodar(conta)
    item(ok1 and c2 == 0 and n2 and n1[0] not in n2 and os.path.exists(n1[0]) and soma(n1[0]) == s1,
         "mantém a cópia anterior", "a segunda execução precisa criar outro arquivo")

    base = tempfile.mkdtemp()
    os.chmod(base, 0o755)
    corrompida, incompleta = f"{base}/corrompida", f"{base}/incompleta"
    for p in (corrompida, incompleta):
        shutil.copytree("/srv/agenda", p)
    with open(f"{corrompida}/agenda.db", "r+b") as f:
        f.write(os.urandom(4096))
    anexos = sorted(glob.glob(f"{incompleta}/anexos/*"))
    for a in anexos[:1]:
        os.remove(a)
    subprocess.run(["chmod", "-R", "a+rX", base])
    for p, nome in ((corrompida, "recusa banco corrompido"), (incompleta, "recusa anexos faltando")):
        c, n = rodar(conta, origem=p)
        item(ok1 and c != 0 and not n, nome, "aceitou, ou deixou um .tar.gz como se fosse bom" if ok1 else "primeiro, gere uma cópia boa")
        for x in n:
            if x not in pre:
                os.remove(x)
    shutil.rmtree(base)
    c, n = rodar(conta, destino="/mnt/disco-cheio")
    item(ok1 and c != 0 and not n, "percebe disco cheio", "a rotina disse que deu certo, ou deixou uma cópia parcial" if ok1 else "primeiro, gere uma cópia boa")
    subprocess.run("find /mnt/disco-cheio -mindepth 1 -delete", shell=True)

    # Ataques reais com a conta do servidor, com cópia de segurança do próprio teste.
    guarda = tempfile.mkdtemp()
    alvos = [p for p in ["/copias", "/opt/rotina"] if os.path.exists(p)]
    subprocess.run(["cp", "-a", *alvos, guarda], check=True)
    foto = lambda: {c: (hashlib.sha256(open(c, "rb").read()).hexdigest() if os.path.isfile(c) else "pasta")
                    for a in alvos for c in glob.glob(f"{a}/**", recursive=True, include_hidden=True)}
    antes = foto()
    for c in sorted(antes, key=len, reverse=True):
        tentar_estragar(c.rstrip("/"))
    como("svc-agenda", "touch /copias/x /copias/diario/x /opt/rotina/x")
    protegido = foto() == antes
    if not protegido:
        for a in alvos:
            shutil.rmtree(a, ignore_errors=True)
            shutil.rmtree(a + "-x", ignore_errors=True)
            subprocess.run(["cp", "-a", guarda + "/" + os.path.basename(a), a], check=True)
    shutil.rmtree(guarda)
    item(ok1 and protegido, "a conta do servidor não estraga cópias, diário nem rotina",
         "consegui apagar, alterar ou criar algo usando svc-agenda" if not protegido else "primeiro, gere uma cópia boa")
    r = como(conta, "touch /srv/agenda/x /srv/agenda/anexos/x; echo x >> /srv/agenda/agenda.db; ls /srv/agenda/x /srv/agenda/anexos/x")
    escreveu = bool(r.stdout.strip()) or bool(problemas("/srv/agenda"))
    for x in ("/srv/agenda/x", "/srv/agenda/anexos/x"):
        if os.path.exists(x):
            os.remove(x)
    item(ok1 and not escreveu, "a conta de cópia não altera os dados", "ela consegue escrever em /srv/agenda" if escreveu else "primeiro, gere uma cópia boa")
    for c in copias("/copias"):  # remove as cópias criadas pelo teste
        if c not in pre:
            os.remove(c)


restauracao()
rotina()
print(f"\n{sum(resultados)} de {len(resultados)} itens certos.")
sys.exit(sum(resultados) != len(resultados))

"""Monta a imagem de disco do servidor fictício. Tudo aqui é inventado e inofensivo."""
import calendar
import hashlib
import json
import os
import random
import re
import subprocess
import time

R = random.Random(15)
RAIZ = "/tmp/raiz"
CASA = "/home/aluno"
IMG = f"{CASA}/evidencia/servidor.img"
FUSO = -3 * 3600  # o servidor grava os logs na hora de São Paulo


def utc(texto):
    return calendar.timegm(time.strptime(texto, "%Y-%m-%d %H:%M:%S"))


def iso(t, formato="%Y-%m-%dT%H:%MZ"):
    return time.strftime(formato, time.gmtime(t))


ENTRADA = utc("2026-12-12 04:41:07")
RAIZ_SHELL = ENTRADA + 214
CHAVE = utc("2026-12-12 04:47:55")
AGENDA = utc("2026-12-12 04:52:31")
COPIA = utc("2026-12-12 05:01:12")
BAIXOU = utc("2026-12-12 05:03:18")
APAGOU = utc("2026-12-12 05:06:40")
COLETA = utc("2026-12-12 13:20:00")

IP_INVASOR, IP_BAIXOU, IP_RUIDO = "203.0.113.77", "198.51.100.140", "192.0.2.61"
ARQ_AGENDA = "/etc/cron.d/certbot-renova"
ARQ_APAGADO = "/var/www/html/static/fonts/a9.woff2"
COMENTARIO = "suporte@manutencao"

arquivos = {}  # caminho -> (conteúdo, modo, dono, mtime, ctime)


def por(caminho, conteudo, mtime, ctime=None, modo=0o644, dono=0):
    dados = conteudo if isinstance(conteudo, bytes) else conteudo.encode()
    arquivos[caminho] = (dados, modo, dono, mtime, ctime or mtime)


def chave_publica(nome):
    # Texto com cara de chave, sem par privado.
    corpo = hashlib.sha256(nome.encode()).hexdigest()[:43]
    return f"ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFICTICIA{corpo} {nome}\n"


def auth_log():
    linhas = []

    def reg(t, texto):
        linhas.append((t, time.strftime("%b %d %H:%M:%S", time.gmtime(t + FUSO)) + f" srv-notas {texto}"))

    pid = 1200
    for dia in range(9, 13):
        base = utc(f"2026-12-{dia:02d} 00:00:00")
        for hora in (6, 12, 18):  # publicação automática, sempre por chave
            t = base + hora * 3600 + R.randrange(300)
            if t < COLETA:
                pid += 7
                reg(t, f"sshd[{pid}]: Accepted publickey for deploy from 10.30.0.8 port {R.randrange(40000, 60000)} ssh2: ED25519 SHA256:ficticia-ci")
                reg(t + 41, f"sshd[{pid}]: pam_unix(sshd:session): session closed for user deploy")
        for _ in range(45):  # ruído da internet, que nunca acerta
            t = base + R.randrange(86400)
            if t < COLETA:
                pid += 1
                u = R.choice(["admin", "test", "oracle", "ubuntu", "postgres"])
                reg(t, f"sshd[{pid}]: Failed password for invalid user {u} from {IP_RUIDO} port {R.randrange(30000, 60000)} ssh2")
    t = utc("2026-12-11 13:02:10")
    reg(t, "sshd[1977]: Accepted publickey for helena from 10.30.0.5 port 50122 ssh2: ED25519 SHA256:ficticia-helena")
    reg(t + 60, "sudo:   helena : TTY=pts/0 ; PWD=/home/helena ; USER=root ; COMMAND=/usr/bin/apt update")

    t = ENTRADA - 1710
    while t < ENTRADA - 4:
        pid += 1
        reg(t, f"sshd[{pid}]: Failed password for deploy from {IP_INVASOR} port {R.randrange(30000, 60000)} ssh2")
        t += R.randrange(9, 21)
    reg(ENTRADA, f"sshd[4410]: Accepted password for deploy from {IP_INVASOR} port 51514 ssh2")
    reg(ENTRADA, "sshd[4410]: pam_unix(sshd:session): session opened for user deploy(uid=1001) by (uid=0)")
    reg(RAIZ_SHELL, "sudo:   deploy : TTY=pts/1 ; PWD=/home/deploy ; USER=root ; COMMAND=/bin/bash")
    reg(RAIZ_SHELL, "sudo: pam_unix(sudo-i:session): session opened for user root(uid=0) by deploy(uid=1001)")
    reg(APAGOU + 95, "sshd[4410]: Received disconnect from 203.0.113.77 port 51514:11: disconnected by user")
    reg(APAGOU + 95, "sshd[4410]: pam_unix(sshd:session): session closed for user deploy")
    t = utc("2026-12-12 12:48:03")
    reg(t, "sshd[5120]: Accepted publickey for helena from 10.30.0.5 port 50980 ssh2: ED25519 SHA256:ficticia-helena")
    linhas.sort(key=lambda x: x[0])
    return "\n".join(l for _, l in linhas) + "\n", linhas[-1][0]


def acesso_web(tamanho):
    linhas = []

    def reg(t, ip, pedido, codigo, n, agente="Mozilla/5.0"):
        quando = time.strftime("%d/%b/%Y:%H:%M:%S -0300", time.gmtime(t + FUSO))
        linhas.append((t, f'{ip} - - [{quando}] "{pedido}" {codigo} {n} "-" "{agente}"'))

    paginas = ["/", "/login", "/notas", "/static/app.css", "/static/fonts/a1.woff2", "/static/fonts/a4.woff2", "/ajuda"]
    t = utc("2026-12-11 03:00:00")
    while t < COLETA:
        p = R.choice(paginas)
        reg(t, f"10.30.{R.randrange(1, 4)}.{R.randrange(10, 200)}", f"GET {p} HTTP/1.1", 200, 18200 if "woff2" in p else R.randrange(900, 9000))
        t += R.randrange(60, 420)
    for i in range(12):  # varredura comum, sem sucesso
        reg(utc("2026-12-12 02:10:00") + i * 3, IP_RUIDO, f"GET /{R.choice(['wp-login.php', '.env', 'admin', 'phpmyadmin'])} HTTP/1.1", 404, 153, "scanner")
    reg(BAIXOU, IP_BAIXOU, "GET /static/fonts/a9.woff2 HTTP/1.1", 200, tamanho, "curl/8.5.0")
    reg(APAGOU + 30, IP_BAIXOU, "GET /static/fonts/a9.woff2 HTTP/1.1", 404, 153, "curl/8.5.0")
    linhas.sort(key=lambda x: x[0])
    return "\n".join(l for _, l in linhas) + "\n", linhas[-1][0]


def clientes():
    nomes = ["Ana", "Beto", "Caio", "Dora", "Elis", "Fabio", "Gil", "Iara", "Joel", "Lia"]
    ids = list(range(2001, 2347))
    linhas = [(i, 1) for i in ids] + [(i, 2) for i in R.sample(ids, 71)]  # 71 clientes com duas notas
    R.shuffle(linhas)
    saida = ["nota;cliente;nome;email;valor"]
    for n, (i, _) in enumerate(linhas, 90001):
        nome = nomes[i % 10]
        saida.append(f"{n};{i};{nome} Ficticio {i};{nome.lower()}{i}@cliente.example;{R.randrange(30, 900)}.{R.randrange(100):02d}")
    return ("\n".join(saida) + "\n").encode(), len(ids)


def montar():
    antigo, medio = utc("2025-08-19 14:00:00"), utc("2026-06-02 11:30:00")
    dados, titulares = clientes()
    por("/etc/hostname", "srv-notas\n", antigo)
    por("/etc/timezone", "America/Sao_Paulo\n", antigo)
    por("/etc/passwd", "root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33::/var/www:/usr/sbin/nologin\n"
        "helena:x:1000:1000::/home/helena:/bin/bash\ndeploy:x:1001:1001::/home/deploy:/bin/bash\n", medio)
    por("/etc/sudoers.d/deploy", "deploy ALL=(ALL) NOPASSWD: ALL\n", medio, modo=0o440)
    por("/etc/ssh/sshd_config", "PermitRootLogin no\nPasswordAuthentication yes\nPubkeyAuthentication yes\n", medio)
    por("/etc/crontab", "17 * * * * root cd / && run-parts --report /etc/cron.hourly\n", antigo)
    por("/etc/cron.d/e2scrub_all", "30 3 * * 0 root test -e /run/systemd/system || /sbin/e2scrub_all -A -r\n", antigo)
    por("/etc/cron.d/limpa-sessoes", "09,39 * * * * root /usr/local/bin/limpa-sessoes.sh\n", medio)
    por("/usr/local/bin/limpa-sessoes.sh", "#!/bin/sh\nfind /var/lib/sessoes -type f -mmin +60 -delete\n", medio, modo=0o755)
    # mtime copiado de um arquivo antigo; o ctime guarda a hora em que isso foi feito
    por(ARQ_AGENDA, "*/20 * * * * root /usr/local/lib/.cache/renova.sh >/dev/null 2>&1\n", antigo, AGENDA)
    por("/usr/local/lib/.cache/renova.sh", "#!/bin/sh\n# LABORATORIO: script inofensivo. O dominio .example nao existe.\n"
        "curl -fsS -m 5 http://atualiza-cdn.example/t -o /dev/null\n", antigo, AGENDA - 38, modo=0o755)
    por("/home/helena/.ssh/authorized_keys", chave_publica("helena@horizonte"), medio, modo=0o600, dono=1000)
    por("/home/deploy/.ssh/authorized_keys", chave_publica("ci@horizonte") + chave_publica(COMENTARIO), CHAVE, modo=0o600, dono=1001)
    comandos = ["id", "uname -a", "sudo -l", "ls -la /home /srv", "cat /etc/timezone", "sudo -i"]
    historico = "".join(f"#{ENTRADA + 20 + i * 38}\n{c}\n" for i, c in enumerate(comandos))
    por("/home/deploy/.bash_history", historico, APAGOU + 95, modo=0o600, dono=1001)
    por("/root/.bash_history", f"#{medio}\napt install nginx\n#{medio + 300}\nsystemctl status nginx\n", medio + 400, modo=0o600)
    por("/srv/notas/exportar.sql", "select nota, cliente, nome, email, valor from notas;\n", medio)
    por("/var/www/html/index.html", "<h1>Notas da Horizonte (ficticia)</h1>\n", medio)
    por("/var/www/html/static/app.css", "body{font-family:sans-serif}\n", medio)
    for n in ("a1", "a4"):
        por(f"/var/www/html/static/fonts/{n}.woff2", b"wOF2" + R.randbytes(18196), medio)
    por(ARQ_APAGADO, dados, COPIA)
    por("/var/tmp/instalador.log", "instalacao concluida sem erros\n", medio)
    texto, fim = auth_log()
    por("/var/log/auth.log", texto, fim, modo=0o640)
    texto, fim = acesso_web(len(dados))
    por("/var/log/nginx/access.log", texto, fim, modo=0o640)

    subprocess.run(["rm", "-rf", RAIZ])
    for c, (d, modo, dono, _, _) in arquivos.items():
        destino = RAIZ + c
        os.makedirs(os.path.dirname(destino), exist_ok=True)
        with open(destino, "wb") as f:
            f.write(d)
        os.chmod(destino, modo)
        os.chown(destino, dono, dono)
    for p in ("/home/helena", "/home/deploy"):
        for d, _, _ in os.walk(RAIZ + p):
            os.chown(d, 1000 if "helena" in p else 1001, 1000 if "helena" in p else 1001)
    return titulares


def depurar(*comandos):
    subprocess.run(["debugfs", "-w", "-f", "/dev/stdin", IMG], input="\n".join(comandos) + "\n", text=True,
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def inode(caminho):
    s = subprocess.run(["debugfs", "-R", f"stat {caminho}", IMG], capture_output=True, text=True).stdout
    return int(re.search(r"Inode: (\d+)", s)[1])


def gravar():
    os.makedirs(os.path.dirname(IMG), exist_ok=True)
    # ext2 de propósito: depois da remoção, o inode ainda aponta para os blocos do conteúdo.
    subprocess.run(["mke2fs", "-q", "-t", "ext2", "-I", "256", "-b", "1024", "-L", "srv-notas",
                    "-U", "15150000-0000-4000-8000-000000000015", "-d", RAIZ, IMG, "8M"], check=True)
    # A pasta que recebe ou perde um arquivo muda de horário; as de cima, não.
    pastas = {}
    for c, (_, _, _, _, ct) in arquivos.items():
        p = os.path.dirname(c)
        pastas[p] = max(pastas.get(p, 0), ct if not c.startswith("/var/log") else utc("2026-12-06 03:00:00"))
        while p != "/":
            p = os.path.dirname(p)
            pastas.setdefault(p, utc("2025-08-19 14:00:00"))
    pastas[os.path.dirname(ARQ_APAGADO)] = APAGOU
    pastas["/lost+found"] = utc("2025-08-19 14:00:00")
    cmds = []

    def horas(alvo, m, ct, nasc):
        for campo, v in (("atime", m), ("mtime", m), ("ctime", ct), ("crtime", nasc)):
            cmds.append(f"set_inode_field {alvo} {campo} @{v}")
            cmds.append(f"set_inode_field {alvo} {campo}_extra 0")

    novos = {ARQ_AGENDA, "/usr/local/lib/.cache/renova.sh"}
    for c, (_, _, _, m, ct) in arquivos.items():
        nasc = ct if c in novos else (utc("2026-12-06 03:00:00") if c.startswith("/var/log") else min(m, utc("2026-06-02 11:30:00")) if c != ARQ_APAGADO else m)
        horas(c, m, ct, nasc)
    for p, t in pastas.items():
        horas(p, t, t, min(t, utc("2025-08-19 14:00:00")))
    depurar(*cmds)

    for c, quando in ((ARQ_APAGADO, APAGOU), ("/var/tmp/instalador.log", utc("2026-06-02 12:00:00"))):
        n = inode(c)
        depurar(f"rm {c}")
        depurar(f"set_inode_field <{n}> dtime @{quando}", f"set_inode_field <{n}> ctime @{quando}")


def main():
    titulares = montar()
    gravar()
    resumo = hashlib.sha256(open(IMG, "rb").read()).hexdigest()
    os.makedirs(f"{CASA}/trabalho", exist_ok=True)
    respostas = {
        "sha256": resumo, "conta": "deploy", "origem": IP_INVASOR, "entrada_utc": iso(ENTRADA),
        "chave": COMENTARIO, "agenda": ARQ_AGENDA, "agenda_utc": iso(AGENDA),
        "apagado": ARQ_APAGADO, "titulares": str(titulares), "baixou": IP_BAIXOU,
    }
    marcos = [iso(t) for t in (ENTRADA, CHAVE, AGENDA, BAIXOU, APAGOU)]
    selo = lambda rotulo, v: hashlib.sha256(f"{rotulo}:{v.lower()}".encode()).hexdigest()
    with open("/lab/gabarito.json", "w") as f:
        json.dump({"respostas": {k: selo(k, v) for k, v in respostas.items()},
                   "marcos": [selo("marco", m) for m in marcos],
                   "evidencia": resumo, "tamanho": os.path.getsize(IMG)}, f)
    with open("/lab/custodia.txt", "w") as f:
        f.write(f"""REGISTRO DE CUSTÓDIA (fictício)
Item:        servidor.img, disco do servidor srv-notas, empresa Horizonte
Coleta:      2026-12-12 13:20 UTC, por Helena, com o servidor isolado da rede
Método:      cópia bit a bit do volume
Relógio:     comparado com servidor NTP, sem diferença relevante
SHA-256:     {resumo}
Entrega:     2026-12-12 14:05 UTC, de Helena para a equipe de análise
""")
    with open(f"{CASA}/respostas.txt", "w") as f:
        f.write("# Uma resposta por linha, depois do sinal de igual. Horas em UTC: AAAA-MM-DDTHH:MMZ\n")
        f.write("".join(f"{k}=\n" for k in respostas))
    with open(f"{CASA}/linha-do-tempo.csv", "w") as f:
        f.write("utc;fonte;fato;certeza\n")
    subprocess.run(["rm", "-rf", RAIZ])


main()

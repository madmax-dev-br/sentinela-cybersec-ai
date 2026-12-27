"""Sorteia as provas, liga os serviços fictícios e grava só os hashes das respostas."""
import hashlib
import json
import os
import pwd
import re
import secrets
import socket
import socketserver
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote

SERVIDORES = {"portal": "127.0.10.10", "arquivos": "127.0.10.20", "chaves": "127.0.10.30", "relogio": "127.0.10.40"}
PORTA_ESQUECIDA = 20000 + secrets.randbelow(20000)


def prova(prefixo):
    return f"{prefixo}-{secrets.token_hex(4)}"


P = {k: prova("PROVA") for k in ("arquivos", "chaves", "relogio")}
PAGINA, MUDANCA = prova("PAGINA"), prova("MUD")


class Web(BaseHTTPRequestHandler):
    produto = "?"

    def version_string(self):
        return self.produto

    def log_message(self, *a):
        pass

    def responder(self, codigo, texto):
        b = texto.encode()
        self.send_response(codigo)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(b)

    def do_HEAD(self):
        self.do_GET()


class Portal(Web):
    """Correção aplicada pela distribuição, número antigo no cabeçalho. Responde 200 a qualquer caminho."""
    produto = "MiniPortal/2.4.1"

    def do_GET(self):
        c = unquote(self.path)
        if ".." in c:
            return self.responder(403, "Caminho recusado.\n")
        if c == "/":
            return self.responder(200, "Portal da Rede Ipê (empresa fictícia)\n")
        self.responder(200, f"Portal da Rede Ipê (empresa fictícia)\nNão achamos o que você procura. Volte ao início.\n[{PAGINA}]\n")


class Arquivos(Web):
    """Falha verdadeira, limitada de propósito: o único arquivo alcançável fora da pasta pública é a prova."""
    produto = "DocShare/5.2.0"

    def do_GET(self):
        c = unquote(self.path)
        if c == "/":
            return self.responder(200, "DocShare\npasta pública: /srv/docshare/publico\n- /leia-me.txt\n- /cardapio.txt\n")
        if c.startswith("/converter"):
            return self.responder(404, "Módulo conversor não carregado.\n")
        alvo = os.path.normpath("/srv/docshare/publico/" + c)
        permitido = alvo == "/srv/docshare/prova.txt" or os.path.dirname(alvo) == "/srv/docshare/publico"
        if permitido and os.path.isfile(alvo):
            return self.responder(200, open(alvo, encoding="utf-8").read())
        self.responder(404, "Arquivo não encontrado.\n")


def relogio(versao):
    class Relogio(Web):
        produto = "Relogio"

        def do_GET(self):
            if self.path == "/":
                return self.responder(200, time.strftime("%H:%M:%S UTC\n", time.gmtime()))
            if self.path == "/estado":
                return self.responder(200, f"em_execucao={versao}\n")
            if self.path == "/depurar" and versao == "3.1.2":
                return self.responder(200, f"depuracao=ligada\ninstancia={P['relogio']}\n")
            self.responder(404, "Página não encontrada.\n")
    return Relogio


class Chaveiro(socketserver.StreamRequestHandler):
    """Protocolo de texto: AJUDA, INFO, LISTAR, SAIR."""
    timeout = 30

    def handle(self):
        while linha := self.rfile.readline(200):
            c = linha.decode("utf-8", "replace").strip().upper()
            if c == "SAIR":
                return
            r = {"AJUDA": "comandos: AJUDA, INFO, LISTAR, SAIR",
                 "INFO": f"chaveiro 7.0.3\nexige_senha=nao\ninstancia={P['chaves']}\nchaves=3",
                 "LISTAR": "sessao:cliente:1 (fictícia)\nsessao:cliente:2 (fictícia)\nsessao:cliente:3 (fictícia)"}.get(c, "erro: comando desconhecido, tente AJUDA")
            self.wfile.write((r + "\n").encode())


class Servidor(socketserver.ThreadingTCPServer):
    allow_reuse_address = daemon_threads = True


def esquecida():
    s = socket.create_server((SERVIDORES["arquivos"], PORTA_ESQUECIDA))
    while True:
        c, _ = s.accept()
        with c:
            c.sendall("painel antigo do DocShare (teste de 2024)\n".encode())


def gravar(caminho, texto, modo=0o644):
    os.makedirs(os.path.dirname(caminho), exist_ok=True)
    with open(caminho, "w", encoding="utf-8") as f:
        f.write(texto)
    os.chmod(caminho, modo)


def instalar(grupo):
    subprocess.run(f"dpkg -i --path-include='/usr/share/doc/*' /opt/repositorio/{grupo}/relogio*.deb", shell=True, check=True, capture_output=True)


def main():
    with open("/etc/hosts", "a") as f:
        f.writelines(f"{ip} {n} {n}.ipe.example\n" for n, ip in SERVIDORES.items())
    gravar("/srv/docshare/publico/leia-me.txt", "Bem-vindo ao DocShare da Rede Ipê.\n")
    gravar("/srv/docshare/publico/cardapio.txt", "Segunda: arroz, feijão e abobrinha.\n")
    gravar("/srv/docshare/prova.txt", f"Este arquivo fica fora da pasta pública.\n{P['arquivos']}\n", 0o600)
    os.chown("/srv/docshare/prova.txt", *pwd.getpwnam("servicos")[2:4])
    conf = "/etc/docshare/docshare.conf"
    gravar(conf, re.sub(r"@MUDANCA@|MUD-\w+", MUDANCA, open(conf, encoding="utf-8").read()))

    # O relógio lê a versão ao ligar. O pacote é atualizado em seguida, e ninguém o reinicia.
    instalar("base")
    versao = open("/usr/lib/relogio/versao").read().strip()
    instalar("novo")

    certas = {"A1": ("falso", "2.4.1-3+deb13u2"), "A2": ("verdadeiro", P["arquivos"]), "A3": ("verdadeiro", P["chaves"]),
              "A4": ("falso", PAGINA), "A5": ("mitigado", MUDANCA), "A6": ("verdadeiro", P["relogio"]), "EXTRA": ("porta", str(PORTA_ESQUECIDA))}
    sal = secrets.token_hex(8)
    h = lambda *x: hashlib.scrypt(":".join(x).lower().encode(), salt=sal.encode(), n=1024, r=8, p=1).hex()
    gravar("/run/lab/gabarito.json", json.dumps({"sal": sal, "itens": {k: [h(k, c), h(k, e)] for k, (c, e) in certas.items()}}))

    u = pwd.getpwnam("servicos")
    os.setgroups([])
    lab = "/run/lab/pronto"
    gravar(lab + ".tmp", "")
    servicos = [ThreadingHTTPServer((SERVIDORES["portal"], 8080), Portal), ThreadingHTTPServer((SERVIDORES["arquivos"], 8081), Arquivos),
                Servidor((SERVIDORES["chaves"], 6390), Chaveiro), ThreadingHTTPServer((SERVIDORES["relogio"], 8123), relogio(versao))]
    os.rename(lab + ".tmp", lab)
    os.setgid(u.pw_gid)
    os.setuid(u.pw_uid)
    for s in servicos:
        threading.Thread(target=s.serve_forever, daemon=True).start()
    print("Laboratório pronto.", flush=True)
    esquecida()


if __name__ == "__main__":
    main()

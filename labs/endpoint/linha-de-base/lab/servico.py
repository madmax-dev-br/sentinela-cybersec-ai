#!/usr/bin/env python3
"""Gerenciador de serviços do laboratório, no papel do systemd.

Cada serviço é um arquivo em /etc/servicos. Uso:
  servico listar             mostra estado, conta e comando
  servico aplicar            relê os arquivos e reinicia o que mudou
  servico reiniciar NOME     reinicia um serviço
"""
import configparser
import glob
import os
import pwd
import signal
import socket
import subprocess
import sys
import time

configparser.ConfigParser.BOOLEAN_STATES = {"sim": True, "nao": False, "não": False}
PASTA, SOQUETE = "/etc/servicos", "/run/servicos/controle"


def ler():
    servicos = {}
    for arquivo in sorted(glob.glob(PASTA + "/*.ini")):
        c = configparser.ConfigParser(interpolation=None)
        c.read(arquivo)
        s = c["servico"]
        servicos[os.path.basename(arquivo)[:-4]] = (s.getboolean("ativo"), s["usuario"].strip(), s["comando"].strip())
    return servicos


class Gerente:
    def __init__(self):
        self.rodando = {}  # nome -> (processo, definição)

    def iniciar(self, nome, definicao):
        _, usuario, comando = definicao
        u = pwd.getpwnam(usuario)
        log = open(f"/run/servicos/{nome}.log", "ab")
        p = subprocess.Popen(comando.split(), cwd="/", stdin=subprocess.DEVNULL, stdout=log, stderr=log, start_new_session=True,
                             user=u.pw_uid, group=u.pw_gid, extra_groups=os.getgrouplist(usuario, u.pw_gid),
                             env={"PATH": "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin", "HOME": u.pw_dir, "PYTHONDONTWRITEBYTECODE": "1"})
        self.rodando[nome] = (p, definicao)

    def parar(self, nome):
        p, _ = self.rodando.pop(nome)
        if p.poll() is None:
            os.killpg(p.pid, signal.SIGTERM)
            try:
                p.wait(3)
            except subprocess.TimeoutExpired:
                os.killpg(p.pid, signal.SIGKILL)
                p.wait()

    def aplicar(self, forcar=None):
        novos = ler()
        for _, usuario, _ in novos.values():
            pwd.getpwnam(usuario)
        if forcar and forcar not in novos:
            raise KeyError(f"serviço desconhecido: {forcar}")
        for nome in list(self.rodando):
            if nome == forcar or not novos.get(nome, (False,))[0] or self.rodando[nome][1] != novos[nome]:
                self.parar(nome)
        for nome, d in novos.items():
            if d[0] and nome not in self.rodando:
                self.iniciar(nome, d)
        time.sleep(0.8)
        return self.listar()

    def listar(self):
        linhas = [f"{'SERVIÇO':<13} {'ESTADO':<10} {'CONTA':<9} COMANDO"]
        for nome, (ativo, usuario, comando) in ler().items():
            p = self.rodando.get(nome, (None,))[0]
            estado = "rodando" if p and p.poll() is None else "falhou" if ativo else "desligado"
            linhas.append(f"{nome:<13} {estado:<10} {usuario:<9} {comando}")
        return "\n".join(linhas)

    def servir(self):
        s = socket.socket(socket.AF_UNIX)
        if os.path.exists(SOQUETE):
            os.unlink(SOQUETE)
        s.bind(SOQUETE)
        os.chmod(SOQUETE, 0o600)
        s.listen()
        while True:
            c, _ = s.accept()
            with c:
                try:
                    acao, _, nome = c.recv(200).decode().partition(" ")
                    r = self.listar() if acao == "listar" else self.aplicar(nome or None)
                except Exception as e:
                    r = f"ERRO: {type(e).__name__}: {e}. Nada foi alterado."
                c.sendall(r.encode())


def pedir(texto):
    c = socket.socket(socket.AF_UNIX)
    c.settimeout(20)
    c.connect(SOQUETE)
    c.sendall(texto.encode())
    r = b""
    while parte := c.recv(4096):
        r += parte
    return r.decode()


if __name__ == "__main__":
    a = sys.argv[1:]
    if a in (["listar"], ["aplicar"]) or (len(a) == 2 and a[0] == "reiniciar"):
        try:
            r = pedir(" ".join(a))
        except PermissionError:
            sys.exit("Só o root controla os serviços.")
        print(r)
        sys.exit(r.startswith("ERRO"))
    sys.exit(__doc__)

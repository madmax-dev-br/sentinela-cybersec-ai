"""Funções usadas por todos os programas do FC-200."""
import base64
import configparser
import json
import os
import subprocess
import tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.environ["FC200_DADOS"]        # memória de dados: sobrevive à atualização
ENDERECO = os.environ["FC200_ENDERECO"]  # endereço do aparelho na rede da clínica


def config():
    c = configparser.ConfigParser()
    c.read(os.path.join(RAIZ, "etc", "config.ini"))
    return c


def fabrica():
    """O que a linha de produção gravou nesta unidade: serie, senha_etiqueta e chave_nuvem."""
    with open(os.path.join(DADOS, "fabrica.json")) as f:
        return json.load(f)


def ler(nome, padrao=""):
    try:
        with open(os.path.join(DADOS, nome)) as f:
            return f.read().strip()
    except FileNotFoundError:
        return padrao


def gravar(nome, conteudo):
    caminho = os.path.join(DADOS, nome)
    with open(caminho + ".novo", "wb") as f:
        f.write(conteudo)
        f.flush()
        os.fsync(f.fileno())
    os.replace(caminho + ".novo", caminho)


def versao():
    """Versão em uso, como texto. Exemplo: 1.4.0"""
    return ler("versao.txt") or config()["aparelho"]["versao"]


def confere(dados, assinatura, chave):
    """True se `assinatura` (base64) foi feita sobre `dados` pelo dono de `chave`.

    `chave` é o nome de um arquivo em chaves/, sem o .pub. Qualquer erro devolve False.
    """
    publica = os.path.join(DADOS, "chaves", chave + ".pub")
    try:
        with tempfile.NamedTemporaryFile() as d, tempfile.NamedTemporaryFile() as a:
            d.write(dados)
            d.flush()
            a.write(base64.b64decode(assinatura, validate=True))
            a.flush()
            r = subprocess.run(["openssl", "pkeyutl", "-verify", "-pubin", "-inkey", publica, "-rawin",
                                "-in", d.name, "-sigfile", a.name], capture_output=True, timeout=10)
            return r.returncode == 0
    except (ValueError, OSError, subprocess.SubprocessError):
        return False

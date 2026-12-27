"""Cria o repositório, as chaves e o histórico de uso. Roda uma vez, na construção da imagem."""
import json
import os
import secrets
import subprocess
from pathlib import Path

CASA = Path("/home/aluno")
LOJA = CASA / "loja"
SERVIDOR = Path("/srv/git/loja.git")
COFRE = Path("/srv/cofre")
hora = 0


def nova():
    return "aurora_live_" + secrets.token_hex(16)


def git(*args, pasta=LOJA, **env):
    subprocess.run(["git", "-C", str(pasta), *args], check=True, stdout=subprocess.DEVNULL, env={**os.environ, **env})


def commit(autor, mensagem, **arquivos):
    global hora
    hora += 1
    for nome, texto in arquivos.items():
        p = LOJA / nome.replace("__", "/").replace("_ponto_", ".")
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(texto)
    quando = f"2026-11-{2 + hora:02d}T10:{hora * 7 % 60:02d}:00-0300"
    email = f"{autor.lower()}@aurora.example"
    git("add", "-A")
    git("commit", "-q", "-m", mensagem, GIT_AUTHOR_NAME=autor, GIT_AUTHOR_EMAIL=email, GIT_COMMITTER_NAME=autor,
        GIT_COMMITTER_EMAIL=email, GIT_AUTHOR_DATE=quando, GIT_COMMITTER_DATE=quando)


vazada = nova()
chaves = {
    "k-101": {"nome": "fiscal", "chave": nova(), "ativa": True, "uso": ["2026-12-26 06:00 10.40.0.12 GET /pedidos"]},
    "k-102": {"nome": "loja-antiga", "chave": vazada, "ativa": True, "uso": [
        "2026-12-24 09:12 10.40.0.31 GET /pedidos", "2026-12-25 03:47 203.0.113.77 GET /pedidos",
        "2026-12-25 03:48 203.0.113.77 GET /pedidos", "2026-12-26 09:12 10.40.0.31 GET /pedidos"]},
    "k-103": {"nome": "estoque", "chave": nova(), "ativa": True, "uso": ["2026-12-26 07:30 10.40.0.44 GET /pedidos"]},
}

APP = '''"""Mostra os pedidos do dia. A chave vem da variável AURORA_CHAVE."""
import json
import urllib.request

import config


def pedidos():
    pedido = urllib.request.Request(config.ENDERECO + "/pedidos", headers={"Authorization": "Bearer " + config.CHAVE})
    with urllib.request.urlopen(pedido, timeout=5) as resposta:
        return json.load(resposta)


if __name__ == "__main__":
    for p in pedidos():
        print(p["numero"], p["total"])
'''
CONFIG = 'import os\n\nENDERECO = "http://127.0.0.1:8080"\nCHAVE = {}\nLIMITE = 50\n'

subprocess.run(["git", "config", "--system", "safe.directory", "*"], check=True)
subprocess.run(["git", "config", "--system", "init.defaultBranch", "main"], check=True)
subprocess.run(["git", "config", "--system", "advice.detachedHead", "false"], check=True)
SERVIDOR.parent.mkdir(parents=True)
subprocess.run(["git", "init", "-q", "--bare", str(SERVIDOR)], check=True)
LOJA.mkdir()
subprocess.run(["git", "init", "-q", str(LOJA)], check=True)

commit("Ana", "Primeira versão", README_ponto_md="# Loja Aurora\n\nMostra os pedidos do dia.\n", _ponto_gitignore="*.env\n__pycache__/\n".replace("__pycache__", "__pycache__"))
commit("Beto", "Consulta de pedidos", app_ponto_py=APP, config_ponto_py=CONFIG.format('os.environ.get("AURORA_CHAVE", "")'))
commit("Beto", "Corrige conexão em produção", config_ponto_py=CONFIG.format(f'"{vazada}"'))
commit("Ana", "Relatório semanal", relatorio_ponto_py='from app import pedidos\n\nprint(sum(p["total"] for p in pedidos()))\n')
git("tag", "v1.0")
git("checkout", "-q", "-b", "experimento")
commit("Caio", "Teste manual da API", scripts__teste_ponto_sh=f'#!/bin/bash\ncurl -H "Authorization: Bearer {vazada}" http://127.0.0.1:8080/pedidos\n')
git("checkout", "-q", "main")
commit("Beto", "Ajustes de configuração", config_ponto_py=CONFIG.format('os.environ["AURORA_CHAVE"]'))
commit("Ana", "Explica como rodar", README_ponto_md="# Loja Aurora\n\nMostra os pedidos do dia.\n\nA chave tem o formato `aurora_live_<sua-chave>` e fica em `~/.config/loja.env`.\n\n    set -a; . ~/.config/loja.env; set +a; python3 app.py\n")

git("push", "-q", str(SERVIDOR), "main", "experimento", "v1.0")
subprocess.run(["rm", "-rf", str(LOJA)], check=True)
subprocess.run(["git", "clone", "-q", str(SERVIDOR), str(LOJA)], check=True)
git("config", "user.name", "Aluno")
git("config", "user.email", "aluno@aurora.example")

env = CASA / ".config/loja.env"
env.parent.mkdir()
env.write_text(f"AURORA_CHAVE={vazada}\n")
env.chmod(0o600)
subprocess.run(["chown", "-R", "aluno:aluno", str(CASA), "/srv/git"], check=True)
CASA.chmod(0o755)

COFRE.mkdir()
(COFRE / "estado.json").write_text(json.dumps({"vazada": "k-102", "chaves": chaves, "ordem_certa": None}))
subprocess.run(["chown", "-R", "servico", str(COFRE)], check=True)
COFRE.chmod(0o700)

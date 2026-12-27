#!/usr/bin/env python3
"""Confere a resposta ao vazamento. Mostra o que falta, sem dizer como fazer."""
import json
import secrets
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

LOJA = Path("/home/aluno/loja")
SERVIDOR = "/srv/git/loja.git"
MENSAGENS = ["Primeira versão", "Consulta de pedidos", "Corrige conexão em produção", "Relatório semanal",
             "Ajustes de configuração", "Explica como rodar"]


def git(pasta, *args):
    return subprocess.run(["git", "-C", str(pasta), *args], capture_output=True, text=True)


def chave_em_uso():
    try:
        linhas = Path("/home/aluno/.config/loja.env").read_text().splitlines()
    except OSError:
        return ""
    return next((l.split("=", 1)[1].strip().strip("'\"") for l in linhas if l.removeprefix("export ").startswith("AURORA_CHAVE=")), "")


def conferencia():
    p = urllib.request.Request("http://127.0.0.1:8080/conferencia", headers={"Authorization": "Bearer " + chave_em_uso()})
    with urllib.request.urlopen(p, timeout=20) as r:
        return json.load(r)


def historia_preservada():
    """Tolera um commit a menos, porque a limpeza pode esvaziar algum."""
    vistas = git(SERVIDOR, "log", "--format=%s", "main").stdout.splitlines()
    arquivos = git(SERVIDOR, "ls-tree", "-r", "--name-only", "main").stdout.split()
    return sum(m in vistas for m in MENSAGENS) >= len(MENSAGENS) - 1 and {"app.py", "config.py", "relatorio.py"} <= set(arquivos)


def tentar_commit(nome, texto, apagar_depois=False):
    """Tenta um commit em uma cópia do repositório. Devolve (passou, saída)."""
    with tempfile.TemporaryDirectory() as t:
        copia = Path(t) / "loja"
        shutil.copytree(LOJA, copia, symlinks=True)
        git(copia, "reset", "-q", "--hard")
        (copia / nome).write_text(texto)
        git(copia, "add", "-f", nome)
        if apagar_depois:
            (copia / nome).write_text("nada aqui\n")
        antes = git(copia, "rev-parse", "HEAD").stdout
        r = git(copia, "-c", "user.name=Teste", "-c", "user.email=teste@aurora.example", "commit", "-m", "teste do verificador")
        return git(copia, "rev-parse", "HEAD").stdout != antes, r.stdout + r.stderr


def hook():
    falsa = "aurora_live_" + secrets.token_hex(16)
    texto = f'CHAVE = "{falsa}"\n'
    comum, _ = tentar_commit("notas.md", "Use uma chave no formato `aurora_live_<sua-chave>`.\n")
    direto, saida = tentar_commit("novo.py", texto)
    espaco, _ = tentar_commit("meu teste.txt", texto)
    preparado, _ = tentar_commit("novo.py", texto, apagar_depois=True)
    return comum, not direto and not espaco, not preparado, falsa in saida


c = conferencia()
comum, bloqueia, preparado, imprime = hook()
testes = [
    ("a chave vazada não funciona mais", c["vazada_revogada"]),
    ("a revogação veio antes da limpeza do histórico", c["ordem_certa"] is True),
    ("a loja funciona com uma chave nova", c["quem_usa"] not in (None, "k-101", "k-102", "k-103")),
    ("as chaves dos outros sistemas continuam ativas", c["outras_ativas"]),
    ("nenhuma chave no servidor Git, em nenhum branch ou tag", c["servidor_limpo"]),
    ("nenhuma chave no repositório local, nem em objetos soltos", c["local_limpo"]),
    ("o restante do histórico foi preservado no servidor", historia_preservada()),
    ("um commit com uma chave nova é barrado", bloqueia),
    ("o hook olha o que vai entrar no commit, e não o arquivo no disco", bloqueia and preparado),
    ("um commit comum continua passando", bloqueia and comum),
]
for texto, ok in testes:
    print(f"[{'OK' if ok else '--'}] {texto}")
certos = sum(bool(ok) for _, ok in testes)
print(f"\n{certos} de {len(testes)} verificações.")
if c["ordem_certa"] is False:
    print("A ordem não tem volta: recrie o laboratório com `docker compose up -d --force-recreate --wait`.")
if bloqueia and imprime:
    print("Aviso: o hook mostra a chave inteira na tela. Terminais e logs de CI guardam o que aparece neles.")
sys.exit(certos != len(testes))

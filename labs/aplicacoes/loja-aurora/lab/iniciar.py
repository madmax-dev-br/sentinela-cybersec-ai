"""Abre os vizinhos e mantém a loja no ar, reiniciando quando o código muda."""
import os
import subprocess
import sys
import time

import vizinhos

ARQUIVO = "/app/loja.py"
vizinhos.abrir()
loja, versao = None, None
while True:
    try:
        atual = os.stat(ARQUIVO).st_mtime_ns
    except FileNotFoundError:  # alguns editores trocam o arquivo ao salvar
        atual = versao
    if atual != versao:
        if loja:
            loja.terminate()
            loja.wait()
        loja = subprocess.Popen([sys.executable, ARQUIVO], env={**os.environ, "PYTHONPATH": "/lab"})
        versao = atual
    time.sleep(0.5)

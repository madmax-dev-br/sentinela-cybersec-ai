"""Simula o download da tabela de impostos no depósito interno, que exige uma chave."""
import hashlib
import json
import os
import sys

caminho = os.environ.get("DEPOSITO_ARQUIVO", "")
try:
    with open(caminho) as f:
        chave = f.read().strip()
except OSError:
    sys.exit(f"depósito: não consegui ler a chave em {caminho!r}")

if hashlib.sha256(chave.encode()).hexdigest() != "61e66e2c3e46f223d37f25dec8a924f99aa34ae48b2acddea67162f94a99a221":
    sys.exit("depósito: chave recusada")

with open("tabela.json", "w") as f:
    json.dump({"servico": 5, "produto": 18, "livro": 0}, f)
print("depósito: tabela gravada")

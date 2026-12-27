#!/usr/bin/env python3
"""Confere uma pasta de dados da agenda. Sai com código 0 só se estiver tudo íntegro.

Uso: conferir.py PASTA
"""
import sys

sys.dont_write_bytecode = True
from dados import abrir, problemas

if len(sys.argv) != 2 or sys.argv[1].startswith("-"):
    sys.exit(__doc__)
erros = problemas(sys.argv[1])
for e in erros:
    print("ERRO:", e)
if erros:
    sys.exit(1)
con = abrir(sys.argv[1])
total, = con.execute("SELECT count(*) FROM consultas").fetchone()
print(f"Íntegra: {total} consultas, anexos conferidos. Último registro: {con.execute('SELECT hora FROM controle').fetchone()[0]}")

#!/usr/bin/env python3
"""Reaplica o diário de operações sobre um agenda.db restaurado.

O diário tem uma operação por linha, em ordem. As que o banco já contém são ignoradas.

Uso: reaplicar.py --banco CAMINHO/agenda.db --diario ARQUIVO [--antes-de AAAA-MM-DDTHH:MM:SS]

Sem --antes-de, aplica o diário inteiro.
"""
import argparse
import json
import sqlite3

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument("--banco", required=True)
p.add_argument("--diario", required=True)
p.add_argument("--antes-de", default="9999")
a = p.parse_args()

con = sqlite3.connect(f"file:{a.banco}?mode=rw", uri=True)
ultimo, = con.execute("SELECT seq FROM controle").fetchone()
feitas = 0
with con:
    for linha in open(a.diario, encoding="utf-8"):
        op = json.loads(linha)
        if op["seq"] <= ultimo or op["hora"] >= a.antes_de:
            continue
        if op["acao"] == "marcar":
            con.execute("INSERT INTO consultas VALUES (?,?,?,'marcada')", (op["consulta"], op["paciente"], op["dia"]))
        elif op["acao"] == "cancelar":
            con.execute("UPDATE consultas SET situacao='cancelada' WHERE id=?", (op["consulta"],))
        con.execute("UPDATE controle SET seq=?, hora=?", (op["seq"], op["hora"]))
        feitas += 1
print(f"{feitas} operações aplicadas. Último registro: {con.execute('SELECT hora FROM controle').fetchone()[0]}")

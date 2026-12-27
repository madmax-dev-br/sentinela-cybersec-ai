#!/usr/bin/env python3
"""Painel de chaves da API: listar, uso, criar e revogar."""
import json
import sys
import urllib.error
import urllib.parse
import urllib.request

AJUDA = "uso: chaves listar | chaves uso <id> | chaves criar <nome> | chaves revogar <id>"


def pedir(metodo, caminho):
    try:
        with urllib.request.urlopen(urllib.request.Request("http://127.0.0.1:8080/" + caminho, method=metodo), timeout=5) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(json.load(e)["erro"])


a = sys.argv[1:]
if a == ["listar"]:
    for c in pedir("GET", "chaves"):
        print(f"{c['id']}  {c['nome']:<14} final {c['final']}  {'ativa' if c['ativa'] else 'REVOGADA'}")
elif len(a) == 2 and a[0] == "uso":
    print("\n".join(pedir("GET", f"chaves/{urllib.parse.quote(a[1], '')}/uso")))
elif len(a) == 2 and a[0] == "criar":
    c = pedir("POST", "chaves/" + urllib.parse.quote(a[1], ""))
    print(f"{c['id']}  {c['chave']}\nEsta é a única vez que a chave aparece inteira.")
elif len(a) == 2 and a[0] == "revogar":
    print(pedir("DELETE", "chaves/" + urllib.parse.quote(a[1], ""))["id"], "revogada")
else:
    sys.exit(AJUDA)

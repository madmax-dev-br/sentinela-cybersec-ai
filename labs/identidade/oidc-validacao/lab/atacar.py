#!/usr/bin/env python3
"""Tenta entrar no Portal RH com um token que deveria ser recusado."""
import json
import sys

import jwt

from casos import ATAQUES
from portal import entrar

if len(sys.argv) != 2 or sys.argv[1] not in ATAQUES:
    raise SystemExit("Uso: atacar.py <caso>\n" + "\n".join(f"  {k:16} {v[0]}" for k, v in ATAQUES.items()))
descricao, fabricar = ATAQUES[sys.argv[1]]
guardado = {}


def fabricar_e_guardar(nonce):
    guardado["t"] = fabricar(nonce)
    return guardado["t"]


resposta = entrar(fabricar_e_guardar)
print(descricao)
print("Cabeçalho:", json.dumps(jwt.get_unverified_header(guardado["t"])))
print("Claims:   ", json.dumps(jwt.decode(guardado["t"], options={"verify_signature": False}), ensure_ascii=False))
print("\nPortal:   ", json.dumps(resposta, ensure_ascii=False))

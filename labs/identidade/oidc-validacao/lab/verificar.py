#!/usr/bin/env python3
"""O login legítimo deve entrar; todos os outros devem ser recusados."""
import sys

from casos import ATAQUES, LEGITIMO
from portal import entrar

resultados = [(LEGITIMO[0], entrar(LEGITIMO[1])["entrou"])]
resultados += [("Recusa: " + nome, not entrar(token)["entrou"]) for nome, token in ATAQUES.values()]
for nome, ok in resultados:
    print(("OK     " if ok else "FALHOU ") + nome)
certos = sum(ok for _, ok in resultados)
print(f"\n{certos} de {len(resultados)} verificações passaram.")
sys.exit(certos != len(resultados))

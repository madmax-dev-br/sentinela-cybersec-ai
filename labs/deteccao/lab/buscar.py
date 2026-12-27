"""Procura um texto nos eventos de treino, sem dizer o que é ataque. Uso: buscar.py schtasks"""
import sys

import eventos

termo = " ".join(sys.argv[1:]).lower()
if not termo:
    sys.exit(__doc__)
vistos = {}
for e in eventos.treino():
    if termo in f"{e['Image']} {e['CommandLine']} {e['ParentImage']}".lower():
        chave = (e["ParentImage"], e["CommandLine"])
        vistos[chave] = vistos.get(chave, 0) + 1
for (pai, linha), n in sorted(vistos.items(), key=lambda v: v[1]):
    print(f"{n:4}x  pai:   {pai}\n       linha: {linha}")
print(f"\n{sum(vistos.values())} eventos, {len(vistos)} combinações, da mais rara para a mais comum.")

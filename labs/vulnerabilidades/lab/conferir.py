"""Confere as respostas. O gabarito guarda só hashes, e as provas mudam a cada vez que o laboratório liga."""
import hashlib
import json
import sys

CLASSES = ("verdadeiro", "falso", "mitigado")
g = json.load(open("/run/lab/gabarito.json"))
dadas = {}
for linha in open(sys.argv[1] if len(sys.argv) > 1 else "/respostas/respostas.txt", encoding="utf-8"):
    p = linha.split("#")[0].split()
    if p:
        dadas[p[0].upper()] = p[1:]


def igual(campo, valor, esperado):
    return hashlib.scrypt(f"{campo}:{valor}".lower().encode(), salt=g["sal"].encode(), n=1024, r=8, p=1).hex() == esperado


pontos = total = 0
for item, (classe, evidencia) in g["itens"].items():
    v = dadas.get(item, [])
    if item == "EXTRA":
        certo = [bool(v) and igual(item, v[-1], evidencia)]
        nomes = ["porta"]
        v = v[-1:]
    else:
        c, e = (v + ["", ""])[:2]
        if c and c.lower() not in CLASSES:
            print(f"     {item}: a classe precisa ser uma destas: {', '.join(CLASSES)}")
        certo = [igual(item, c, classe), igual(item, e, evidencia)]
        nomes = ["classe", "evidência"]
    pontos += sum(certo)
    total += len(certo)
    print(f"[{'OK' if all(certo) else '--'}] {item:<5} " + ", ".join(f"{n}: {'certa' if ok else 'ainda não'}" for n, ok in zip(nomes, certo)))
print(f"\n{pontos} de {total} pontos.")
sys.exit(pontos != total)

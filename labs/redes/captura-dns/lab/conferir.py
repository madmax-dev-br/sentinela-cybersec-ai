"""Confere as respostas. O gabarito guarda só os hashes."""
import hashlib
import json
import sys

gabarito = json.load(open("/lab/gabarito.json"))
dadas = dict(a.split("=", 1) for a in sys.argv[1:] if "=" in a)
certas = 0
for campo, esperado in gabarito.items():
    v = dadas.get(campo, "").strip().lower().rstrip(".")
    ok = hashlib.sha256(f"{campo}:{v}".encode()).hexdigest() == esperado
    certas += ok
    print(f"[{'OK' if ok else '--'}] {campo}: {v or '(sem resposta)'}")
print(f"\n{certas} de {len(gabarito)} respostas certas.")
sys.exit(certas != len(gabarito))

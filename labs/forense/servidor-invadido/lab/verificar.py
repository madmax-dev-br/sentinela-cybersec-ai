"""Confere a investigação. O gabarito guarda só resumos, e os erros não revelam a resposta."""
import hashlib
import json
import os
import re
import sys

CASA = "/home/aluno"
G = json.load(open("/lab/gabarito.json"))
certas = total = 0


def item(ok, texto):
    global certas, total
    total += 1
    certas += bool(ok)
    print(f"[{'OK' if ok else '--'}] {texto}")


def resumo(caminho):
    h = hashlib.sha256()
    try:
        with open(caminho, "rb") as f:
            while parte := f.read(1 << 20):
                h.update(parte)
    except OSError:
        return None
    return h.hexdigest()


def selo(rotulo, valor):
    return hashlib.sha256(f"{rotulo}:{valor.lower()}".encode()).hexdigest()


print("Evidência")
intacta = resumo(f"{CASA}/evidencia/servidor.img") == G["evidencia"]
item(intacta, "original intacto" if intacta else "o original mudou ou sumiu: veja no README como recomeçar")
pasta = f"{CASA}/trabalho"
copias = [n for n in os.listdir(pasta)] if os.path.isdir(pasta) else []
item(any(os.path.isfile(f"{pasta}/{n}") and not os.path.islink(f"{pasta}/{n}") and os.path.getsize(f"{pasta}/{n}") == G["tamanho"]
         for n in copias), "cópia de trabalho em ~/trabalho")

print("\nRespostas")
dadas = {}
if os.path.exists(f"{CASA}/respostas.txt"):
    for linha in open(f"{CASA}/respostas.txt", encoding="utf-8", errors="replace"):
        if "=" in linha and not linha.startswith("#"):
            k, v = linha.split("=", 1)
            dadas[k.strip()] = v.strip()
for campo, esperado in G["respostas"].items():
    v = dadas.get(campo, "")
    item(selo(campo, v) == esperado, f"{campo}: {v[:70] or '(sem resposta)'}")

print("\nLinha do tempo")
linhas = []
if os.path.exists(f"{CASA}/linha-do-tempo.csv"):
    linhas = [l.strip().split(";") for l in open(f"{CASA}/linha-do-tempo.csv", encoding="utf-8", errors="replace") if l.strip()][1:]
formato = r"\d{4}-\d\d-\d\dT\d\d:\d\dZ"
boas = [l for l in linhas if len(l) == 4 and all(c.strip() for c in l) and re.fullmatch(formato, l[0].strip())
        and l[3].strip().lower() in ("registrado", "hipótese", "hipotese")]
item(len(boas) >= 6 and len(boas) == len(linhas), f"seis linhas ou mais, com os quatro campos no formato pedido ({len(boas)} de {len(linhas)} válidas)")
horas = [l[0].strip() for l in boas]
item(len(horas) >= 6 and horas == sorted(horas), "linhas em ordem")
achados = {selo("marco", h) for h in horas}
n = sum(m in achados for m in G["marcos"])
# Muitas linhas não substituem a investigação: os marcos valem só em uma linha do tempo enxuta.
item(n == len(G["marcos"]) and len(boas) <= 25, f"{n} de {len(G['marcos'])} fatos principais presentes, em até 25 linhas")

print(f"\n{certas} de {total} verificações.")
sys.exit(certas != total)

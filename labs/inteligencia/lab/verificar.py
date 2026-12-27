"""Mede a triagem, a validade e a detecção. Não aponta qual indicador está errado."""
import hashlib, json, sys
from datetime import date
from base import HOJE, OPERADORES, bate, decisoes, eventos, indicadores, regra_bate

h = lambda s: hashlib.sha256(("evento-17b-" + s).encode()).hexdigest()
gab = json.load(open("/lab/gabarito.json"))
inds, evs = indicadores(), eventos()
maus = set(gab["maus"])

try:
    dec = decisoes()
    regra = json.load(open("/trabalho/comportamento.json", encoding="utf-8"))
    for c in regra["condicoes"]:
        if c["op"] not in OPERADORES:
            raise ValueError(f"operador desconhecido em comportamento.json: {c['op']}")
        c["campo"], c["valor"]
except (OSError, ValueError, KeyError, TypeError, AttributeError) as erro:
    sys.exit(f"Não consegui ler o seu trabalho: {type(erro).__name__}: {erro}")

faltam = [n for n in inds if dec.get(n, {}).get("decisao") not in ("detectar", "descartar")]
if faltam:
    print("Sem decisão válida (use detectar ou descartar):", ", ".join(faltam))

certas = motivos = validades = 0
ativos = {}
for n, i in inds.items():
    d, g = dec.get(n, {}), gab["triagem"][n]
    acertou = h(f"{n}:{d.get('decisao')}") == g["decisao"]
    certas += acertou
    if d.get("decisao") == "descartar" and acertou:
        motivos += h(f"{n}:{d.get('motivo')}") in g["motivos"]
    if d.get("decisao") == "detectar":
        try:
            ate = date.fromisoformat(d.get("valido_ate", ""))
        except ValueError:
            ate = None
        ativos[n] = ate
        validades += bool(acertou and ate and i["teto"] and HOJE < ate <= i["teto"])
n_bons = sum(not g["motivos"] for g in gab["triagem"].values())
n_ruins = len(inds) - n_bons

# Sem data, o indicador fica ligado: é o que acontece quando ninguém define a validade.
por_ind = [e for e in evs if any(bate(inds[n], e) and (ate is None or date.fromisoformat(e["hora"][:10]) <= ate) for n, ate in ativos.items())]
por_regra = [e for e in evs if regra_bate(regra, e)]
mau = lambda e: h(e["id"]) in maus
atacadas = {e["maquina"] for e in evs if mau(e)}


def resumo(rotulo, lista):
    certos = [e for e in lista if mau(e)]
    falsos = [e for e in lista if not mau(e)]
    print(f"  {rotulo:<16} {len(certos):>4} do ataque, em {len({e['maquina'] for e in certos})} máquinas | {len(falsos):>4} falsos positivos, em {len({e['maquina'] for e in falsos})} máquinas")
    return {e["maquina"] for e in certos}, len(falsos)


print("Detecção nos eventos de 10 a 19/12")
maq_i, falso_i = resumo("indicadores", por_ind)
maq_r, falso_r = resumo("comportamento", por_regra)
vistas = maq_i | maq_r
print()
itens = [
    ("decisões", certas, len(inds)),
    ("motivos de descarte", motivos, n_ruins),
    ("validades", validades, n_bons),
    ("máquinas atacadas encontradas", len(vistas), len(atacadas)),
    ("ataques vistos pelo comportamento", len(maq_r), len({e["maquina"] for e in evs if mau(e) and e["tipo"] == "processo"})),
]
ok = True
for rotulo, tem, total in itens:
    ok &= tem == total
    print(f"[{'OK' if tem == total else '--'}] {rotulo}: {tem} de {total}")
for rotulo, falsos in (("indicadores sem falso positivo", falso_i), ("comportamento sem falso positivo", falso_r)):
    ok &= falsos == 0
    print(f"[{'OK' if falsos == 0 else '--'}] {rotulo}" + (f": {falsos} eventos de rotina" if falsos else ""))
print("\nCompleto. A lista pode ir para produção, com data para sair." if ok else "\nAinda não. Veja as linhas marcadas com --.")
sys.exit(not ok)

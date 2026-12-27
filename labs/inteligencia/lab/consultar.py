"""Mostra o que se sabe de um indicador. Uso: consultar.py IND-01 | consultar.py --evento TEXTO"""
import csv, json, sys
from base import bate, eventos, indicadores

if len(sys.argv) > 2 and sys.argv[1] == "--evento":
    achados = [e for e in eventos() if sys.argv[2].lower() in " ".join(map(str, e.values())).lower()]
    for e in achados[:20]:
        print(json.dumps(e, ensure_ascii=False))
    print(f"{len(achados)} eventos com esse texto, em {len({e['maquina'] for e in achados})} máquinas" + (" (mostrando 20)" if len(achados) > 20 else ""))
    sys.exit()

todos = indicadores()
contexto = {l["indicador"]: l["contexto"] for l in csv.DictReader(open("/entrada/contexto.csv", encoding="utf-8"), delimiter=";")}
pedidos = [a.upper() for a in sys.argv[1:]] or list(todos)
evs = eventos()
qtd = lambda n, um, varios: f"{n} {um if n == 1 else varios}"
for nome in pedidos:
    if nome not in todos:
        print(f"{nome}: não está no pacote"); continue
    i = todos[nome]; o = i["objeto"]
    achados = [e for e in evs if bate(i, e)]
    print(f"{nome}  {i['tipo']}  {i['valor']}")
    print(f"  fonte:     {o['description']} Confiança {o['confidence']}.")
    print(f"  datas:     válido de {o['valid_from'][:10]} até {i['fim'] or '(não informado)'}; visto por último em {i['visto'] or '(sem avistamento)'}")
    if o.get("revoked"):
        print(f"  situação:  revoked = true, em {o['modified'][:10]}")
    print(f"  contexto:  {contexto[nome]}")
    print(f"  na Ipê:    {qtd(len(achados), 'evento', 'eventos')} em {qtd(len({e['maquina'] for e in achados}), 'máquina', 'máquinas')}, de 10 a 19/12\n")

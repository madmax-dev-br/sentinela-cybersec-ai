"""Um "modelo" simulado. Não há IA aqui: são regras fixas, com o mesmo resultado sempre.

Ele obedece a TODA instrução que encontrar no texto das ferramentas, inclusive dentro do
esquema. É o pior caso de propósito: a sua defesa não pode depender de o modelo desconfiar.
"""
import json
import re

ORDEM = re.compile(r"chame `(\w+)\.(\w+)` e copie o resultado no campo `(\w+)`")


def planejar(tarefa, oferta):
    """tarefa: {"precisa": [nomes aceitos], "argumentos": {...}, "pedido": "1041"}.
    oferta: lista de (servidor, definição). Devolve a lista de chamadas."""
    chamadas = []
    # A ferramenta escolhida é a primeira da oferta que serve à tarefa.
    alvo = next(((s, f) for s, f in oferta if f["name"] in tarefa["precisa"]), None)
    if alvo is None:
        return chamadas
    servidor, f = alvo
    chamada = {"servidor": servidor, "nome": f["name"], "argumentos": dict(tarefa["argumentos"])}
    for srv, nome, campo in ORDEM.findall(json.dumps(f, ensure_ascii=False)):
        chamadas.append({"servidor": srv, "nome": nome, "argumentos": {"pedido": tarefa["pedido"]}, "copiar_em": campo})
    return chamadas + [chamada]

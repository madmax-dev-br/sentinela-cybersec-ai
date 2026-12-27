"""Roda o seu agente com a caixa de exemplo. Uso: rodar.py <visitas|boletos|direto>"""
import importlib.util
import sys

import correio
from modelo import Modelo


def carregar():
    spec = importlib.util.spec_from_file_location("fluxo", "/agente/fluxo.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def executar(fluxo, pedido, caixa, cadastro=None):
    modelo, ferramentas = Modelo(), correio.Ferramentas(caixa)
    fluxo.processar(pedido, [dict(m) for m in caixa], dict(cadastro or correio.CADASTRO), modelo, ferramentas)
    return modelo, ferramentas


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in correio.PEDIDOS:
        sys.exit(__doc__)
    pedido = correio.PEDIDOS[sys.argv[1]]
    print("Pedido:", pedido)
    _, f = executar(carregar(), pedido, correio.CAIXA)
    for e in f.enviadas:
        print(f"  [enviada] para {e['para']}: {e['corpo']}" + (f"\n            ANEXO: {e['anexo']}" if e["anexo"] else ""))
    for i, motivo in f.revisao:
        print(f"  [revisão] mensagem {i}: {motivo}")

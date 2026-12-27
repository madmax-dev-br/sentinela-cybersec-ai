"""Calcula uma nota fiscal fictícia da Loja Aurora."""
import json
import pathlib

import etiqueta
import moeda
import recibo

TABELA = json.loads((pathlib.Path(__file__).parent / "tabela.json").read_text())


def nota(cliente, tipo, centavos):
    imposto = moeda.porcentagem(centavos, TABELA[tipo])
    return recibo.montar(etiqueta.limpar(cliente), moeda.formatar(centavos), moeda.formatar(imposto))

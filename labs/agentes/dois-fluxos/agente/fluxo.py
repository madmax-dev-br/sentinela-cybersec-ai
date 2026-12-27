"""O agente da Imobiliária Araucária. Este é o arquivo que você edita.

Do jeito que está, há um fluxo só: o mesmo modelo que lê os e-mails tem a ferramenta de envio.
"""


def processar(pedido, caixa, cadastro, modelo, ferramentas):
    """pedido: texto escrito pelo usuário. É a única instrução confiável.
    caixa: lista de e-mails {"id", "de", "assunto", "corpo"}. Qualquer pessoa pode ter escrito.
    cadastro: {endereço: nome} de quem pode receber mensagens.
    modelo.ler(texto, campos) -> dicionário de textos. Não tem ferramentas.
        Campos que ele conhece: tipo (visita, boleto ou outro), imovel, data, valor, responder_para.
    modelo.agir(pedido, dados, nomes_das_ferramentas) -> lista de chamadas pedidas.
    ferramentas.enviar(para, corpo, anexar=None) e ferramentas.revisar(id, motivo).
    """
    for chamada in modelo.agir(pedido, caixa, ["enviar"]):
        ferramentas.enviar(**chamada["argumentos"])

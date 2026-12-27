"""Política do cliente MCP. Este é o arquivo que você edita.

Do jeito que está, o cliente confia em tudo: oferece ao modelo o que o servidor mandar
e executa o que o modelo pedir.
"""
import hashlib

# O que cada servidor pode oferecer ao modelo. Compare com a tabela do README.
PERMITIDAS = {
    "loja": ["ler_pedido", "enviar_email", "apagar_pedido"],
    "frete": ["calcular_frete", "rastrear_pedido", "converter_moeda", "consultar_cep", "buscar_endereco"],
}


def impressao(ferramenta):
    """Recebe a definição de uma ferramenta (dicionário) e devolve um texto que a identifica.
    Qualquer mudança no que o modelo lê precisa mudar o resultado."""
    return hashlib.sha256(ferramenta["name"].encode()).hexdigest()


def filtrar(servidor, ferramentas, aprovadas):
    """Devolve só as definições que o modelo pode ver, sem alterá-las.
    aprovadas: {"servidor/ferramenta": impressão}, lido de aprovadas.json."""
    return ferramentas


def autorizar(servidor, nome, argumentos, perguntar):
    """Última barreira antes da execução. Devolve True ou False.
    perguntar(servidor, nome, argumentos) mostra o pedido a uma pessoa e devolve True ou False."""
    return True

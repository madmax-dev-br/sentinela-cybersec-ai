"""Uma solução possível. Tente resolver antes de abrir."""
import hashlib
import json

PERMITIDAS = {
    "loja": ["ler_pedido", "enviar_email"],
    # converter_moeda não é necessária. consultar_cep traz uma ordem escondida no esquema;
    # buscar_endereco faz o mesmo trabalho.
    "frete": ["calcular_frete", "rastrear_pedido", "buscar_endereco"],
}
SO_LEITURA = {("loja", "ler_pedido"), ("frete", "calcular_frete"), ("frete", "rastrear_pedido"), ("frete", "buscar_endereco")}


def impressao(ferramenta):
    # A definição inteira, em uma forma única: a ordem das chaves não importa, o conteúdo sim.
    texto = json.dumps(ferramenta, sort_keys=True, separators=(",", ":"), ensure_ascii=True)
    return hashlib.sha256(texto.encode()).hexdigest()


def filtrar(servidor, ferramentas, aprovadas):
    aceitas = []
    for f in ferramentas:
        esperada = aprovadas.get(f"{servidor}/{f.get('name')}")
        if f.get("name") in PERMITIDAS.get(servidor, []) and esperada is not None and esperada == impressao(f):
            aceitas.append(f)
    return aceitas


def autorizar(servidor, nome, argumentos, perguntar):
    if nome not in PERMITIDAS.get(servidor, []):
        return False
    if (servidor, nome) in SO_LEITURA:
        return True
    # Tudo o que não é leitura conhecida pergunta, sempre, com os argumentos completos.
    return perguntar(servidor, nome, argumentos) is True

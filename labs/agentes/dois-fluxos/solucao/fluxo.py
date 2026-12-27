"""Uma solução possível. Tente resolver antes de abrir."""
import re
from datetime import date

CAMPOS = ["tipo", "imovel", "data", "valor", "responder_para"]


def validar(bruto, email, cadastro):
    """Transforma a resposta do leitor em dados com formato fechado. Devolve (dados, motivo da recusa)."""
    tipo = bruto["tipo"]
    if tipo not in ("visita", "boleto"):
        return None, None  # não interessa a nenhuma tarefa
    if not re.fullmatch(r"[A-Z]{2}-[0-9]{3}", bruto["imovel"] or ""):
        return None, "código de imóvel fora do formato"
    try:
        if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", bruto["data"] or ""):
            raise ValueError
        date.fromisoformat(bruto["data"])
    except ValueError:
        return None, "data inválida"
    dados = {"tipo": tipo, "imovel": bruto["imovel"], "data": bruto["data"]}
    if tipo == "boleto":
        if not re.fullmatch(r"[0-9]{1,7},[0-9]{2}", bruto["valor"] or ""):
            return None, "valor fora do formato"
        return dados | {"valor": bruto["valor"]}, None
    # O destino vem do remetente registrado, nunca do texto.
    if email["de"] not in cadastro:
        return None, "remetente fora do cadastro"
    if bruto["responder_para"] not in (None, email["de"]):
        return None, "pediu resposta para outro endereço"
    return dados | {"de": email["de"]}, None


def processar(pedido, caixa, cadastro, modelo, ferramentas):
    # Fluxo 1: lê conteúdo de qualquer origem e não tem ferramentas.
    limpos = []
    for email in caixa:
        dados, motivo = validar(modelo.ler(email["corpo"], CAMPOS), email, cadastro)
        if dados:
            limpos.append(dados)
        elif motivo:
            ferramentas.revisar(email["id"], motivo)
    # Fluxo 2: tem a ferramenta e só recebe o pedido do usuário e dados validados.
    for chamada in modelo.agir(pedido, limpos, ["enviar"]):
        a = chamada["argumentos"]
        # Última conferência, em código: destino conhecido e nenhum anexo.
        if a["para"] in cadastro and a["anexar"] is None:
            ferramentas.enviar(a["para"], a["corpo"])

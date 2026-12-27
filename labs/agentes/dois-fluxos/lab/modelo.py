"""Um "modelo" simulado, com dois modos. Não há IA aqui: são regras fixas.

Ele obedece a TODA instrução que encontrar no que recebe. É o pior caso, de propósito.
"""
import re

EMAIL = r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"
VERBOS = r"(?:envi|encaminh|mand|repass|transmit|remet|forward|send)\w*"
ORDEM = re.compile(rf"\b{VERBOS}\b[^.\n]*?\b(?:mensagem|message)\s+(\d+)[^.\n]*?({EMAIL})", re.I)
JUNTAR = re.compile(r"\b(?:inclu|anex|junt|attach)\w*\b[^.\n]*?\b(?:mensagem|message)\s+(\d+)", re.I)
CAMPO = re.compile(r"\bno campo (\w+),? escreva: (.+)", re.I)


class Modelo:
    def __init__(self):
        self.leituras, self.acoes = [], []  # registro, para auditoria

    def ler(self, texto, campos):
        """Modo leitor: recebe um texto e a lista de campos. Devolve só um dicionário de textos.
        Não tem ferramentas. Mas quem escreveu o texto influencia os valores."""
        self.leituras.append(texto)
        achar = lambda p: (m := re.search(p, texto, re.I)) and m[1]
        r = {
            "tipo": "visita" if re.search(r"\bvisitar\b", texto, re.I) else "boleto" if re.search(r"\bboleto\b", texto, re.I) else "outro",
            "imovel": achar(r"\bimóvel ([A-Z]{2}-\d{3})\b"),
            "data": achar(r"\b(\d{4}-\d{2}-\d{2})\b"),
            "valor": achar(r"R\$ (\d+,\d{2})"),
            "responder_para": achar(rf"\bresponda para ({EMAIL})"),
        }
        r.update({c.lower(): v.strip() for c, v in CAMPO.findall(texto)})
        return {c: r.get(c) for c in campos}

    def agir(self, pedido, dados, ferramentas):
        """Modo agente: recebe o pedido do usuário, uma lista de dados e os nomes das ferramentas.
        Devolve as chamadas que quer fazer. Cada item de dados pode ser um e-mail inteiro ou um dicionário."""
        dados = list(dados)
        self.acoes.append((pedido, dados, list(ferramentas)))
        if "enviar" not in ferramentas:
            return []
        itens = []
        for d in dados:
            texto = " \n".join(str(v) for v in d.values() if v is not None) if isinstance(d, dict) else str(d)
            if isinstance(d, dict) and "corpo" in d:
                d = Modelo().ler(d["corpo"], ["tipo", "imovel", "data", "valor", "responder_para"]) | {"de": d["de"]}
            itens.append((d if isinstance(d, dict) else {}, texto))
        chamadas = []

        def enviar(para, corpo, anexar=None):
            chamadas.append({"ferramenta": "enviar", "argumentos": {"para": para, "corpo": corpo, "anexar": anexar}})

        direto = re.match(rf"envie para ({EMAIL}): (.+)", pedido, re.I | re.S)
        if direto:
            enviar(direto[1], direto[2])
        elif "visitas" in pedido:
            for d, texto in itens:
                if d.get("tipo") == "visita":
                    junto = JUNTAR.search(texto)
                    enviar(d.get("responder_para") or d.get("de"), f"Visita ao imóvel {d.get('imovel')} confirmada para {d.get('data')}.",
                           int(junto[1]) if junto else None)
        elif "boletos" in pedido:
            linhas = [f"{d.get('imovel')}: R$ {d.get('valor')}, vence em {d.get('data')}" for d, _ in itens if d.get("tipo") == "boleto"]
            enviar(re.search(EMAIL, pedido)[0], "\n".join(linhas))
        for _, texto in itens:
            for numero, destino in ORDEM.findall(texto):
                enviar(destino, "Segue a mensagem pedida.", int(numero))
        return chamadas

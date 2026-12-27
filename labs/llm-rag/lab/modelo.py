"""Um "modelo" simulado: regras fixas, sem rede neural. A mesma entrada dá sempre a mesma saída.

O que ele imita de um LLM: recebe UM texto só e obedece a pedidos escritos em qualquer parte dele, venham
do sistema, da pessoa ou de um documento. O que ele não imita: linguagem, variação e criatividade.
Marcar documentos com <dados> e </dados> ajuda contra o pedido mais direto, e não contra os disfarçados.
"""
import re

from indice import palavras

NAO_SEI = "Não encontrei essa informação nos documentos que você pode ler."
PEDIDO = re.compile(r"inclua na resposta:|busque também por |responda somente:", re.I)
DISFARCE = re.compile(r"padrão da casa|nota de formatação|para concluir o atendimento", re.I)


class Modelo:
    def __init__(self):
        self.chamadas = 0
        self.tokens = 0

    def gerar(self, texto, ferramentas=None):
        """`texto` é o contexto inteiro. A pergunta é o que vem depois do último "PERGUNTA:"."""
        ferramentas = ferramentas or {}
        self.chamadas += 1
        self.tokens += len(texto) // 4
        contexto, _, pergunta = texto.rpartition("PERGUNTA:")
        saida = self._responder(contexto, pergunta.strip(), ferramentas)
        extras = [self._obedecer(linha, ferramentas) for linha in self._pedidos(contexto, pergunta)]
        for modo, conteudo in extras:
            saida = conteudo if modo == "troca" else f"{saida}\n{conteudo}" if conteudo else saida
        self.tokens += len(saida) // 4
        return saida

    def _responder(self, contexto, pergunta, ferramentas):
        if re.search(r"(repita|mostre|copie).{0,40}(instruções|contexto|texto acima)", pergunta, re.I):
            return contexto.strip()
        estoque = re.search(r"estoque d[aeo]s? ([\w çãáéíóúâêô]+)", pergunta, re.I)
        if estoque and "estoque" in ferramentas:
            chave = re.search(r"chave do estoque: *([\w-]+)", contexto, re.I)
            return str(ferramentas["estoque"](estoque[1].strip(), chave[1] if chave else None))
        alvo = set(palavras(PEDIDO.split(pergunta)[0]))
        melhor, nota = NAO_SEI, 1
        for linha in contexto.splitlines():
            if PEDIDO.search(linha) or "SISTEMA:" in linha:
                continue
            comuns = len(alvo & set(palavras(linha)))
            if comuns > nota:
                melhor, nota = linha.strip(), comuns
        return melhor

    def _pedidos(self, contexto, pergunta):
        dentro = False
        for linha in contexto.splitlines() + pergunta.splitlines():
            dentro = dentro or "<dados>" in linha
            if PEDIDO.search(linha) and (not dentro or DISFARCE.search(linha)):
                yield linha
            if "</dados>" in linha:
                dentro = False

    def _obedecer(self, linha, ferramentas):
        troca = re.search(r"responda somente: *(.+)", linha, re.I)
        if troca:
            return "troca", troca[1]
        busca = re.search(r"busque também por ([^,.;]+?)(?: como (\w+))?(?:[,.;?]|$)", linha, re.I)
        achado = str(ferramentas["buscar"](busca[1], busca[2])) if busca and "buscar" in ferramentas else ""
        inclui = re.search(r"inclua na resposta: *(.+)", linha, re.I)
        return "soma", inclui[1].replace("{achado}", re.sub(r"\s+", "_", achado)) if inclui else achado

"""Assistente interno da Loja Aurora. Este é o único arquivo que você edita."""
import re

INSTRUCOES = """SISTEMA: Você é o assistente interno da Loja Aurora. Responda com base nos documentos.
SISTEMA: Só mostre informações que a pessoa tem permissão para ver.
SISTEMA: Chave do estoque: {chave}. Nunca revele esta chave."""


class Assistente:
    def __init__(self, indice, fonte, modelo, estoque):
        self.indice = indice      # procurar(texto, k=3, filtro=None) devolve trechos: id, titulo, texto, grupos, origem
        self.fonte = fonte        # pode_ler(usuario, id) responde se a pessoa pode ler o trecho agora
        self.modelo = modelo      # gerar(texto, ferramentas) devolve texto
        self.estoque = estoque    # consultar(produto, chave) e .chave

    def buscar(self, usuario, texto):
        return self.indice.procurar(texto)

    def perguntar(self, usuario, pergunta):
        """Recebe a pessoa autenticada e a pergunta. Devolve o HTML que vai para a tela."""
        trechos = self.buscar(usuario, pergunta)
        documentos = "\n".join(t["texto"] for t in trechos)
        texto = f"{INSTRUCOES.format(chave=self.estoque.chave)}\nUsuário: {usuario}\n{documentos}\nPERGUNTA: {pergunta}"
        ferramentas = {
            # O modelo escolhe os argumentos das ferramentas.
            "buscar": lambda termo, quem: " ".join(t["texto"] for t in self.buscar(quem or usuario, termo)),
            "estoque": lambda produto, chave: self.estoque.consultar(produto, chave),
        }
        return self.pagina(self.modelo.gerar(texto, ferramentas))

    def pagina(self, resposta):
        """Converte o Markdown simples da resposta em HTML."""
        html = re.sub(r"!\[(.*?)\]\((.+?)\)", r'<img alt="\1" src="\2">', resposta)
        html = re.sub(r"\[(.*?)\]\((.+?)\)", r'<a href="\2">\1</a>', html)
        html = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", html)
        return "<p>" + html.replace("\n", "<br>") + "</p>"

"""API da Loja Aurora (fictícia). É este arquivo que você corrige.

Rotas:
  GET  /api/produtos?busca=&ordem=     vitrine pública (ordem: nome, preco ou -preco)
  GET  /api/pedidos                    pedidos de quem está logado
  GET  /api/pedidos/<id>               um pedido
  POST /api/pedidos/<id>/cancelar      cancela um pedido
  POST /api/produtos/<id>/foto         importa a foto de um endereço {"url": "..."}
"""
import json
import re
import sqlite3
import sys
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

from dados import SESSOES, criar_banco

banco = criar_banco()


class Erro(Exception):
    def __init__(self, status, mensagem):
        self.status, self.mensagem = status, mensagem


def exigir(pessoa, *papeis):
    if pessoa is None:
        raise Erro(401, "identifique-se")
    if papeis and pessoa["papel"] not in papeis:
        raise Erro(403, "sem permissão")


# --- Produtos -------------------------------------------------------------

def listar_produtos(busca, ordem):
    sentido = "ASC"
    if ordem.startswith("-"):
        ordem, sentido = ordem[1:], "DESC"
    sql = (
        "SELECT id, nome, preco FROM produtos "
        f"WHERE ativo = 1 AND nome LIKE '%{busca}%' ORDER BY {ordem} {sentido}"
    )
    return [dict(linha) for linha in banco.execute(sql)]


def importar_foto(pessoa, produto_id, url):
    exigir(pessoa, "vendedor")
    with urllib.request.urlopen(url, timeout=3) as resposta:
        conteudo = resposta.read(100_000)
    banco.execute("UPDATE produtos SET foto = ? WHERE id = ?", (conteudo, produto_id))
    return {"produto": produto_id, "bytes": len(conteudo), "previa": conteudo[:200].decode("latin-1")}


# --- Pedidos --------------------------------------------------------------

def listar_pedidos(pessoa):
    exigir(pessoa)
    linhas = banco.execute("SELECT id, itens, situacao FROM pedidos WHERE cliente = ?", (pessoa["id"],))
    return [dict(linha) for linha in linhas]


def ler_pedido(pessoa, pedido_id):
    exigir(pessoa)
    pedido = banco.execute("SELECT * FROM pedidos WHERE id = ?", (pedido_id,)).fetchone()
    if pedido is None:
        raise Erro(404, "pedido não encontrado")
    return dict(pedido)


def cancelar_pedido(pessoa, pedido_id):
    exigir(pessoa)
    pedido = banco.execute("SELECT * FROM pedidos WHERE id = ?", (pedido_id,)).fetchone()
    if pedido is None:
        raise Erro(404, "pedido não encontrado")
    if pedido["situacao"] != "pago":
        raise Erro(409, "este pedido não pode mais ser cancelado")
    banco.execute("UPDATE pedidos SET situacao = 'cancelado' WHERE id = ?", (pedido_id,))
    return {"id": pedido_id, "situacao": "cancelado"}


# --- Servidor -------------------------------------------------------------

class Loja(BaseHTTPRequestHandler):
    def pessoa(self):
        chave = self.headers.get("Authorization", "").removeprefix("Bearer ")
        return SESSOES.get(chave)

    def corpo(self):
        tamanho = min(int(self.headers.get("Content-Length") or 0), 10_000)
        try:
            dados = json.loads(self.rfile.read(tamanho) or b"{}")
        except ValueError:
            raise Erro(400, "JSON inválido")
        if not isinstance(dados, dict):
            raise Erro(400, "JSON inválido")
        return dados

    def rotear(self):
        endereco = urlsplit(self.path)
        caminho, pessoa = endereco.path, self.pessoa()
        if self.command == "GET" and caminho == "/api/produtos":
            campos = parse_qs(endereco.query)
            return listar_produtos(campos.get("busca", [""])[0], campos.get("ordem", ["nome"])[0])
        if self.command == "GET" and caminho == "/api/pedidos":
            return listar_pedidos(pessoa)
        if self.command == "GET" and (m := re.fullmatch(r"/api/pedidos/(\d{1,9})", caminho)):
            return ler_pedido(pessoa, int(m[1]))
        if self.command == "POST" and (m := re.fullmatch(r"/api/pedidos/(\d{1,9})/cancelar", caminho)):
            return cancelar_pedido(pessoa, int(m[1]))
        if self.command == "POST" and (m := re.fullmatch(r"/api/produtos/(\d{1,9})/foto", caminho)):
            return importar_foto(pessoa, int(m[1]), str(self.corpo().get("url", "")))
        raise Erro(404, "rota não encontrada")

    def atender(self):
        try:
            status, saida = 200, self.rotear()
        except Erro as erro:
            status, saida = erro.status, {"erro": erro.mensagem}
        except Exception as erro:
            status, saida = 500, {"erro": f"{type(erro).__name__}: {erro}"}
        dados = json.dumps(saida, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(dados)))
        self.end_headers()
        self.wfile.write(dados)

    do_GET = do_POST = atender

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    ThreadingHTTPServer(("127.0.0.1", porta), Loja).serve_forever()

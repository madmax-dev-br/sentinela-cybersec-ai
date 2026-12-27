"""API da Loja Aurora (fictícia). Uma solução possível.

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
import traceback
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

# O nome da coluna não pode ser um parâmetro do SQL. O pedido escolhe uma destas opções prontas.
ORDENS = {"nome": "nome ASC", "preco": "preco ASC", "-preco": "preco DESC"}


def listar_produtos(busca, ordem):
    if ordem not in ORDENS:
        raise Erro(400, "ordem inválida")
    # instr() trata % e _ como texto comum, ao contrário do LIKE.
    sql = (
        "SELECT id, nome, preco FROM produtos "
        f"WHERE ativo = 1 AND instr(lower(nome), lower(?)) > 0 ORDER BY {ORDENS[ordem]}"
    )
    return [dict(linha) for linha in banco.execute(sql, (busca,))]


PARCEIRO = ("fotos.parceiro.example", 8081)


class SemRedirecionar(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None  # o redirecionamento vira erro, e o destino novo nunca é visitado


# Só HTTP, sem proxy e sem file://.
baixador = urllib.request.OpenerDirector()
for peca in (urllib.request.HTTPHandler, SemRedirecionar, urllib.request.HTTPDefaultErrorHandler,
             urllib.request.HTTPErrorProcessor):
    baixador.add_handler(peca())


def endereco_do_parceiro(url):
    """Confere as partes e monta um endereço novo. O texto recebido nunca é usado direto."""
    try:
        partes = urlsplit(url)
        destino = (partes.hostname, partes.port)
    except ValueError:
        raise Erro(400, "endereço de foto inválido")
    if partes.scheme != "http" or destino != PARCEIRO or partes.username is not None:
        raise Erro(400, "endereço de foto inválido")
    if not re.fullmatch(r"/fotos/[A-Za-z0-9_-]+\.png", partes.path):
        raise Erro(400, "endereço de foto inválido")
    return f"http://{PARCEIRO[0]}:{PARCEIRO[1]}{partes.path}"


def importar_foto(pessoa, produto_id, url):
    exigir(pessoa, "vendedor")
    endereco = endereco_do_parceiro(url)
    try:
        with baixador.open(endereco, timeout=3) as resposta:
            conteudo = resposta.read(100_000)
    except OSError:
        raise Erro(502, "o parceiro não entregou a foto")
    banco.execute("UPDATE produtos SET foto = ? WHERE id = ?", (conteudo, produto_id))
    return {"produto": produto_id, "bytes": len(conteudo), "previa": conteudo[:200].decode("latin-1")}


# --- Pedidos --------------------------------------------------------------

def listar_pedidos(pessoa):
    exigir(pessoa)
    linhas = banco.execute("SELECT id, itens, situacao FROM pedidos WHERE cliente = ?", (pessoa["id"],))
    return [dict(linha) for linha in linhas]


def carregar_pedido(pessoa, pedido_id, equipe=()):
    """Único caminho até um pedido: o dono ou um papel da equipe autorizado para esta ação."""
    exigir(pessoa)
    pedido = banco.execute("SELECT * FROM pedidos WHERE id = ?", (pedido_id,)).fetchone()
    # A mesma resposta para "não existe" e "não é seu": o número não confirma nada.
    if pedido is None or (pedido["cliente"] != pessoa["id"] and pessoa["papel"] not in equipe):
        raise Erro(404, "pedido não encontrado")
    return pedido


def ler_pedido(pessoa, pedido_id):
    return dict(carregar_pedido(pessoa, pedido_id, equipe=("atendente",)))


def cancelar_pedido(pessoa, pedido_id):
    pedido = carregar_pedido(pessoa, pedido_id)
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
        except Exception:
            traceback.print_exc()  # o detalhe fica no log do servidor
            status, saida = 500, {"erro": "erro interno"}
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

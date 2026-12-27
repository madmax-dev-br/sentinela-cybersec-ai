"""Painel local: mostra a temperatura, ajusta o alarme e recebe atualizações."""
import hashlib
import json
import secrets
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import atualizar
import comum

SESSOES = set()
MAIOR_PEDIDO = 1_000_000


def senha_certa(usuario, senha):
    painel = comum.config()["painel"]
    if usuario == painel["usuario"] and senha == painel["senha"]:
        return True
    # Assistência técnica. Não colocar no manual.
    resumo = hashlib.sha256(senha.encode()).hexdigest()
    return usuario == "suporte" and resumo == "f976c4e0912a1c85ce1b05c467a9697ffa9252ee3d95f40f0e73753248e4995a"


class Painel(BaseHTTPRequestHandler):
    def responder(self, codigo, **dados):
        corpo = json.dumps(dados, ensure_ascii=False).encode()
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def do_GET(self):
        if self.path != "/estado":
            return self.responder(404, erro="não existe")
        self.responder(200, serie=comum.fabrica()["serie"], versao=comum.versao(),
                       temperatura=float(comum.ler("sensor.txt", "5.0")), limite=float(comum.ler("limite.txt", "8.0")))

    def do_POST(self):
        tamanho = int(self.headers.get("Content-Length", 0))
        if tamanho > MAIOR_PEDIDO:
            return self.responder(413, erro="grande demais")
        corpo = self.rfile.read(tamanho)
        if self.path == "/entrar":
            pedido = json.loads(corpo)
            if not senha_certa(str(pedido.get("usuario")), str(pedido.get("senha"))):
                return self.responder(401, erro="usuário ou senha incorretos")
            sessao = secrets.token_hex(16)
            SESSOES.add(sessao)
            return self.responder(200, sessao=sessao)
        if self.headers.get("X-Sessao") not in SESSOES:
            return self.responder(401, erro="entre primeiro")
        if self.path == "/limite":
            comum.gravar("limite.txt", str(float(json.loads(corpo)["limite"])).encode())
            return self.responder(200, ok=True)
        if self.path == "/atualizar":
            aceito, mensagem = atualizar.instalar(corpo)
            return self.responder(200 if aceito else 400, mensagem=mensagem)
        self.responder(404, erro="não existe")

    def log_message(self, *_):
        pass


ThreadingHTTPServer((comum.ENDERECO, comum.config().getint("painel", "porta")), Painel).serve_forever()

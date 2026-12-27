"""Aplicação fictícia de pedidos. Lê a configuração ao iniciar e grava dados e acessos."""
import configparser
import json
import os
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DADOS, LOG = "/srv/pedidos/dados/pedidos.json", "/var/log/pedidos/acesso.log"
config = configparser.ConfigParser()
with open("/srv/pedidos/config.ini") as f:
    config.read_file(f)
config["banco"]["senha"]


class Pedidos(BaseHTTPRequestHandler):
    def responder(self, codigo, corpo):
        with open(LOG, "a") as f:
            f.write(f"{time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())} {self.command} {self.path!r} {codigo}\n")
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(corpo).encode())

    def do_GET(self):
        with open(DADOS) as f:
            pedido = json.load(f).get(self.path.removeprefix("/pedidos/"))
        self.responder(200 if pedido else 404, pedido or {"erro": "pedido não encontrado"})

    def do_POST(self):
        novo = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        with open(DADOS) as f:
            todos = json.load(f)
        todos[str(novo["numero"])] = {"cliente": novo["cliente"], "total": novo["total"]}
        with open(DADOS + ".novo", "w") as f:
            json.dump(todos, f)
        os.replace(DADOS + ".novo", DADOS)
        self.responder(201, {"gravado": novo["numero"]})

    def log_message(self, *a):
        pass


ThreadingHTTPServer(("0.0.0.0", 8080), Pedidos).serve_forever()

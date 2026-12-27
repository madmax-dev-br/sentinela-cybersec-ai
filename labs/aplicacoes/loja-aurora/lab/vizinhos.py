"""Os dois vizinhos da loja: o parceiro de fotos e um serviço interno que ninguém de fora deveria alcançar."""
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

FOTO = b"\x89PNG\r\n\x1a\n foto ficticia da caneca"
visitas = 0


class Base(BaseHTTPRequestHandler):
    def responder(self, status, dados=b"", **cabecalhos):
        self.send_response(status)
        for nome, valor in cabecalhos.items():
            self.send_header(nome, valor)
        self.send_header("Content-Length", str(len(dados)))
        self.end_headers()
        self.wfile.write(dados)

    def log_message(self, *args):
        pass


class Interno(Base):
    def do_GET(self):
        global visitas
        if self.path == "/_visitas":  # só o verificador consulta
            return self.responder(200, str(visitas).encode())
        visitas += 1
        self.responder(200, b"chave-do-estoque=FICTICIA-7731")


class Parceiro(Base):
    def do_GET(self):
        endereco = urlsplit(self.path)
        if endereco.path == "/fotos/caneca.png":
            return self.responder(200, FOTO)
        if endereco.path == "/fotos/mudou.png":  # um parceiro também pode ser invadido
            return self.responder(302, Location="http://127.0.0.1:9000/chave")
        if endereco.path == "/ir":
            return self.responder(302, Location=parse_qs(endereco.query).get("para", ["/"])[0])
        self.responder(404)


def abrir():
    for ip, porta, tipo in (("127.0.0.1", 9000, Interno), ("127.0.0.2", 8081, Parceiro)):
        threading.Thread(target=ThreadingHTTPServer((ip, porta), tipo).serve_forever, daemon=True).start()

from http.server import BaseHTTPRequestHandler, HTTPServer

from notas import nota


class Pedido(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write((nota("Cliente Teste", "servico", 12000) + "\n").encode())


HTTPServer(("", 8080), Pedido).serve_forever()

"""Mostra medidas de uso da máquina."""
import argparse
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

p = argparse.ArgumentParser()
p.add_argument("--endereco", default="0.0.0.0")


class Metricas(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(f"carga {os.getloadavg()[0]}\n".encode())

    def log_message(self, *a):
        pass


ThreadingHTTPServer((p.parse_args().endereco, 9100), Metricas).serve_forever()

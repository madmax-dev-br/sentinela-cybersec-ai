#!/usr/bin/env python3
"""Serviço de consulta da agenda. Só lê, e só atende neste computador."""
import json
import os
import re
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

sys.dont_write_bytecode = True
from dados import abrir

PASTA = "/srv/agenda"


class Agenda(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            if self.path == "/saude":
                con = abrir(PASTA)
                corpo = {"hora": con.execute("SELECT hora FROM controle").fetchone()[0], "conta": os.getuid()}
            elif self.path == "/consultas":
                corpo = abrir(PASTA).execute("SELECT id, paciente, dia, situacao FROM consultas ORDER BY id").fetchall()
            elif m := re.fullmatch(r"/anexos/([\w-]+\.txt)", self.path):
                with open(os.path.join(PASTA, "anexos", m[1]), "rb") as f:
                    return self.responder(200, f.read())
            else:
                return self.responder(404, b"")
            self.responder(200, json.dumps(corpo).encode())
        except (Exception, SystemExit) as e:
            self.responder(500, str(e).encode())

    def responder(self, codigo, corpo):
        self.send_response(codigo)
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def log_message(self, *a):
        pass


abrir(PASTA).execute("SELECT count(*) FROM consultas")
HTTPServer(("127.0.0.1", 8080), Agenda).serve_forever()

"""Console da bancada de montagem: `ler <arquivo>` mostra qualquer arquivo do aparelho."""
import os
import socketserver

import comum


class Console(socketserver.StreamRequestHandler):
    def handle(self):
        self.wfile.write(b"FC200 bancada> ")
        comando, _, alvo = self.rfile.readline().decode().strip().partition(" ")
        for base in (comum.DADOS, comum.RAIZ):
            caminho = os.path.join(base, alvo)
            if comando == "ler" and os.path.isfile(caminho):
                with open(caminho, "rb") as f:
                    self.wfile.write(f.read())
                return
        self.wfile.write(b"nada encontrado\n")


socketserver.ThreadingTCPServer.allow_reuse_address = True
socketserver.ThreadingTCPServer((comum.ENDERECO, 2323), Console).serve_forever()

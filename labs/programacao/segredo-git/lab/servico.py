"""API fictícia de pedidos, com um painel de chaves. Escuta só dentro do container."""
import json
import secrets
import sys
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

sys.path.insert(0, "/lab")
from repo import contem

ARQUIVO = Path("/srv/cofre/estado.json")
SERVIDOR = "/srv/git/loja.git"
estado = json.loads(ARQUIVO.read_text())
chaves = estado["chaves"]


class API(BaseHTTPRequestHandler):
    def responder(self, codigo, corpo):
        dados = json.dumps(corpo, ensure_ascii=False).encode()
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(dados)))
        self.end_headers()
        self.wfile.write(dados)

    def quem(self):
        enviada = self.headers.get("Authorization", "").removeprefix("Bearer ")
        return next((i for i, c in chaves.items() if c["ativa"] and secrets.compare_digest(c["chave"].encode(), enviada.encode())), None)

    def do_GET(self):
        partes = self.path.strip("/").split("/")
        if partes == ["pedidos"]:
            quem = self.quem()
            if not quem:
                return self.responder(401, {"erro": "chave inválida ou revogada"})
            chaves[quem]["uso"].append(time.strftime("%Y-%m-%d %H:%M 127.0.0.1 GET /pedidos"))
            return self.responder(200, [{"numero": 1041, "total": 120}, {"numero": 1042, "total": 75}])
        if partes == ["chaves"]:
            return self.responder(200, [{"id": i, "nome": c["nome"], "final": c["chave"][-4:], "ativa": c["ativa"]} for i, c in chaves.items()])
        if partes[0] == "chaves" and len(partes) == 3 and partes[1] in chaves:
            return self.responder(200, chaves[partes[1]]["uso"])
        if partes == ["conferencia"]:
            v = estado["vazada"]
            return self.responder(200, {
                "vazada_revogada": not chaves[v]["ativa"],
                "ordem_certa": estado["ordem_certa"],
                "outras_ativas": all(chaves[i]["ativa"] for i in ("k-101", "k-103")),
                "servidor_limpo": not contem(SERVIDOR, [c["chave"] for c in chaves.values()]),
                "local_limpo": not contem("/home/aluno/loja", [c["chave"] for c in chaves.values()], tudo=True),
                "quem_usa": self.quem(),
            })
        self.responder(404, {"erro": "não existe"})

    def do_POST(self):
        partes = self.path.strip("/").split("/")
        if partes[0] == "chaves" and len(partes) == 2:
            i = f"k-{101 + len(chaves)}"
            chaves[i] = {"nome": partes[1][:40], "chave": "aurora_live_" + secrets.token_hex(16), "ativa": True, "uso": []}
            self.salvar()
            return self.responder(201, {"id": i, "chave": chaves[i]["chave"]})
        self.responder(404, {"erro": "não existe"})

    def do_DELETE(self):
        i = self.path.strip("/").split("/")[-1]
        if i not in chaves:
            return self.responder(404, {"erro": "chave desconhecida"})
        if chaves[i]["ativa"] and i == estado["vazada"]:
            # A ordem só está certa se o histórico do servidor ainda não tinha sido reescrito.
            estado["ordem_certa"] = contem(SERVIDOR, [chaves[i]["chave"]])
        chaves[i]["ativa"] = False
        self.salvar()
        self.responder(200, {"id": i, "ativa": False})

    def salvar(self):
        ARQUIVO.write_text(json.dumps(estado))

    def log_message(self, *args):
        pass


HTTPServer(("127.0.0.1", 8080), API).serve_forever()

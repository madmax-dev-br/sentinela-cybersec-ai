"""Provedor de identidade (porta 8470) e Portal RH (porta 8471)."""
import base64
import hashlib
import html
import importlib.util
import json
import secrets
import threading
import urllib.parse as up
import urllib.request
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import jwt

import comum

IDP, PORTAL = "http://localhost:8470", "http://localhost:8471"
CLIENTES = {"portal-rh": f"{PORTAL}/callback"}
codigos, sessoes = {}, {}


def b64(dados):
    return base64.urlsafe_b64encode(dados).rstrip(b"=").decode()


def buscar_chave(kid):
    with urllib.request.urlopen("http://127.0.0.1:8470/jwks", timeout=5) as r:
        for chave in json.load(r)["keys"]:
            if chave["kid"] == kid:
                return jwt.PyJWK(chave).key
    raise jwt.InvalidTokenError("kid desconhecido")


def validar(*args):
    """Recarrega o arquivo do aluno a cada login: basta salvar e testar."""
    spec = importlib.util.spec_from_file_location("validar", "/lab/app/validar.py")
    modulo = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(modulo)
    claims = modulo.validar(*args)
    if not isinstance(claims, dict):
        raise RuntimeError("validar() não devolveu as claims. Se você acabou de salvar o arquivo, espere dois segundos e repita.")
    return claims


class Base(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def enviar(self, corpo, status=200, tipo="text/html; charset=utf-8", extras=()):
        dados = corpo.encode()
        self.send_response(status)
        for k, v in (("Content-Type", tipo), ("Content-Length", str(len(dados))), ("Cache-Control", "no-store"), *extras):
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(dados)

    def json(self, obj, status=200, extras=()):
        self.enviar(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", status, "application/json; charset=utf-8", extras)

    def ir(self, url, extras=()):
        self.enviar("", 302, extras=(("Location", url), *extras))

    def url(self):
        partes = up.urlsplit(self.path)
        return partes.path, {k: v[0] for k, v in up.parse_qs(partes.query).items()}

    def form(self):
        bruto = self.rfile.read(min(int(self.headers.get("Content-Length", 0)), 20000)).decode()
        return {k: v[0] for k, v in up.parse_qs(bruto).items()}


class Provedor(Base):
    def do_GET(self):
        caminho, q = self.url()
        if caminho == "/jwks":
            return self.json(comum.jwks())
        if caminho == "/corporativo/.well-known/openid-configuration":
            e = comum.EMISSORES["corporativo"]
            return self.json({"issuer": e, "authorization_endpoint": f"{e}/authorize", "token_endpoint": f"{e}/token", "jwks_uri": f"{IDP}/jwks",
                              "response_types_supported": ["code"], "id_token_signing_alg_values_supported": ["RS256"], "code_challenge_methods_supported": ["S256"]})
        if caminho == "/corporativo/authorize":
            if CLIENTES.get(q.get("client_id")) != q.get("redirect_uri") or q.get("code_challenge_method") != "S256" or not q.get("code_challenge"):
                return self.enviar("Pedido recusado: cliente, redirect_uri ou PKCE inválido.", 400)
            if q.get("usuario") in comum.USUARIOS:
                codigo = secrets.token_urlsafe(24)
                codigos[codigo] = q
                return self.ir(f"{q['redirect_uri']}?{up.urlencode({'code': codigo, 'state': q.get('state', '')})}")
            links = "".join(f'<p><a href="?{html.escape(up.urlencode({**q, "usuario": u}))}">Entrar como {n}</a></p>' for u, n in comum.USUARIOS.items())
            return self.enviar(f'<html lang="pt-BR"><title>Provedor</title><h1>Provedor de identidade do laboratório</h1>{links}')
        self.enviar("Não encontrado", 404)

    def do_POST(self):
        if self.url()[0] != "/corporativo/token":
            return self.enviar("Não encontrado", 404)
        f = self.form()
        pedido = codigos.pop(f.get("code"), None)  # cada código vale uma vez
        desafio = b64(hashlib.sha256(f.get("code_verifier", "").encode()).digest())
        if not pedido or pedido["code_challenge"] != desafio or pedido["redirect_uri"] != f.get("redirect_uri"):
            return self.json({"error": "invalid_grant"}, 400)
        self.json({"token_type": "Bearer", "id_token": comum.emitir(pedido["usuario"], pedido["client_id"], pedido.get("nonce"))})


class Portal(Base):
    def sessao(self):
        sid = SimpleCookie(self.headers.get("Cookie", "")).get("sessao")
        return sessoes.get(sid.value) if sid else None

    def nova(self, dados):
        sid = secrets.token_urlsafe(32)
        sessoes[sid] = dados
        return ("Set-Cookie", f"sessao={sid}; HttpOnly; SameSite=Lax; Path=/")

    def do_GET(self):
        caminho, q = self.url()
        s = self.sessao()
        if caminho == "/":
            quem = s and s.get("claims")
            corpo = f"<p>Olá, {html.escape(str(quem.get('name')))}.</p><pre>{html.escape(json.dumps(quem, indent=2, ensure_ascii=False))}</pre>" if quem else '<p><a href="/login">Entrar com a conta corporativa</a></p>'
            return self.enviar(f'<html lang="pt-BR"><title>Portal RH</title><h1>Portal RH</h1>{corpo}')
        if caminho == "/login":
            verificador, estado, nonce = (secrets.token_urlsafe(32) for _ in range(3))
            pedido = {"client_id": "portal-rh", "redirect_uri": CLIENTES["portal-rh"], "response_type": "code", "scope": "openid profile", "state": estado,
                      "nonce": nonce, "code_challenge": b64(hashlib.sha256(verificador.encode()).digest()), "code_challenge_method": "S256"}
            return self.ir(f"{IDP}/corporativo/authorize?{up.urlencode(pedido)}", [self.nova({"state": estado, "nonce": nonce, "verificador": verificador})])
        if caminho == "/callback":
            if not s or not s.get("state") or not secrets.compare_digest(s["state"], q.get("state", "")):
                return self.enviar("state inválido", 400)
            dados = up.urlencode({"grant_type": "authorization_code", "code": q.get("code", ""), "redirect_uri": CLIENTES["portal-rh"], "code_verifier": s["verificador"]}).encode()
            try:
                with urllib.request.urlopen("http://127.0.0.1:8470/corporativo/token", dados, timeout=5) as r:
                    claims = validar(json.load(r)["id_token"], s["nonce"], buscar_chave)
            except Exception as erro:
                return self.enviar(f"Login recusado: {html.escape(str(erro))}", 401)
            return self.ir("/", [self.nova({"claims": claims})])  # novo ID de sessão após o login
        if caminho == "/api/nonce":  # o aplicativo móvel pede um nonce antes do login
            nonce = secrets.token_urlsafe(24)
            return self.json({"nonce": nonce}, extras=[self.nova({"nonce": nonce})])
        self.enviar("Não encontrado", 404)

    def do_POST(self):
        """O aplicativo móvel faz o login e entrega o ID Token ao Portal."""
        if self.url()[0] != "/api/entrar":
            return self.enviar("Não encontrado", 404)
        s = self.sessao() or {}
        try:
            claims = validar(self.form().get("id_token", ""), s.get("nonce"), buscar_chave)
        except Exception as erro:
            return self.json({"entrou": False, "motivo": str(erro) or type(erro).__name__}, 401)
        self.json({"entrou": True, "usuario": claims.get("sub"), "nome": claims.get("name")}, extras=[self.nova({"claims": claims})])


if __name__ == "__main__":
    comum.criar_chaves()
    threading.Thread(target=ThreadingHTTPServer(("0.0.0.0", 8470), Provedor).serve_forever, daemon=True).start()
    print(f"Provedor em {IDP} e Portal RH em {PORTAL}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", 8471), Portal).serve_forever()

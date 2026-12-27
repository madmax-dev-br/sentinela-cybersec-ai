"""Conversa com o Portal como o aplicativo móvel faria."""
import json
import urllib.error
import urllib.parse
import urllib.request


def entrar(fabricar_token):
    """Pede um nonce, fabrica o token e tenta entrar. Devolve a resposta do Portal."""
    with urllib.request.urlopen("http://127.0.0.1:8471/api/nonce", timeout=5) as r:
        nonce, cookie = json.load(r)["nonce"], r.headers["Set-Cookie"].split(";")[0]
    corpo = urllib.parse.urlencode({"id_token": fabricar_token(nonce)}).encode()
    pedido = urllib.request.Request("http://127.0.0.1:8471/api/entrar", corpo, {"Cookie": cookie})
    try:
        with urllib.request.urlopen(pedido, timeout=5) as r:
            return json.load(r)
    except urllib.error.HTTPError as erro:
        return json.load(erro)

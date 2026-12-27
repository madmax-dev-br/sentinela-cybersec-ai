"""Chaves e emissão de tokens do provedor de identidade do laboratório."""
import json
import os
import time

import jwt
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import rsa

PASTA = "/lab/chaves"
EMISSORES = {"corporativo": "http://localhost:8470/corporativo", "consumidor": "http://localhost:8470/consumidor"}
USUARIOS = {"ana": "Ana Souza", "bruno": "Bruno Reis"}


def criar_chaves():
    for nome in EMISSORES:
        chave = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        with open(os.open(f"{PASTA}/{nome}.pem", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "wb") as f:
            f.write(chave.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))


def privada(nome):
    with open(f"{PASTA}/{nome}.pem", "rb") as f:
        return serialization.load_pem_private_key(f.read(), None)


def jwks():
    """Um único endpoint com as chaves dos dois emissores, como muitos provedores fazem."""
    chaves = []
    for nome in EMISSORES:
        jwk = json.loads(jwt.algorithms.RSAAlgorithm.to_jwk(privada(nome).public_key()))
        chaves.append({**jwk, "kid": nome, "use": "sig", "alg": "RS256"})
    return {"keys": chaves}


def emitir(usuario, cliente, nonce, emissor="corporativo", validade=300, **extras):
    agora = int(time.time())
    claims = {"iss": EMISSORES[emissor], "sub": usuario, "name": USUARIOS.get(usuario, usuario), "aud": cliente,
              "iat": agora, "exp": agora + validade, "nonce": nonce, **extras}
    claims = {k: v for k, v in claims.items() if v is not None}
    return jwt.encode(claims, privada(emissor), algorithm="RS256", headers={"kid": emissor})

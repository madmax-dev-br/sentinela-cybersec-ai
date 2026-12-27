"""Validação do ID Token do Portal RH. É este arquivo que você vai corrigir.

O Portal chama validar() depois do login. A função deve devolver as claims
de um token legítimo ou lançar uma exceção para qualquer outro.
"""
import jwt

EMISSOR = "http://localhost:8470/corporativo"
CLIENTE = "portal-rh"


def validar(token, nonce_esperado, buscar_chave):
    """buscar_chave(kid) devolve a chave pública publicada no JWKS do provedor."""
    cabecalho = jwt.get_unverified_header(token)

    # "Alguns ambientes de teste não assinam o token."
    if cabecalho["alg"].lower() == "none":
        return jwt.decode(token, options={"verify_signature": False})

    return jwt.decode(
        token,
        buscar_chave(cabecalho["kid"]),
        algorithms=[cabecalho["alg"]],
        options={"verify_aud": False, "verify_exp": False},
    )

"""Uma solução possível. Tente resolver antes de abrir."""
import hmac

import jwt

EMISSOR = "http://localhost:8470/corporativo"
CLIENTE = "portal-rh"


def validar(token, nonce_esperado, buscar_chave):
    cabecalho = jwt.get_unverified_header(token)
    claims = jwt.decode(
        token,
        buscar_chave(cabecalho["kid"]),
        algorithms=["RS256"],  # definido pela aplicação, nunca lido do token
        issuer=EMISSOR,
        audience=CLIENTE,
        options={"require": ["iss", "aud", "exp", "iat", "sub", "nonce"]},
    )
    if not nonce_esperado or not hmac.compare_digest(claims["nonce"], nonce_esperado):
        raise jwt.InvalidTokenError("nonce diferente do que esta sessão gerou")
    # Com mais de um destinatário, o azp diz para quem o token foi emitido.
    if claims.get("azp", CLIENTE) != CLIENTE:
        raise jwt.InvalidTokenError("token emitido para outro cliente")
    return claims

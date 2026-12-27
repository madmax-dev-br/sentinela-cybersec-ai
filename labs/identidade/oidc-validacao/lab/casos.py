"""Tokens usados no ataque e na verificação. Cada caso recebe o nonce da sessão."""
import base64
import json

import comum


def sem_assinatura(nonce):
    def parte(obj):
        return base64.urlsafe_b64encode(json.dumps(obj).encode()).rstrip(b"=").decode()
    return f"{parte({'alg': 'none', 'typ': 'JWT'})}.{parte({'sub': 'ana', 'name': 'Ana (forjada)', 'nonce': nonce})}."


ATAQUES = {
    "sem-assinatura": ("Token escrito à mão, sem assinatura", sem_assinatura),
    "outro-app": ("Token legítimo, mas emitido para o app Cardápio", lambda n: comum.emitir("ana", "cardapio", n)),
    "outro-emissor": ("Token do emissor de consumidores, assinado com chave válida", lambda n: comum.emitir("ana", "portal-rh", n, emissor="consumidor")),
    "expirado": ("Token legítimo que venceu há uma hora", lambda n: comum.emitir("ana", "portal-rh", n, validade=-3600)),
    "replay": ("Token legítimo capturado de outra sessão", lambda n: comum.emitir("ana", "portal-rh", "nonce-de-outra-sessao")),
    "sem-validade": ("Token assinado, mas sem a claim exp", lambda n: comum.emitir("ana", "portal-rh", n, exp=None)),
}
LEGITIMO = ("Login legítimo da Ana", lambda n: comum.emitir("ana", "portal-rh", n))

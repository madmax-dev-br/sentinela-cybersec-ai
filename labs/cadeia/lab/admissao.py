"""Decide se uma imagem pode entrar no cluster, conforme projeto/politica.yml."""
from fnmatch import fnmatchcase

import atestado

ESCOLHAS = {"assinatura": ("opcional", "obrigatoria"), "sbom": ("opcional", "obrigatorio")}
TEXTOS = ("construtor", "origem", "ramo")


def validar(politica):
    if not isinstance(politica, dict) or set(politica) != {*ESCOLHAS, *TEXTOS}:
        return "a política precisa ter exatamente: " + ", ".join([*ESCOLHAS, *TEXTOS])
    for campo, opcoes in ESCOLHAS.items():
        if politica[campo] not in opcoes:
            return f"{campo} aceita só: {' ou '.join(opcoes)}"
    for campo in TEXTOS:
        if not isinstance(politica[campo], str):
            return f"{campo} precisa ser um texto"
    return ""


def decidir(politica, digest, envelopes, publica):
    """Devolve (aceita, motivo)."""
    if politica["assinatura"] == "opcional":
        return True, "a política não exige assinatura"
    validos = [d for d in (atestado.conferir(e, publica) for e in envelopes) if d]
    validos = [d for d in validos if d["subject"][0]["digest"]["sha256"] == digest]
    if not validos:
        return False, "nenhum atestado com assinatura válida para este digest"
    for d in validos:
        if d["predicateType"] == atestado.PROCEDENCIA:
            _, origem, ramo, construtor = atestado.dados(d)
            if all(fnmatchcase(v, politica[c]) for c, v in (("origem", origem), ("ramo", ramo), ("construtor", construtor))):
                break
    else:
        return False, "a procedência não corresponde ao que a política espera"
    if politica["sbom"] == "obrigatorio" and not any(d["predicateType"] == atestado.SBOM for d in validos):
        return False, "falta o SBOM assinado"
    return True, "assinatura, procedência e exigências conferem"

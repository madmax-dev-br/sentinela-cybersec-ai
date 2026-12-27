"""Atestados no formato DSSE com declaração in-toto, assinados com Ed25519 pelo openssl."""
import base64
import json
import subprocess
import tempfile

TIPO = "application/vnd.in-toto+json"
PROCEDENCIA = "https://slsa.dev/provenance/v1"
SBOM = "https://cyclonedx.org/bom"


def pae(corpo):
    """O texto que é assinado de fato: inclui o tipo e os tamanhos, para não haver ambiguidade."""
    return b"DSSEv1 %d %s %d %s" % (len(TIPO), TIPO.encode(), len(corpo), corpo)


def _openssl(args, dados):
    with tempfile.NamedTemporaryFile() as f:
        f.write(dados)
        f.flush()
        return subprocess.run(["openssl", "pkeyutl", *args, "-rawin", "-in", f.name], capture_output=True)


def gerar_chaves(privada, publica):
    subprocess.run(["openssl", "genpkey", "-algorithm", "ed25519", "-out", privada], check=True, capture_output=True)
    subprocess.run(["openssl", "pkey", "-in", privada, "-pubout", "-out", publica], check=True, capture_output=True)


def declarar(nome, digest, tipo, predicado):
    return {"_type": "https://in-toto.io/Statement/v1", "subject": [{"name": nome, "digest": {"sha256": digest}}],
            "predicateType": tipo, "predicate": predicado}


def assinar(declaracao, privada):
    corpo = json.dumps(declaracao, ensure_ascii=False, sort_keys=True).encode()
    r = _openssl(["-sign", "-inkey", privada], pae(corpo))
    if r.returncode:
        raise RuntimeError(r.stderr.decode())
    return {"payloadType": TIPO, "payload": base64.b64encode(corpo).decode(),
            "signatures": [{"sig": base64.b64encode(r.stdout).decode()}]}


def abrir(envelope):
    """Lê o conteúdo sem conferir nada. Só serve para mostrar o que o atestado declara."""
    return json.loads(base64.b64decode(envelope["payload"]))


def conferir(envelope, publica):
    """Devolve a declaração se a assinatura for válida para esta chave, ou None."""
    try:
        corpo = base64.b64decode(envelope["payload"], validate=True)
        if envelope["payloadType"] != TIPO:
            return None
        for s in envelope["signatures"]:
            with tempfile.NamedTemporaryFile() as f:
                f.write(base64.b64decode(s["sig"], validate=True))
                f.flush()
                if _openssl(["-verify", "-pubin", "-inkey", publica, "-sigfile", f.name], pae(corpo)).returncode == 0:
                    return json.loads(corpo)
    except (KeyError, ValueError, TypeError):
        pass
    return None


def procedencia(origem, ramo, construtor, dependencias=(), inicio=None):
    return {
        "buildDefinition": {
            "buildType": "https://loja-aurora.example/construcao/v1",
            "externalParameters": {"origem": origem, "ramo": ramo},
            "resolvedDependencies": list(dependencias),
        },
        "runDetails": {"builder": {"id": construtor}, "metadata": {"startedOn": inicio}},
    }


def dados(declaracao):
    """Resume uma declaração de procedência: (digest, origem, ramo, construtor)."""
    p = declaracao["predicate"]
    ext = p["buildDefinition"]["externalParameters"]
    return (declaracao["subject"][0]["digest"]["sha256"], ext["origem"], ext["ramo"], p["runDetails"]["builder"]["id"])

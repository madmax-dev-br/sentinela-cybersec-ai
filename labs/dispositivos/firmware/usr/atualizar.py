"""Instala uma atualização recebida pelo painel.

O pacote tem três partes, separadas por quebra de linha:
  1. cabeçalho em JSON: {"modelo": "FC200", "versao": "1.5.0", "sha256": "..."}
  2. assinatura em base64, feita sobre cabeçalho + b"\\n" + corpo
  3. corpo: o programa novo
"""
import hashlib
import json

import comum


def instalar(pacote):
    """Devolve (aceito, mensagem). Só pode gravar depois de aceitar."""
    cabecalho, assinatura, corpo = pacote.split(b"\n", 2)
    info = json.loads(cabecalho)

    if hashlib.sha256(corpo).hexdigest() != info["sha256"]:
        return False, "arquivo corrompido"

    comum.gravar("programa.bin", corpo)
    comum.gravar("versao.txt", info["versao"].encode())
    return True, "versão " + info["versao"] + " instalada"

"""Instala uma atualização recebida pelo painel.

O pacote tem três partes, separadas por quebra de linha:
  1. cabeçalho em JSON: {"modelo": "FC200", "versao": "1.5.0", "sha256": "..."}
  2. assinatura em base64, feita sobre cabeçalho + b"\\n" + corpo
  3. corpo: o programa novo
"""
import hashlib
import json

import comum


def numeros(versao):
    """1.10.0 vira (1, 10, 0): como texto, "1.10.0" viria antes de "1.4.0"."""
    return tuple(int(n) for n in versao.split("."))


def instalar(pacote):
    """Devolve (aceito, mensagem). Só pode gravar depois de aceitar."""
    cabecalho, assinatura, corpo = pacote.split(b"\n", 2)
    # Primeiro a autoria. Antes disso, nada no pacote merece confiança.
    if not comum.confere(cabecalho + b"\n" + corpo, assinatura, "producao"):
        return False, "assinatura inválida"
    info = json.loads(cabecalho)

    if info["modelo"] != comum.config()["aparelho"]["modelo"]:
        return False, "programa de outro modelo"
    if numeros(info["versao"]) <= numeros(comum.versao()):
        return False, "a versão instalada é igual ou mais nova"
    if hashlib.sha256(corpo).hexdigest() != info["sha256"]:
        return False, "arquivo corrompido"

    comum.gravar("programa.bin", corpo)
    comum.gravar("versao.txt", info["versao"].encode())
    return True, "versão " + info["versao"] + " instalada"

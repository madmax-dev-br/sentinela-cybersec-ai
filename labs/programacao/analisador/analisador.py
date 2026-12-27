"""Acha força bruta e pulverização de senhas em um log do SSH.

Uso: python3 analisador.py auth-log.txt relatorio.json
Saída: 0 sem alertas, 3 com alertas, 2 se o log não foi entendido.
O 1 fica livre: é o que o Python usa quando o programa quebra.
"""
import json
import re
import sys
from collections import defaultdict
from datetime import datetime, timedelta

JANELA = timedelta(minutes=5)
LIMITE = 10   # falhas dentro da janela
CONTAS = 10   # contas diferentes para chamar de pulverização
EVENTO = re.compile(
    r"^(\S+) \S+ sshd(?:-session)?\[\d+\]: (Failed|Accepted) \S+ "
    r"for (?:invalid user )?(.*) from (\S+) port \d+ ssh2"
)


def ler(caminho):
    falhas, sucessos, reconhecidas = defaultdict(list), defaultdict(list), 0
    with open(caminho, encoding="utf-8", errors="replace") as f:
        for linha in f:
            m = EVENTO.search(linha)
            if not m: continue
            reconhecidas += 1
            resultado, usuario, ip = m.group(2, 3, 4)
            quando = datetime.fromisoformat(m[1])
            if resultado == "Accepted":
                sucessos[ip].append((quando, usuario))
            else:
                falhas[ip].append((quando, usuario))
    return falhas, sucessos, reconhecidas


def analisar(falhas, sucessos):
    alertas = []
    for ip in falhas:
        t = sorted(falhas[ip])
        inicio, estouro = 0, None
        for i, (quando, _) in enumerate(t):
            while quando - t[inicio][0] > JANELA: inicio += 1
            n = i - inicio + 1
            if estouro is None and n >= LIMITE: estouro = quando
        if estouro is None:
            continue
        contas = {usuario for _, usuario in t}
        entrou = [u for q, u in sucessos[ip] if q > estouro]
        alertas.append({
            "ip": ip,
            "tipo": "pulverização" if len(contas) >= CONTAS else "força bruta",
            "falhas": len(t),
            "contas": len(contas),
            "limite_atingido_em": estouro.isoformat(),
            "entrou_como": entrou,
        })
    return alertas


def main(origem, destino):
    falhas, sucessos, reconhecidas = ler(origem)
    if reconhecidas == 0: sys.exit(2)
    alertas = analisar(falhas, sucessos)
    with open(destino, "w", encoding="utf-8") as f:
        json.dump(alertas, f, ensure_ascii=False, indent=2)
    print(f"{reconhecidas} eventos de login, {len(alertas)} alertas")
    sys.exit(3 if alertas else 0)


if __name__ == "__main__":
    main(*sys.argv[1:3])

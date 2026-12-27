#!/usr/bin/env python3
"""Mostra os caminhos de ataque até o controle do domínio."""
import sys

from grafo import TODOS, arestas, caminhos, conectar, desenhar, ler

inicio = sys.argv[1] if len(sys.argv) > 1 else "ana.souza"
lista = arestas(ler(conectar()))
print(f"Coleta feita como ana.souza, uma conta comum. Ponto de partida: {inicio}\n")
total = 0
for origem in (TODOS, inicio):
    for c in caminhos(lista, origem):
        total += 1
        print(f"[{total}] {desenhar(c)}")
print(f"\n{total} caminho(s) até o controle do domínio.")

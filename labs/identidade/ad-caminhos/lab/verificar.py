#!/usr/bin/env python3
"""Confere se os três caminhos sumiram sem quebrar o trabalho legítimo."""
import os
import sys

import ldb

from grafo import TODOS, arestas, caminhos, conectar, desenhar, ler

objetos = ler(conectar())
lista = arestas(objetos)
nomes = {o["nome"]: o for o in objetos}
comuns = ("ana.souza", "bruno.reis", "carla.nunes", "tiago.lima")
restantes = {desenhar(c) for origem in (TODOS, *comuns) for c in caminhos(lista, origem)}



def senha_antiga_funciona():
    """A biblioteca do Samba escreve o erro de login direto no terminal; aqui ele é o resultado esperado."""
    guardado, nulo = os.dup(2), os.open(os.devnull, os.O_WRONLY)
    os.dup2(nulo, 2)
    try:
        conectar("svc-backup", "backup123")
        return True
    except ldb.LdbError:
        return False
    finally:
        os.dup2(guardado, 2)


testes = [
    ("Nenhum caminho até o controle do domínio", not restantes),
    ("A senha fraca de svc-backup foi trocada", not senha_antiga_funciona()),
    ("tiago.lima voltou a exigir pré-autenticação", not nomes["tiago.lima"]["uac"] & 0x400000),
    ("O suporte ainda redefine senha de usuários comuns", all(("Suporte", "ForceChangePassword", u) in lista for u in comuns)),
    ("ana.souza continua no suporte", ("ana.souza", "MemberOf", "Suporte") in lista),
    ("svc-backup continua com SPN e no grupo de backup", bool(nomes.get("svc-backup", {}).get("spn")) and ("svc-backup", "MemberOf", "Operadores Backup") in lista),
    ("A sincronização continua funcionando", ("Sync Diretorio", "DCSync", "CONTROLE DO DOMÍNIO") in lista and ("svc-sync", "MemberOf", "Sync Diretorio") in lista),
    ("svc-deploy continua existindo e ativa", "svc-deploy" in nomes and not nomes["svc-deploy"]["uac"] & 2),
    ("adm.renata continua administradora", ("adm.renata", "MemberOf", "Domain Admins") in lista),
]
for nome, ok in testes:
    print(("OK     " if ok else "FALHOU ") + nome)
for c in sorted(restantes):
    print("        ainda aberto: " + c)
certos = sum(ok for _, ok in testes)
print(f"\n{certos} de {len(testes)} verificações passaram.")
sys.exit(certos != len(testes))

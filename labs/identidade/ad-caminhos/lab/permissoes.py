#!/usr/bin/env python3
"""Lista as permissões que o laboratório criou em um objeto, com o SDDL para removê-las."""
import re
import subprocess
import sys

from grafo import ALVO, BASE, GET_CHANGES, GET_CHANGES_ALL, MEMBER, RESET, conectar, ler

DIREITOS = {RESET: "ForceChangePassword", MEMBER: "AddMember", GET_CHANGES: "DCSync (parte 1)", GET_CHANGES_ALL: "DCSync (parte 2)"}

if len(sys.argv) != 2:
    raise SystemExit('Uso: permissoes.py "<conta, grupo ou raiz>"\nExemplos: permissoes.py svc-deploy | permissoes.py "Sync Diretorio" | permissoes.py raiz')
objetos = ler(conectar())
nomes = {o["sid"]: o["nome"] for o in objetos}
nome = ALVO if sys.argv[1] == "raiz" else sys.argv[1]
alvo = next((o for o in objetos if o["nome"].lower() == nome.lower()), None)
if not alvo:
    raise SystemExit(f"Objeto não encontrado: {nome}")

print(f"Objeto: {alvo['dn']}\n")
sddl = subprocess.run(["samba-tool", "dsacl", "get", f"--objectdn={alvo['dn']}"], capture_output=True, text=True, check=True).stdout
for ace in re.findall(r"\([^()]*\)", sddl):
    tipo, flags, direitos, guid, _, sid = ace.strip("()").split(";")[:6]
    # Contas e grupos criados no laboratório têm RID a partir de 1000.
    if "ID" in flags or not sid.startswith("S-1-5-21-") or int(sid.rsplit("-", 1)[1]) < 1000:
        continue
    relacao = DIREITOS.get(guid) or ("WriteDacl" if "WD" in direitos else direitos)
    print(f"{nomes.get(sid, sid)} tem {relacao}")
    print(f'  samba-tool dsacl delete --objectdn="{alvo["dn"]}" --sddl="{ace}" >/dev/null\n')

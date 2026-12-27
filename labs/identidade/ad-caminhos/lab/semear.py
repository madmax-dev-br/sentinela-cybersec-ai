#!/usr/bin/env python3
"""Popula LAB.LOCAL com contas, grupos e três caminhos de ataque.

As senhas são de laboratório: o domínio não tem rede e some com o container.
"""
import subprocess

BASE = "DC=lab,DC=local"
RESET = "00299570-246d-11d0-a768-00aa006e0529"       # User-Force-Change-Password
MEMBER = "bf9679c0-0de6-11d0-a285-00aa003049e2"      # atributo member
GET_CHANGES = "1131f6aa-9c07-11d1-f79f-00c04fc2dcd2"
GET_CHANGES_ALL = "1131f6ad-9c07-11d1-f79f-00c04fc2dcd2"


def st(*args):
    r = subprocess.run(["samba-tool", *args], capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(f"samba-tool {' '.join(args)}\n{r.stdout}{r.stderr}")
    return r.stdout.strip()


def sid(nome, tipo="user"):
    for linha in st(tipo, "show", nome, "--attributes=objectSid").splitlines():
        if linha.startswith("objectSid:"):
            return linha.split()[1]
    raise SystemExit(f"SID de {nome} não encontrado")


def ace(alvo, sddl):
    st("dsacl", "set", f"--objectdn={alvo}", f"--sddl={sddl}")


st("domain", "passwordsettings", "set", "--complexity=off", "--min-pwd-length=1", "--history-length=0", "--min-pwd-age=0")
for ou in ("Usuarios", "Servicos"):
    st("ou", "create", f"OU={ou}")

for conta, senha in {
    "ana.souza": "Lab-Ana-2026", "bruno.reis": "Lab-Bruno-2026", "carla.nunes": "Lab-Carla-2026",
    "tiago.lima": "Flamengo2024", "adm.renata": "Lab-Renata-2026-longa",
}.items():
    st("user", "create", conta, senha, "--userou=OU=Usuarios")
for conta, senha in {"svc-backup": "backup123", "svc-deploy": "Lab-Deploy-2026-longa", "svc-sync": "Lab-Sync-2026-longa"}.items():
    st("user", "create", conta, senha, "--userou=OU=Servicos")

for grupo in ("Suporte", "Operadores Backup", "Sync Diretorio", "Infra"):
    st("group", "add", grupo)
st("group", "addmembers", "Suporte", "ana.souza,bruno.reis")
st("group", "addmembers", "Infra", "tiago.lima")
st("group", "addmembers", "Operadores Backup", "svc-backup")
st("group", "addmembers", "Sync Diretorio", "svc-sync")
st("group", "addmembers", "Domain Admins", "adm.renata")

suporte, infra = sid("Suporte", "group"), sid("Infra", "group")
sync, deploy = sid("Sync Diretorio", "group"), sid("svc-deploy")

# Direitos legítimos: o suporte redefine senha de usuários comuns; a sincronização lê segredos do diretório.
for conta in ("ana.souza", "bruno.reis", "carla.nunes", "tiago.lima"):
    ace(f"CN={conta},OU=Usuarios,{BASE}", f"(OA;;CR;{RESET};;{suporte})")
ace(BASE, f"(OA;;CR;{GET_CHANGES};;{sync})")
ace(BASE, f"(OA;;CR;{GET_CHANGES_ALL};;{sync})")

# Caminho 1: conta de serviço com SPN e senha fraca, em grupo aninhado em Domain Admins.
st("spn", "add", "backup/srv-backup.lab.local", "svc-backup")
st("group", "addmembers", "Domain Admins", "Operadores Backup")

# Caminho 2: conta sem pré-autenticação cujo grupo pode incluir membros no grupo de sincronização.
subprocess.run(
    ["ldbmodify", "-H", "/var/lib/samba/private/sam.ldb"], check=True, capture_output=True, text=True,
    input=f"dn: CN=tiago.lima,OU=Usuarios,{BASE}\nchangetype: modify\nreplace: userAccountControl\nuserAccountControl: 4194816\n",
)
ace(f"CN=Sync Diretorio,CN=Users,{BASE}", f"(OA;;WP;{MEMBER};;{infra})")

# Caminho 3: o suporte redefine a senha de uma conta de serviço que altera permissões da raiz do domínio.
ace(f"CN=svc-deploy,OU=Servicos,{BASE}", f"(OA;;CR;{RESET};;{suporte})")
ace(BASE, f"(A;;WD;;;{deploy})")

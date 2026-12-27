#!/bin/sh
# Uma solução possível. Tente resolver antes de abrir.
# Uso: docker exec -i sentinela-ad sh < solucao.sh
set -e
remover() { python3 /lab/permissoes.py "$1" | grep -A1 "$2" | tail -1 | sh; }

# Caminho 1: tira o grupo de backup dos administradores e troca a senha fraca.
samba-tool group removemembers "Domain Admins" "Operadores Backup"
samba-tool user setpassword svc-backup --newpassword="$(head -c 24 /dev/urandom | base64)"

# Caminho 2: volta a exigir pré-autenticação e remove o controle sobre a sincronização.
printf '%s\n' "dn: CN=tiago.lima,OU=Usuarios,DC=lab,DC=local" "changetype: modify" "replace: userAccountControl" "userAccountControl: 512" \
  | ldbmodify -H /var/lib/samba/private/sam.ldb
remover "Sync Diretorio" "AddMember"

# Caminho 3: o suporte não controla contas de serviço e o deploy não altera a raiz.
remover svc-deploy "ForceChangePassword"
remover raiz "svc-deploy tem WriteDacl"

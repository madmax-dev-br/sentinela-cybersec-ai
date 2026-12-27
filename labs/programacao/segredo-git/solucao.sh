#!/bin/bash
# Uma solução possível. Tente resolver antes de abrir.
# Uso: docker exec -i -u aluno sentinela-segredo bash < solucao.sh
set -euo pipefail
cd ~/loja

echo "== 1. Achar"
git log --all --oneline -G 'aurora_live_[0-9a-f]{32}'
antiga=$(git log --all -p | grep -oE 'aurora_live_[0-9a-f]{32}' | sort -u)
id=$(chaves listar | awk -v f="${antiga: -4}" '$4 == f {print $1}')
echo "Chave de final ${antiga: -4}, identificada como $id. Usos:"
chaves uso "$id"

echo "== 2. Trocar e revogar, nesta ordem, para a loja não parar"
nova=$(chaves criar loja | awk 'NR == 1 {print $2}')
(umask 077; echo "AURORA_CHAVE=$nova" > ~/.config/loja.env)
set -a; . ~/.config/loja.env; set +a
python3 app.py
chaves revogar "$id"

echo "== 3. Limpar o histórico, em todos os branches e tags"
echo "$antiga==>CHAVE-REMOVIDA" > /tmp/trocas.txt
git filter-repo --sensitive-data-removal --force --replace-text /tmp/trocas.txt
rm /tmp/trocas.txt
git push -q --force --mirror origin

echo "== 4. Impedir a repetição"
mkdir -p .githooks
cat > .githooks/pre-commit <<'FIM'
#!/bin/bash
# Examina só as linhas que entram neste commit e não mostra o segredo.
if git diff --cached --text -U0 --no-ext-diff | grep -E '^\+' | grep -qE 'aurora_live_[0-9a-f]{32}'; then
  echo "Commit barrado: há uma chave da API nas linhas adicionadas." >&2
  exit 1
fi
FIM
chmod +x .githooks/pre-commit
git config core.hooksPath .githooks
git add .githooks
git commit -q -m "Barra chaves da API antes do commit"
git push -q origin main

python3 /lab/verificar.py

#!/bin/bash
# Uma solução possível. Tente resolver antes de abrir.
# Uso: docker exec -i sentinela-continuidade bash < solucao.sh
set -euo pipefail
[ -f /lab/inicio ] || python3 /lab/cenario.py iniciar

echo "== 1. Guardar os dados danificados, antes de mexer"
mkdir -p /evidencia/srv-agenda && cp -a /srv/agenda/. /evidencia/srv-agenda/

echo "== 2. Testar cada cópia fora do lugar definitivo"
for c in /copias/agenda-*.tar.gz; do
  t=$(mktemp -d); tar -xzf "$c" -C "$t"
  echo "$(basename "$c"): $(python3 /opt/agenda/conferir.py "$t" || true)"
  rm -rf "$t"
done

echo "== 3. Achar o começo do estrago no diário"
D=/copias/diario/2026-12-14.jsonl
python3 - "$D" <<'PY' | tee /tmp/contas
import json, sys
from collections import Counter
ops = [json.loads(l) for l in open(sys.argv[1])]
for conta, n in Counter(o["conta"] for o in ops).items():
    print(conta, n, next(o["hora"] for o in ops if o["conta"] == conta))
PY
CORTE=$(awk '$1 == "suporte2" {print $3}' /tmp/contas)

echo "== 4. Restaurar a cópia íntegra e reaplicar o diário até antes de $CORTE"
N=$(mktemp -d)
tar -xzf /copias/agenda-2026-12-14-0600.tar.gz -C "$N"
python3 /opt/agenda/reaplicar.py --banco "$N/agenda.db" --diario "$D" --antes-de "$CORTE"
python3 /opt/agenda/conferir.py "$N"
servico parar
find /srv/agenda -mindepth 1 -delete
cp -r "$N"/. /srv/agenda/ && rm -rf "$N"
chown -R svc-agenda:svc-agenda /srv/agenda && chmod -R u=rwX,g=rX,o= /srv/agenda
servico iniciar

echo "== 5. Rotina: conta própria, nome novo a cada cópia, teste de restauração"
cat > /opt/rotina/copiar.sh <<'ROTINA'
#!/bin/bash
# Rotina de cópia da agenda. Só ganha o nome final depois de restaurar e passar na conferência.
set -euo pipefail
ORIGEM="${ORIGEM:-/srv/agenda}"
DESTINO="${DESTINO:-/copias}"
FINAL="$DESTINO/agenda-$(date +%Y-%m-%d-%H%M%S).tar.gz"
TESTE=$(mktemp -d)
PARCIAL="$FINAL.parcial"
trap 'rm -rf "$TESTE" "$PARCIAL"' EXIT

tar -czf "$PARCIAL" -C "$ORIGEM" .
tar -xzf "$PARCIAL" -C "$TESTE"
python3 /opt/agenda/conferir.py "$TESTE"
[ ! -e "$FINAL" ]
mv "$PARCIAL" "$FINAL"
echo "Cópia testada: $FINAL"
ROTINA
sed -i 's/^CONTA=.*/CONTA=cofre/' /opt/rotina/rotina.conf
chown -R root:root /opt/rotina && chmod 755 /opt/rotina /opt/rotina/copiar.sh
chown -R cofre:cofre /copias && chmod -R u=rwX,go=rX /copias

cat > /opt/rotina/RUNBOOK.md <<'MD'
# Restauração da agenda
1. Copie `/srv/agenda` para `/evidencia`.
2. Teste as cópias em uma pasta temporária com `conferir.py`. Use a mais recente que passar.
3. Descubra no diário quando o estrago começou.
4. Reaplique o diário com `reaplicar.py --antes-de <hora>`. Sem este passo, perde-se tudo desde a cópia.
5. Troque os dados, ajuste dono e permissões, e rode `servico iniciar`.
MD

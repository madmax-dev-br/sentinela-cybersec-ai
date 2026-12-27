#!/bin/sh
# Cria o domínio LAB.LOCAL na primeira execução e inicia o controlador de domínio.
set -e
rm -f /tmp/pronto
if [ ! -f /var/lib/samba/private/sam.ldb ]; then
  samba-tool domain provision --realm=LAB.LOCAL --domain=LAB --server-role=dc \
    --dns-backend=NONE --host-ip=127.0.0.1 --adminpass="$(cat /proc/sys/kernel/random/uuid)-Aa1" \
    --option="interfaces=lo" --option="bind interfaces only=yes" \
    --option="posix:eadb=/var/lib/samba/private/eadb.tdb" >/tmp/provisao.log 2>&1 \
    || { cat /tmp/provisao.log; exit 1; }
  python3 /lab/semear.py
fi
samba --foreground --no-process-group &
PID=$!
i=0
until ldapsearch -x -H ldap://127.0.0.1 -b '' -s base >/dev/null 2>&1; do
  i=$((i + 1)); [ $i -gt 60 ] && { echo "O domínio não iniciou."; exit 1; }
  sleep 1
done
touch /tmp/pronto
echo "Domínio LAB.LOCAL pronto."
wait $PID

#!/bin/bash
# Uso: servico iniciar|parar|estado
P=/run/agenda.pid
vivo() { [ -s $P ] && kill -0 "$(cat $P)" 2>/dev/null; }
case "$1" in
  iniciar)
    vivo && { echo "Já está no ar."; exit 0; }
    setpriv --reuid=svc-agenda --regid=svc-agenda --init-groups python3 /opt/agenda/agenda.py >/var/log/agenda.log 2>&1 &
    echo $! > $P
    sleep 1
    if vivo; then echo "No ar em http://127.0.0.1:8080"; else echo "Não subiu:"; tail -n 1 /var/log/agenda.log; exit 1; fi ;;
  parar)
    vivo && kill "$(cat $P)"; rm -f $P; echo "Parado." ;;
  estado)
    if vivo; then echo "No ar."; else echo "Parado."; exit 1; fi ;;
  *) echo "Uso: servico iniciar|parar|estado"; exit 2 ;;
esac

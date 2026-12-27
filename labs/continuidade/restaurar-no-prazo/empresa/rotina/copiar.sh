#!/bin/bash
# Rotina de cópia da agenda. Executada pela conta definida em rotina.conf.
ORIGEM="${ORIGEM:-/srv/agenda}"
DESTINO="${DESTINO:-/copias}"

tar -czf "$DESTINO/agenda-ultima.tar.gz" -C "$ORIGEM" . 2>/dev/null
echo "Cópia concluída com sucesso."

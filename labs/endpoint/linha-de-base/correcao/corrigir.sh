#!/bin/bash
# Suas correções. O script roda como root e pode ser repetido quantas vezes você quiser.
#   docker exec sentinela-endpoint bash /correcao/corrigir.sh
#   docker exec sentinela-endpoint python3 /lab/medir.py
set -eu

# Exemplo, desativado:
# chmod 640 /caminho/do/arquivo

# Deixe por último: aplica o que mudou em /etc/servicos.
servico aplicar

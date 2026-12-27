#!/bin/bash
# Roda dentro de /pki, que começa vazia a cada verificação.
set -e

# Ponto de partida: um certificado autoassinado, que nenhum cliente tem como conferir.
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -noenc \
  -keyout servidor.key -out servidor.crt -days 3650 -subj "/CN=api"

# 1. Crie a autoridade: ca.key e ca.crt.
#    Ela precisa declarar que é uma autoridade (basicConstraints) e para que
#    a chave serve (keyUsage).

# 2. Troque o certificado do servidor por um emitido pela autoridade.
#    São três passos: gerar a chave, gerar o pedido (openssl req) e assinar
#    o pedido (openssl x509 -req). O nome vai em subjectAltName, e o uso,
#    em extendedKeyUsage.

# 3. Faça o mesmo para o cliente: cliente.key e cliente.crt, com CN=estoque.

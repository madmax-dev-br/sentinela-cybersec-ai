#!/bin/bash
# Uma solução possível. Tente resolver antes de abrir.
set -e
curva="-newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -noenc"

# A autoridade: pode assinar certificados e listas de revogação, e mais nada.
openssl req -x509 $curva -keyout ca.key -out ca.crt -days 1825 \
  -subj "/O=Loja Aurora/CN=Autoridade Interna" \
  -addext "basicConstraints=critical,CA:TRUE,pathlen:0" \
  -addext "keyUsage=critical,keyCertSign,cRLSign"

emitir() { # nome do arquivo, titular, extensões
  openssl req -new $curva -keyout "$1.key" -out "$1.csr" -subj "$2"
  openssl x509 -req -in "$1.csr" -CA ca.crt -CAkey ca.key -days 30 -out "$1.crt" \
    -extfile <(printf 'basicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature\n%s\n' "$3")
}

emitir servidor "/O=Loja Aurora/CN=api.loja.example" \
  $'extendedKeyUsage=serverAuth\nsubjectAltName=DNS:api.loja.example'
emitir cliente "/O=Loja Aurora/CN=estoque" "extendedKeyUsage=clientAuth"

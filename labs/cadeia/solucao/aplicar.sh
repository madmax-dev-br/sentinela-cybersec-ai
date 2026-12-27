#!/bin/sh
# Aplica uma solução possível. O último passo depende do digest da imagem que VOCÊ construiu.
# Rode na pasta labs/cadeia, com o laboratório ligado. Sobrescreve os arquivos de projeto/.
set -e
cp solucao/Dockerfile solucao/requirements.txt solucao/pipeline.yml solucao/politica.yml projeto/
docker compose build notas
docker save sentinela-cadeia-notas > entrega/imagem.tar
docker exec sentinela-fabrica fabrica rodar
digest=$(docker exec sentinela-fabrica fabrica digest)
sed "s|image: .*|image: registro.example/loja-aurora/notas@$digest|" projeto/implantacao.yml > projeto/implantacao.novo
mv projeto/implantacao.novo projeto/implantacao.yml
docker exec sentinela-fabrica python3 /lab/verificar.py

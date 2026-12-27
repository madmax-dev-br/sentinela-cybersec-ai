#!/bin/bash
# Uma solução possível. Tente resolver antes de abrir.
# Uso: docker exec -i sentinela-forense bash < solucao.sh
set -e
cd ~
ORIG=evidencia/servidor.img; C=trabalho/copia.img
echo "1. Conferir o hash com o registro de custódia e trabalhar em uma cópia"
sha256sum $ORIG; grep SHA-256 /lab/custodia.txt
chmod 400 $ORIG; cp $ORIG $C; chmod 600 $C
HASH=$(sha256sum $ORIG | cut -d' ' -f1)
ler() { icat $C "$(fls -r -p $C | awk -v f="$1" -F'\t' '$2 == f {gsub(/[^0-9]/, "", $1); print $1}')"; }

echo; echo "2. O fuso do servidor e os acessos aceitos"
ler etc/timezone
ler var/log/auth.log | grep Accepted
ORIGEM=$(ler var/log/auth.log | awk '/Accepted password/ {print $11}')
ENTRADA=$(ler var/log/auth.log | awk '/Accepted password/ {print $3}')
ENTRADA_UTC=$(date -u -d "2026-12-12 $ENTRADA -0300" +%Y-%m-%dT%H:%MZ)

echo; echo "3. Chaves e tarefas agendadas"
ler home/deploy/.ssh/authorized_keys
fls -r -p $C | grep cron.d

echo; echo "4. Linha do tempo dos arquivos na madrugada do dia 12, em UTC"
fls -r -m / $C > trabalho/corpo.txt
mactime -b trabalho/corpo.txt -d -z UTC 2026-12-12 | tee trabalho/arquivos.csv | cut -c1-150
echo "O mtime do arquivo do cron é de 2025; o ctime mostra a hora verdadeira:"
I=$(fls -r -p $C | awk -F'\t' '$2 == "etc/cron.d/certbot-renova" {gsub(/[^0-9]/, "", $1); print $1}')
istat -z UTC $C "$I" | grep -A6 "Inode Times"

echo; echo "5. Arquivo apagado"
fls -r -d -p $C
A=$(fls -r -d -p $C | awk -F'\t' '$2 ~ /a9.woff2/ {gsub(/[^0-9]/, "", $1); print $1}')
icat $C "$A" > trabalho/recuperado; head -3 trabalho/recuperado; istat -z UTC $C "$A" | grep -i deleted
TIT=$(tail -n +2 trabalho/recuperado | cut -d';' -f2 | sort -u | wc -l)
ler var/log/nginx/access.log | grep a9.woff2
BAIXOU=$(ler var/log/nginx/access.log | awk '/a9.woff2/ && $9 == 200 {print $1}')

cat > respostas.txt <<R
sha256=$HASH
conta=deploy
origem=$ORIGEM
entrada_utc=$ENTRADA_UTC
chave=suporte@manutencao
agenda=/etc/cron.d/certbot-renova
agenda_utc=2026-12-12T04:52Z
apagado=/var/www/html/static/fonts/a9.woff2
titulares=$TIT
baixou=$BAIXOU
R
cat > linha-do-tempo.csv <<R
utc;fonte;fato;certeza
2026-12-12T04:12Z;auth.log;Começam as falhas de senha da conta deploy, de 203.0.113.77;registrado
2026-12-12T04:41Z;auth.log;Senha aceita para deploy, da mesma origem;registrado
2026-12-12T04:44Z;auth.log;sudo abre um shell de root;registrado
2026-12-12T04:47Z;ctime de authorized_keys;Chave suporte@manutencao acrescentada;registrado
2026-12-12T04:52Z;ctime de certbot-renova;Tarefa agendada criada, com mtime falso de 2025;registrado
2026-12-12T05:01Z;mtime do inode apagado;Base de notas gravada com nome de fonte;registrado
2026-12-12T05:03Z;access.log;198.51.100.140 baixa o arquivo por completo;registrado
2026-12-12T05:06Z;dtime do inode;Arquivo apagado para esconder a cópia;registrado
R
echo; python3 /lab/verificar.py

#!/bin/bash
# Uma solução possível. Tente resolver antes de abrir.
# Uso: docker exec -i sentinela-captura bash < solucao.sh
C=/lab/captura.pcap
consultas() { tshark -r $C -Y 'dns.flags.response == 0' -T fields -e ip.src -e dns.qry.type -e dns.qry.name 2>/dev/null; }

echo "Consultas por domínio de base, com o total de caracteres enviados:"
consultas | awk '{n=split($3,p,"."); d=p[n-1]"."p[n]; q[d]++; c[d]+=length($3)} END {for (d in q) print q[d], c[d], d}' | sort -k2 -rn

echo; echo "Quem consulta registros TXT (tipo 16):"
consultas | awk '$2 == 16 {print $1}' | sort | uniq -c

D=cdn-metricas.example
consultas | awk -v d="$D" 'index($3, d) {print $3}' | sort -t. -k1,1n > /tmp/tunel.txt
python3 - <<'PY'
import base64
def ler(nome):
    p = "".join(nome.split(".")[1:-3]).upper()
    return base64.b32decode(p + "=" * (-len(p) % 8))
linhas = open("/tmp/tunel.txt").read().split()
arquivo, dados = ler(linhas[0]).decode(), b"".join(map(ler, linhas[1:]))
print(f"\nArquivo {arquivo}, {len(dados)} bytes. Início:\n{dados[:90].decode()}...")
open("/tmp/resposta", "w").write(f"arquivo={arquivo} bytes={len(dados)} consultas={len(linhas)}")
PY
python3 /lab/conferir.py host=10.20.0.47 dominio=$D $(cat /tmp/resposta)

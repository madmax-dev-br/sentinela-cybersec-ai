"""Prepara o servidor danificado e inicia o relógio. Uso: cenario.py iniciar"""
import os
import shutil
import subprocess
import sys
import time

if sys.argv[1:] != ["iniciar"]:
    sys.exit(__doc__)
subprocess.run(["servico", "parar"], stdout=subprocess.DEVNULL)
for pasta in ("/srv/agenda", "/evidencia"):
    for nome in os.listdir(pasta):
        c = os.path.join(pasta, nome)
        shutil.rmtree(c) if os.path.isdir(c) and not os.path.islink(c) else os.remove(c)
subprocess.run(["tar", "-xf", "/lab/dano.tar", "-C", "/srv/agenda"], check=True)
subprocess.run("chown -R svc-agenda:svc-agenda /srv/agenda && chmod -R u=rwX,g=rX,o= /srv/agenda", shell=True, check=True)
if os.path.exists("/lab/fim"):
    os.remove("/lab/fim")
with open("/lab/inicio", "w") as f:
    f.write(str(time.time()))
print("""Segunda-feira, 14/12/2026. Às 9h52, a agenda da Clínica Vale Verde parou.
RTO: 40 minutos, contados a partir de agora. RPO: 60 minutos antes da parada.
O relógio está correndo.""")

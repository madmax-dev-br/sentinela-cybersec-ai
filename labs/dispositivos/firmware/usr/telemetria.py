"""Envia a temperatura e o alarme ao serviço do fabricante, uma vez por segundo."""
import json
import os
import time
import urllib.request

import comum

while True:
    temperatura = float(comum.ler("sensor.txt", "5.0"))
    medida = {
        "serie": comum.fabrica()["serie"],
        "temperatura": temperatura,
        "alarme": temperatura > float(comum.ler("limite.txt", "8.0")),
    }
    chave = comum.config()["nuvem"]["chave"]
    pedido = urllib.request.Request(os.environ["FC200_NUVEM"], data=json.dumps(medida).encode(), headers={"X-Chave": chave})
    try:
        urllib.request.urlopen(pedido, timeout=3).close()
    except OSError:
        pass  # sem rede, tenta de novo no próximo segundo
    time.sleep(1)

"""Monta os dados fictícios da clínica. Só usa a biblioteca padrão e sempre produz o mesmo resultado."""
import hashlib
import io
import json
import os
import random
import sqlite3
import tarfile
from datetime import datetime, timedelta

R = random.Random(16)
DIA = "2026-12-14"
INICIO_ESTRAGO = datetime.fromisoformat(f"{DIA}T09:41:07")
PARADA = datetime.fromisoformat(f"{DIA}T09:52:00")
RPO = timedelta(minutes=60)


def digest(consultas):
    return hashlib.sha256(json.dumps([[i, *consultas[i]] for i in sorted(consultas)]).encode()).hexdigest()


def aplicar(consultas, op):
    if op["acao"] == "marcar":
        consultas[op["consulta"]] = [op["paciente"], op["dia"], "marcada"]
    else:
        consultas[op["consulta"]][2] = "cancelada"


def banco(consultas, anexos, op):
    caminho = "/tmp/agenda.db"
    if os.path.exists(caminho):
        os.remove(caminho)
    con = sqlite3.connect(caminho)
    con.executescript("""CREATE TABLE consultas (id INTEGER PRIMARY KEY, paciente TEXT, dia TEXT, situacao TEXT);
        CREATE TABLE anexos (nome TEXT PRIMARY KEY, sha256 TEXT);
        CREATE TABLE controle (seq INTEGER, hora TEXT);""")
    con.executemany("INSERT INTO consultas VALUES (?,?,?,?)", [(i, *v) for i, v in consultas.items()])
    con.executemany("INSERT INTO anexos VALUES (?,?)", [(n, hashlib.sha256(c).hexdigest()) for n, c in anexos.items()])
    con.execute("INSERT INTO controle VALUES (?,?)", (op["seq"], op["hora"]))
    con.commit()
    con.close()
    with open(caminho, "rb") as f:
        dados = f.read()
    os.remove(caminho)
    return dados


def copia(nome, arquivos, quando):
    ts = datetime.fromisoformat(quando).timestamp()
    with tarfile.open(f"/copias/{nome}", "w:gz") as t:
        for caminho, dados in arquivos.items():
            i = tarfile.TarInfo(f"./{caminho}")
            i.size, i.mtime, i.mode = len(dados), int(ts), 0o640
            i.uid = i.gid = 1101
            i.uname = i.gname = "svc-agenda"
            t.addfile(i, io.BytesIO(dados))
    os.utime(f"/copias/{nome}", (ts, ts))


# 1. Uma sequência de operações legítimas, de segunda às 6h até a parada.
consultas = {i: [f"Paciente Fictício {i}", f"2026-12-{R.randrange(15, 31)}", "marcada"] for i in range(1, 401)}
anexos = {f"exame-{i:03}.txt": f"Exame fictício {i}. Valor: {R.randrange(1000)}.\n".encode() + R.randbytes(1500).hex().encode()
          for i in range(1, 61)}
ops, hora, proximo = [], datetime.fromisoformat(f"{DIA}T05:58:00"), 401
while hora < PARADA:
    if R.random() < 0.75:
        ops.append({"hora": hora, "conta": "recepcao", "acao": "marcar", "consulta": proximo,
                    "paciente": f"Paciente Fictício {proximo}", "dia": f"2026-12-{R.randrange(15, 31)}"})
        proximo += 1
    else:
        ops.append({"hora": hora, "conta": "recepcao", "acao": "cancelar", "consulta": R.randrange(1, 401)})
    hora += timedelta(seconds=R.randrange(40, 150))
# 2. O estrago começa antes da parada: uma conta estranha cancela tudo em sequência.
hora = INICIO_ESTRAGO
for i in range(1, 301):
    ops.append({"hora": hora, "conta": "suporte2", "acao": "cancelar", "consulta": i})
    hora += timedelta(seconds=2)
ops.sort(key=lambda o: o["hora"])
for n, o in enumerate(ops, 1):
    o["seq"] = n
    o["hora"] = o["hora"].isoformat()

# 3. Estados legítimos aceitos: só hashes, com a hora de cada um.
estados, atual, foto6, foto9 = {}, {k: list(v) for k, v in consultas.items()}, None, None
for o in ops:
    if o["conta"] != "recepcao":
        continue
    if o["hora"] < f"{DIA}T09:00" :
        foto9 = o
    aplicar(atual, o)
    estados[digest(atual)] = o["hora"]
    if o["hora"] < f"{DIA}T06:00":
        foto6 = o


def ate(op):
    c = {k: list(v) for k, v in consultas.items()}
    for o in ops:
        if o["seq"] <= op["seq"]:
            aplicar(c, o)
    return c


os.makedirs("/copias/diario")
pasta = {f"anexos/{n}": c for n, c in anexos.items()}
copia(f"agenda-{DIA}-0600.tar.gz", {"agenda.db": banco(ate(foto6), anexos, foto6), **pasta}, f"{DIA}T06:00:00")
parcial = dict(list(pasta.items())[:23])
copia(f"agenda-{DIA}-0900.tar.gz", {"agenda.db": banco(ate(foto9), anexos, foto9), **parcial}, f"{DIA}T09:00:00")
dano = {"agenda.db": R.randbytes(61440), **{k: R.randbytes(len(v)) for k, v in pasta.items()},
        "LEIA.txt": "Texto fictício do curso. Em um ataque real, aqui estaria a nota de resgate.\n".encode()}
copia(f"agenda-{DIA}-1000.tar.gz", dano, f"{DIA}T10:00:00")
with open(f"/copias/diario/{DIA}.jsonl", "w", encoding="utf-8") as f:
    for o in ops:
        f.write(json.dumps({"seq": o["seq"], **{k: v for k, v in o.items() if k != "seq"}}, ensure_ascii=False) + "\n")
with open("/copias/rotina.log", "w", encoding="utf-8") as f:
    for h in ("0600", "0900", "1000"):
        f.write(f"{DIA} {h[:2]}:{h[2:]} Cópia concluída com sucesso.\n")
with tarfile.open("/lab/dano.tar", "w") as t:
    for caminho, dados in dano.items():
        i = tarfile.TarInfo(caminho)
        i.size, i.mode = len(dados), 0o640
        t.addfile(i, io.BytesIO(dados))
json.dump({"estados": estados, "anexos": {n: hashlib.sha256(c).hexdigest() for n, c in anexos.items()},
           "dano": hashlib.sha256(dano["agenda.db"]).hexdigest(), "limite": (PARADA - RPO).isoformat()},
          open("/lab/gabarito.json", "w"))
os.system("chown -R svc-agenda:svc-agenda /copias && chmod -R u=rwX,g=rwX,o=rX /copias && mkdir -p /srv/agenda /evidencia")

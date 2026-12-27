"""Gera os eventos fictícios e o gabarito. Roda uma vez, na construção da imagem."""
import hashlib, json, random, sys
sys.path.insert(0, "/lab")
from base import indicadores
from datetime import datetime, timedelta

r = random.Random(20261220)
ind = {k: v["valor"] for k, v in indicadores().items()}
WSCRIPT, SCHTASKS = ind["IND-08"], hashlib.sha256(b"schtasks").hexdigest()
h = lambda s: hashlib.sha256(("evento-17b-" + s).encode()).hexdigest()
ests = [f"EST-{n:02d}" for n in range(1, 41)]
inicio = datetime(2026, 12, 10)
evs = []


def ev(quando, maquina, mau=False, **campos):
    evs.append(({"hora": quando.strftime("%Y-%m-%dT%H:%M:%SZ"), "maquina": maquina, **campos}, mau))


def expediente(dia):
    return inicio + timedelta(days=dia, hours=11, seconds=r.randrange(9 * 3600))


def nome(quando, m, dominio, mau=False):
    ev(quando, m, mau, tipo="dns", dominio=dominio)


def web(quando, m, dominio, ip, caminho="/", porta=443, mau=False):
    esquema = "http" if porta in (80, 8443) and mau else "https"
    host = dominio if porta in (80, 443) else f"{dominio}:{porta}"
    ev(quando, m, mau, tipo="web", dominio=dominio, destino_ip=ip, porta=porta, url=f"{esquema}://{host}{caminho}")


def proc(quando, m, processo, pai, linha, sha, mau=False):
    ev(quando, m, mau, tipo="processo", processo=processo, pai=pai, linha=linha, sha256=sha)


# Rotina
COMUNS = [("portal.ipe.example", "203.0.113.10"), ("correio.ipe.example", "203.0.113.11"), ("cotacoes.example", "203.0.113.52"), ("tempo.example", "203.0.113.61")]
for dia in range(10):
    for m in ests:
        ip = lambda: None
        nome(inicio + timedelta(days=dia, hours=10, seconds=r.randrange(1800)), m, ind["IND-11"])
        for _ in range(r.randrange(2, 5)):
            d, i = r.choice(COMUNS); web(expediente(dia), m, d, i, r.choice(["/", "/painel", "/lista?p=2"]))
        if r.random() < .30:
            web(expediente(dia), m, "cdn-arquivos.example", "203.0.113.90", f"/u/{r.randrange(16**6):06x}/{r.choice(['contrato.pdf', 'planilha.xlsx', 'fotos.zip'])}")
        if r.random() < .22:
            web(expediente(dia), m, "sementes-boavista.example", ind["IND-02"], "/catalogo")
        if r.random() < .15:
            web(expediente(dia), m, "rastreio-vento.example", ind["IND-05"], "/entrega")
        if r.random() < .12:
            web(expediente(dia), m, r.choice(["agenda-rural.example", "folha.example"]), f"192.0.2.{r.choice([14, 87, 201])}", "/app")
        if r.random() < .25:
            ev(expediente(dia), m, tipo="conexao", destino_ip=ind["IND-12"], porta=9100)
        if r.random() < .20:
            proc(inicio + timedelta(days=dia, hours=11, seconds=r.randrange(900)), m, "wscript.exe", "explorer.exe", r"wscript.exe \\arquivos\netlogon\impressoras.vbs", WSCRIPT)
for m in r.sample(ests, 3):
    web(expediente(r.randrange(10)), m, "boleto-coop.example", "203.0.113.171", "/pagar")
for m in r.sample(ests, 4):
    web(expediente(r.randrange(10)), m, "entrega-notas.example", "203.0.113.172", "/buques")
# Tarefas agendadas legítimas, parecidas com a do ataque
for m in ests:
    q = expediente(r.randrange(10))
    proc(q, m, "schtasks.exe", "wscript.exe", r'schtasks /create /tn "Inventario TI" /tr "C:\Program Files\Inventario\coleta.exe" /sc daily', SCHTASKS)
for m in r.sample(ests, 14):
    q, u = expediente(r.randrange(10)), m[-2:]
    proc(q, m, "schtasks.exe", "atualiza-chat.exe", rf'schtasks /create /tn "Chat Atualizador" /tr "C:\Users\u{u}\AppData\Roaming\Chat\atualiza-chat.exe" /sc daily', SCHTASKS)
for m in r.sample(ests, 9):
    proc(expediente(r.randrange(10)), m, "schtasks.exe", "msiexec.exe", r'schtasks /create /tn "Leitor PDF" /tr "C:\Program Files\Leitor\atualiza.exe" /sc weekly', SCHTASKS)


def ordens(m, comeco, dominio, ip, minutos, quantas):
    for n in range(quantas):
        q = comeco + timedelta(minutes=n * minutos, seconds=r.randrange(20))
        nome(q, m, dominio, True); web(q + timedelta(seconds=1), m, dominio, ip, "/f?s=" + m[-2:], 8443, True)


# EST-07: a campanha como descrita no relatório
q = datetime(2026, 12, 14, 13, 22, 10)
nome(q, "EST-07", ind["IND-01"], True)
web(q + timedelta(seconds=1), "EST-07", ind["IND-01"], ind["IND-02"], "/nota/88213", mau=True)
ev(q + timedelta(seconds=9), "EST-07", True, tipo="web", dominio="cdn-arquivos.example", destino_ip="203.0.113.90", porta=80, url=ind["IND-04"])
ev(q + timedelta(seconds=11), "EST-07", True, tipo="arquivo", nome=r"C:\Users\u07\Downloads\nota.js", sha256=ind["IND-06"])
proc(q + timedelta(seconds=40), "EST-07", "schtasks.exe", "wscript.exe", r'schtasks /create /tn "Atualizador NFe" /tr "wscript.exe C:\Users\u07\AppData\Roaming\nfe\nota.js" /sc minute /mo 30', SCHTASKS, True)
ordens("EST-07", q + timedelta(minutes=2), ind["IND-09"], ind["IND-07"], 30, 40)
# EST-22: notebook sem agente; só a rede registra
q = datetime(2026, 12, 16, 17, 5, 44)
nome(q, "EST-22", ind["IND-01"], True)
web(q + timedelta(seconds=1), "EST-22", ind["IND-01"], ind["IND-02"], "/nota/90117", mau=True)
ordens("EST-22", q + timedelta(minutes=3), ind["IND-09"], ind["IND-07"], 30, 25)
# EST-31: outra versão, com domínio, servidor, arquivo e nomes novos
q = datetime(2026, 12, 18, 12, 41, 3)
web(q, "EST-31", "consulta-danfe.example", "198.51.100.61", "/nota/93340", mau=True)
ev(q + timedelta(seconds=12), "EST-31", True, tipo="arquivo", nome=r"C:\Users\u31\Downloads\danfe.js", sha256=h("nova"))
proc(q + timedelta(seconds=38), "EST-31", "schtasks.exe", "cscript.exe", r'schtasks /create /tn "Rotina Fiscal" /tr "cscript.exe C:\Users\u31\AppData\Roaming\fiscal\d.js" /sc hourly', SCHTASKS, True)
ordens("EST-31", q + timedelta(minutes=4), "remessa-fiscal.example", "198.51.100.62", 60, 18)

evs.sort(key=lambda e: e[0]["hora"])
maus = []
with open("/lab/eventos.jsonl", "w", encoding="utf-8") as f:
    for n, (e, mau) in enumerate(evs, 1):
        e = {"id": f"E{n:05d}", **e}
        if mau:
            maus.append(h(e["id"]))
        f.write(json.dumps(e, ensure_ascii=False) + "\n")

V, C, L, R, I = "vencido", "compartilhado", "legitimo", "revogado", "interno"
certo = {"IND-02": [C], "IND-03": [L, C], "IND-05": [V], "IND-08": [L], "IND-10": [R, L], "IND-11": [L], "IND-12": [I], "IND-13": [V], "IND-14": [C]}
triagem = {}
for n in ind:
    motivos = certo.get(n)
    triagem[n] = {"decisao": h(f"{n}:{'descartar' if motivos else 'detectar'}"), "motivos": [h(f"{n}:{m}") for m in motivos or []]}
json.dump({"maus": sorted(maus), "triagem": triagem}, open("/lab/gabarito.json", "w"))
print(len(evs), "eventos,", len(maus), "do ataque")

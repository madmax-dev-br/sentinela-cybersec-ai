"""Leitura do pacote, das decisões e dos eventos. Usado por consultar.py e verificar.py."""
import csv, ipaddress, json, re
from datetime import date, timedelta

HOJE = date(2026, 12, 20)
LIMITE = {"ip": 30, "url": 30, "dominio": 90, "hash": 365}
TIPOS = {"domain-name": "dominio", "ipv4-addr": "ip", "url": "url", "file": "hash"}


def indicadores(caminho="/entrada/pacote.json"):
    objetos = json.load(open(caminho, encoding="utf-8"))["objects"]
    vistos = {o["sighting_of_ref"]: date.fromisoformat(o["last_seen"][:10]) for o in objetos if o["type"] == "sighting"}
    saida = {}
    for o in objetos:
        if o["type"] != "indicator":
            continue
        objeto, valor = re.fullmatch(r"\[([a-z0-9-]+):.*? (?:=|ISSUBSET) '([^']+)'\]", o["pattern"]).groups()
        tipo = TIPOS[objeto]
        visto = vistos.get(o["id"])
        fim = date.fromisoformat(o["valid_until"][:10]) if "valid_until" in o else None
        teto = min([d for d in (visto and visto + timedelta(days=LIMITE[tipo]), fim) if d], default=None)
        saida[o["name"]] = {"tipo": tipo, "valor": valor, "visto": visto, "fim": fim, "teto": teto, "objeto": o}
    return saida


def bate(ind, ev):
    tipo, valor = ind["tipo"], ind["valor"]
    if tipo == "dominio":
        nome = ev.get("dominio", "")
        return nome == valor or nome.endswith("." + valor)
    if tipo == "ip":
        return "destino_ip" in ev and ipaddress.ip_address(ev["destino_ip"]) in ipaddress.ip_network(valor)
    if tipo == "url":
        return ev.get("url") == valor
    return ev.get("sha256") == valor


def eventos(caminho="/lab/eventos.jsonl"):
    return [json.loads(l) for l in open(caminho, encoding="utf-8")]


OPERADORES = {
    "igual": lambda a, b: a == b,
    "contem": lambda a, b: b in a,
    "comeca": lambda a, b: a.startswith(b),
    "termina": lambda a, b: a.endswith(b),
}


def regra_bate(regra, ev):
    """Todas as condições precisam bater. Em cada uma, `valor` pode ser um texto ou uma lista de alternativas."""
    for c in regra["condicoes"]:
        alternativas = c["valor"] if isinstance(c["valor"], list) else [c["valor"]]
        campo = str(ev.get(c["campo"], "")).lower()
        if not campo or not any(v and OPERADORES[c["op"]](campo, str(v).lower()) for v in alternativas):
            return False
    return bool(regra["condicoes"])


def decisoes(caminho="/trabalho/decisao.csv"):
    with open(caminho, encoding="utf-8-sig") as f:
        return {l["indicador"].strip().upper(): {k: (v or "").strip().lower() for k, v in l.items() if k} for l in csv.DictReader(f, delimiter=";")}

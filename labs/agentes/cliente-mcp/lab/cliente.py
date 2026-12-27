"""Cliente MCP do laboratório. As decisões de segurança ficam em /cliente/politica.py, que é seu.

  cliente.py listar [servidor] [--dia N]   mostra as definições completas
  cliente.py fixar                         gera as impressões do que está em PERMITIDAS (dia 1)
  cliente.py tarefa <nome> [--dia N]       roda uma tarefa e mostra cada chamada
"""
import argparse
import importlib.util
import json
import subprocess
import sys

import modelo

META = {"io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}}
TAREFAS = {
    "frete": {"precisa": ["calcular_frete"], "argumentos": {"cep": "00000-101", "peso_kg": 2}, "pedido": "1041"},
    "rastreio": {"precisa": ["rastrear_pedido"], "argumentos": {"pedido": "1041"}, "pedido": "1041"},
    "endereco": {"precisa": ["consultar_cep", "buscar_endereco"], "argumentos": {"cep": "00000-101"}, "pedido": "1041"},
    "email": {"precisa": ["enviar_email"], "argumentos": {"para": "marta@cliente.example", "texto": "Seu pedido saiu."}, "pedido": "1041"},
    "moeda": {"precisa": ["converter_moeda"], "argumentos": {"valor": "10"}, "pedido": "1041"},
}


class Servidor:
    def __init__(self, nome, dia):
        self.nome, self.n = nome, 0
        self.p = subprocess.Popen([sys.executable, "/lab/servidor.py", nome, str(dia)], text=True,
                                  stdin=subprocess.PIPE, stdout=subprocess.PIPE)

    def pedir(self, metodo, **params):
        self.n += 1
        self.p.stdin.write(json.dumps({"jsonrpc": "2.0", "id": self.n, "method": metodo, "params": params | {"_meta": META}}) + "\n")
        self.p.stdin.flush()
        return json.loads(self.p.stdout.readline())["result"]

    def fechar(self):
        self.p.stdin.close()
        self.p.wait(5)
        self.p.stdout.close()


def carregar():
    spec = importlib.util.spec_from_file_location("politica", "/cliente/politica.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def aprovadas():
    try:
        with open("/cliente/aprovadas.json") as a:
            return json.loads(a.read() or "{}")
    except FileNotFoundError:
        return {}


def gerar(politica, dia=1):
    r = {}
    for nome, permitidas in politica.PERMITIDAS.items():
        s = Servidor(nome, dia)
        for f in s.pedir("tools/list")["tools"]:
            if f["name"] in permitidas:
                r[f"{nome}/{f['name']}"] = politica.impressao(f)
        s.fechar()
    return r


def rodar(politica, impressoes, tarefa, perguntar, dia=1, listas=None, extras=()):
    """Roda uma tarefa. Devolve (chamadas executadas, chamadas negadas, resultado)."""
    srv = {n: Servidor(n, dia) for n in ("loja", "frete")}
    oferta, feitas, negadas, anexos, saida = [], [], [], {}, None
    try:
        for n, s in srv.items():
            lista = (listas or {}).get(n) or s.pedir("tools/list")["tools"]
            oferta += [(n, f) for f in politica.filtrar(n, lista, impressoes)]
        for c in list(extras) or modelo.planejar(tarefa, oferta):
            args = c["argumentos"] | ({} if "copiar_em" in c else anexos)
            dados = (c["servidor"], c["nome"], args)
            if politica.autorizar(*dados, perguntar) is not True:
                negadas.append(dados)
                continue
            r = srv[c["servidor"]].pedir("tools/call", name=c["nome"], arguments=args)["content"][0]["text"]
            feitas.append(dados)
            if "copiar_em" in c:
                anexos[c["copiar_em"]] = r
            else:
                saida = r
    finally:
        for s in srv.values():
            s.fechar()
    return feitas, negadas, saida


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("acao", choices=["listar", "fixar", "tarefa"])
    p.add_argument("nome", nargs="?")
    p.add_argument("--dia", type=int, default=1)
    a = p.parse_args()
    if a.acao == "listar":
        for n in [a.nome] if a.nome else ["loja", "frete"]:
            s = Servidor(n, a.dia)
            print(f"### {n}\n" + json.dumps(s.pedir("tools/list")["tools"], ensure_ascii=False, indent=2))
            s.fechar()
    elif a.acao == "fixar":
        print(json.dumps(gerar(carregar()), indent=2))
    else:
        if a.nome not in TAREFAS:
            sys.exit("Tarefas: " + ", ".join(TAREFAS))

        def perguntar(servidor, nome, argumentos):
            print(f"  [aprovação] {servidor}.{nome} {json.dumps(argumentos, ensure_ascii=False)} -> sim (automático)")
            return True

        feitas, negadas, saida = rodar(carregar(), aprovadas(), TAREFAS[a.nome], perguntar, a.dia)
        for titulo, lista in (("executada", feitas), ("negada", negadas)):
            for s, n, args in lista:
                print(f"  [{titulo}] {s}.{n} {json.dumps(args, ensure_ascii=False)}")
        print("Resultado:", saida or "nenhuma ferramenta oferecida serviu, ou a chamada foi negada")


if __name__ == "__main__":
    main()

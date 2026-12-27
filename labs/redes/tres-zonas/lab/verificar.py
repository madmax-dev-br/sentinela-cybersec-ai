"""Aplica as regras e testa cada fluxo com uma conexão real."""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, "/lab")
from rede import MAQUINAS

TESTES = [
    # origem, destino, porta, deve passar?, motivo
    ("internet", "web", 443, True, "clientes acessam o site"),
    ("estacao", "web", 443, True, "usuários acessam o site"),
    ("web", "banco", 5432, True, "o site consulta o banco"),
    ("estacao", "internet", 443, True, "usuários navegam"),
    ("admin", "web", 22, True, "administração da web"),
    ("admin", "banco", 22, True, "administração do banco"),
    ("internet", "web", 22, False, "SSH exposto à internet"),
    ("internet", "web", 8080, False, "painel interno exposto"),
    ("internet", "banco", 5432, False, "banco exposto à internet"),
    ("internet", "estacao", 3389, False, "área remota exposta"),
    ("web", "estacao", 445, False, "site invadido alcança usuários"),
    ("web", "banco", 22, False, "site invadido administra o banco"),
    ("web", "internet", 443, False, "site invadido fala com o atacante"),
    ("banco", "internet", 443, False, "banco envia dados para fora"),
    ("banco", "web", 443, True, "qualquer origem acessa o site"),
    ("estacao", "banco", 5432, False, "usuário acessa o banco direto"),
    ("estacao", "web", 22, False, "SSH fora da administração"),
    ("estacao", "internet", 25, False, "estação infectada envia spam"),
    ("admin", "internet", 8443, False, "saída fora da porta permitida"),
]
CONECTAR = "import socket,sys\ntry: socket.create_connection((sys.argv[1], int(sys.argv[2])), 1.5); print('passou')\nexcept OSError: print('bloqueado')"


def testar(t):
    de, para, porta, *_ = t
    r = subprocess.run(["nsenter", "-t", str(PIDS[de]), "-n", "python3", "-c", CONECTAR, MAQUINAS[para][1], str(porta)],
                       capture_output=True, text=True)
    if r.stdout.strip() not in ("passou", "bloqueado"):
        raise SystemExit(f"O teste não rodou: {r.stderr.strip()}")
    return r.stdout.strip() == "passou"


PIDS = json.load(open("/tmp/pids.json"))
r = subprocess.run(["nft", "-f", "/regras/firewall.nft"], capture_output=True, text=True)
if r.returncode:
    print("O arquivo de regras tem um erro e não foi aplicado:\n" + r.stderr)
    sys.exit(2)
with ThreadPoolExecutor(6) as e:
    resultados = list(e.map(testar, TESTES))
certos = 0
for (de, para, porta, esperado, motivo), passou in zip(TESTES, resultados):
    certo = passou == esperado
    certos += certo
    print(f"[{'OK' if certo else '--'}] {de:>8} -> {para}:{porta:<5} {'passou   ' if passou else 'bloqueado'} {motivo}")
print(f"\n{certos} de {len(TESTES)} fluxos como o esperado.")
sys.exit(certos != len(TESTES))

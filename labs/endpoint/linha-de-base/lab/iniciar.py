"""Primeiro processo do container: prepara as chaves e sobe os serviços."""
import os
import subprocess
import sys

sys.path.insert(0, "/lab")
from servico import Gerente

os.makedirs("/run/sshd", exist_ok=True)
if "pedidos-01" not in open("/etc/hosts").read():
    with open("/etc/hosts", "a") as f:
        f.write("127.0.1.1 pedidos-01\n")
os.makedirs("/run/servicos", mode=0o755, exist_ok=True)
subprocess.run(["ssh-keygen", "-A"], check=True, stdout=subprocess.DEVNULL)
if not os.path.exists("/lab/chaves/marina"):
    os.makedirs("/lab/chaves", exist_ok=True)
    for conta, casa in (("root", "/root"), ("marina", "/home/marina"), ("tecnico", "/home/tecnico")):
        subprocess.run(["ssh-keygen", "-q", "-t", "ed25519", "-N", "", "-C", conta, "-f", f"/lab/chaves/{conta}"], check=True)
        subprocess.run(["install", "-d", "-m", "700", "-o", conta, "-g", conta, f"{casa}/.ssh"], check=True)
        subprocess.run(["install", "-m", "600", "-o", conta, "-g", conta, f"/lab/chaves/{conta}.pub", f"{casa}/.ssh/authorized_keys"], check=True)
g = Gerente()
print(g.aplicar(), flush=True)
open("/run/servicos/pronto", "w").close()
g.servir()

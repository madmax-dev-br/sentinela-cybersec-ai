"""Monta as quatro redes com namespaces. O próprio container faz o papel de firewall."""
import json
import subprocess
import time

MAQUINAS = {
    "internet": ("ext", "203.0.113.10", "203.0.113.1", [443, 25, 8443]),
    "web": ("dmz", "10.10.1.10", "10.10.1.1", [443, 22, 8080]),
    "estacao": ("usr", "10.10.2.10", "10.10.2.1", [445, 3389]),
    "admin": ("usr", "10.10.2.20", "10.10.2.1", []),
    "banco": ("dad", "10.10.3.10", "10.10.3.1", [5432, 22]),
}
SERVIDOR = """
import selectors, socket, sys
s = selectors.DefaultSelector()
for p in map(int, sys.argv[1:]):
    c = socket.create_server(("0.0.0.0", p)); s.register(c, 1)
while True:
    for k, _ in s.select():
        k.fileobj.accept()[0].close()
"""


def sh(cmd):
    subprocess.run(cmd, shell=True, check=True)


def main():
    if open("/proc/sys/net/ipv4/ip_forward").read().strip() != "1":
        raise SystemExit("O encaminhamento de pacotes está desligado neste ambiente.")
    pids = {}
    for i, (nome, (zona, ip, gw, portas)) in enumerate(MAQUINAS.items()):
        p = subprocess.Popen(["unshare", "-n", "sleep", "infinity"])
        while subprocess.run(["readlink", f"/proc/{p.pid}/ns/net"], capture_output=True).stdout == subprocess.run(
            ["readlink", "/proc/self/ns/net"], capture_output=True).stdout:
            time.sleep(0.05)
        dentro = f"nsenter -t {p.pid} -n"
        if subprocess.run(f"ip link show {zona}", shell=True, capture_output=True).returncode:
            sh(f"ip link add {zona} type bridge && ip addr add {gw}/24 dev {zona} && ip link set {zona} up")
        sh(f"ip link add v{i} type veth peer name eth0 netns {p.pid} && ip link set v{i} master {zona} up")
        sh(f"{dentro} ip link set lo up && {dentro} ip addr add {ip}/24 dev eth0 && {dentro} ip link set eth0 up")
        sh(f"{dentro} ip route add default via {gw}")
        if portas:
            subprocess.Popen([*dentro.split(), "python3", "-c", SERVIDOR, *map(str, portas)])
        pids[nome] = p.pid
    json.dump(pids, open("/tmp/pids.json", "w"))
    subprocess.run(["nft", "-f", "/regras/firewall.nft"])
    time.sleep(0.5)
    open("/tmp/pronto", "w").close()
    print("Rede pronta.", flush=True)
    while True:
        time.sleep(3600)


if __name__ == "__main__":
    main()

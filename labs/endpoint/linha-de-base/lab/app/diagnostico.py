"""Serviço antigo: conta detalhes da máquina a quem perguntar."""
import platform
import socket

s = socket.create_server(("0.0.0.0", 2323))
while True:
    c, _ = s.accept()
    with c:
        c.sendall(f"{socket.gethostname()} {platform.platform()}\n".encode())

"""Cria as chaves da fábrica fictícia e a imagem que será extraída."""
import os
import subprocess

os.makedirs("/lab/chaves", exist_ok=True)
for nome in ("producao", "teste", "invasor"):
    subprocess.run(["openssl", "genpkey", "-algorithm", "ed25519", "-out", f"/lab/chaves/{nome}.pem"], check=True)
    subprocess.run(["openssl", "pkey", "-in", f"/lab/chaves/{nome}.pem", "-pubout", "-out", f"/lab/chaves/{nome}.pub"], check=True)

os.makedirs("/analise", exist_ok=True)
subprocess.run(["mksquashfs", "/lab/raiz-1.4.0", "/tmp/raiz.sqfs", "-all-root", "-quiet", "-no-progress"], check=True)
with open("/tmp/raiz.sqfs", "rb") as f, open("/analise/fc200-1.4.0.img", "wb") as img:
    inicio = b"FRIOCERTO FC200 1.4.0\0CARREGADOR FICTICIO\0"
    img.write(inicio + b"\xff" * (4096 - len(inicio)) + f.read())
os.unlink("/tmp/raiz.sqfs")

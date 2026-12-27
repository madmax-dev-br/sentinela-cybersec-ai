"""Gera a captura do laboratório. Só usa a biblioteca padrão e sempre produz o mesmo arquivo."""
import base64
import random
import struct
import sys

R = random.Random(20)
INICIO = 1796918400  # 10/12/2026, 16:00 UTC
DNS = "10.20.0.53"
SAIDA = "10.20.0.1"
TUNEL_HOST = "10.20.0.47"
TUNEL_DOMINIO = "cdn-metricas.example"
ARQUIVO = "clientes_dezembro.csv"

pacotes = []


def soma(b):
    b += b"\0" * (len(b) % 2)
    s = sum(struct.unpack(f"!{len(b) // 2}H", b))
    while s >> 16:
        s = (s & 0xFFFF) + (s >> 16)
    return ~s & 0xFFFF


def ip4(a):
    return bytes(map(int, a.split(".")))


def mac(a):
    return b"\x02\x00" + ip4(a) if a.startswith("10.") else b"\x02\x00" + ip4(SAIDA)


def quadro(t, src, dst, proto, corpo):
    cab = struct.pack("!BBHHHBBH4s4s", 0x45, 0, 20 + len(corpo), R.randrange(65536), 0x4000, 64, proto, 0, ip4(src), ip4(dst))
    cab = cab[:10] + struct.pack("!H", soma(cab)) + cab[12:]
    pacotes.append((t, mac(dst) + mac(src) + b"\x08\x00" + cab + corpo))


def udp(t, src, sp, dst, dp, dados):
    n = 8 + len(dados)
    pseudo = ip4(src) + ip4(dst) + struct.pack("!BBH", 0, 17, n)
    c = soma(pseudo + struct.pack("!HHHH", sp, dp, n, 0) + dados) or 0xFFFF
    quadro(t, src, dst, 17, struct.pack("!HHHH", sp, dp, n, c) + dados)


def tcp(t, src, sp, dst, dp, seq, ack, flags, dados=b""):
    s = struct.pack("!HHIIBBHHH", sp, dp, seq, ack, 5 << 4, flags, 64240, 0, 0)
    pseudo = ip4(src) + ip4(dst) + struct.pack("!BBH", 0, 6, len(s) + len(dados))
    s = s[:16] + struct.pack("!H", soma(pseudo + s + dados)) + s[18:]
    quadro(t, src, dst, 6, s + dados)


def nome(n):
    return b"".join(bytes([len(p)]) + p.encode() for p in n.split(".")) + b"\0"


def dns(t, src, consulta, tipo=1, resposta=None):
    ident, porta = R.randrange(65536), R.randrange(32768, 61000)
    q = nome(consulta) + struct.pack("!HH", tipo, 1)
    udp(t, src, porta, DNS, 53, struct.pack("!HHHHHH", ident, 0x0100, 1, 0, 0, 0) + q)
    corpo = ip4(resposta) if tipo == 1 else bytes([len(resposta)]) + resposta.encode()
    rr = b"\xc0\x0c" + struct.pack("!HHIH", tipo, 1, 60, len(corpo)) + corpo
    udp(t + R.uniform(0.004, 0.05), DNS, 53, src, porta, struct.pack("!HHHHHH", ident, 0x8180, 1, 1, 0, 0) + q + rr)


def ola_tls(servidor):
    s = servidor.encode()
    sni = struct.pack("!HBH", len(s) + 3, 0, len(s)) + s
    ext = struct.pack("!HH", 0, len(sni)) + sni + struct.pack("!HHBH", 43, 3, 2, 0x0304)
    corpo = b"\x03\x03" + R.randbytes(32) + b"\0" + struct.pack("!H", 2) + b"\x13\x01" + b"\x01\0" + struct.pack("!H", len(ext)) + ext
    mao = b"\x01" + len(corpo).to_bytes(3, "big") + corpo
    return b"\x16\x03\x01" + struct.pack("!H", len(mao)) + mao


def conexao(t, src, dst, dp, pedido, tamanho):
    sp, a, b = R.randrange(32768, 61000), R.randrange(2**31), R.randrange(2**31)
    d = R.uniform(0.01, 0.04)
    tcp(t, src, sp, dst, dp, a, 0, 2)
    tcp(t + d, dst, dp, src, sp, b, a + 1, 18)
    tcp(t + 2 * d, src, sp, dst, dp, a + 1, b + 1, 16)
    tcp(t + 2.1 * d, src, sp, dst, dp, a + 1, b + 1, 24, pedido)
    a += 1 + len(pedido)
    b += 1
    t += 3 * d
    if dp == 80:
        dados = b"HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: %d\r\n\r\n" % tamanho + b"." * tamanho
    else:
        dados = b"".join(b"\x17\x03\x03" + struct.pack("!H", n) + R.randbytes(n) for n in [min(1200, tamanho)] * max(1, tamanho // 1200))
    for i in range(0, len(dados), 1400):
        parte = dados[i:i + 1400]
        tcp(t, dst, dp, src, sp, b, a, 24, parte)
        b += len(parte)
        t += 0.002
    tcp(t + d, src, sp, dst, dp, a, b, 17)
    tcp(t + 2 * d, dst, dp, src, sp, b, a + 1, 17)
    tcp(t + 3 * d, src, sp, dst, dp, a + 1, b + 1, 16)


def conteudo():
    nomes = ["Ana", "Beto", "Caio", "Dora", "Elis", "Fabio", "Gil", "Helena", "Iara", "Joel"]
    linhas = ["id;nome;email;limite"]
    for i in range(1, 181):
        n = R.choice(nomes)
        linhas.append(f"{i};{n} Ficticio {i};{n.lower()}{i}@cliente.example;{R.randrange(5, 200) * 100}")
    return ("\n".join(linhas) + "\n").encode()


def main(destino):
    hosts = [f"10.20.0.{n}" for n in (21, 22, 23, 31, 32, 47)]
    sites = [(f"{s}.example", f"203.0.113.{i + 10}") for i, s in enumerate(
        ["www.noticias", "mail.horizonte", "intranet.horizonte", "docs.escritorio", "www.banco-ficticio", "video.aulas"])]
    for h in hosts:
        t = R.uniform(0, 60)
        while t < 2400:
            s, ip = R.choice(sites)
            dns(t, h, s, 1, ip)
            if R.random() < 0.25:
                pedido = f"GET /pagina{R.randrange(40)} HTTP/1.1\r\nHost: {s}\r\nUser-Agent: Mozilla/5.0\r\n\r\n".encode()
                conexao(t + 0.1, h, ip, 80, pedido, R.randrange(200, 4000))
            else:
                conexao(t + 0.1, h, ip, 443, ola_tls(s), R.randrange(1200, 12000))
            t += R.expovariate(1 / 45)

    # Antivírus: muitas consultas longas e únicas, mas legítimas. Consulta a reputação de arquivos.
    for h in hosts[:5]:
        t = R.uniform(0, 30)
        while t < 2400:
            dns(t, h, f"{R.randbytes(16).hex()}.reputacao.antivirus-ficticio.example", 1, "127.0.0.2")
            t += R.expovariate(1 / 14)

    # Túnel: <sequência>.<pedaço>.<pedaço>.<sessão>.<domínio>. A sequência 0 leva o nome do arquivo.
    def b32(b):
        return base64.b32encode(b).decode().rstrip("=").lower()

    dados, t = conteudo(), 913.0
    sessao = "k7q2"
    dns(t, TUNEL_HOST, f"0.{b32(ARQUIVO.encode())}.{sessao}.{TUNEL_DOMINIO}", 16, "ok")
    n = 0
    for i in range(0, len(dados), 70):
        n += 1
        t += R.uniform(1.5, 3.5)
        p = b32(dados[i:i + 70])
        partes = ".".join(p[j:j + 56] for j in range(0, len(p), 56))
        dns(t, TUNEL_HOST, f"{n}.{partes}.{sessao}.{TUNEL_DOMINIO}", 16, "ok")
    n += 1

    pacotes.sort(key=lambda p: p[0])
    with open(destino, "wb") as f:
        f.write(struct.pack("<IHHiIII", 0xA1B2C3D4, 2, 4, 0, 0, 65535, 1))
        for t, q in pacotes:
            s = INICIO + t
            f.write(struct.pack("<IIII", int(s), int(s % 1 * 1e6), len(q), len(q)) + q)
    return {"host": TUNEL_HOST, "dominio": TUNEL_DOMINIO, "consultas": str(n), "arquivo": ARQUIVO, "bytes": str(len(dados))}


if __name__ == "__main__":
    import hashlib
    import json
    import os

    certas = main(sys.argv[1])
    with open(os.path.join(os.path.dirname(sys.argv[1]), "gabarito.json"), "w") as f:
        json.dump({k: hashlib.sha256(f"{k}:{v}".encode()).hexdigest() for k, v in certas.items()}, f)

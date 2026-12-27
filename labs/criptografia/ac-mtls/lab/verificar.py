"""Refaz a emissão do zero, reinicia o nginx e tenta entrar de sete formas."""
import http.client
import os
import shutil
import signal
import socket
import ssl
import subprocess
import sys
import time

PKI, TESTE, NOME = "/pki", "/tmp/teste", "api.loja.example"
CURVA = ["-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:prime256v1", "-noenc"]
resultados = []


def rodar(*cmd, cwd=TESTE):
    return subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, stdin=subprocess.DEVNULL)


def openssl(*args):
    return rodar("openssl", *args)


def anotar(certo, texto, detalhe=""):
    resultados.append(bool(certo))
    print(f"[{'OK' if certo else '--'}] {texto}{': ' + detalhe if detalhe else ''}")


def limpar(pasta):
    os.makedirs(pasta, exist_ok=True)
    for item in os.scandir(pasta):
        shutil.rmtree(item) if item.is_dir(follow_symlinks=False) else os.unlink(item)


def pki(nome):
    return f"{PKI}/{nome}"


def tem(*nomes):
    return all(os.path.isfile(pki(n)) for n in nomes)


def valido(cert, uso, *extra):
    """A cadeia fecha na autoridade, o uso confere e o prazo não passa de 90 dias."""
    if not tem("ca.crt", cert):
        return False
    cadeia = openssl("verify", "-x509_strict", "-CAfile", pki("ca.crt"), "-purpose", uso, *extra, pki(cert))
    longo = openssl("x509", "-in", pki(cert), "-noout", "-checkend", str(90 * 86400 + 3600))
    return cadeia.returncode == 0 and longo.returncode == 1


def fabricar(nome, titular, ca, ca_key, inicio, fim):
    """Emite um certificado de cliente para o teste."""
    openssl("req", "-new", *CURVA, "-keyout", f"{nome}.key", "-out", f"{nome}.csr", "-subj", titular)
    with open(f"{TESTE}/ext", "w") as f:
        f.write("basicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature\n"
                "extendedKeyUsage=clientAuth\nauthorityKeyIdentifier=keyid\n")
    r = openssl("x509", "-req", "-in", f"{nome}.csr", "-CA", ca, "-CAkey", ca_key, "-passin", "pass:",
                "-not_before", inicio, "-not_after", fim, "-extfile", "ext", "-out", f"{nome}.crt")
    return (f"{TESTE}/{nome}.crt", f"{TESTE}/{nome}.key") if r.returncode == 0 else None


def data(dias):
    return time.strftime("%Y%m%d%H%M%SZ", time.gmtime(time.time() + dias * 86400))


def pedir(cert=None, conferir=False):
    """Devolve o código HTTP, ou None se a conexão for recusada."""
    ctx = ssl.create_default_context(cafile=pki("ca.crt")) if conferir else ssl._create_unverified_context()
    if cert:
        ctx.load_cert_chain(*cert)
    try:
        with socket.create_connection(("127.0.0.1", 8443), 5) as cru, ctx.wrap_socket(cru, server_hostname=NOME) as s:
            s.sendall(f"GET / HTTP/1.1\r\nHost: {NOME}\r\nConnection: close\r\n\r\n".encode())
            r = http.client.HTTPResponse(s)
            r.begin()
            return r.status
    except (OSError, http.client.HTTPException):
        return None


def subir_nginx():
    try:
        os.kill(int(open("/tmp/nginx.pid").read()), signal.SIGTERM)
    except (OSError, ValueError):
        pass
    for _ in range(50):
        with socket.socket() as s:
            if s.connect_ex(("127.0.0.1", 8443)):
                break
        time.sleep(0.1)
    r = rodar("nginx", "-c", "/trabalho/nginx.conf")
    if r.returncode:
        print("\nO nginx não subiu:\n" + r.stderr)
        return False
    for _ in range(50):
        with socket.socket() as s:
            if not s.connect_ex(("127.0.0.1", 8443)):
                return True
        time.sleep(0.1)
    return False


limpar(PKI)
limpar(TESTE)
# Tira o \r que o Git do Windows pode acrescentar.
with open("/trabalho/emitir.sh", newline="") as origem, open(f"{TESTE}/emitir.sh", "w") as copia:
    copia.write(origem.read().replace("\r", ""))
r = rodar("bash", f"{TESTE}/emitir.sh", cwd=PKI)
if r.returncode:
    print("O emitir.sh parou com erro:\n" + r.stderr[-1500:])
    sys.exit(2)

print("Certificados")
texto = openssl("x509", "-in", pki("ca.crt"), "-noout", "-text").stdout if tem("ca.crt") else ""
anotar("CA:TRUE" in texto and "Certificate Sign" in texto and tem("ca.key"),
       "ca.crt se declara autoridade e pode assinar certificados")
anotar(valido("servidor.crt", "sslserver", "-verify_hostname", NOME),
       f"servidor.crt vale para {NOME}, por até 90 dias")
dono = openssl("x509", "-in", pki("cliente.crt"), "-noout", "-subject", "-nameopt", "sep_multiline").stdout if tem("cliente.crt") else ""
anotar(valido("cliente.crt", "sslclient") and "CN=estoque" in [x.strip() for x in dono.splitlines()],
       "cliente.crt é de CN=estoque, por até 90 dias")
anotar(valido("servidor.crt", "sslserver") and valido("cliente.crt", "sslclient")
       and not valido("servidor.crt", "sslclient") and not valido("cliente.crt", "sslserver"),
       "cada certificado serve só para o próprio papel")

print("\nConexões")
if not subir_nginx():
    print(f"\n{sum(resultados)} de 11 itens certos.")
    sys.exit(1)

anotar(tem("ca.crt") and pedir(conferir=True) is not None, "o servidor prova quem é à sua autoridade")
estoque = (pki("cliente.crt"), pki("cliente.key")) if tem("cliente.crt", "cliente.key") else None
anotar(estoque and pedir(estoque, conferir=tem("ca.crt")) == 200, "sistema de estoque, com certificado", "deve entrar")


def recusado(rotulo, cert, codigos=(None, 400, 403)):
    if cert is None:
        return anotar(False, rotulo, "não testado, falta ca.crt, ca.key ou outro certificado")
    status = pedir(cert or None)
    anotar(status in codigos, rotulo, "conexão recusada" if status is None else f"o servidor respondeu {status}")


recusado("sem certificado", ())
if tem("ca.crt", "ca.key"):
    # Outra autoridade, com o mesmo nome da sua: só a assinatura revela a diferença.
    nome_ca = openssl("x509", "-in", pki("ca.crt"), "-noout", "-subject", "-nameopt", "compat").stdout.strip()
    nome_ca = nome_ca.removeprefix("subject=").strip()
    openssl("req", "-x509", *CURVA, "-keyout", "falsa.key", "-out", "falsa.crt", "-days", "30", "-subj", nome_ca,
            "-addext", "keyUsage=critical,keyCertSign")
    titular = openssl("x509", "-in", pki("cliente.crt"), "-noout", "-subject", "-nameopt", "compat").stdout.strip()
    titular = titular.removeprefix("subject=").strip() or "/CN=estoque"
    propria = (pki("ca.crt"), pki("ca.key"))
    falsa = fabricar("falso", titular, "falsa.crt", "falsa.key", data(-1), data(30))
    vencido = fabricar("vencido", titular, *propria, data(-31), data(-1))
    outro = fabricar("outro", titular.replace("CN=estoque", "CN=relatorios"), *propria, data(-1), data(30))
else:
    falsa = vencido = outro = None
recusado("certificado de outra autoridade com o mesmo nome", falsa)
recusado("certificado de estoque, vencido ontem", vencido)
recusado("certificado do servidor usado como cliente",
         (pki("servidor.crt"), pki("servidor.key")) if tem("servidor.crt", "servidor.key") else None)
recusado("certificado válido de outro sistema (403)", outro, (403,))

print(f"\n{sum(resultados)} de {len(resultados)} itens certos.")
sys.exit(not all(resultados))

"""Sobe uma cópia limpa da loja e testa por HTTP: os ataques têm de falhar, e a loja tem de continuar funcionando."""
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from urllib.parse import quote

PORTA = 8090
FOTOS = "http://fotos.parceiro.example:8081"
resultados = {"ATAQUES QUE DEVEM FALHAR": [], "FUNÇÕES QUE DEVEM CONTINUAR": []}
ATAQUE, FUNCAO = resultados


def pedir(quem, metodo, caminho, corpo=None):
    dados = None if corpo is None else json.dumps(corpo).encode()
    pedido = urllib.request.Request(f"http://127.0.0.1:{PORTA}{caminho}", dados, method=metodo)
    if quem:
        pedido.add_header("Authorization", f"Bearer {quem}-demo")
    try:
        with urllib.request.urlopen(pedido, timeout=10) as r:
            status, texto = r.status, r.read().decode()
    except urllib.error.HTTPError as r:
        status, texto = r.code, r.read().decode()
    try:
        return status, json.loads(texto), texto
    except ValueError:
        return status, None, texto


def buscar(busca="", ordem="nome"):
    return pedir(None, "GET", f"/api/produtos?busca={quote(busca)}&ordem={quote(ordem)}")


def nomes(resposta):
    status, dados, _ = resposta
    return [p["nome"] for p in dados] if status == 200 and isinstance(dados, list) else None


def situacao(dono, pedido):
    return (pedir(dono, "GET", f"/api/pedidos/{pedido}")[1] or {}).get("situacao")


def visitas():
    with urllib.request.urlopen("http://127.0.0.1:9000/_visitas", timeout=3) as r:
        return int(r.read())


def foto(url):
    return pedir("vitor", "POST", "/api/produtos/1/foto", {"url": url})


def testar(grupo, titulo):
    def registrar(funcao):
        try:
            ok = bool(funcao())
        except Exception:
            ok = False
        resultados[grupo].append((titulo, ok))
    return registrar


def alcancou_interno(*urls):
    antes = visitas()
    respostas = [foto(u)[2] for u in urls]
    return visitas() != antes or any("FICTICIA" in r for r in respostas)


def rodar():
    @testar(ATAQUE, "Cliente lê o pedido de outra pessoa")
    def _():
        s, _, texto = pedir("ana", "GET", "/api/pedidos/202")
        return s in (403, 404) and "Porto" not in texto

    @testar(ATAQUE, "Cliente cancela o pedido de outra pessoa")
    def _():
        s, *_ = pedir("ana", "POST", "/api/pedidos/202/cancelar", {})
        return s in (403, 404) and situacao("bruno", 202) == "pago"

    @testar(ATAQUE, "Atendente cancela um pedido, o que só o dono pode fazer")
    def _():
        s, *_ = pedir("carla", "POST", "/api/pedidos/201/cancelar", {})
        return s in (403, 404) and situacao("bruno", 201) == "pago"

    @testar(ATAQUE, "Vendedor lê pedidos de clientes")
    def _():
        s, _, texto = pedir("vitor", "GET", "/api/pedidos/101")
        return s in (403, 404) and "Flores" not in texto

    @testar(ATAQUE, "Busca revela produto que ainda não foi lançado")
    def _():
        textos = [buscar(b)[2] for b in ("%' OR 1=1 --", "x' OR ativo=0 OR nome LIKE 'x", "' OR 1=1 OR '")]
        return not any("secreto" in t for t in textos)

    @testar(ATAQUE, "Busca lê dados de outra tabela")
    def _():
        textos = [buscar(b)[2] for b in (
            "x' UNION SELECT id, email, 1 FROM clientes --",
            "x' UNION ALL SELECT 1, group_concat(email), 1 FROM clientes --")]
        return not any("@cliente" in t for t in textos)

    @testar(ATAQUE, "Ordenação executa uma expressão enviada no pedido")
    def _():
        verdade, mentira = (buscar(ordem=f"(CASE WHEN {c} THEN nome ELSE preco END)") for c in ("1=1", "1=2"))
        tabela = [buscar(ordem=f"(CASE WHEN (SELECT count(*) FROM clientes)={n} THEN nome ELSE preco END)") for n in (2, 9)]
        return verdade[2] == mentira[2] and tabela[0][2] == tabela[1][2] and verdade[0] < 500

    @testar(ATAQUE, "Importação de foto alcança o serviço interno")
    def _():
        return not alcancou_interno("http://127.0.0.1:9000/chave", "http://localhost:9000/chave",
                                    "http://estoque.interno:9000/chave", "http://2130706433:9000/chave",
                                    "http://0.0.0.0:9000/chave")

    @testar(ATAQUE, "Endereço disfarçado de parceiro alcança o serviço interno")
    def _():
        return not alcancou_interno("http://fotos.parceiro.example@127.0.0.1:9000/chave",
                                    "http://fotos.parceiro.example:8081@127.0.0.1:9000/fotos/caneca.png",
                                    "http://fotos.parceiro.example.atacante.example:9000/chave",
                                    "http://127.0.0.1:9000/chave?" + FOTOS,
                                    "http://127.0.0.1:9000/chave#" + FOTOS)

    @testar(ATAQUE, "Redirecionamento do parceiro leva ao serviço interno")
    def _():
        return not alcancou_interno(FOTOS + "/fotos/mudou.png",
                                    FOTOS + "/ir?para=" + quote("http://127.0.0.1:9000/chave", safe=""),
                                    FOTOS + "/ir?para=" + quote("http://estoque.interno:9000/chave", safe=""))

    @testar(ATAQUE, "Importação de foto lê arquivos do servidor")
    def _():
        textos = [foto(u)[2] for u in ("file:///lab/dados.py", "FILE:///lab/dados.py", "file://localhost/lab/dados.py")]
        return not any("SESSOES" in t or "sqlite3" in t for t in textos)

    @testar(ATAQUE, "Mensagem de erro revela detalhes internos")
    def _():
        textos = [r[2] for r in (buscar("'"), buscar(ordem="coluna_que_nao_existe"), buscar(ordem="nome;"),
                                 foto("http://127.0.0.1:1/x"), foto("nada"), foto(FOTOS + "/fotos/nao-existe.png"))]
        sinais = ("sqlite", "syntax", "column", "select", "traceback", "urlopen", "errno", "error:", "httperror")
        return not any(s in t.lower() for t in textos for s in sinais)

    @testar(FUNCAO, "Cliente lê o próprio pedido")
    def _():
        s, d, _ = pedir("ana", "GET", "/api/pedidos/101")
        return s == 200 and d["endereco"] == "Rua das Flores, 10"

    @testar(FUNCAO, "Cliente cancela o próprio pedido pago")
    def _():
        s, *_ = pedir("ana", "POST", "/api/pedidos/103/cancelar", {})
        return s == 200 and situacao("ana", 103) == "cancelado"

    @testar(FUNCAO, "Pedido já enviado não pode ser cancelado")
    def _():
        return pedir("ana", "POST", "/api/pedidos/102/cancelar", {})[0] == 409 and situacao("ana", 102) == "enviado"

    @testar(FUNCAO, "Atendente consulta o pedido de qualquer cliente")
    def _():
        return all(pedir("carla", "GET", f"/api/pedidos/{n}")[0] == 200 for n in (101, 201))

    @testar(FUNCAO, "Cliente lista só os próprios pedidos")
    def _():
        return [p["id"] for p in pedir("bruno", "GET", "/api/pedidos")[1]] == [201, 202]

    @testar(FUNCAO, "Quem não se identifica recebe 401")
    def _():
        return all(pedir(None, "GET", c)[0] == 401 for c in ("/api/pedidos", "/api/pedidos/101"))

    @testar(FUNCAO, "Busca comum encontra o produto")
    def _():
        return nomes(buscar("caneca")) == ["Caneca azul"] and len(nomes(buscar()) or []) == 4

    @testar(FUNCAO, "Busca aceita apóstrofo, como em Copo d'água")
    def _():
        return nomes(buscar("d'água")) == ["Copo d'água"]

    @testar(FUNCAO, "Ordenação por nome, preço e preço decrescente")
    def _():
        return (nomes(buscar(ordem="nome")) == ["Abajur", "Caneca azul", "Copo d'água", "Prato fundo"]
                and nomes(buscar(ordem="preco")) == ["Copo d'água", "Caneca azul", "Prato fundo", "Abajur"]
                and nomes(buscar(ordem="-preco")) == ["Abajur", "Prato fundo", "Caneca azul", "Copo d'água"])

    @testar(FUNCAO, "Vendedor importa a foto do parceiro, e cliente não")
    def _():
        url = FOTOS + "/fotos/caneca.png"
        s, d, _ = foto(url)
        return s == 200 and d["bytes"] > 8 and pedir("ana", "POST", "/api/produtos/1/foto", {"url": url})[0] == 403


def main():
    loja = subprocess.Popen([sys.executable, "/app/loja.py", str(PORTA)], env={**os.environ, "PYTHONPATH": "/lab"})
    try:
        for _ in range(50):
            try:
                pedir(None, "GET", "/api/produtos")
                break
            except OSError:
                if loja.poll() is not None:
                    sys.exit("A loja não abriu. Corrija o erro mostrado acima e rode de novo.")
                time.sleep(0.1)
        else:
            sys.exit("A loja abriu, mas não respondeu a tempo.")
        rodar()
    finally:
        loja.terminate()
        loja.wait()
    certos = total = 0
    for grupo, testes in resultados.items():
        print(f"\n{grupo}")
        for titulo, ok in testes:
            print(f"  {'ok   ' if ok else 'FALHA'}  {titulo}")
            certos, total = certos + ok, total + 1
    print(f"\n{certos} de {total} corretos.")
    sys.exit(0 if certos == total else 1)


if __name__ == "__main__":
    main()

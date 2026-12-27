"""A fábrica da Loja Aurora: mostra atestados, roda o pipeline e assina o que construiu."""
import datetime
import hashlib
import json
import pathlib
import re
import signal
import sys
import time

import yaml

import admissao
import atestado
from imagem import Imagem, SemImagem

PROJETO, SAIDA, CHAVES = map(pathlib.Path, ("/projeto", "/saida", "/chaves"))
PRIVADA, PUBLICA, DEPOSITO = str(CHAVES / "fabrica.key"), str(CHAVES / "fabrica.pub"), "/lab/deposito.pub"
CONSTRUTOR = "https://fabrica.loja-aurora.example/pipelines/publicar"
ORIGEM = "https://git.example/loja-aurora/notas"
RAMO = "refs/heads/main"
IMAGEM = "registro.example/loja-aurora/notas"



def ler(nome):
    """Lê um arquivo do projeto. Em Mac e Windows, um arquivo recém-salvo pode sumir da pasta montada por um instante."""
    for _ in range(12):
        try:
            return (PROJETO / nome).read_text()
        except FileNotFoundError:
            time.sleep(0.25)
    sys.exit(f"não achei projeto/{nome}")


agora = lambda: datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def ligar():
    atestado.gerar_chaves(PRIVADA, PUBLICA)
    (CHAVES / "pronto").touch()
    signal.sigwait({signal.SIGTERM, signal.SIGINT})


def mostrar(envelope, publica):
    d = atestado.abrir(envelope)
    print(f"  assinatura:  {'válida' if atestado.conferir(envelope, publica) else 'NÃO CONFERE'}")
    print(f"  vale para:   sha256:{d['subject'][0]['digest']['sha256']}")
    if d["predicateType"] == atestado.PROCEDENCIA:
        _, origem, ramo, construtor = atestado.dados(d)
        print(f"  origem:      {origem}\n  ramo:        {ramo}\n  construtor:  {construtor}")
        print(f"  construído:  {d['predicate']['runDetails']['metadata']['startedOn']}")
        for m in d["predicate"]["buildDefinition"]["resolvedDependencies"]:
            print(f"  material:    {m['uri']}")
    else:
        print(f"  SBOM com {len(d['predicate']['components'])} componentes")


def pacotes():
    for arquivo in sorted((PROJETO / "pacotes").glob("*.whl")):
        print(f"{arquivo.name}\n  arquivo:     sha256:{hashlib.sha256(arquivo.read_bytes()).hexdigest()}")
        prova = arquivo.with_name(arquivo.name + ".procedencia.json")
        if prova.exists():
            mostrar(json.loads(prova.read_text()), DEPOSITO)
        else:
            print("  (sem atestado de procedência)")
        print()


def digest():
    print("sha256:" + Imagem().digest)


def sbom():
    img = Imagem()
    componentes = [{"type": "library", "name": n, "version": v, "purl": f"pkg:deb/debian/{n}@{v}"}
                   for n, v in sorted(img.sistema().items())]
    for n, (v, arquivos) in sorted(img.python().items()):
        c = {"type": "library", "name": n, "version": v, "purl": f"pkg:pypi/{n}@{v}"}
        if arquivos:
            c["hashes"] = [{"alg": "SHA-256", "content": hashlib.sha256(b).hexdigest()} for b in arquivos.values()]
        componentes.append(c)
    doc = {"bomFormat": "CycloneDX", "specVersion": "1.7", "version": 1,
           "metadata": {"timestamp": agora(), "lifecycles": [{"phase": "post-build"}],
                        "authors": [{"name": "Loja Aurora (fictícia)"}],
                        "tools": {"components": [{"type": "application", "name": "fabrica", "version": "1.0"}]},
                        "component": {"type": "container", "name": IMAGEM, "version": "sha256:" + img.digest}},
           "components": componentes}
    (SAIDA / "sbom.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False))
    print(f"    SBOM com {len(componentes)} componentes em /saida/sbom.json")


def materiais():
    texto = ler("Dockerfile")
    for ref in dict.fromkeys(re.findall(r"^\s*FROM\s+(?:--\S+\s+)*(\S+)", texto, re.M | re.I)):
        nome, _, soma = ref.partition("@sha256:")
        yield {"uri": f"pkg:docker/{ref}", **({"digest": {"sha256": soma}} if soma else {})}
    for soma in re.findall(r"sha256:([0-9a-f]{64})", ler("requirements.txt")):
        for a in (PROJETO / "pacotes").glob("*.whl"):
            if hashlib.sha256(a.read_bytes()).hexdigest() == soma:
                yield {"uri": f"pkg:pypi/{'@'.join(a.name.split('-')[:2])}", "digest": {"sha256": soma}}


def assinar():
    d = Imagem().digest
    declaracoes = [(atestado.PROCEDENCIA, atestado.procedencia(ORIGEM, RAMO, CONSTRUTOR, materiais(), agora()))]
    lista = SAIDA / "sbom.json"
    if lista.exists():
        declaracoes.append((atestado.SBOM, json.loads(lista.read_text())))
    else:
        print("    aviso: não há SBOM para assinar neste momento")
    envelopes = [atestado.assinar(atestado.declarar(IMAGEM, d, t, p), PRIVADA) for t, p in declaracoes]
    (SAIDA / "atestados.json").write_text(json.dumps(envelopes, indent=1))
    print(f"    {len(envelopes)} atestado(s) para sha256:{d[:12]}… em /saida/atestados.json")


def rodar():
    for velho in SAIDA.glob("*.json"):
        velho.unlink()
    doc = yaml.safe_load(ler("pipeline.yml"))
    for job, corpo in doc["jobs"].items():
        for passo in corpo["steps"]:
            print(f"[{job}] {passo.get('name', 'passo sem nome')}")
            if "uses" in passo:
                print(f"    {passo['uses']} (simulado: nada de terceiros é executado aqui)")
            for linha in str(passo.get("run", "")).splitlines():
                linha = linha.split("#")[0].strip()
                if linha == "docker compose build notas":
                    print("    feito no seu computador; aqui entra o arquivo entrega/imagem.tar")
                elif linha in ("fabrica sbom", "fabrica assinar"):
                    {"sbom": sbom, "assinar": assinar}[linha.split()[1]]()
                elif linha:
                    sys.exit(f"    esta fábrica não conhece o comando: {linha}")


def ver():
    arquivo = SAIDA / "atestados.json"
    if not arquivo.exists():
        sys.exit("nenhum atestado: o pipeline ainda não assinou nada")
    for e in json.loads(arquivo.read_text()):
        print(atestado.abrir(e)["predicateType"])
        mostrar(e, PUBLICA)


def admitir():
    politica = yaml.safe_load(ler("politica.yml"))
    erro = admissao.validar(politica)
    if erro:
        sys.exit(erro)
    arquivo = SAIDA / "atestados.json"
    envelopes = json.loads(arquivo.read_text()) if arquivo.exists() else []
    ok, motivo = admissao.decidir(politica, Imagem().digest, envelopes, PUBLICA)
    print(("ACEITA: " if ok else "RECUSADA: ") + motivo)


COMANDOS = {"ligar": ligar, "pacotes": pacotes, "digest": digest, "rodar": rodar, "ver": ver, "admitir": admitir}
AJUDA = """uso: fabrica <comando>
  pacotes   mostra cada pacote do depósito e o que o atestado dele declara
  digest    mostra o digest da imagem em entrega/imagem.tar
  rodar     executa os passos de projeto/pipeline.yml
  ver       mostra os atestados que o pipeline assinou
  admitir   aplica projeto/politica.yml à sua imagem
Dentro do pipeline, um passo pode usar também: fabrica sbom, fabrica assinar"""

if __name__ == "__main__":
    comando = sys.argv[1] if len(sys.argv) == 2 else ""
    if comando in ("sbom", "assinar"):
        sys.exit(f"'fabrica {comando}' só funciona como passo do pipeline. Acrescente o passo e use: fabrica rodar")
    if comando not in COMANDOS:
        sys.exit(AJUDA)
    try:
        COMANDOS[comando]()
    except SemImagem as e:
        sys.exit(f"erro: {e}")
    except (yaml.YAMLError, KeyError, TypeError, AttributeError) as e:
        sys.exit(f"o arquivo do projeto não tem a forma esperada: {e}")

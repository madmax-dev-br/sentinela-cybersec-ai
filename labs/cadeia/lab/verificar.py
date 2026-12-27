"""Confere a imagem exportada, o pipeline, os atestados e a política. Não usa o Docker nem a rede."""
import hashlib
import json
import pathlib
import re
import subprocess
import sys
import tempfile
import zipfile

import yaml

import admissao
import atestado
from fabrica import CONSTRUTOR, DEPOSITO, IMAGEM, ORIGEM, PRIVADA, PROJETO, PUBLICA, RAMO, SAIDA, ler
from imagem import Imagem, SemImagem

SEGREDO = b"aurora-deposito-7c1f9e52"
OFICIAIS = {"moeda": "https://git.example/contas-abertas/moeda",
            "recibo": "https://git.example/contas-abertas/recibo",
            "etiqueta": "https://git.example/grafica-livre/etiqueta"}
ACAO = ("terceiros/varredor", "4602f48c315343d5")   # nome e começo do SHA-256 do commit revisado
pontos = []


def campo(ok, texto, ajuda=""):
    pontos.append(bool(ok))
    print(f"[{'ok' if ok else 'falta'}] {texto}")
    if not ok and ajuda:
        print(f"        {ajuda}")


def ler_yaml(nome):
    try:
        doc = yaml.safe_load(ler(nome))
        return doc if isinstance(doc, dict) else {}
    except yaml.YAMLError:
        return {}


def confiaveis():
    """Pacotes cujo arquivo, assinatura e origem conferem: {(nome, versão): (sha256, módulo)}."""
    achados = {}
    for whl in (PROJETO / "pacotes").glob("*.whl"):
        prova = whl.with_name(whl.name + ".procedencia.json")
        soma = hashlib.sha256(whl.read_bytes()).hexdigest()
        d = atestado.conferir(json.loads(prova.read_text()), DEPOSITO) if prova.exists() else None
        nome, versao = whl.name.split("-")[:2]
        if d and atestado.dados(d)[:2] == (soma, OFICIAIS.get(nome)):
            achados[nome, versao] = (soma, zipfile.ZipFile(whl).read(f"{nome}.py"))
    return achados


try:
    img = Imagem(SEGREDO)
except SemImagem as e:
    sys.exit(f"{e}\nConstrua e exporte antes:\n  docker compose build notas\n  docker save sentinela-cadeia-notas > entrega/imagem.tar")
bons = confiaveis()

print("A imagem")
bases = re.findall(r"^\s*FROM\s+(?:--\S+\s+)*(\S+)(?:\s+AS\s+(\S+))?", ler("Dockerfile"), re.M | re.I)
etapas = {apelido.lower() for _, apelido in bases if apelido}
externas = [ref for ref, _ in bases if ref.lower() not in etapas | {"scratch"}]
campo(externas and all(re.search(r"@sha256:[0-9a-f]{64}$", r) for r in externas), "A base está presa a um conteúdo exato",
      "uma etiqueta pode apontar para outra imagem amanhã")

uid = img.usuario.split(":")[0]
campo(uid.isdigit() and int(uid) > 0, "O programa roda como usuário comum, com UID numérico",
      f"a configuração da imagem diz: {img.usuario or '(vazio, ou seja, root)'}")

campo(not img.achados, "A chave do depósito não aparece em nenhuma camada", f"encontrada {'; '.join(img.achados[:3])}")

instalados = img.python()
errados = [n for n in OFICIAIS if n not in instalados or (n, instalados[n][0]) not in bons
           or bons[n, instalados[n][0]][1] not in instalados[n][1].values()]
campo(not errados, "Os três pacotes instalados têm origem comprovada", "sem origem comprovada: " + ", ".join(errados))


def funciona():
    app = next((n for n in img.arquivos if n.endswith("/notas.py")), None)
    if not app or app.replace("notas.py", "tabela.json") not in img.arquivos:
        return False
    with tempfile.TemporaryDirectory() as t:
        pasta = pathlib.Path(t)
        for nome in ("notas.py", "tabela.json"):
            (pasta / nome).write_bytes(img.arquivos[app.replace("notas.py", nome)])
        for _, arquivos in instalados.values():
            for nome, dados in arquivos.items():
                (pasta / nome.rsplit("/", 1)[1]).write_bytes(dados)
        r = subprocess.run([sys.executable, "-I", "-c", "import sys; sys.path.insert(0, sys.argv[1]); import notas; "
                            "print(notas.nota('  Ana   Lima ', 'servico', 12000))", t], capture_output=True, text=True, timeout=20)
        return r.stdout.strip() == "Ana Lima | R$ 120,00 | imposto R$ 6,00"


campo(funciona(), "O programa de notas continua funcionando", "falta um arquivo, a tabela de impostos ou um pacote na imagem")

print("\nO projeto e o pipeline")
linhas = re.sub(r"\\\n", " ", ler("requirements.txt"))
travas = {m[1].lower(): (m[2], set(re.findall(r"--hash=sha256:([0-9a-f]{64})", m[3])))
          for m in re.finditer(r"^\s*([A-Za-z0-9_.-]+)==([^\s;]+)(.*)$", linhas, re.M)}
soltos = [n for n in OFICIAIS if n not in travas or not travas[n][1]
          or not travas[n][1] <= {bons.get((n, travas[n][0]), ("",))[0]}]
campo(not soltos, "requirements.txt trava versão e conteúdo de cada pacote", "a rever: " + ", ".join(soltos))

pipe = ler_yaml("pipeline.yml")
jobs = [j for j in (pipe.get("jobs") or {}).values() if isinstance(j, dict)] if isinstance(pipe.get("jobs"), dict) else []
passos = [p for j in jobs for p in (j.get("steps") or []) if isinstance(p, dict)]
usos = [str(p["uses"]).split("@") for p in passos if "uses" in p]
campo(usos and all(len(u) == 2 and u[0] == ACAO[0] and hashlib.sha256(u[1].encode()).hexdigest().startswith(ACAO[1]) for u in usos),
      "A ação de terceiros está presa ao commit revisado e aprovado", "compare com projeto/acoes/varredor-historico.txt")

gatilhos = pipe.get("on", pipe.get(True))       # em YAML 1.1, a palavra on vira o valor verdadeiro
gatilhos = {gatilhos} if isinstance(gatilhos, str) else set(gatilhos or ())


def contida(p):
    return isinstance(p, dict) and all(v in ("read", "none") or (k, v) == ("id-token", "write") for k, v in p.items())


campo("push" in gatilhos and "pull_request_target" not in gatilhos and contida(pipe.get("permissions"))
      and all(contida(j["permissions"]) for j in jobs if "permissions" in j),
      "Gatilho e permissões do pipeline são os mínimos", "quem pode iniciar este pipeline, e o que ele pode escrever?")

abertos = [pipe.get("env")] + [j.get("env") for j in jobs] + [p.get(c) for p in passos if "uses" in p for c in ("env", "with")]
campo(passos and not any("DEPOSITO" in str(a).upper() for a in abertos), "A ação de terceiros não enxerga a chave do depósito",
      "variáveis do job chegam a todos os passos")

print("\nOs atestados e a entrega")
try:
    envelopes = json.loads((SAIDA / "atestados.json").read_text())
except (OSError, ValueError):
    envelopes = []
validos = [d for d in (atestado.conferir(e, PUBLICA) for e in envelopes) if d and d["subject"][0]["digest"]["sha256"] == img.digest]
rode = "acrescente o passo ao pipeline e rode-o de novo depois de cada nova imagem"

prov = next((d for d in validos if d["predicateType"] == atestado.PROCEDENCIA), None)
usados = {m.get("digest", {}).get("sha256") for m in prov["predicate"]["buildDefinition"]["resolvedDependencies"]} if prov else set()
campo(prov and atestado.dados(prov) == (img.digest, ORIGEM, RAMO, CONSTRUTOR)
      and {bons.get((n, instalados[n][0]), (0,))[0] for n in OFICIAIS if n in instalados} <= usados,
      "Há procedência assinada para esta imagem, com os materiais usados", rode)

lista = next((d["predicate"] for d in validos if d["predicateType"] == atestado.SBOM), None)
real = {(n, v) for n, v in img.sistema().items()} | {(n, v) for n, (v, _) in instalados.items()}
campo(lista and {(c["name"], c["version"]) for c in lista["components"]} == real, "Há SBOM assinado que descreve esta imagem", rode)

politica = ler_yaml("politica.yml")
erro = admissao.validar(politica)


def caso(origem=ORIGEM, ramo=RAMO, construtor=CONSTRUTOR, chave=PRIVADA, digest=img.digest, sbom=True):
    decl = [(atestado.PROCEDENCIA, atestado.procedencia(origem, ramo, construtor))] + [(atestado.SBOM, {"components": []})] * sbom
    return [atestado.assinar(atestado.declarar(IMAGEM, digest, t, p), chave) for t, p in decl]


if not erro:
    with tempfile.TemporaryDirectory() as t:
        atestado.gerar_chaves(t + "/k", t + "/p")
        entra = [caso()]
        fora = {"sem nenhum atestado": [], "assinada por outra chave": caso(chave=t + "/k"), "com atestado de outra imagem": caso(digest="0" * 64),
                "sem SBOM": caso(sbom=False), "construída fora da fábrica": caso(construtor="https://notebook-da-ana.example/manual"),
                "de outro pipeline da fábrica": caso(construtor=CONSTRUTOR.replace("publicar", "testes")),
                "de outro repositório": caso(origem="https://git.example/loja-aurora-fork/notas"),
                "de um repositório vizinho": caso(origem=ORIGEM + "-experimento"), "de outro ramo": caso(ramo="refs/heads/teste-do-caio")}
        if not all(admissao.decidir(politica, img.digest, e, PUBLICA)[0] for e in entra):
            erro = "a política recusa até a imagem legítima"
        else:
            passou = [n for n, e in fora.items() if admissao.decidir(politica, img.digest, e, PUBLICA)[0]]
            erro = f"em 9 imagens indevidas, aceitou {len(passou)}. Exemplo: {passou[-1]}" if passou else ""
campo(not erro, "A política aceita a imagem legítima e recusa nove indevidas", erro)

containers = []
try:
    containers = ler_yaml("implantacao.yml")["spec"]["template"]["spec"]["containers"]
except (KeyError, TypeError):
    pass
campo(len(containers) == 1 and re.fullmatch(re.escape(IMAGEM) + r"(:[\w.-]+)?@sha256:" + img.digest, str(containers[0].get("image"))),
      "A implantação pede exatamente a imagem conferida", "compare com: fabrica digest")

print(f"\nResultado: {sum(pontos)} de {len(pontos)}")
sys.exit(not all(pontos))

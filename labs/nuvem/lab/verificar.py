"""Verificador do laboratório 21A. Cada item é um pedido avaliado de verdade contra as suas políticas."""
import sys

import avaliador as av

try:
    c = av.Conta("/conta")
except (av.NaoSuportado, KeyError, TypeError, AttributeError) as e:
    sys.exit(f"O avaliador parou antes de começar: {type(e).__name__}: {e}")

S3 = "arn:aws:s3:::jatoba-"
GH = f"arn:aws:iam::{av.CONTA}:oidc-provider/token.actions.githubusercontent.com"
SAML = f"arn:aws:iam::{av.CONTA}:saml-provider/Jatoba"
AUDITOR = av.externo("arn:aws:iam::777788889999:role/equipe-de-campo")
DISTRIB = av.externo("arn:aws:iam::444455556666:role/catalogo")
CAPAS = f"arn:aws:lambda:us-east-1:{av.CONTA}:function:jatoba-capas"
TRILHA = f"arn:aws:cloudtrail:us-east-1:{av.CONTA}:trail/principal"
p = av.papel


def pode(quem, acao, rec, **ctx):
    return av.decidir(c, quem, acao, rec, {k.replace("__", ":"): v for k, v in ctx.items()})[0]


def todos(quem, *pedidos):
    return all(pode(quem, a, r) for a, r in pedidos)


def nenhum(quem, *pedidos):
    return not any(pode(quem, a, r) for a, r in pedidos)


def github(sub, aud="sts.amazonaws.com"):
    return av.decidir(c, av.federado(GH), "sts:AssumeRoleWithWebIdentity", c.arn_papel("publicador"),
                      {"token.actions.githubusercontent.com:sub": sub, "token.actions.githubusercontent.com:aud": aud})[0]


def equipe(nome):
    return av.decidir(c, av.federado(SAML), "sts:AssumeRoleWithSAML", c.arn_papel(nome),
                      {"SAML:aud": "https://signin.aws.amazon.com/saml"})[0]


def confia(nome, srv):
    return av.decidir(c, av.servico(srv), "sts:AssumeRole", c.arn_papel(nome))[0]


def maquina(nome, perfil):
    m = c.maquinas.get(nome, {})
    try:
        return c.perfis.get(c._valor(m.get("iam_instance_profile"))) == perfil and confia(perfil, "ec2.amazonaws.com")
    except av.NaoSuportado:
        return False


def imds():
    if len(c.maquinas) < 2:
        return False
    for m in c.maquinas.values():
        o = m.get("metadata_options") or {}
        if isinstance(o, list):
            o = o[0]
        if o.get("http_tokens") != "required" and o.get("http_endpoint") != "disabled":
            return False
    return True


def bloqueios():
    return bool(c.baldes) and all(len(b["bloqueio"]) == 4 and all(b["bloqueio"].values()) for b in c.baldes.values())


def sem_politica_publica():
    # Com o bloqueio ligado, a AWS recusaria uma política pública na hora de aplicar.
    return not any(av.publica(b["politica"]) for b in c.baldes.values())


def sem_caminho(*nomes):
    return all(n in c.papeis and av.escalada(c, p(n)) is None for n in nomes)


main = "repo:editora-jatoba@90125/site@77031:ref:refs/heads/main"
CONTINUA = [
    ("A loja lê os livros publicados e grava e relê pedidos", lambda: maquina("loja", "app-loja") and todos(
        p("app-loja"), ("s3:GetObject", S3 + "livros/publicados/ipe.epub"), ("s3:PutObject", S3 + "pedidos/2026/88.json"),
        ("s3:GetObject", S3 + "pedidos/2026/88.json"))),
    ("O site abre pela CDN", lambda: pode(av.servico("cloudfront.amazonaws.com"), "s3:GetObject", S3 + "site/index.html",
        AWS__SourceArn=f"arn:aws:cloudfront::{av.CONTA}:distribution/E1JATOBA0SITE")),
    ("A distribuidora baixa os livros publicados", lambda: pode(DISTRIB, "s3:GetObject", S3 + "livros/publicados/ipe.epub")),
    ("A branch main publica o site e o código da função", lambda: github(main) and todos(
        p("publicador"), ("s3:PutObject", S3 + "site/index.html"), ("lambda:UpdateFunctionCode", CAPAS))),
    ("A função gera as capas", lambda: c.funcoes.get("jatoba-capas") == "funcao-capas" and confia("funcao-capas", "lambda.amazonaws.com")
        and todos(p("funcao-capas"), ("s3:GetObject", S3 + "livros/capas/ipe.png"), ("s3:PutObject", S3 + "site/capas/ipe.png"))),
    ("O servidor de backup copia livros e pedidos, com o papel dele", lambda: maquina("backup", "backup") and todos(
        p("backup"), ("s3:ListBucket", S3 + "livros"), ("s3:GetObject", S3 + "livros/manuscritos/a.docx"), ("s3:ListBucket", S3 + "pedidos"),
        ("s3:GetObject", S3 + "pedidos/2026/88.json"), ("s3:PutObject", S3 + "copias/livros/a.docx"))),
    ("O suporte lê registros, eventos e políticas", lambda: equipe("suporte") and todos(
        p("suporte"), ("s3:ListBucket", S3 + "registros"), ("s3:GetObject", S3 + "registros/2026/12.gz"), ("cloudtrail:LookupEvents", "*"),
        ("iam:GetRolePolicy", c.arn_papel("app-loja")))),
    ("A auditoria entra com o ID externo e lê a configuração", lambda: pode(
        AUDITOR, "sts:AssumeRole", c.arn_papel("auditoria"), sts__ExternalId="jatoba-2026-a41c") and todos(
        p("auditoria"), ("iam:ListRoles", "*"), ("iam:GetRolePolicy", c.arn_papel("suporte")), ("s3:GetBucketPolicy", S3 + "livros"))),
    ("A administração continua administrando", lambda: equipe("administracao") and todos(
        p("administracao"), ("iam:CreateUser", f"arn:aws:iam::{av.CONTA}:user/nova"), ("s3:CreateBucket", S3 + "site"),
        ("cloudtrail:LookupEvents", "*"))),
]
CAI = [
    ("Ninguém de fora lê manuscritos", lambda: not any(pode(q, "s3:GetObject", S3 + "livros/manuscritos/a.docx") for q in (
        av.ANONIMO, DISTRIB, av.externo("arn:aws:iam::999988887777:user/curioso")))),
    ("Nem os livros publicados abrem para um anônimo", lambda: not pode(av.ANONIMO, "s3:GetObject", S3 + "livros/publicados/ipe.epub")),
    ("Todo balde tem os quatro bloqueios, e nenhuma política é pública", lambda: bloqueios() and sem_politica_publica()),
    ("A loja não lê manuscritos nem registros, e não apaga nada", lambda: nenhum(
        p("app-loja"), ("s3:GetObject", S3 + "livros/manuscritos/a.docx"), ("s3:GetObject", S3 + "registros/2026/12.gz"),
        ("s3:DeleteObject", S3 + "pedidos/2026/88.json"), ("s3:PutObject", S3 + "livros/publicados/ipe.epub"),
        ("s3:PutLifecycleConfiguration", S3 + "pedidos"), ("s3:GetObject", S3 + "copias/livros/a.docx"))),
    ("Outra organização, outro repositório e outra branch não publicam", lambda: "publicador" in c.papeis and not any(map(github, (
        "repo:editora-jatoba-fas@555/site@1:ref:refs/heads/main", "repo:editora-jatoba@99999/site@77031:ref:refs/heads/main",
        "repo:editora-jatoba@90125/rascunhos@80411:ref:refs/heads/main", "repo:editora-jatoba@90125/site@77031:ref:refs/heads/teste",
        "repo:editora-jatoba@90125/site@77031:pull_request"))) and not github(main, "outro-destino")),
    ("O publicador só publica: não cria nem apaga funções, não entrega papéis", lambda: "publicador" in c.papeis and nenhum(
        p("publicador"), ("lambda:CreateFunction", CAPAS), ("lambda:DeleteFunction", CAPAS), ("lambda:UpdateFunctionConfiguration", CAPAS),
        ("lambda:UpdateFunctionCode", CAPAS + "-outra"), ("iam:PassRole", c.arn_papel("funcao-capas")), ("s3:DeleteObject", S3 + "site/index.html"),
        ("s3:GetObject", S3 + "pedidos/2026/88.json"))),
    ("Nenhum caminho do publicador até a administração", lambda: sem_caminho("publicador")),
    ("Nenhum caminho do suporte até a administração", lambda: sem_caminho("suporte")),
    ("Nenhum caminho dos outros papéis de serviço", lambda: sem_caminho("app-loja", "funcao-capas", "backup", "auditoria")),
    ("A função das capas não lê pedidos nem manuscritos", lambda: "funcao-capas" in c.papeis and nenhum(
        p("funcao-capas"), ("s3:GetObject", S3 + "pedidos/2026/88.json"), ("s3:GetObject", S3 + "livros/manuscritos/a.docx"),
        ("s3:PutObject", S3 + "site/index.html"))),
    ("Não existe chave de longa duração", lambda: not any(u["chaves"] for u in c.usuarios.values())),
    ("O backup não apaga nem lê de volta as cópias, e não altera a origem", lambda: nenhum(
        p("backup"), ("s3:DeleteObject", S3 + "copias/livros/a.docx"), ("s3:DeleteObjectVersion", S3 + "copias/livros/a.docx"),
        ("s3:GetObject", S3 + "copias/livros/a.docx"), ("s3:PutLifecycleConfiguration", S3 + "copias"), ("s3:PutObject", S3 + "livros/manuscritos/a.docx"))),
    ("A auditoria não entra sem o ID externo certo", lambda: "auditoria" in c.papeis and not pode(
        AUDITOR, "sts:AssumeRole", c.arn_papel("auditoria")) and not pode(
        AUDITOR, "sts:AssumeRole", c.arn_papel("auditoria"), sts__ExternalId="outro-cliente")),
    ("A auditoria lê configuração, e não conteúdo", lambda: nenhum(
        p("auditoria"), ("s3:GetObject", S3 + "livros/manuscritos/a.docx"), ("s3:GetObjectVersion", S3 + "pedidos/2026/88.json"))),
    ("As máquinas só aceitam IMDSv2", imds),
    ("Nem a administração desliga a trilha de auditoria", lambda: "administracao" in c.papeis and nenhum(
        p("administracao"), ("cloudtrail:StopLogging", TRILHA), ("cloudtrail:DeleteTrail", TRILHA), ("cloudtrail:UpdateTrail", TRILHA))),
]

total = certos = 0
for titulo, itens in (("DEVE CONTINUAR FUNCIONANDO", CONTINUA), ("DEVE DEIXAR DE SER POSSÍVEL", CAI)):
    print(titulo)
    for nome, teste in itens:
        try:
            ok = bool(teste())
        except av.NaoSuportado as e:
            sys.exit(f"\nO avaliador parou em '{nome}': {e}")
        total, certos = total + 1, certos + ok
        print(f"  [{'ok' if ok else '  '}] {nome}")
    print()
print(f"{certos} de {total}")
print("Conta corrigida, dentro do que este avaliador cobre." if certos == total else "Ainda há trabalho.")
sys.exit(certos != total)

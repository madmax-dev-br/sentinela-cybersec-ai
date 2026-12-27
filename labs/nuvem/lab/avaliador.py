"""Avaliador de políticas de IAM, feito para o laboratório.

Lê a infraestrutura em Terraform (sintaxe JSON) e decide se um pedido seria
permitido. Cobre uma parte das regras da AWS, listada no README. Quando encontra
algo que não sabe avaliar, ele PARA com erro: um avaliador que ignora o que não
entende diria "seguro" sem saber.
"""
import json
import re
from pathlib import Path

CONTA = "111122223333"
ORG = "o-jatoba0001"


class NaoSuportado(Exception):
    pass


TIPOS = {
    "aws_iam_role": {"name", "assume_role_policy", "description"},
    "aws_iam_role_policy": {"name", "role", "policy"},
    "aws_iam_user": {"name"},
    "aws_iam_user_policy": {"name", "user", "policy"},
    "aws_iam_access_key": {"user", "status"},
    "aws_iam_instance_profile": {"name", "role"},
    "aws_s3_bucket": {"bucket"},
    "aws_s3_bucket_policy": {"bucket", "policy"},
    "aws_s3_bucket_public_access_block": {
        "bucket", "block_public_acls", "ignore_public_acls", "block_public_policy", "restrict_public_buckets"},
    "aws_instance": {"ami", "instance_type", "iam_instance_profile", "metadata_options"},
    "aws_lambda_function": {"function_name", "role", "handler", "runtime", "filename"},
    "aws_organizations_policy": {"name", "type", "content"},
}


def glob(padrao, texto):
    """Curingas do IAM: * vale qualquer trecho, inclusive com barras; ? vale um caractere."""
    er = "".join(".*" if c == "*" else "." if c == "?" else re.escape(c) for c in padrao)
    return re.fullmatch(er, texto, re.S) is not None


def lista(x):
    return x if isinstance(x, list) else [x]


# ---------------------------------------------------------------- leitura

class Conta:
    def __init__(self, pasta):
        self.pasta = Path(pasta)
        self.r = {}
        arquivos = sorted(self.pasta.glob("*.tf.json"))
        if not arquivos:
            raise NaoSuportado(f"nenhum arquivo .tf.json em {pasta}")
        for arq in arquivos:
            doc = self._json(arq)
            extra = set(doc) - {"resource", "//", "terraform", "provider"}
            if extra:
                raise NaoSuportado(f"{arq.name}: bloco {sorted(extra)}")
            for tipo, itens in doc.get("resource", {}).items():
                if tipo not in TIPOS:
                    raise NaoSuportado(f"recurso do tipo {tipo}")
                for nome, corpo in itens.items():
                    chave = (tipo, nome)
                    if chave in self.r:
                        raise NaoSuportado(f"{tipo}.{nome} aparece duas vezes")
                    estranhos = set(corpo) - TIPOS[tipo] - {"//"}
                    if estranhos:
                        raise NaoSuportado(f"{tipo}.{nome}: argumento {sorted(estranhos)}")
                    self.r[chave] = corpo
        self._montar()

    def _json(self, arq):
        def unico(pares):
            d = {}
            for k, v in pares:
                if k in d:
                    raise NaoSuportado(f"{arq.name}: chave repetida {k!r}")
                d[k] = v
            return d
        try:
            return json.loads(arq.read_text(encoding="utf-8"), object_pairs_hook=unico)
        except json.JSONDecodeError as e:
            raise NaoSuportado(f"{arq.name} não é JSON válido: linha {e.lineno}, {e.msg}") from None
        except OSError:
            raise NaoSuportado(f"não consegui ler {arq.name}") from None

    def _valor(self, v):
        """Resolve ${tipo.nome.atributo}. Qualquer outra expressão é recusada."""
        if not isinstance(v, str) or "${" not in v:
            return v
        m = re.fullmatch(r"\$\{(\w+)\.([\w-]+)\.(name|id|bucket|arn)\}", v)
        if not m or (m[1], m[2]) not in self.r:
            raise NaoSuportado(f"referência {v}")
        c = self.r[m[1], m[2]]
        nome = c.get("name") or c.get("bucket")
        return self.arn_papel(nome) if m[3] == "arn" else nome

    def _politica(self, v, onde):
        m = re.fullmatch(r'\$\{file\("\$\{path\.module\}/([\w./-]+)"\)\}', v or "")
        if not m or ".." in m[1]:
            raise NaoSuportado(f'{onde}: use ${{file("${{path.module}}/politicas/arquivo.json")}}')
        return Politica(self._json(self.pasta / m[1]), m[1])

    def _todos(self, tipo):
        return [(n, c) for (t, n), c in self.r.items() if t == tipo]

    @staticmethod
    def arn_papel(nome):
        return f"arn:aws:iam::{CONTA}:role/{nome}"

    def _montar(self):
        self.papeis, self.usuarios, self.baldes, self.funcoes = {}, {}, {}, {}
        for n, c in self._todos("aws_iam_role"):
            self.papeis[c["name"]] = {
                "confianca": self._politica(c["assume_role_policy"], f"aws_iam_role.{n}"), "politicas": []}
        for n, c in self._todos("aws_iam_user"):
            self.usuarios[c["name"]] = {"politicas": [], "chaves": []}
        for tipo, campo, destino in (("aws_iam_role_policy", "role", self.papeis), ("aws_iam_user_policy", "user", self.usuarios)):
            for n, c in self._todos(tipo):
                dono = self._valor(c[campo])
                if dono not in destino:
                    raise NaoSuportado(f"{tipo}.{n} aponta para {dono}, que não existe")
                destino[dono]["politicas"].append(self._politica(c["policy"], f"{tipo}.{n}"))
        for n, c in self._todos("aws_iam_access_key"):
            dono = self._valor(c["user"])
            if dono not in self.usuarios:
                raise NaoSuportado(f"aws_iam_access_key.{n} aponta para {dono}, que não existe")
            self.usuarios[dono]["chaves"].append(n)
        for n, c in self._todos("aws_s3_bucket"):
            self.baldes[c["bucket"]] = {"politica": None, "bloqueio": {}}
        for tipo in ("aws_s3_bucket_policy", "aws_s3_bucket_public_access_block"):
            for n, c in self._todos(tipo):
                b = self._valor(c["bucket"])
                if b not in self.baldes:
                    raise NaoSuportado(f"{tipo}.{n} aponta para {b}, que não existe")
                if tipo == "aws_s3_bucket_policy":
                    self.baldes[b]["politica"] = self._politica(c["policy"], f"{tipo}.{n}")
                else:
                    self.baldes[b]["bloqueio"] = {k: c.get(k) is True for k in TIPOS[tipo] - {"bucket"}}
        for n, c in self._todos("aws_lambda_function"):
            self.funcoes[c["function_name"]] = self._valor(c["role"]).rsplit("/", 1)[-1]
        self.perfis = {c["name"]: self._valor(c["role"]) for _, c in self._todos("aws_iam_instance_profile")}
        self.maquinas = {n: c for n, c in self._todos("aws_instance")}
        # Neste laboratório, toda SCP do arquivo está ligada à conta. Várias SCPs do mesmo nível se somam.
        self.scps = []
        for n, c in self._todos("aws_organizations_policy"):
            if c.get("type") != "SERVICE_CONTROL_POLICY":
                raise NaoSuportado(f"aws_organizations_policy.{n}: só SERVICE_CONTROL_POLICY")
            self.scps.append(self._politica(c["content"], f"aws_organizations_policy.{n}"))


# ---------------------------------------------------------------- políticas

OPERADORES = {
    "StringEquals": lambda p, v: p == v,
    "StringNotEquals": lambda p, v: p != v,
    "StringLike": glob,
    "StringNotLike": lambda p, v: not glob(p, v),
    "ArnEquals": glob,
    "ArnLike": glob,
    "ArnNotLike": lambda p, v: not glob(p, v),
    "ArnNotEquals": lambda p, v: not glob(p, v),
    "Bool": lambda p, v: str(p).lower() == str(v).lower(),
}


class Politica:
    def __init__(self, doc, nome):
        self.nome = nome
        if doc.get("Version") != "2012-10-17":
            raise NaoSuportado(f"{nome}: Version precisa ser 2012-10-17")
        self.regras = lista(doc["Statement"])
        for r in self.regras:
            extra = set(r) - {"Sid", "Effect", "Action", "NotAction", "Resource", "NotResource", "Principal", "Condition"}
            if extra:
                raise NaoSuportado(f"{nome}: elemento {sorted(extra)}")
            if r.get("Effect") not in ("Allow", "Deny") or ("Action" in r) == ("NotAction" in r):
                raise NaoSuportado(f"{nome}: cada regra precisa de Effect e de um Action (ou NotAction)")
            if "Resource" in r and "NotResource" in r:
                raise NaoSuportado(f"{nome}: Resource e NotResource na mesma regra")
            for a in lista(r.get("Action", r.get("NotAction"))):
                if a != "*" and not re.fullmatch(r"[A-Za-z0-9-]+:[A-Za-z0-9*?]+", a):
                    raise NaoSuportado(f"{nome}: ação {a!r}")
            for op, testes in r.get("Condition", {}).items():
                if op.removesuffix("IfExists") not in OPERADORES:
                    raise NaoSuportado(f"{nome}: operador {op}")
            if "${" in json.dumps(r):
                raise NaoSuportado(f"{nome}: variáveis de política, como ${{aws:username}}")

    @staticmethod
    def condicao(r, ctx):
        ctx = {k.lower(): v for k, v in ctx.items()}
        for op, testes in r.get("Condition", {}).items():
            base = op.removesuffix("IfExists")
            negado = "Not" in base
            for chave, padroes in testes.items():
                valor = ctx.get(chave.lower())
                if valor is None:
                    # Sem o dado no pedido, a comparação falha; as negadas e as IfExists passam.
                    if negado or op.endswith("IfExists"):
                        continue
                    return False
                juntar = all if negado else any
                if not juntar(OPERADORES[base](p, valor) for p in lista(padroes)):
                    return False
        return True

    @staticmethod
    def acao(r, acao):
        if "Action" in r:
            return any(glob(p.lower(), acao.lower()) for p in lista(r["Action"]))
        return not any(glob(p.lower(), acao.lower()) for p in lista(r["NotAction"]))

    @staticmethod
    def recurso(r, rec):
        if "NotResource" in r:
            return not any(glob(p, rec) for p in lista(r["NotResource"]))
        return "Resource" not in r or any(glob(p, rec) for p in lista(r["Resource"]))

    def casam(self, efeito, acao, rec, ctx):
        return [r for r in self.regras
                if r["Effect"] == efeito and self.acao(r, acao) and self.recurso(r, rec) and self.condicao(r, ctx)]


def principal_casa(r, quem):
    """Devolve 'direto', 'conta' (delegado à conta inteira) ou None."""
    p = r.get("Principal")
    if p is None:
        raise NaoSuportado("política de recurso sem Principal")
    if p == "*":
        return "direto"
    melhor = None
    for tipo, valores in p.items():
        for v in lista(valores):
            if tipo == "AWS":
                if v == "*":
                    return "direto"
                if "*" in v:
                    raise NaoSuportado(f"curinga dentro do principal {v}")
                if quem["tipo"] == "AWS" and v == quem["arn"]:
                    return "direto"
                if quem["tipo"] == "AWS" and v in (quem["conta"], f"arn:aws:iam::{quem['conta']}:root"):
                    melhor = "conta"
            elif tipo in ("Service", "Federated"):
                if quem["tipo"] == tipo and quem["arn"] == v:
                    return "direto"
            else:
                raise NaoSuportado(f"principal do tipo {tipo}")
    return melhor


FIXAM = {"aws:sourcearn", "aws:sourceaccount", "aws:principalorgid", "aws:principalarn", "aws:principalaccount",
         "aws:sourceip", "aws:sourcevpc", "aws:sourcevpce"}


def publica(pol):
    """Versão simplificada do teste 'esta política é pública?' do S3."""
    for r in pol.regras if pol else []:
        p = r.get("Principal")
        aberto = p == "*" or (isinstance(p, dict) and "*" in lista(p.get("AWS", [])))
        fixo = any(k.lower() in FIXAM and not any(set(str(x)) & set("*?") for x in lista(v))
                   for op, t in r.get("Condition", {}).items()
                   if "Not" not in op and not op.endswith("IfExists") for k, v in t.items())
        if r["Effect"] == "Allow" and aberto and not fixo:
            return True
    return False


# ---------------------------------------------------------------- decisão

def papel(nome):
    return {"tipo": "AWS", "conta": CONTA, "arn": f"arn:aws:iam::{CONTA}:role/{nome}", "papel": nome}


def usuario(nome):
    return {"tipo": "AWS", "conta": CONTA, "arn": f"arn:aws:iam::{CONTA}:user/{nome}", "usuario": nome}


ANONIMO = {"tipo": "anonimo", "conta": None, "arn": "anônimo"}


def externo(arn):
    return {"tipo": "AWS", "conta": arn.split(":")[4], "arn": arn}


def servico(nome):
    return {"tipo": "Service", "conta": None, "arn": nome}


def federado(arn):
    return {"tipo": "Federated", "conta": None, "arn": arn}


def decidir(c, quem, acao, rec, ctx=None):
    """Devolve (permitido, motivo)."""
    ctx = dict(ctx or {})
    if quem["tipo"] == "AWS":
        ctx.setdefault("aws:PrincipalArn", quem["arn"])
        ctx.setdefault("aws:PrincipalAccount", quem["conta"])
        if quem["conta"] == CONTA:
            ctx.setdefault("aws:PrincipalOrgID", ORG)
    ctx.setdefault("aws:SecureTransport", "true")
    local = quem["conta"] == CONTA

    identidade, scps = [], []
    if "papel" in quem:
        if quem["papel"] not in c.papeis:
            return False, f"o papel {quem['papel']} não existe"
        identidade = c.papeis[quem["papel"]]["politicas"]
    elif "usuario" in quem:
        if quem["usuario"] not in c.usuarios:
            return False, f"o usuário {quem['usuario']} não existe"
        identidade = c.usuarios[quem["usuario"]]["politicas"]
    if local:
        scps = c.scps

    # Política do recurso: a do balde ou a de confiança do papel.
    do_recurso = None
    if rec.startswith("arn:aws:s3:::"):
        nome = rec.removeprefix("arn:aws:s3:::").split("/")[0]
        if nome not in c.baldes:
            return False, f"o balde {nome} não existe"
        do_recurso = c.baldes[nome]["politica"]
        if c.baldes[nome]["bloqueio"].get("restrict_public_buckets") and publica(do_recurso) and not local \
                and quem["tipo"] != "Service":
            return False, "bloqueio de acesso público do balde"
    assumir = acao in ("sts:AssumeRole", "sts:AssumeRoleWithWebIdentity", "sts:AssumeRoleWithSAML")
    if assumir:
        alvo = rec.rsplit("/", 1)[-1]
        if alvo not in c.papeis:
            return False, f"o papel {alvo} não existe"
        do_recurso = c.papeis[alvo]["confianca"]

    # 1. Um Deny explícito vence tudo.
    for pol in scps + identidade:
        for r in pol.casam("Deny", acao, rec, ctx):
            return False, f"Deny explícito em {pol.nome} ({r.get('Sid', 'sem Sid')})"
    if do_recurso:
        for r in do_recurso.casam("Deny", acao, rec, ctx):
            if principal_casa(r, quem):
                return False, f"Deny explícito em {do_recurso.nome} ({r.get('Sid', 'sem Sid')})"

    # 2. A SCP precisa permitir. Ela limita, nunca concede.
    if scps and not any(p.casam("Allow", acao, rec, ctx) for p in scps):
        return False, "nenhuma SCP permite a ação"

    por_id = next(((p, r) for p in identidade for r in p.casam("Allow", acao, rec, ctx)), None)
    por_rec, forca = None, None
    for r in do_recurso.casam("Allow", acao, rec, ctx) if do_recurso else []:
        f = principal_casa(r, quem)
        if f == "direto" or (f and not forca):
            por_rec, forca = r, f
    dito = lambda pol, r: f"Allow em {pol.nome} ({r.get('Sid', 'sem Sid')})"

    # 3. Assumir um papel sempre exige a política de confiança.
    if assumir and not por_rec:
        return False, "a política de confiança do papel não permite"
    if local:
        if forca == "direto":
            return True, dito(do_recurso, por_rec)
        if por_id:
            return True, dito(*por_id)
        return False, "nenhum Allow se aplica (negação implícita)"
    # 4. De fora da conta, quem decide aqui é a política do recurso. A outra conta teria de permitir também.
    if por_rec:
        return True, dito(do_recurso, por_rec)
    return False, "nenhum Allow se aplica (negação implícita)"


# ---------------------------------------------------------------- caminhos de escalada

MUDA_PAPEL = ("iam:PutRolePolicy", "iam:AttachRolePolicy", "iam:UpdateAssumeRolePolicy")
MUDA_USUARIO = ("iam:PutUserPolicy", "iam:AttachUserPolicy", "iam:CreateAccessKey")
ENTREGA = {
    "lambda.amazonaws.com": [("lambda:CreateFunction", "function:nova")],
    "ec2.amazonaws.com": [("ec2:RunInstances", "instance/*")],
}


def passos(c, quem):
    """Um passo por vez: que outras identidades esta consegue usar ou reescrever?"""
    pode = lambda a, r, ctx=None: decidir(c, quem, a, r, ctx)[0]
    eu = quem.get("papel") or quem.get("usuario")
    for alvo, p in c.papeis.items():
        arn = c.arn_papel(alvo)
        for a in MUDA_PAPEL:
            if pode(a, arn):
                yield alvo, a
        if alvo == eu:
            continue
        if pode("sts:AssumeRole", arn):
            yield alvo, "sts:AssumeRole"
        for srv, acoes in ENTREGA.items():
            confia = decidir(c, servico(srv), "sts:AssumeRole", arn)[0]
            if confia and pode("iam:PassRole", arn, {"iam:PassedToService": srv}):
                for a, suf in acoes:
                    if pode(a, f"arn:aws:{a.split(':')[0]}:us-east-1:{CONTA}:{suf}"):
                        yield alvo, f"iam:PassRole + {a}"
    for alvo in c.usuarios:
        for a in MUDA_USUARIO:
            if pode(a, f"arn:aws:iam::{CONTA}:user/{alvo}"):
                yield alvo, a
    for f, alvo in c.funcoes.items():
        if alvo != eu and pode("lambda:UpdateFunctionCode", f"arn:aws:lambda:us-east-1:{CONTA}:function:{f}"):
            yield alvo, f"lambda:UpdateFunctionCode em {f}"


def administra(c, quem):
    """Consegue dar a si mesma qualquer permissão?"""
    return decidir(c, quem, "iam:CreateUser", f"arn:aws:iam::{CONTA}:user/qualquer")[0] or any(
        decidir(c, quem, a, c.arn_papel(quem["papel"]))[0] for a in MUDA_PAPEL if "papel" in quem) or any(
        decidir(c, quem, a, quem["arn"])[0] for a in MUDA_USUARIO[:2] if "usuario" in quem)


def escalada(c, quem):
    """Busca em largura até uma identidade que administra a conta. Devolve o caminho ou None."""
    nome = lambda q: q.get("papel") or q.get("usuario")
    fila, vistos = [(quem, [nome(quem)])], {nome(quem)}
    while fila:
        q, caminho = fila.pop(0)
        if administra(c, q):
            return caminho + ["administra a conta"]
        for alvo, como in passos(c, q):
            if alvo not in vistos:
                vistos.add(alvo)
                fila.append((papel(alvo) if alvo in c.papeis else usuario(alvo), caminho + [f"[{como}]", alvo]))
    return None

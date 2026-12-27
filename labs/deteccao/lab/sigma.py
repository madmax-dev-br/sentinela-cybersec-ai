"""Avaliador de um SUBCONJUNTO do Sigma, feito para o laboratório.

Aceita: listas (OU), mapas (E), curingas * e ?, os modificadores contains, startswith,
endswith, all, re e cidr, e condições com and, or, not, parênteses, "1 of x*" e "all of x*".
Não aceita correlações, filtros em arquivo separado nem campos como `base64offset`.
O que não é aceito gera erro: nada é ignorado em silêncio.
Em produção, use o sigma-cli e o pySigma, que convertem a regra para o seu SIEM.
"""
import fnmatch
import ipaddress
import re

import yaml

MODIFICADORES = {"contains", "startswith", "endswith", "all", "re", "cidr"}


class ErroNaRegra(Exception):
    pass


def _curingas(texto):
    """Traduz o texto do Sigma para regex: * e ? são curingas; a barra invertida os protege."""
    saida, i = "", 0
    while i < len(texto):
        c = texto[i]
        if c == "\\" and i + 1 < len(texto) and texto[i + 1] in "*?\\":
            saida += re.escape(texto[i + 1])
            i += 2
            continue
        saida += {"*": ".*", "?": "."}.get(c, re.escape(c))
        i += 1
    return saida


def _teste(valor, mods):
    """Devolve uma função que diz se o conteúdo de um campo atende ao valor da regra."""
    if valor is None:
        return lambda v: v in (None, "")
    if "re" in mods:
        try:
            exp = re.compile(str(valor))
        except re.error as e:
            raise ErroNaRegra(f"expressão regular inválida: {e}")
        return lambda v: v is not None and exp.search(str(v)) is not None
    if "cidr" in mods:
        try:
            rede = ipaddress.ip_network(str(valor))
        except ValueError as e:
            raise ErroNaRegra(f"rede inválida: {e}")

        def na_rede(v):
            try:
                return ipaddress.ip_address(str(v)) in rede
            except ValueError:
                return False
        return na_rede
    corpo = _curingas(str(valor))
    antes = ".*" if {"contains", "endswith"} & mods else ""
    depois = ".*" if {"contains", "startswith"} & mods else ""
    exp = re.compile(antes + corpo + depois, re.I | re.S)
    return lambda v: v is not None and exp.fullmatch(str(v)) is not None


def _campo(chave, valor):
    nome, *mods = str(chave).split("|")
    estranhos = set(mods) - MODIFICADORES
    if estranhos:
        raise ErroNaRegra(f"modificador não aceito neste laboratório: {', '.join(sorted(estranhos))}")
    valores = valor if isinstance(valor, list) else [valor]
    if not valores:
        raise ErroNaRegra(f"o campo {nome} está com a lista vazia")
    if "all" in mods and len(valores) < 2:
        raise ErroNaRegra(f"{nome}: o modificador all precisa de uma lista com dois valores ou mais")
    testes = [_teste(v, set(mods)) for v in valores]
    junta = all if "all" in mods else any
    return lambda ev: junta(t(ev.get(nome)) for t in testes)


def _selecao(nome, corpo):
    if isinstance(corpo, dict) and corpo:
        campos = [_campo(k, v) for k, v in corpo.items()]
        return lambda ev: all(c(ev) for c in campos)
    if isinstance(corpo, list) and corpo and all(isinstance(i, dict) for i in corpo):
        partes = [_selecao(nome, i) for i in corpo]
        return lambda ev: any(p(ev) for p in partes)
    raise ErroNaRegra(f"a seleção {nome} precisa ser um mapa de campos ou uma lista de mapas")


def _condicao(texto, selecoes):
    fichas = re.findall(r"\(|\)|[\w*]+", texto)
    if re.sub(r"[\s()\w*]", "", texto):
        raise ErroNaRegra(f"condição com símbolo não aceito: {texto}")
    pos = 0

    def ver():
        return fichas[pos] if pos < len(fichas) else None

    def tirar():
        nonlocal pos
        pos += 1
        return fichas[pos - 1]

    def ou():
        f = e()
        while (ver() or "").lower() == "or":
            tirar()
            f = (lambda a, b: lambda ev: a(ev) or b(ev))(f, e())
        return f

    def e():
        f = nao()
        while (ver() or "").lower() == "and":
            tirar()
            f = (lambda a, b: lambda ev: a(ev) and b(ev))(f, nao())
        return f

    def nao():
        if (ver() or "").lower() == "not":
            tirar()
            f = nao()
            return lambda ev: not f(ev)
        return atomo()

    def atomo():
        if ver() is None:
            raise ErroNaRegra("a condição terminou antes da hora")
        t = tirar()
        if t == "(":
            f = ou()
            if ver() != ")":
                raise ErroNaRegra("falta fechar um parêntese na condição")
            tirar()
            return f
        if t.lower() in ("1", "any", "all") and (ver() or "").lower() == "of":
            tirar()
            if ver() is None:
                raise ErroNaRegra("falta o nome depois de 'of'")
            alvo = tirar()
            nomes = [n for n in selecoes if (not n.startswith("_") if alvo == "them" else fnmatch.fnmatchcase(n, alvo))]
            if not nomes:
                raise ErroNaRegra(f"nenhuma seleção combina com {alvo}")
            junta = all if t.lower() == "all" else any
            return lambda ev: junta(selecoes[n](ev) for n in nomes)
        if t not in selecoes:
            raise ErroNaRegra(f"a condição cita '{t}', que não existe em detection")
        return selecoes[t]

    f = ou()
    if ver() is not None:
        raise ErroNaRegra(f"sobrou '{ver()}' na condição")
    return f


def carregar(caminho):
    """Lê um arquivo YAML e devolve (regra, função que recebe um evento e diz se casa)."""
    try:
        with open(caminho, encoding="utf-8") as f:
            regra = yaml.safe_load(f)
    except OSError as e:
        raise ErroNaRegra(f"não consegui abrir o arquivo: {e}")
    except yaml.YAMLError as e:
        raise ErroNaRegra(f"YAML inválido: {e}")
    if not isinstance(regra, dict) or not isinstance(regra.get("detection"), dict):
        raise ErroNaRegra("falta a parte detection")
    det = dict(regra["detection"])
    cond = det.pop("condition", None)
    if not isinstance(cond, str):
        raise ErroNaRegra("falta a condition dentro de detection")
    if not det:
        raise ErroNaRegra("detection não tem nenhuma seleção")
    fonte = regra.get("logsource") or {}
    if fonte.get("category") != "process_creation" or fonte.get("product") != "windows":
        raise ErroNaRegra("o logsource deve ter category: process_creation e product: windows")
    return regra, _condicao(cond, {n: _selecao(n, c) for n, c in det.items()})

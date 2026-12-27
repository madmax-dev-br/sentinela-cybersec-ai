"""Lê o domínio por LDAP e monta o grafo de quem controla quem (a mesma ideia do BloodHound)."""
from collections import deque

import ldb
from samba.auth import system_session
from samba.credentials import Credentials
from samba.dcerpc import security
from samba.ndr import ndr_unpack
from samba.param import LoadParm
from samba.samdb import SamDB

BASE = "DC=lab,DC=local"
ALVO = "CONTROLE DO DOMÍNIO"
TODOS = "QUALQUER USUÁRIO"
RESET = "00299570-246d-11d0-a768-00aa006e0529"
MEMBER = "bf9679c0-0de6-11d0-a285-00aa003049e2"
GET_CHANGES = "1131f6aa-9c07-11d1-f79f-00c04fc2dcd2"
GET_CHANGES_ALL = "1131f6ad-9c07-11d1-f79f-00c04fc2dcd2"
SEM_PREAUTH = 0x400000
DESATIVADA = 0x2
# Grupos que já são administrativos por natureza: controlá-los é o objetivo, não a origem.
PRIVILEGIADOS = {"Domain Admins", "Enterprise Admins", "Administrators", "Schema Admins"}
OBJETO = (security.SEC_ACE_TYPE_ACCESS_ALLOWED_OBJECT,)


def conectar(usuario="ana.souza", senha="Lab-Ana-2026"):
    lp = LoadParm()
    lp.load_default()
    cred = Credentials()
    cred.guess(lp)
    cred.set_username(usuario)
    cred.set_password(senha)
    cred.set_domain("LAB")
    return SamDB(url="ldap://127.0.0.1", session_info=system_session(), credentials=cred, lp=lp)


def ler(sam):
    """Devolve (nomes por SID, objetos). Tudo é lido com uma conta comum do domínio."""
    objetos = []
    res = sam.search(
        base=BASE, scope=ldb.SCOPE_SUBTREE, expression="(|(objectClass=user)(objectClass=group)(objectClass=domainDNS))",
        attrs=["sAMAccountName", "objectSid", "objectClass", "member", "servicePrincipalName", "userAccountControl", "nTSecurityDescriptor"],
        controls=["sd_flags:1:%d" % security.SECINFO_DACL],
    )
    for m in res:
        classes = {str(c) for c in m["objectClass"]}
        objetos.append({
            "dn": str(m.dn),
            "nome": ALVO if "domainDNS" in classes else str(m["sAMAccountName"]),
            "sid": str(ndr_unpack(security.dom_sid, m["objectSid"][0])),
            "tipo": "dominio" if "domainDNS" in classes else "grupo" if "group" in classes else "maquina" if "computer" in classes else "usuario",
            "membros": [str(x) for x in m.get("member", [])],
            "spn": [str(x) for x in m.get("servicePrincipalName", [])],
            "uac": int(str(m["userAccountControl"][0])) if "userAccountControl" in m else 0,
            "sd": ndr_unpack(security.descriptor, m["nTSecurityDescriptor"][0]) if "nTSecurityDescriptor" in m else None,
        })
    return objetos


def arestas(objetos):
    """Lista de (origem, relação, destino)."""
    por_sid = {o["sid"]: o for o in objetos}
    por_dn = {o["dn"].lower(): o for o in objetos}
    saida = set()
    for o in objetos:
        for dn in o["membros"]:
            membro = por_dn.get(dn.lower())
            if membro:
                saida.add((membro["nome"], "MemberOf", o["nome"]))
        if o["nome"] in ("Domain Admins", "Administrators", "Enterprise Admins"):
            saida.add((o["nome"], "AdminDe", ALVO))
        if o["tipo"] == "usuario" and not o["uac"] & DESATIVADA and o["nome"] != "krbtgt":
            if o["spn"]:
                saida.add((TODOS, "Kerberoast", o["nome"]))
            if o["uac"] & SEM_PREAUTH:
                saida.add((TODOS, "ASREPRoast", o["nome"]))

        replicacao = {}
        for ace in (o["sd"].dacl.aces if o["sd"] and o["sd"].dacl else []):
            quem = por_sid.get(str(ace.trustee))
            if not quem or quem["nome"] in PRIVILEGIADOS or quem is o or ace.flags & security.SEC_ACE_FLAG_INHERIT_ONLY:
                continue
            masc = ace.access_mask
            if ace.type == security.SEC_ACE_TYPE_ACCESS_ALLOWED:
                if masc & security.SEC_GENERIC_ALL or masc & 0xF01FF == 0xF01FF:
                    saida.add((quem["nome"], "GenericAll", o["nome"]))
                elif masc & security.SEC_STD_WRITE_DAC:
                    saida.add((quem["nome"], "WriteDacl", o["nome"]))
                elif masc & security.SEC_STD_WRITE_OWNER:
                    saida.add((quem["nome"], "WriteOwner", o["nome"]))
            elif ace.type in OBJETO:
                guid = str(ace.object.type)
                if guid == RESET and masc & security.SEC_ADS_CONTROL_ACCESS:
                    saida.add((quem["nome"], "ForceChangePassword", o["nome"]))
                elif guid == MEMBER and masc & security.SEC_ADS_WRITE_PROP:
                    saida.add((quem["nome"], "AddMember", o["nome"]))
                elif o["tipo"] == "dominio" and guid in (GET_CHANGES, GET_CHANGES_ALL):
                    replicacao.setdefault(quem["nome"], set()).add(guid)
        for nome, direitos in replicacao.items():
            if len(direitos) == 2:
                saida.add((nome, "DCSync", o["nome"]))
    return sorted(saida)


def caminhos(lista, origem):
    """Todos os caminhos sem repetição de `origem` até o controle do domínio."""
    vizinhos = {}
    for a, rel, b in lista:
        vizinhos.setdefault(a, []).append((rel, b))
    achados, fila = [], deque([[(None, origem)]])
    while fila:
        atual = fila.popleft()
        no = atual[-1][1]
        if no == ALVO:
            achados.append(atual)
            continue
        saidas = vizinhos.get(no, [])
        # Quem já administra o domínio não precisa de mais um salto.
        saidas = [v for v in saidas if v[1] == ALVO] or saidas
        for rel, prox in saidas:
            if all(prox != n for _, n in atual):
                fila.append(atual + [(rel, prox)])
    return achados


def desenhar(caminho):
    return "".join(n if rel is None else f" --{rel}--> {n}" for rel, n in caminho)

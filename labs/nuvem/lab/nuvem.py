"""Pergunte ao avaliador. Uso:
  python3 nuvem.py pode QUEM AÇÃO RECURSO [chave=valor ...]
  python3 nuvem.py caminhos
  python3 nuvem.py recursos

QUEM: papel:NOME, usuario:NOME, anonimo, servico:NOME ou externo:ARN
Exemplo: python3 nuvem.py pode papel:app-loja s3:DeleteObject arn:aws:s3:::jatoba-pedidos/1.json
"""
import sys

import avaliador as av


def quem(texto):
    tipo, _, nome = texto.partition(":")
    fab = {"papel": av.papel, "usuario": av.usuario, "servico": av.servico, "externo": av.externo}
    if tipo == "anonimo":
        return av.ANONIMO
    if tipo not in fab or not nome:
        sys.exit(__doc__)
    return fab[tipo](nome)


def main(a):
    c = av.Conta("/conta")
    if a[:1] == ["pode"] and len(a) >= 4:
        ctx = dict(x.split("=", 1) for x in a[4:])
        ok, motivo = av.decidir(c, quem(a[1]), a[2], a[3], ctx)
        print("PERMITIDO" if ok else "NEGADO", "-", motivo)
    elif a == ["caminhos"]:
        for nome in list(c.papeis) + list(c.usuarios):
            q = av.papel(nome) if nome in c.papeis else av.usuario(nome)
            p = av.escalada(c, q)
            print(f"{nome:15}", " ".join(p) if p else "nenhum caminho conhecido")
    elif a == ["recursos"]:
        for tipo, nome in sorted(c.r):
            print(f"{tipo}.{nome}")
    else:
        sys.exit(__doc__)


try:
    main(sys.argv[1:])
except av.NaoSuportado as e:
    sys.exit(f"O avaliador parou: {e}")

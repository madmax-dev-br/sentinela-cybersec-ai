"""Consulta o diretório fictício já com as remoções de respostas/remover.txt aplicadas.

  python3 diretorio.py resumo
  python3 diretorio.py caminhos [objeto]
  python3 diretorio.py objeto <nome>
  python3 diretorio.py relacao <id>
  python3 diretorio.py funcoes
"""
import sys

from dados import FUNCOES, OBJETOS, RELACOES
from grafo import caminho, desenhar, expostos, ler


def achar(nome):
    for o in OBJETOS:
        if o.lower() == nome.lower():
            return o
    sys.exit(f"Objeto desconhecido: {nome}. Rode 'resumo' para ver a lista.")


def linha(rid, removidas):
    de, relacao, para, _ = RELACOES[rid]
    return f"{'(removida) ' if rid in removidas else ''}{rid}  {de} --{relacao}--> {para}"


def main(args):
    removidas, erros = ler()
    for e in erros:
        print("Aviso:", e)
    comando, alvo = (args + ["", ""])[:2]
    if comando == "resumo":
        fora = set(expostos(removidas))
        for nivel in (0, 1, 2):
            print(f"\nNível {nivel}")
            for o, (n, tipo, descricao) in OBJETOS.items():
                if n == nivel:
                    print(f"  {o:<22} {tipo}: {descricao}" + ("  [alcança o nível 0]" if o in fora else ""))
        print(f"\n{len(removidas)} relações removidas; {len(fora)} pessoas, máquinas e contas ainda alcançam o nível 0.")
    elif comando == "caminhos":
        origens = [achar(alvo)] if alvo else expostos(removidas)
        if not origens:
            print("Nenhuma pessoa, máquina ou conta dos níveis 1 e 2 alcança o nível 0.")
        for o in origens:
            passos = caminho(o, removidas)
            print(desenhar(o, passos) if passos else f"{o}: sem caminho a mostrar.", end="\n\n")
        if origens:
            print("Só o caminho mais curto de cada origem aparece. Cortá-lo pode revelar outro.")
    elif comando == "objeto" and alvo:
        o = achar(alvo)
        nivel, tipo, descricao = OBJETOS[o]
        print(f"{o}: {tipo}, nível {nivel}. {descricao}.")
        for titulo, lado in (("Quem chega aqui:", 2), ("Daqui se chega a:", 0)):
            print(titulo)
            for rid, r in RELACOES.items():
                if r[lado] == o:
                    print("  " + linha(rid, removidas))
    elif comando == "relacao" and alvo.upper() in RELACOES:
        rid = alvo.upper()
        print(linha(rid, removidas))
        print("História:", RELACOES[rid][3])
    elif comando == "funcoes":
        for nome, _ in FUNCOES:
            print("-", nome)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])

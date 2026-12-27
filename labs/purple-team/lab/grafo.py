"""Leitura das respostas e cálculo de caminhos."""
import re
import time
from collections import deque

from dados import FUNCOES, OBJETOS, RELACOES

RESPOSTA = "/respostas/remover.txt"
NECESSARIAS = {r for _, rs in FUNCOES for r in rs}


def ler(arquivo=RESPOSTA):
    """Devolve ({id: motivo}, [erros]). Linhas vazias e com # no início são ignoradas."""
    escolhas, erros = {}, []
    linhas = None
    for _ in range(12):  # logo depois de salvar, a pasta compartilhada pode levar um instante para atualizar
        try:
            linhas = open(arquivo, encoding="utf-8-sig").read().splitlines()
            break
        except UnicodeDecodeError:
            return {}, ["respostas/remover.txt precisa ser texto em UTF-8"]
        except OSError:
            time.sleep(0.3)
    if linhas is None:
        return {}, ["não consegui ler respostas/remover.txt"]
    for n, linha in enumerate(linhas, 1):
        linha = linha.strip()
        if not linha or linha.startswith("#"):
            continue
        rid, _, motivo = (p.strip() for p in linha.partition("|"))
        rid = rid.upper()
        if rid not in RELACOES:
            erros.append(f"linha {n}: relação desconhecida")
        elif rid in escolhas:
            erros.append(f"linha {n}: {rid} repetida")
        elif len(re.findall(r"\w{2,}", motivo)) < 4:
            erros.append(f"linha {n}: escreva depois de | um motivo com pelo menos quatro palavras")
        else:
            escolhas[rid] = motivo
    return escolhas, erros


def caminho(origem, removidas=()):
    """Menor caminho da origem até o primeiro objeto de nível 0, como lista de ids."""
    fila, vistos = deque([(origem, [])]), {origem}
    while fila:
        aqui, passos = fila.popleft()
        if OBJETOS[aqui][0] == 0:
            return passos
        for rid, (de, _, para, _) in RELACOES.items():
            if de == aqui and rid not in removidas and para not in vistos:
                vistos.add(para)
                fila.append((para, passos + [rid]))
    return None


# Por onde um invasor começa: pessoas, máquinas e contas. Grupos, pastas e modelos são meio de caminho.
ORIGENS = [o for o, (nivel, tipo, _) in OBJETOS.items()
           if nivel and tipo in ("pessoa", "estação", "servidor", "conta de serviço")]


def expostos(removidas=()):
    """Pessoas, máquinas e contas dos níveis 1 e 2 que ainda alcançam o nível 0."""
    return [o for o in ORIGENS if caminho(o, removidas) is not None]


def sobras(removidas=()):
    """Outros objetos com seta para o nível 0, sem ninguém que chegue até eles hoje."""
    return [o for o, (nivel, *_) in OBJETOS.items()
            if nivel and o not in ORIGENS and caminho(o, removidas) is not None]


def menor_corte():
    """Tamanho do menor conjunto que corta tudo sem tocar no que é necessário."""
    def busca(removidas, limite):
        sobra = expostos(removidas)
        if not sobra:
            return True
        if limite == 0:
            return False
        opcoes = [r for r in caminho(sobra[0], removidas) if r not in NECESSARIAS]
        return any(busca(removidas | {r}, limite - 1) for r in opcoes)

    for tamanho in range(len(RELACOES)):
        if busca(frozenset(), tamanho):
            return tamanho


def desenhar(origem, passos):
    linhas = [f"{origem} (nível {OBJETOS[origem][0]})"]
    for rid in passos:
        _, relacao, para, _ = RELACOES[rid]
        linhas.append(f"  --{rid} {relacao}--> {para} (nível {OBJETOS[para][0]})")
    return "\n".join(linhas)

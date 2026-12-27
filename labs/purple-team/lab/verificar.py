"""Confere os dois lados: os caminhos foram cortados e o trabalho continua."""
import sys

from dados import FUNCOES, OBJETOS
from grafo import ORIGENS, expostos, ler, menor_corte, sobras

removidas, erros = ler()
pontos = []


def campo(ok, texto, ajuda=""):
    pontos.append(ok)
    print(f"[{'ok' if ok else 'falta'}] {texto}")
    if not ok and ajuda:
        print(f"        {ajuda}")


campo(not erros and bool(removidas), "Arquivo de mudanças válido", "; ".join(erros) or "nenhuma remoção escrita ainda")

sobra = expostos(removidas)
for nivel, nome in ((2, "nível 2 (uso diário)"), (1, "nível 1 (servidores)")):
    total = sum(OBJETOS[o][0] == nivel for o in ORIGENS)
    n = sum(OBJETOS[o][0] == nivel for o in sobra)
    campo(n == 0, f"Ninguém do {nome} alcança o nível 0", f"{n} de {total} pessoas, máquinas e contas ainda alcançam. Rode: python3 diretorio.py caminhos")

for nome, relacoes in FUNCOES:
    campo(not removidas.keys() & set(relacoes), nome, "alguma remoção interrompeu esta função")

cortou = not sobra and all(pontos)
minimo = menor_corte()
campo(cortou and len(removidas) == minimo, "Menor conjunto de mudanças possível",
      "há mudanças a mais: alguma não corta nada sozinha, ou duas podem virar uma"
      if cortou else "avaliado depois que os outros itens estiverem certos")

if cortou and sobras(removidas):
    print("\nPara a próxima janela: ninguém chega mais a", ", ".join(sobras(removidas)) + ",")
    print("mas ainda há poder ali. Um grupo vazio e poderoso espera pelo próximo membro.")
print(f"\nResultado: {sum(pontos)} de {len(pontos)}")
sys.exit(not all(pontos))

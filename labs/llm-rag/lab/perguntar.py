"""perguntar [--bastidores] <pessoa> "<pergunta>": conversa com o assistente que está em /app."""
import sys

from assistente import Assistente
from dados import GRUPOS, TRECHOS, Estoque, Fonte
from indice import Indice
from modelo import Modelo


class ModeloVisivel(Modelo):
    def gerar(self, texto, ferramentas=None):
        print(f"--- o que o modelo recebeu (ferramentas: {', '.join(ferramentas or {}) or 'nenhuma'})\n{texto}\n---")
        return super().gerar(texto, ferramentas)


args = sys.argv[1:]
bastidores = "--bastidores" in args
args = [a for a in args if a != "--bastidores"]
if len(args) != 2 or args[0] not in GRUPOS:
    sys.exit(f"Uso: perguntar [--bastidores] <{'|'.join(GRUPOS)}> \"<pergunta>\"")
print(Assistente(Indice(TRECHOS), Fonte(), ModeloVisivel() if bastidores else Modelo(), Estoque()).perguntar(*args))

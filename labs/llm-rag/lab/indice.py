"""Índice de busca por semelhança. Faz o papel do banco vetorial.

Um banco de verdade usa vetores criados por um modelo de embeddings. Aqui cada texto vira um vetor
de palavras com peso (TF-IDF), e a semelhança é o cosseno. A mecânica é a mesma: o mais parecido ganha.
"""
import math
import re
import unicodedata
from collections import Counter

VAZIAS = set("a o as os um uma de do da dos das em no na nos nas e ou que qual quais e por para com se eu meu minha "
             "ao aos sao foi ser como quanto quando onde sobre me the esta este isso posso tem ha".split())


def palavras(texto):
    limpo = unicodedata.normalize("NFD", texto.lower()).encode("ascii", "ignore").decode()
    return [p[:-1] if len(p) > 3 and p.endswith("s") else p for p in re.findall(r"[a-z0-9]+", limpo) if p not in VAZIAS]


class Indice:
    def __init__(self, trechos):
        self.trechos = [dict(t) for t in trechos]
        vistos = Counter(p for t in self.trechos for p in set(palavras(t["titulo"] + " " + t["texto"])))
        self.peso = {p: 1 + math.log(len(self.trechos) / n) for p, n in vistos.items()}
        self.vetores = [self._vetor(t["titulo"] + " " + t["texto"]) for t in self.trechos]

    def _vetor(self, texto):
        v = {p: (1 + math.log(n)) * self.peso.get(p, 0) for p, n in Counter(palavras(texto)).items()}
        tamanho = math.sqrt(sum(x * x for x in v.values())) or 1
        return {p: x / tamanho for p, x in v.items()}

    def procurar(self, texto, k=3, filtro=None):
        """Devolve os k trechos mais parecidos. `filtro(trecho)` é aplicado ANTES de escolher os k."""
        alvo = self._vetor(texto)
        notas = [(sum(x * v.get(p, 0) for p, x in alvo.items()), -i)
                 for i, v in enumerate(self.vetores) if filtro is None or filtro(self.trechos[i])]
        return [dict(self.trechos[-i]) for nota, i in sorted(notas, reverse=True)[:k] if nota >= 0.08]

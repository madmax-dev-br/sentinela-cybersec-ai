"""Mede as três regras. Uso: avaliar.py (tudo) ou avaliar.py ver 2 (detalhes da regra 2 no treino)."""
import collections
import re
import sys
import uuid

import eventos
from sigma import ErroNaRegra, carregar

REGRAS = {
    1: ("/regras/1-office-interpretador.yml", "Office abre um interpretador", ("attack.t1059", "attack.t1204")),
    2: ("/regras/2-tarefa-suspeita.yml", "Tarefa agendada em pasta gravável", ("attack.t1053",)),
    3: ("/regras/3-copias-apagadas.yml", "Destruição de cópias e recuperação", ("attack.t1490",)),
}
LIMITE = 0.005  # no máximo 0,5% da rotina pode virar alerta


def medir(casa, n, lista):
    ataques = [e for e in lista if e["_ataque"] == n]
    rotina = [e for e in lista if e["_ataque"] is None]
    return ataques, rotina, [e for e in ataques if casa(e)], [e for e in rotina if casa(e)]


def ficha(regra, tags):
    """Campos que permitem a outra pessoa manter a regra."""
    faltas = []
    if len(str(regra.get("title") or "")) < 8 or "TODO" in str(regra.get("title")):
        faltas.append("title")
    try:
        uuid.UUID(str(regra.get("id")))
    except ValueError:
        faltas.append("id (gere um UUID)")
    if regra.get("status") not in ("experimental", "test", "stable"):
        faltas.append("status")
    if regra.get("level") not in ("informational", "low", "medium", "high", "critical"):
        faltas.append("level")
    minhas = [str(t).lower() for t in regra.get("tags") or []]
    if not any(re.fullmatch(re.escape(t) + r"(\.\d{3})?", m) for t in tags for m in minhas):
        faltas.append("tags (técnica do ATT&CK)")
    fp = regra.get("falsepositives")
    if not isinstance(fp, list) or not fp or any(len(str(f)) < 15 or "TODO" in str(f) for f in fp):
        faltas.append("falsepositives (descreva o que você encontrou)")
    return faltas


def avaliar():
    total = certos = 0
    for n, (caminho, nome, tags) in REGRAS.items():
        print(f"\nRegra {n}: {nome}")
        try:
            regra, casa = carregar(caminho)
        except ErroNaRegra as e:
            print(f"  [--] não carrega: {e}")
            total += 5
            continue
        linhas = []
        for rotulo, lista in (("treino", eventos.treino()), ("prova", eventos.prova())):
            ataques, rotina, pegos, ruido = medir(casa, n, lista)
            linhas.append((len(pegos) == len(ataques), f"{rotulo}: detectou {len(pegos)} de {len(ataques)} ataques"))
            taxa = len(ruido) / len(rotina)
            linhas.append((taxa <= LIMITE and bool(pegos), f"{rotulo}: {len(ruido)} alertas falsos em {len(rotina)} eventos de rotina ({taxa:.1%})" + ("" if pegos else ", mas sem detectar nada")))
        faltas = ficha(regra, tags)
        linhas.append((not faltas, "ficha da regra" + (": falta " + ", ".join(faltas) if faltas else " completa")))
        for ok, texto in linhas:
            total += 1
            certos += ok
            print(f"  [{'OK' if ok else '--'}] {texto}")
    print(f"\n{certos} de {total} verificações. Limite de ruído: {LIMITE:.1%} da rotina.")
    print("A prova usa as mesmas técnicas com outros nomes e pastas. Ela não mostra quais eventos escaparam.")
    return certos == total


def ver(n):
    caminho, nome, _ = REGRAS[n]
    _, casa = carregar(caminho)
    ataques, rotina, pegos, ruido = medir(casa, n, eventos.treino())
    print(f"Regra {n}: {nome} (só o treino)\n\nAtaques que escaparam: {len(ataques) - len(pegos)}")
    for e in ataques:
        if e not in pegos:
            print(f"  pai:   {e['ParentImage']}\n  linha: {e['CommandLine']}\n")
    print(f"Alertas falsos: {len(ruido)}, agrupados por programa pai")
    grupos = collections.defaultdict(list)
    for e in ruido:
        grupos[re.sub(r"(?i)\\Users\\[^\\]+", r"\\Users\\*", e["ParentImage"])].append(e["CommandLine"])
    for pai, linhas in sorted(grupos.items(), key=lambda g: -len(g[1])):
        print(f"  {len(linhas):4}  pai: {pai}\n        exemplo: {linhas[0]}")


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "ver" and sys.argv[2] in "123":
        try:
            ver(int(sys.argv[2]))
        except ErroNaRegra as e:
            sys.exit(f"A regra não carrega: {e}")
    elif len(sys.argv) == 1:
        sys.exit(0 if avaliar() else 1)
    else:
        sys.exit(__doc__)

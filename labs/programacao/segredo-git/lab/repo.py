"""Procura um texto em todo o conteúdo de um repositório Git."""
import subprocess


def git(pasta, *args, entrada=None):
    return subprocess.run(["git", "-C", pasta, *args], input=entrada, capture_output=True, check=True).stdout


def contem(pasta, chaves, tudo=False):
    """Olha os objetos alcançáveis por qualquer branch ou tag. Com tudo=True, inclui os que sobraram soltos."""
    if tudo:
        dados = git(pasta, "cat-file", "--batch-all-objects", "--batch")
    else:
        ids = [linha.split()[0] for linha in git(pasta, "rev-list", "--objects", "--all").splitlines()]
        dados = git(pasta, "cat-file", "--batch", entrada=b"\n".join(ids) + b"\n")
    return any(c.encode() in dados for c in chaves)

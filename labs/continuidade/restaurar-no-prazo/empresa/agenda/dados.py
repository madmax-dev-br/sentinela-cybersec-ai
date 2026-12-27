"""Leitura dos dados da agenda. Usado pelo serviço e pelas ferramentas."""
import hashlib
import os
import sqlite3


def abrir(pasta):
    caminho = os.path.join(pasta, "agenda.db")
    if not os.path.isfile(caminho):
        raise SystemExit(f"Falta o arquivo {caminho}")
    return sqlite3.connect(f"file:{caminho}?mode=ro&immutable=1", uri=True)


def problemas(pasta):
    """Lista o que está errado em uma pasta de dados. Vazia quer dizer íntegra."""
    try:
        con = abrir(pasta)
        if con.execute("PRAGMA integrity_check").fetchone()[0] != "ok":
            return ["agenda.db está corrompido"]
        anexos = con.execute("SELECT nome, sha256 FROM anexos").fetchall()
        con.execute("SELECT count(*) FROM consultas").fetchone()
    except SystemExit as e:
        return [str(e)]
    except sqlite3.Error as e:
        return [f"agenda.db não abre: {e}"]
    faltam = alterados = 0
    for nome, soma in anexos:
        try:
            with open(os.path.join(pasta, "anexos", nome), "rb") as f:
                alterados += hashlib.sha256(f.read()).hexdigest() != soma
        except OSError:
            faltam += 1
    saida = []
    if faltam:
        saida.append(f"faltam {faltam} de {len(anexos)} anexos")
    if alterados:
        saida.append(f"{alterados} anexos com conteúdo alterado")
    return saida

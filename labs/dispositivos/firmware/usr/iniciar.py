"""Primeiro programa do aparelho: sobe os serviços ativos de etc/servicos.ini."""
import configparser
import os
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
servicos = configparser.ConfigParser()
servicos.read(os.path.join(AQUI, "..", "etc", "servicos.ini"))
processos = [subprocess.Popen([sys.executable, os.path.join(AQUI, nome + ".py")])
             for nome in servicos.sections() if servicos[nome]["ativo"] == "sim"]
for p in processos:
    p.wait()

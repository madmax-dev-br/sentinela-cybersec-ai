"""Monta os pacotes .deb fictícios do laboratório. Só roda durante a construção da imagem."""
import gzip
import os
import subprocess
import sys

DESTINO = sys.argv[1]
DATA = {1: "Mon, 09 Mar 2026 10:00:00 -0300", 2: "Thu, 18 Jun 2026 10:00:00 -0300", 3: "Tue, 06 Oct 2026 10:00:00 -0300", 4: "Fri, 11 Dec 2026 10:00:00 -0300"}

# nome: (grupo, descrição, [(versão, mudança), ...] da mais nova para a mais antiga, {arquivo: conteúdo})
PACOTES = {
    "miniportal": ("base", "portal web fictício", [
        ("2.4.1-3+deb13u3", 4, "Corrige a data exibida no rodapé."),
        ("2.4.1-3+deb13u2", 3, "Correção de segurança: recusa caminhos com '..' (FIC-2026-0101).\n    A mudança foi trazida da versão 2.4.9 para a 2.4.1."),
        ("2.4.1-3+deb13u1", 2, "Correção de segurança: limita o tamanho dos cabeçalhos (FIC-2026-0077)."),
        ("2.4.1-3", 1, "Primeira versão nesta distribuição."),
    ], {}),
    "docshare": ("base", "servidor de arquivos fictício", [
        ("5.2.0-1", 1, "Primeira versão nesta distribuição."),
    ], {"/etc/docshare/docshare.conf": "porta = 8081\npasta_publica = /srv/docshare/publico\n\n# Módulo desligado até a atualização para a 5.2.6. Mudança aprovada: @MUDANCA@\nconversor = desligado\n"}),
    "chaveiro": ("base", "banco de chaves fictício", [
        ("7.0.3-2", 2, "Passa a exigir senha em instalações novas.\n    Instalações existentes mantêm a configuração atual."),
        ("7.0.3-1", 1, "Primeira versão nesta distribuição."),
    ], {}),
    "relogio": ("base", "serviço de horário fictício", [
        ("3.1.2-1", 1, "Primeira versão nesta distribuição."),
    ], {"/usr/lib/relogio/versao": "3.1.2\n"}),
    "relogio#novo": ("novo", "serviço de horário fictício", [
        ("3.1.4-1", 4, "Correção de segurança: remove a página /depurar (FIC-2026-0140)."),
        ("3.1.2-1", 1, "Primeira versão nesta distribuição."),
    ], {"/usr/lib/relogio/versao": "3.1.4\n"}),
}


def gravar(raiz, caminho, dados):
    p = raiz + caminho
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "wb") as f:
        f.write(dados)


for chave, (grupo, desc, versoes, arquivos) in PACOTES.items():
    nome, raiz = chave.split("#")[0], f"/tmp/montagem/{chave}"
    for c, t in arquivos.items():
        gravar(raiz, c, t.encode())
    log = "\n".join(f"{nome} ({v}) stable-security; urgency=medium\n\n  * {m}\n\n -- Equipe Fictícia <pacotes@distro.example>  {DATA[d]}\n" for v, d, m in versoes)
    gravar(raiz, f"/usr/share/doc/{nome}/changelog.Debian.gz", gzip.compress(log.encode(), mtime=0))
    gravar(raiz, "/DEBIAN/control", f"Package: {nome}\nVersion: {versoes[0][0]}\nArchitecture: all\nMaintainer: Equipe Fictícia <pacotes@distro.example>\nDescription: {desc}\n".encode())
    os.makedirs(f"{DESTINO}/{grupo}", exist_ok=True)
    subprocess.run(["dpkg-deb", "--build", "--root-owner-group", raiz, f"{DESTINO}/{grupo}/"], check=True)

FROM debian:trixie-slim
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends sleuthkit e2fsprogs python3-minimal less nano \
 && rm -rf /var/lib/apt/lists/* \
 && useradd --create-home --shell /bin/bash aluno
COPY lab/ /lab/
# O disco do "servidor" é montado aqui, por script. Só a impressão das respostas fica na imagem.
RUN python3 /lab/gerar.py && rm /lab/gerar.py && chown -R aluno:aluno /home/aluno
USER aluno
WORKDIR /home/aluno
CMD ["sleep", "infinity"]

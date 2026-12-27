FROM debian:trixie-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends git git-filter-repo python3-minimal less nano \
 && rm -rf /var/lib/apt/lists/* \
 && useradd --create-home --shell /bin/bash aluno \
 && useradd --system servico
COPY lab/ /lab/
# As chaves são sorteadas na construção da imagem, para não existirem neste repositório.
RUN python3 /lab/semear.py && rm /lab/semear.py && ln -s /lab/chaves.py /usr/local/bin/chaves && chmod +x /lab/*.py
USER servico
WORKDIR /home/aluno/loja
CMD ["python3", "/lab/servico.py"]

FROM debian:trixie-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends curl netcat-openbsd iproute2 procps python3 \
 && rm -rf /var/lib/apt/lists/* \
 && useradd --system --no-create-home servicos \
 && useradd --create-home --shell /bin/bash aluno
COPY lab/ /lab/
# Monta e instala os pacotes fictícios. O path-include mantém o histórico de mudanças de cada um.
RUN python3 /lab/pacotes.py /opt/repositorio \
 && dpkg -i --path-include='/usr/share/doc/*' /opt/repositorio/base/*.deb \
 && rm /lab/pacotes.py && chmod 700 /opt/repositorio && chmod 700 /lab/iniciar.py
WORKDIR /home/aluno
CMD ["python3", "/lab/iniciar.py"]

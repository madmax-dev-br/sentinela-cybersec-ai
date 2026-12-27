FROM debian:trixie-slim
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends tshark python3-minimal \
 && rm -rf /var/lib/apt/lists/* \
 && useradd --create-home aluno
COPY lab/ /lab/
RUN python3 /lab/gerar.py /lab/captura.pcap && rm /lab/gerar.py
USER aluno
WORKDIR /home/aluno
CMD ["sleep", "infinity"]

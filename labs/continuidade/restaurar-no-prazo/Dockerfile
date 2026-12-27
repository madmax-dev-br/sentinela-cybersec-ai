FROM python:3.13-slim
RUN groupadd -g 1101 svc-agenda && useradd -m -u 1101 -g 1101 -s /bin/bash svc-agenda \
 && groupadd -g 1102 cofre && useradd -m -u 1102 -g 1102 -G svc-agenda -s /bin/bash cofre
COPY empresa/agenda/ /opt/agenda/
COPY empresa/rotina/ /opt/rotina/
COPY lab/ /lab/
RUN python3 /lab/gerar.py && rm /lab/gerar.py \
 && ln -s /opt/agenda/servico.sh /usr/local/bin/servico \
 && chmod 755 /opt/agenda/*.sh /opt/agenda/*.py /opt/rotina/copiar.sh \
 && chown -R svc-agenda:svc-agenda /opt/rotina && chmod 700 /lab
WORKDIR /root
CMD ["sleep", "infinity"]

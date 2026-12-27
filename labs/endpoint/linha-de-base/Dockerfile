FROM debian:trixie-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends openssh-server openssh-client sudo python3-minimal libpython3-stdlib procps iproute2 less nano \
 && rm -rf /var/lib/apt/lists/* /etc/ssh/ssh_host_*
COPY lab/ /lab/
RUN chmod 700 /lab && install -m 755 /lab/servico.py /usr/local/sbin/servico && bash /lab/montar.sh
CMD ["python3", "/lab/iniciar.py"]

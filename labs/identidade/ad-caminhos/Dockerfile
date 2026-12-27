FROM debian:trixie-slim

RUN echo 'Acquire::Retries "5";' > /etc/apt/apt.conf.d/80-tentativas \
 && apt-get update \
 && apt-get install -y --no-install-recommends samba-ad-dc samba-ad-provision samba-dsdb-modules samba-vfs-modules python3-samba ldb-tools ldap-utils \
 && rm -rf /var/lib/apt/lists/* /etc/samba/smb.conf

WORKDIR /lab
COPY lab/ /lab/
RUN chmod +x /lab/*.sh /lab/*.py

CMD ["/lab/iniciar.sh"]

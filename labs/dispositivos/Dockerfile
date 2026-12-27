FROM debian:trixie-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3-minimal libpython3-stdlib openssl squashfs-tools less nano \
 && rm -rf /var/lib/apt/lists/*
COPY lab/ /lab/
COPY firmware/ /lab/raiz-1.4.0/
RUN python3 /lab/preparar.py && rm -r /lab/raiz-1.4.0 && chmod 700 /lab
WORKDIR /analise
CMD ["sleep", "infinity"]

FROM debian:trixie-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends nginx-light openssl python3 \
 && rm -rf /var/lib/apt/lists/* \
 && mkdir -p /pki
COPY lab/ /lab/
WORKDIR /pki
CMD ["sleep", "infinity"]

FROM debian:trixie-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends iproute2 nftables python3 \
 && rm -rf /var/lib/apt/lists/*
COPY lab/ /lab/
CMD ["python3", "/lab/rede.py"]

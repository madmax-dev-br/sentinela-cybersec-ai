FROM python:3.12-slim

RUN useradd -m -u 10001 analyst && \
    apt-get update && apt-get install -y --no-install-recommends curl jq iproute2 && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /lab
COPY app.py /lab/app.py
RUN chown -R analyst:analyst /lab

USER analyst
EXPOSE 8888
CMD ["python3", "/lab/app.py"]

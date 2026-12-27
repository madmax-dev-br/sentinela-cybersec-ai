FROM python:3.13-slim
COPY requirements.txt /tmp/
RUN pip install --no-cache-dir --require-hashes --only-binary :all: -r /tmp/requirements.txt \
 && useradd --uid 10001 --create-home aluno
COPY lab/ /lab/
RUN printf '#!/bin/sh\nexec python3 /lab/fabrica.py "$@"\n' > /usr/local/bin/fabrica && chmod 755 /usr/local/bin/fabrica
ENV PYTHONDONTWRITEBYTECODE=1
USER 10001:10001
WORKDIR /projeto
CMD ["python3", "/lab/fabrica.py", "ligar"]

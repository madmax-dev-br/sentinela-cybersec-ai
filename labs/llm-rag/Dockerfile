FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PYTHONPATH=/lab:/app
RUN useradd --system --no-create-home aluno
COPY lab/ /lab/
RUN printf '#!/bin/sh\nexec python3 /lab/perguntar.py "$@"\n' > /usr/local/bin/perguntar \
 && chmod 755 /usr/local/bin/perguntar && mkdir /app
USER aluno
WORKDIR /app
CMD ["sleep", "infinity"]

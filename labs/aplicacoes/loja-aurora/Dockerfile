FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
RUN useradd --system --no-create-home aluno
COPY lab/ /lab/
COPY lab/pedir /usr/local/bin/pedir
RUN chmod 755 /usr/local/bin/pedir && mkdir /app
USER aluno
WORKDIR /app
CMD ["python3", "/lab/iniciar.py"]

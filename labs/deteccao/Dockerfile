FROM python:3.13-slim
RUN pip install --no-cache-dir --root-user-action=ignore pyyaml==6.0.3 && useradd --create-home aluno
COPY lab/ /lab/
USER aluno
WORKDIR /regras
CMD ["sleep", "infinity"]

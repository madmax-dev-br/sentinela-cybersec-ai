FROM python:3.13-slim
RUN useradd --create-home aluno
COPY entrada/ /entrada/
COPY lab/ /lab/
RUN python3 /lab/gerar.py && rm /lab/gerar.py
USER aluno
WORKDIR /entrada
CMD ["sleep", "infinity"]

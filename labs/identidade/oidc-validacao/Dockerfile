FROM python:3.13-slim

RUN pip install --no-cache-dir "pyjwt[crypto]==2.10.1" && useradd -m -u 10001 aluno
WORKDIR /lab
COPY lab/ /lab/
RUN mkdir /lab/app /lab/chaves && chown aluno /lab/chaves
USER aluno
CMD ["python3", "/lab/servidores.py"]

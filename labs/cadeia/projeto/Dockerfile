FROM python:3.13-slim
WORKDIR /app
COPY . /app

# Dependências: vêm do depósito interno, copiado em pacotes/
RUN pip install --no-cache-dir --no-index --find-links pacotes -r requirements.txt

# A tabela de impostos exige a chave do depósito. Depois do uso, a chave é apagada.
RUN DEPOSITO_ARQUIVO=deposito.token python baixar_tabela.py && rm deposito.token

EXPOSE 8080
CMD ["python", "servidor.py"]

# A etapa "tabela" usa a chave e é descartada. Só o resultado passa para a imagem final.
# Com BuildKit, outra saída é: RUN --mount=type=secret,id=deposito ...
FROM python:3.13-slim@sha256:8ecf205d1da0963036b80808e1d91b2a92c6eb305ecf9e663b5b4934e33d0f1f AS tabela
WORKDIR /obra
COPY baixar_tabela.py deposito.token ./
RUN DEPOSITO_ARQUIVO=deposito.token python baixar_tabela.py

FROM python:3.13-slim@sha256:8ecf205d1da0963036b80808e1d91b2a92c6eb305ecf9e663b5b4934e33d0f1f
WORKDIR /app
COPY requirements.txt ./
COPY pacotes/ /tmp/pacotes/
RUN pip install --no-cache-dir --no-index --find-links /tmp/pacotes --require-hashes -r requirements.txt
COPY notas.py servidor.py ./
COPY --from=tabela /obra/tabela.json ./
USER 10001:10001
EXPOSE 8080
CMD ["python", "servidor.py"]

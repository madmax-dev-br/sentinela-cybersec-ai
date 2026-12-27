FROM python:3.13-slim
RUN useradd --create-home aluno
COPY lab/ /lab/
USER aluno
WORKDIR /lab
ENV PYTHONDONTWRITEBYTECODE=1
CMD ["sleep", "infinity"]

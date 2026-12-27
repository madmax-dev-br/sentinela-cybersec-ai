FROM python:3.13-slim
RUN useradd --create-home aluno
COPY lab/ /lab/
USER aluno
ENV PYTHONDONTWRITEBYTECODE=1
WORKDIR /lab
CMD ["sleep", "infinity"]

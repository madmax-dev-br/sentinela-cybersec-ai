# Lab 22A: do código à entrega, com origem comprovada

A Loja Aurora, uma empresa fictícia, publica um programa de notas em container. A imagem roda como root, leva uma chave escondida em uma camada, instala qualquer versão das dependências e usa uma ação de terceiros por etiqueta. Ninguém assina nada, e o cluster aceita tudo. Você vai corrigir o projeto e provar que a imagem entregue veio dele.

Tudo é inventado: a chave, os pacotes, o registro e a ação. Os pacotes "trocados" são cópias inofensivas com um aviso no código.

| Peça | Onde fica | Papel |
| --- | --- | --- |
| Projeto | `projeto/`, no seu computador | Dockerfile, dependências, pipeline, política e implantação. É o que você edita |
| Construção | o seu Docker | Gera a imagem `sentinela-cadeia-notas` |
| Entrega | `entrega/imagem.tar` | A imagem exportada, para ser examinada como arquivo |
| Fábrica | container `sentinela-fabrica` | Roda o pipeline, guarda a chave de assinatura e confere o resultado |

A fábrica não acessa o Docker, não tem rede e roda sem privilégios. Ela só lê o arquivo exportado, camada por camada.

Requisitos: Docker com Compose e cerca de 280 MB em disco. A internet só é usada para baixar a imagem base e uma biblioteca na construção da fábrica.

## Como fazer

```bash
docker compose up --build -d --wait
docker save sentinela-cadeia-notas > entrega/imagem.tar
docker exec sentinela-fabrica python3 /lab/verificar.py
```

O começo é 1 de 13. O ciclo de trabalho, a cada mudança no Dockerfile ou nas dependências:

```bash
docker compose build notas
docker save sentinela-cadeia-notas > entrega/imagem.tar
docker exec sentinela-fabrica fabrica rodar
docker exec sentinela-fabrica python3 /lab/verificar.py
```

| Comando (`docker exec sentinela-fabrica ...`) | O que mostra |
| --- | --- |
| `fabrica pacotes` | Cada pacote do depósito e o que o atestado dele declara. A comparação é sua |
| `fabrica rodar` | Executa os passos de `projeto/pipeline.yml` |
| `fabrica ver` | Os atestados que o pipeline assinou |
| `fabrica digest` | O digest da imagem exportada |
| `fabrica admitir` | O que a sua política decide sobre a sua imagem |

## O que corrigir

1. **`Dockerfile`**: base presa pelo digest, usuário com UID numérico e chave fora de todas as camadas. O digest da base que você já tem aparece em `docker image inspect python:3.13-slim --format '{{index .RepoDigests 0}}'`; se vier vazio, rode antes `docker pull python:3.13-slim`.
2. **`requirements.txt`**: versão e hash de cada pacote. Nem todo pacote do depósito merece confiança. Leia `projeto/pacotes/LEIA.txt`.
3. **`pipeline.yml`**: gatilho, permissões, ação de terceiros, alcance da chave e os passos que faltam (`fabrica sbom` e `fabrica assinar`).
4. **`politica.yml`**: exigências que aceitem a sua imagem e recusem as outras.
5. **`implantacao.yml`**: a imagem pelo digest. Deixe por último, porque ele muda a cada construção.

Para a chave, há dois caminhos: uma etapa de construção que é descartada (`FROM ... AS` e `COPY --from`), que funciona em qualquer Docker, ou `RUN --mount=type=secret`, que exige BuildKit e o plugin buildx. O segundo é melhor em produção, porque nem o cache guarda a chave. A solução usa o primeiro.

Travou? Uma solução possível está em `solucao/`. O comando `sh solucao/aplicar.sh` a aplica e **sobrescreve** os seus arquivos em `projeto/`.

## Limites deste laboratório

- O verificador confere se a base tem digest, mas não consegue provar, só pela imagem exportada, que ela foi construída sobre aquele digest. Em produção, é a procedência gerada pelo construtor que responde a isso.
- As assinaturas seguem o formato DSSE com declaração in-toto e predicado SLSA, com chaves locais criadas ao ligar o container. O Sigstore troca a chave fixa por identidade e registro público. Os atestados não são lidos pelo Cosign.
- A fábrica declara a origem e o ramo; aqui não há um servidor Git de verdade. Quem controla o container controla a chave. Por isso o SLSA pede um construtor que o autor do código não administre.
- `implantacao.yml` e `politica.yml` são avaliados por um programa próprio. Não há cluster Kubernetes.

As chaves são sorteadas cada vez que o container liga. Se você o reiniciar, rode o pipeline de novo.

## Encerrar

```bash
docker compose down --rmi local
rm -f entrega/imagem.tar
```

Confira com `docker images` se `sentinela-cadeia-notas` saiu. Se ainda estiver lá, use `docker rmi sentinela-cadeia-notas`.

# Lab 20A — Nada sobe para o nível 0

O diretório da Viação Jequitibá, uma empresa fictícia, tem 38 objetos e 64 relações: quem é membro de quê, quem administra o quê, quem pede certificados, quem guarda cópias. Doze pessoas, máquinas e contas chegam ao controle do domínio por caminhos que ninguém desenhou.

Seu trabalho é cortar todos os caminhos com o **menor** número de mudanças, sem parar nenhuma das 14 funções da empresa.

O laboratório é um arquivo de dados lido por um programa em Python. O container roda sem rede e não contém ferramenta de ataque. Requisito: Docker.

## Começar

```bash
docker compose up --build -d
docker exec sentinela-niveis python3 verificar.py
```

O resultado inicial é 14 de 18.

## Os três níveis

| Nível | O que contém |
| --- | --- |
| 0 | O que controla o diretório: controlador de domínio, autoridade certificadora, administradores, cópias do controlador e sincronização com a nuvem |
| 1 | Servidores e aplicações, e quem cuida deles |
| 2 | Pessoas e estações de uso diário |

A regra: nada dos níveis 1 e 2 pode alcançar o nível 0. O contrário é permitido.

## Comandos

| Comando | O que mostra |
| --- | --- |
| `docker exec sentinela-niveis python3 diretorio.py resumo` | Todos os objetos, por nível, e quem alcança o nível 0 |
| `docker exec sentinela-niveis python3 diretorio.py caminhos` | O caminho mais curto de cada origem. Aceita um nome no fim |
| `docker exec sentinela-niveis python3 diretorio.py objeto srv-web` | Quem chega a um objeto e aonde ele leva |
| `docker exec sentinela-niveis python3 diretorio.py relacao R38` | A história de uma relação |
| `docker exec sentinela-niveis python3 diretorio.py funcoes` | O que não pode parar |
| `docker exec sentinela-niveis python3 verificar.py` | A conferência completa |

## Responder

Edite `respostas/remover.txt` no seu computador. Cada linha remove uma relação e explica por quê, em pelo menos quatro palavras:

```text
R00 | o projeto que precisava desta permissão terminou
```

O arquivo vale na hora. Não é preciso reiniciar o container.

## Se travar

- `caminhos` mostra só o mais curto de cada origem. Depois de cortar, rode de novo.
- Leia a história das relações. Algumas parecem perigosas e sustentam uma função. Outras perderam o motivo.
- Uma função quebrou? Procure outro ponto do mesmo caminho.
- Se vários caminhos passam por uma relação, comece por ela.
- Falta só o último item? Há mudança a mais. Retire uma por vez e veja se algum caminho volta.

Uma solução comentada está em [`solucao/remover.txt`](solucao/remover.txt). Tente antes de abrir.

## Diferenças para um domínio real

- Um domínio de verdade tem milhares de relações, e a coleta exige autorização por escrito.
- Aqui, remover uma relação custa uma linha. Na empresa, cada remoção pede dono, teste e plano de retorno.
- O verificador conhece as funções. Na empresa, você descobre muitas delas perguntando e lendo registros de uso.

## Recomeçar ou encerrar

Para recomeçar, apague as linhas que você escreveu em `respostas/remover.txt`. Para encerrar:

```bash
docker compose down --rmi local
```

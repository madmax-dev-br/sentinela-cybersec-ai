# Lab B3B: a chave que ficou no Git

A Loja Aurora, uma empresa fictícia, tem um programa que consulta pedidos em uma API. Alguém gravou a chave da API no código, percebeu e a apagou no commit seguinte. O repositório foi compartilhado com um parceiro. No painel, aparece um acesso de madrugada, vindo de um endereço desconhecido.

```bash
docker compose up --build -d --wait
docker exec -it -u aluno sentinela-segredo bash
```

Você entra em `~/loja`, um clone do repositório.

| O que existe | Onde |
| --- | --- |
| Clone de trabalho | `~/loja` |
| Servidor Git (o `origin`) | `/srv/git/loja.git` |
| Chave usada pelo programa, fora do repositório | `~/.config/loja.env` |
| Painel de chaves | comando `chaves` |

```bash
chaves listar          # todas as chaves, só com o final de cada uma
chaves uso k-101       # quem usou uma chave
chaves criar <nome>    # mostra a chave nova uma única vez
chaves revogar <id>    # sem volta
```

## O que fazer

1. Achar a chave no histórico, em todos os branches e tags, e descobrir qual ela é no painel.
2. Criar outra, fazer o programa funcionar com ela e revogar a que vazou. O programa não pode parar.
3. Só então limpar o histórico, no clone e no servidor, sem perder o resto do trabalho. O `git filter-repo` está instalado.
4. Criar um hook de `pre-commit` que barre chaves no formato `aurora_live_` seguido de 32 caracteres hexadecimais. A explicação do `README.md` do projeto, que cita `aurora_live_<sua-chave>`, precisa continuar passando.

Confira quantas vezes quiser. O verificador tenta commits em uma cópia do repositório e não altera o seu trabalho:

```bash
python3 /lab/verificar.py
```

Para recomeçar do zero: `docker compose up -d --force-recreate --wait`. Travou? Uma solução possível está em `solucao.sh`. Encerre com `docker compose down --rmi local`.

## Limites deste laboratório

- As chaves são sorteadas na construção da imagem e só valem dentro do container, que roda sem rede.
- O verificador olha no servidor o que é alcançável por branches e tags. Em um serviço real, commits antigos ainda podem ser abertos pelo identificador, e os clones de outras pessoas continuam com o segredo. Por isso, a revogação vem primeiro.

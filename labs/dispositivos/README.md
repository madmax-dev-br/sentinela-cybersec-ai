# Laboratório de dispositivos conectados (módulo 23)

| Lab | O que você faz | Requisitos |
| --- | --- | --- |
| 23A | Extrai a imagem de um aparelho, acha o que não devia estar lá, corrige o firmware e prova que ele resiste | Docker, ~250 MB em disco |

O **FrioCerto FC-200** é um termômetro para geladeira de vacinas. Ele mede, avisa quando a temperatura sobe e recebe atualizações pela rede. O fabricante, o aparelho, as senhas e as chaves são fictícios. Tudo roda sem rede externa, em processadores x86 e ARM. O lab 23B, sobre uma estação de água, roda no próprio site.

## Parte 1: olhar como quem comprou

```bash
docker compose up --build -d --wait
docker exec -it sentinela-dispositivos bash
```

Dentro do container, a imagem que o fabricante publica no site está em `/analise`. Ela começa com um carregador e traz, mais adiante, um sistema de arquivos compactado. O `hsqs` marca o início dele:

```bash
grep -abo hsqs fc200-1.4.0.img
N=4096   # troque pelo número que apareceu
tail -c +$((N + 1)) fc200-1.4.0.img > raiz.sqfs
unsquashfs -no-progress raiz.sqfs
find squashfs-root -type f
grep -rniE 'senha|chave|suporte|bancada' squashfs-root
```

Anote o que você encontrou e o que alguém faria com cada achado, tendo **uma** unidade na mão e **mil** instaladas em clínicas.

## Parte 2: corrigir como quem fabrica

O mesmo firmware está em `firmware/`, no seu computador. Meça o estado atual:

```bash
docker exec sentinela-dispositivos python3 /lab/verificar.py
```

O começo é 1 de 12 em segurança e 3 de 6 em funcionamento. O verificador fabrica duas unidades com o seu código, liga as duas, tenta invadi-las e confere se ainda medem e avisam. Edite os arquivos, salve e rode de novo. Não é preciso reconstruir o container.

A linha de produção já grava estes arquivos na memória de dados de cada unidade. A versão 1.4.0 ignora quase tudo:

| Arquivo | Conteúdo |
| --- | --- |
| `fabrica.json` | `serie`, `senha_etiqueta` (impressa na etiqueta, diferente em cada unidade) e `chave_nuvem` (também única) |
| `chaves/producao.pub` | Confere os pacotes oficiais. A chave privada fica em um cofre |
| `chaves/teste.pub` | Confere os pacotes da bancada. A chave privada já circulou por e-mail |

Regras do aparelho:

- O usuário do painel é `admin`, com a senha da etiqueta.
- O formato do pacote de atualização está no começo de `usr/atualizar.py`. A fábrica assina todos os pacotes oficiais.
- `usr/comum.py` já tem funções prontas. Leia antes de escrever as suas.
- Não altere `lab/`.

Travou? Uma solução possível está em `solucao/`: copie os arquivos por cima e apague `firmware/etc/config.ini.antigo` e `firmware/usr/depuracao.py`. Encerre com `docker compose down --rmi local`.

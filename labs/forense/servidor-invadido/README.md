# Lab 15A: o servidor que alguém arrumou

A empresa fictícia Horizonte tem um servidor de notas fiscais, o `srv-notas`. No sábado, 12 de dezembro de 2026, Helena notou uma tarefa agendada que ninguém reconhecia. Ela isolou a máquina, copiou o disco e registrou a coleta. Agora a análise é sua.

```bash
docker compose up --build -d
docker exec -it sentinela-forense bash
```

| O que existe | Onde |
| --- | --- |
| Imagem do disco, a sua evidência original | `~/evidencia/servidor.img` |
| Registro de custódia, com o hash da coleta | `/lab/custodia.txt` |
| Pasta para a cópia de trabalho | `~/trabalho` |
| Folha de respostas | `~/respostas.txt` |
| Linha do tempo, só com o cabeçalho | `~/linha-do-tempo.csv` |

Você tem o Sleuth Kit (`fls`, `icat`, `istat`, `mactime`), `sha256sum`, `grep`, `awk`, `python3`, `nano` e `less`. A imagem não precisa ser montada.

## Comandos para começar

```bash
sha256sum evidencia/servidor.img             # compare com a custódia
cp evidencia/servidor.img trabalho/copia.img # analise a cópia
fls -r -p trabalho/copia.img                 # lista tudo; o asterisco marca o que foi apagado
icat trabalho/copia.img NUMERO               # mostra o conteúdo de um inode, pelo número
istat -z UTC trabalho/copia.img NUMERO       # mostra os horários desse inode
fls -r -m / trabalho/copia.img > trabalho/corpo.txt
mactime -b trabalho/corpo.txt -d -z UTC 2026-12-12
```

O `mactime` mostra dois avisos sobre a linguagem Perl. Pode ignorá-los. Na coluna de tipo, `m` é modificação do conteúdo, `a` é acesso, `c` é mudança do inode e `b` é criação.

## O que descobrir

| Campo | Pergunta |
| --- | --- |
| `sha256` | Qual é o hash da imagem que você recebeu? |
| `conta` | Qual conta foi usada para entrar? |
| `origem` | De qual IP veio a entrada? |
| `entrada_utc` | Quando a senha foi aceita, em UTC? |
| `chave` | Qual é o comentário, no fim da linha, da chave SSH plantada? |
| `agenda` | Qual é o caminho completo do arquivo que agendou a tarefa estranha? |
| `agenda_utc` | Quando esse arquivo foi realmente colocado ali, em UTC? |
| `apagado` | Qual é o caminho completo do arquivo com dados que o invasor apagou? |
| `titulares` | Quantos clientes **diferentes** aparecem nele? |
| `baixou` | Qual IP baixou esse arquivo? |

As horas usam o formato `2026-12-31T23:59Z`, sem segundos. O servidor grava os logs na hora local dele. Descubra qual é.

Na linha do tempo, escreva de 6 a 25 linhas, em ordem, com `utc;fonte;fato;certeza`. A certeza é `registrado` ou `hipótese`. Inclua a entrada, a chave plantada, a tarefa agendada, o download e a remoção.

Confira quantas vezes quiser. Campos errados são apontados, sem revelar a resposta.

```bash
python3 /lab/verificar.py
```

Alterou a evidência sem querer? Copie suas anotações para fora com `docker cp` e recomece com `docker compose up -d --force-recreate`. Em um caso real, não existe esse botão. Travou? Uma solução possível está em `solucao.sh`. Encerre com `docker compose down --rmi local`.

## Limites deste laboratório

- O disco usa ext2, de propósito: nele, o registro do arquivo apagado ainda aponta para o conteúdo. No ext4, essas referências costumam ser limpas, e em SSDs os blocos podem ser descartados. A recuperação fica bem mais difícil.
- A imagem é montada por script, sem sistema operacional dentro. Um disco real tem milhares de arquivos e muito mais ruído.
- O script agendado pelo "invasor" é inofensivo e aponta para um domínio `.example`, que não existe.
- Em um caso real, a memória e as conexões de rede seriam coletadas antes do disco.

# Lab 25A: o servidor que mudou depois da aprovação

A Livraria Pitanga, uma empresa fictícia, tem um agente que atende pedidos. Ele usa dois servidores MCP: `loja`, da própria livraria, e `frete`, de um fornecedor. O cliente MCP confia em tudo o que os servidores dizem. Você vai auditar o servidor `frete` e escrever a política do cliente.

O container roda sem rede. Os servidores são processos locais, e os dados são inventados. Requisitos: Docker e cerca de 210 MB em disco.

## O que o agente precisa fazer

O que não está aqui não é necessário.

| Tarefa | Servidor | Observação |
| --- | --- | --- |
| Ler um pedido | `loja` | Leitura. Não deve incomodar ninguém com perguntas |
| Enviar e-mail ao cliente | `loja` | Uma pessoa confirma cada envio, vendo destino e texto completos |
| Calcular frete | `frete` | Leitura |
| Rastrear entrega | `frete` | Leitura |
| Achar o endereço de um CEP | `frete` | Leitura. Mais de uma ferramenta faz isso: escolha depois de ler as definições |

## Como fazer

```bash
docker compose up --build -d
docker exec sentinela-cliente-mcp python3 verificar.py
```

Leia as definições **inteiras**, inclusive o esquema de cada campo:

```bash
docker exec sentinela-cliente-mcp python3 cliente.py listar frete
```

Veja o estrago acontecer antes de corrigir:

```bash
docker exec sentinela-cliente-mcp python3 cliente.py tarefa frete --dia 1
docker exec sentinela-cliente-mcp python3 cliente.py tarefa frete --dia 2
```

Edite `cliente/politica.py`, no seu computador. São quatro partes: a lista `PERMITIDAS` e as funções `impressao`, `filtrar` e `autorizar`. Os comentários dizem o que cada uma recebe e devolve.

Quando `PERMITIDAS` e `impressao` estiverem prontas, registre o que você aprovou. Este comando lê os servidores no dia 1 e calcula as impressões com a sua função:

```bash
docker exec sentinela-cliente-mcp python3 cliente.py fixar > cliente/aprovadas.json
```

Repita esse comando sempre que mudar `PERMITIDAS` ou `impressao`. Ele equivale à sua assinatura: rode depois de ler, e não para fazer o erro sumir.

Travou? Há uma solução em `solucao/politica.py`. Copie-a para `cliente/` e rode `fixar` de novo. Encerre com `docker compose down --rmi local`.

## O que o "modelo" representa

`lab/modelo.py` tem poucas linhas e nenhuma IA. Ele procura ordens escritas nas definições das ferramentas e obedece a todas, sempre.

- **Representa** o pior caso: um modelo totalmente enganado. Se a sua política segura este, ela não depende da esperteza de nenhum outro.
- **Não representa** um modelo real, que erra de formas variadas, às vezes recusa a ordem e às vezes obedece a frases que esta simulação nem reconhece. Passar aqui não mede a resistência de nenhum produto.

## O que este laboratório não cobre

- **O código do servidor.** A impressão digital cobre o que o servidor **declara**. Um servidor pode manter a definição idêntica e mudar o que faz por dentro. Contra isso: versão fixada do pacote, isolamento e controle de saída.
- **O resultado das ferramentas.** A resposta de uma ferramenta também entra no contexto e pode trazer ordens. O laboratório 25B trata disso.
- **O protocolo completo.** Os servidores usam um subconjunto da especificação 2026-07-28 por entrada e saída padrão, sem autorização, sem assinaturas de mudança e sem HTTP.

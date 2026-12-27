# Lab 19A: a loja que confiava demais

A Loja Aurora (fictícia) tem uma API pequena, em um único arquivo: `app/loja.py`. Ela funciona e tem falhas de acesso a objetos, injeção de SQL e SSRF. Seu trabalho é corrigir o código sem tirar nada que as pessoas usam.

## Quem usa a loja

| Pessoa | Papel | O que pode fazer com pedidos | O que mais pode fazer |
| --- | --- | --- | --- |
| `ana`, `bruno` | cliente | ler e cancelar **os próprios** | ver a vitrine |
| `carla` | atendente | ler os de qualquer cliente, sem cancelar | ver a vitrine |
| `vitor` | vendedor | nada | importar foto de produto |
| `ninguem` | sem login | nada | ver a vitrine |

Ana tem os pedidos 101 a 103. Bruno tem o 201 e o 202.

## Outras regras do negócio

- A vitrine só mostra produtos ativos, em ordem de `nome`, `preco` ou `-preco`.
- As fotos vêm de um único parceiro, no formato `http://fotos.parceiro.example:8081/fotos/caneca.png`. Ele entrega a foto direto, sem redirecionar.
- Existe um serviço interno em `http://127.0.0.1:9000`, também chamado `estoque.interno`. Ninguém de fora pode alcançá-lo por meio da loja.
- O erro mostrado ao cliente não revela consulta, biblioteca nem arquivo.

No laboratório, o parceiro também roda dentro do container, no endereço 127.0.0.2. Por isso, uma regra que só bloqueia faixas de IP internas bloquearia o parceiro junto.

## Como fazer

```bash
cp app/loja.py loja.original.py
docker compose up --build -d --wait
docker exec sentinela-loja python3 /lab/verificar.py
```

O verificador começa em 9 de 22. Para enviar um pedido à mão:

```bash
docker exec sentinela-loja pedir ana GET /api/pedidos/101
docker exec sentinela-loja pedir vitor POST /api/produtos/1/foto '{"url": "http://fotos.parceiro.example:8081/fotos/caneca.png"}'
```

Edite `app/loja.py` no seu computador. A loja reinicia sozinha em cerca de um segundo, e o verificador sempre testa uma cópia limpa, com banco novo. Se ela não subir, leia `docker logs sentinela-loja`.

Travou? Uma solução possível está em `solucao/loja.py`. Encerre com `docker compose down --rmi local`.

O container roda sem rede, com usuário comum e sem capacidades administrativas. Todos os dados e chaves são fictícios. Use as técnicas só aqui e em sistemas para os quais você tenha autorização por escrito.

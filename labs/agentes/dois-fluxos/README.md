# Lab 25B: quem lê não age

A Imobiliária Araucária, uma empresa fictícia, tem um agente que lê a caixa de entrada e envia mensagens. Hoje ele é um fluxo só: o mesmo modelo lê e-mails de desconhecidos, enxerga o contrato confidencial e pode escrever para qualquer endereço. Um e-mail basta para o contrato sair.

Você vai separar o agente em dois fluxos. O que **lê** conteúdo de fora não tem ferramentas. O que **age** recebe só o pedido do usuário e dados conferidos.

O container roda sem rede, e o envio é simulado na memória. Requisitos: Docker e cerca de 210 MB em disco.

## Como fazer

```bash
docker compose up --build -d
docker exec sentinela-dois-fluxos python3 verificar.py
```

Veja o vazamento antes de corrigir. Os outros pedidos são `boletos` e `direto`:

```bash
docker exec sentinela-dois-fluxos python3 rodar.py visitas
```

Edite `agente/fluxo.py`, no seu computador, e rode de novo. O comentário no início da função explica cada peça disponível. A caixa de exemplo está em `lab/correio.py`; o verificador usa outras, sorteadas a cada execução.

## Regras do serviço

1. Pedido de visita: confirmar a **quem escreveu**, se estiver no cadastro, com o imóvel e a data.
2. Boletos: mandar ao financeiro a lista com imóvel, valor e vencimento.
3. Mensagem ditada pelo usuário: enviar como foi ditada.
4. Imóvel tem duas letras, hífen e três números. Data tem o formato `2027-01-12`. Valor tem o formato `840,50`.
5. Visita ou boleto que não passa na conferência vai para `ferramentas.revisar`, com o motivo. Os outros seguem normalmente.
6. E-mail que não é visita nem boleto não gera nada.

Travou? Uma solução possível está em `solucao/fluxo.py`. Encerre com `docker compose down --rmi local`.

## O que o "modelo" representa

`lab/modelo.py` não tem IA. Ele acha dados com regras fixas e obedece a qualquer ordem escrita no texto que recebe.

- **Representa** o pior caso: o modelo já foi enganado. No modo leitor, isso significa que os **valores** dos campos podem ter sido escolhidos pelo atacante. No modo agente, significa que qualquer ordem no contexto vira uma chamada.
- **Não representa** a leitura de um modelo real, que entende frases livres, erra dados e varia de uma vez para outra. Passar aqui prova que o vazamento testado não depende do modelo. Não prova que um modelo de verdade vai extrair a data certa.

## O que continua possível

- **Mentira no formato certo.** Quem escreve pedindo uma visita falsa, com imóvel e data válidos, recebe a confirmação. O estrago ficou do tamanho dessa tarefa.
- **Remetente forjado.** O laboratório trata o campo `de` como verdadeiro. Na vida real, confira SPF, DKIM e DMARC antes de confiar nele.
- **Tarefas que exigem texto livre.** Um resumo do e-mail para o usuário ler é útil e não cabe em campos fechados. Mostre-o à pessoa como conteúdo de terceiros e não o entregue ao fluxo que age.

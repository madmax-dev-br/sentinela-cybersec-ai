# Lab 17B: o pacote que chegou por e-mail

A Cooperativa Ipê (fictícia) recebeu um relatório e um pacote STIX 2.1 sobre a campanha Lagarta Cinza. São 14 indicadores, sem revisão. Alguém importou tudo, e a tela do monitoramento encheu de alertas. Você vai limpar o pacote, dar validade ao que ficar e escrever uma regra que resista à próxima troca de domínio.

```bash
docker compose up --build -d
docker exec sentinela-inteligencia python3 /lab/verificar.py
```

## O que você recebe

| Arquivo | Conteúdo |
| --- | --- |
| [`entrada/relatorio.md`](entrada/relatorio.md) | O que a campanha faz, segundo o CSIRT do setor |
| [`entrada/pacote.json`](entrada/pacote.json) | Indicadores, avistamentos e relações em STIX 2.1 |
| [`entrada/contexto.csv`](entrada/contexto.csv) | O que a Ipê levantou sobre cada indicador |
| [`entrada/politica.md`](entrada/politica.md) | Regra da casa: prazos máximos e motivos de descarte |

No container há também dez dias de eventos fictícios: DNS, web, conexões, arquivos e processos de 40 estações.

```bash
docker exec sentinela-inteligencia python3 /lab/consultar.py IND-01
docker exec sentinela-inteligencia python3 /lab/consultar.py
docker exec sentinela-inteligencia python3 /lab/consultar.py --evento schtasks
```

O primeiro comando junta tudo o que se sabe de um indicador. O segundo faz isso com os 14. O terceiro procura um texto nos eventos.

## O que você entrega

Edite os dois arquivos em `trabalho/`, no seu computador. O container os lê na hora.

**`decisao.csv`**: uma linha por indicador. Use `detectar` com uma data em `valido_ate` (AAAA-MM-DD), ou `descartar` com um dos motivos da política.

**`comportamento.json`**: uma regra para os eventos de processo. Todas as condições precisam bater. O `valor` pode ser um texto ou uma lista de alternativas, e maiúsculas não importam. Operadores: `igual`, `contem`, `comeca` e `termina`. Em JSON, cada barra invertida é escrita duas vezes: `\\`.

Campos dos eventos de processo: `maquina`, `processo`, `pai`, `linha` e `sha256`.

## O que o verificador mede

- decisões, motivos e validades corretos;
- máquinas atacadas encontradas, com os indicadores e a regra somados;
- falsos positivos de cada lado.

Ele não diz qual indicador está errado. Para descobrir, volte à consulta e à política.

## Depois de completar

Uma das máquinas só apareceu pela regra de comportamento. Procure os eventos dela com `--evento`. Que indicadores novos você devolveria ao CSIRT, e com que confiança?

Travou? Uma solução possível está em `solucao/`. Encerre com `docker compose down --rmi local`.

Tudo é fictício: nomes `.example`, endereços de documentação e hashes que não pertencem a nenhum programa. O pacote passa no validador oficial de STIX 2.1. O container roda sem rede.

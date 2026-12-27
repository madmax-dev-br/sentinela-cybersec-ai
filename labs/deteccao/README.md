# Lab 14B: três regras, pouco ruído

A empresa fictícia Horizonte grava cada programa iniciado nas máquinas Windows. Você recebeu três rascunhos de regras Sigma, todos ruins: um alerta para quase tudo, um só reconhece um nome de arquivo e um não tem lógica nenhuma. Reescreva os três.

Os eventos são textos fictícios. Nada é executado, e o container roda sem rede.

## O que cada regra deve descrever

| Arquivo | Comportamento | Fique de olho em |
| --- | --- | --- |
| `regras/1-office-interpretador.yml` | Um programa do Office (Word, Excel, PowerPoint ou Outlook) inicia um interpretador: `cmd`, `powershell`, `pwsh`, `wscript`, `cscript` ou `mshta` | A macro aprovada do financeiro |
| `regras/2-tarefa-suspeita.yml` | Criação de tarefa agendada que executa algo em pasta gravável por usuário comum: `AppData`, `Users\Public`, `ProgramData` ou `Windows\Temp` | O atualizador do navegador Vento |
| `regras/3-copias-apagadas.yml` | Remoção de cópias de sombra (`vssadmin`, `wmic`), remoção de backups com `wbadmin` ou desativação da recuperação com `bcdedit` | O programa CofreBackup |

As exceções existem e são necessárias. Os atacantes da prova também sabem disso e tentam caber nelas.

A exceção do Vento merece uma anotação: ele se instala no perfil do usuário, uma pasta gravável. Por mais estreito que seja o filtro, quem trocar o arquivo do atualizador passa despercebido por esta regra. Registre esse risco no entregável.

## Como fazer

```bash
docker compose up --build -d
docker exec sentinela-deteccao python3 /lab/avaliar.py
```

Edite os arquivos em `regras/` no seu computador e rode de novo. Outros comandos úteis:

```bash
docker exec sentinela-deteccao python3 /lab/avaliar.py ver 2        # o que escapou e o que é ruído na regra 2
docker exec sentinela-deteccao python3 /lab/buscar.py schtasks      # eventos de treino com esse texto
```

## Como a nota funciona

São 15 verificações, cinco por regra:

- detecta todos os ataques do **treino** e todos os da **prova**;
- transforma em alerta no máximo 0,5% da rotina, nos dois conjuntos;
- tem a ficha completa: título, `id` em formato UUID, status, nível, técnica do ATT&CK e falsos positivos descritos.

A prova usa as mesmas técnicas com outros nomes, pastas e programas. Você vê só a contagem. Os eventos dela estão em `lab/eventos.py`: abrir o arquivo antes de terminar estraga o exercício.

## O avaliador não é um SIEM

`lab/sigma.py` é um avaliador pequeno, feito para este laboratório. Ele cobre um **subconjunto** do Sigma: listas, mapas, curingas, os modificadores `contains`, `startswith`, `endswith`, `all`, `re` e `cidr`, e condições com `and`, `or`, `not`, parênteses, `1 of` e `all of`. O que ele não conhece gera erro, em vez de ser ignorado.

Para levar uma regra ao seu SIEM, use o programa oficial, fora do container:

```bash
pip install sigma-cli pysigma-backend-splunk
sigma check regras/
sigma convert -t splunk --without-pipeline regras/1-office-interpretador.yml
```

Travou? Uma solução possível está em `solucao/`. Encerre com `docker compose down --rmi local`.

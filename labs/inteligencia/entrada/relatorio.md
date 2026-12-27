# TLP:AMBER | Campanha Lagarta Cinza

**De:** CSIRT Setorial do Agro (fictício) · **Data:** 14/12/2026 · **Pacote:** `pacote.json` (STIX 2.1)

Cooperativas receberam e-mails sobre uma nota fiscal pendente. O link abre uma página falsa e baixa um script, que chamamos de CascaFina. Avaliamos como provável que a campanha continue até o fechamento do ano. Nossa confiança é moderada: temos dados de quatro vítimas, todas do Sul.

## O que o script faz

1. A pessoa abre o arquivo baixado. O Windows o executa com `wscript.exe` ou, em algumas vítimas, com `cscript.exe`.
2. O script copia a si mesmo para uma pasta dentro de `AppData\Roaming`, no perfil do usuário.
3. O próprio script chama `schtasks.exe` e cria uma tarefa que executa a cópia. O nome da tarefa, o do arquivo e o intervalo mudaram de vítima para vítima.
4. A cada execução, ele consulta a hora em um serviço conhecido e busca ordens no servidor de comando.

## Sobre os indicadores

O pacote tem 14 indicadores. Ele junta contribuições de vários membros e a coleta automática da nossa máquina de análise. **Não houve revisão individual.** A validade foi preenchida por quem enviou, e nem todos a preencheram.

Os criminosos já trocaram domínios e servidores durante a campanha, e devem trocar de novo.

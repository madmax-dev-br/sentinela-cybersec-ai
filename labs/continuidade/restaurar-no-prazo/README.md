# Lab 16B: quarenta minutos para voltar

Segunda-feira, 14 de dezembro de 2026, 9h52. A agenda da Clínica Vale Verde, uma empresa fictícia, para de responder. Os arquivos em `/srv/agenda` viraram dados sem sentido. Existem três cópias. O registro diz que todas foram "concluídas com sucesso".

| Meta | Valor | O que quer dizer aqui |
| --- | --- | --- |
| RTO | 40 minutos | O serviço volta, certo, em até 40 minutos depois que você inicia o cenário |
| RPO | 60 minutos | A agenda restaurada chega, no mínimo, até as 8h52 |

```bash
docker compose up --build -d
docker exec -it sentinela-continuidade bash
python3 /lab/cenario.py iniciar    # o relógio começa aqui
```

## O que existe no servidor

| Lugar | Conteúdo |
| --- | --- |
| `/srv/agenda` | Dados do serviço: `agenda.db` e `anexos/` |
| `/copias` | As três cópias, o registro da rotina e `diario/`, com cada operação do dia |
| `/opt/agenda` | O programa e as ferramentas dele. Rode cada uma com `--help` |
| `/opt/rotina` | A rotina de cópia, a conta que a executa e o roteiro de restauração |
| `/evidencia` | Vazia. Guarde aqui os dados danificados antes de substituí-los |

Contas: `svc-agenda` executa o serviço, e o invasor chegou a usá-la. `cofre` existe, mas ninguém a usa: ela pode ler `/srv/agenda`. O comando `servico iniciar|parar|estado` controla o serviço.

## Parte 1: restaurar

O serviço precisa voltar com a conta `svc-agenda`, com todos os anexos, dentro do RPO e sem nenhuma alteração feita pelo invasor. O roteiro da empresa está incompleto. Descubra o que falta nele.

## Parte 2: corrigir a rotina

Edite `/opt/rotina/copiar.sh` e `/opt/rotina/rotina.conf` e ajuste donos e permissões, de modo que:

1. a rotina rode com uma conta própria, e não com a do servidor;
2. cada execução crie um novo `.tar.gz` em `$DESTINO`, sem tocar nos anteriores;
3. a cópia seja testada. Se a origem estiver corrompida ou incompleta, ou se faltar espaço, a rotina sai com erro e não deixa nenhum `.tar.gz`;
4. a conta `svc-agenda` não consiga apagar, alterar ou criar nada em `/copias` e `/opt/rotina`;
5. a conta de cópia não consiga alterar os dados do serviço.

O verificador chama a rotina com `ORIGEM` e `DESTINO` diferentes para testar as falhas. Mantenha essas duas variáveis.

## Conferir

```bash
python3 /lab/verificar.py
```

São 14 itens, com testes reais: ele restaura a sua cópia, enche um disco e tenta apagar tudo com a conta do servidor. Pode rodar quantas vezes quiser. Se o prazo estourar, rode o cenário de novo: a rotina que você já corrigiu continua. Se estragar as cópias originais, saia e use `docker compose down` seguido de `docker compose up -d` para recomeçar do zero.

Editor: use `cat > arquivo <<'FIM'` ou copie de fora com `docker cp`. Travou? Uma solução possível está em `solucao.sh`. Encerre com `docker compose down --rmi local`.

## Limites do laboratório

Nada aqui é malware: os "danos" são bytes aleatórios gravados na montagem. O `root` deste container ainda pode apagar as cópias. Em produção, a cópia fica em outro sistema, com outra credencial e uma trava de retenção que nem o administrador do servidor remove. O diário também precisa chegar lá por um canal que só acrescenta.

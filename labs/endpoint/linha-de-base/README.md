# Lab 12A: medir, corrigir, medir

`pedidos-01` é o servidor de pedidos da Loja Aurora, uma empresa fictícia. Ele funciona há anos e acumulou atalhos. Você vai comparar o servidor com uma linha de base de 13 controles e corrigir o que falta, sem quebrar as 8 coisas que ele precisa fazer.

## Quem usa o servidor

| Conta | Para que existe |
| --- | --- |
| `marina` | Administradora. Entra por SSH com chave e usa `sudo` com senha |
| `backup-pedidos` | Roda `sudo -n /opt/backup/copiar.sh` de madrugada, sem ninguém por perto |
| `pedidos` | Criada para a aplicação de pedidos. Nunca foi usada |
| `coletor` | Lê as medidas de uso em `127.0.0.1:9100`, de dentro desta máquina |
| `tecnico` | Prestador que saiu em 2019 |

Clientes acessam a porta 8080 a partir de outras máquinas.

## Como fazer

```bash
docker compose up --build -d --wait
docker exec sentinela-endpoint python3 /lab/medir.py
```

O começo é 0 de 13 na linha de base e 8 de 8 no funcionamento. Investigue por dentro:

```bash
docker exec -it sentinela-endpoint bash
servico listar
ss -tlne
sshd -T | less
sudo -l -U backup-pedidos
namei -l /opt/backup/copiar.sh
find / -xdev -perm /6000 -type f
```

Escreva as correções em `correcao/corrigir.sh`, no seu computador, e aplique:

```bash
docker exec sentinela-endpoint bash /correcao/corrigir.sh
docker exec sentinela-endpoint python3 /lab/medir.py
```

Para provar que o script basta, recomece do zero e aplique só ele:

```bash
docker compose up -d --wait --force-recreate
```

## Serviços

O container não tem systemd. No lugar dele, há um gerenciador pequeno. Cada serviço é um arquivo em `/etc/servicos`, com `ativo` (`sim` ou `nao`), `usuario` e `comando`. Depois de editar, use `servico aplicar`. O comando `servico reiniciar ssh` faz o SSH reler a própria configuração.

## Regras

- O medidor tenta cada ação de verdade: entra por SSH, usa o `sudo`, abre os arquivos com cada conta. Serviço parado não conta como protegido.
- Não altere nada em `/lab`: ali ficam o medidor e as chaves de teste.
- A senha de `marina`, usada pelo medidor, é `laboratorio-ficticio`. Não a troque.

Travou? Uma solução possível está em `solucao.sh`. Encerre com `docker compose down --rmi local`.

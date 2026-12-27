# Lab B2B: três zonas e um firewall

Um único container simula uma rede com quatro lados: a internet, a DMZ, os usuários e os dados. Todo o tráfego entre eles passa por um firewall `nftables`. No início, o firewall deixa tudo passar.

| Zona | Interface no firewall | Rede | Máquinas |
| --- | --- | --- | --- |
| Internet | `ext` | 203.0.113.0/24 | 203.0.113.10 |
| DMZ | `dmz` | 10.10.1.0/24 | web: 10.10.1.10 |
| Usuários | `usr` | 10.10.2.0/24 | estação: 10.10.2.10, administração: 10.10.2.20 |
| Dados | `dad` | 10.10.3.0/24 | banco: 10.10.3.10 |

## O que deve funcionar

1. Qualquer origem acessa o site: web, porta 443.
2. O site consulta o banco: porta 5432.
3. As máquinas de usuários acessam a internet: só a porta 443.
4. A máquina de administração acessa a web e o banco por SSH: porta 22.

Todo o resto deve ser bloqueado, inclusive a saída da DMZ e dos dados para a internet.

## Como fazer

```bash
docker compose up --build -d --wait
docker exec sentinela-zonas python3 /lab/verificar.py
```

Edite `regras/firewall.nft` e rode a verificação de novo. Ela aplica o arquivo antes de testar. Para ver os contadores e as regras ativas:

```bash
docker exec sentinela-zonas nft list ruleset
```

Travou? Uma solução possível está em `solucao.nft`. Encerre com `docker compose down --rmi local`.

O container recebe as capacidades `NET_ADMIN` e `SYS_ADMIN` para criar as redes internas. Ele roda sem acesso à rede do seu computador. Não use essas capacidades em serviços reais.

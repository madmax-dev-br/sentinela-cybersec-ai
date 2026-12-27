# Lab B4B: sua autoridade certificadora e um servidor que exige certificado

A Loja Aurora, fictícia, tem uma API interna de estoque em `api.loja.example`. Hoje ela usa TLS com um certificado autoassinado e responde a **qualquer um**. Você vai criar a autoridade da empresa, emitir os certificados e fazer o nginx recusar quem não deve entrar.

## O que deve existir no final

O script `trabalho/emitir.sh` roda dentro de `/pki`, uma pasta vazia, e precisa criar:

| Arquivo | O que é |
| --- | --- |
| `ca.crt`, `ca.key` | A autoridade da empresa. Só ela pode assinar outros certificados |
| `servidor.crt`, `servidor.key` | Da API, para o nome `api.loja.example`, só para servidor, 90 dias no máximo |
| `cliente.crt`, `cliente.key` | Do sistema de estoque, com `CN=estoque`, só para cliente, 90 dias no máximo |

O `trabalho/nginx.conf` precisa aplicar três regras:

1. Só passa quem apresenta certificado válido, dentro do prazo e assinado pela sua autoridade.
2. Entre esses, só o `CN=estoque` recebe os dados. Os outros recebem o código 403.
3. O servidor se apresenta com o certificado emitido pela sua autoridade.

## Como fazer

```bash
docker compose up --build -d --wait
docker exec sentinela-mtls python3 /lab/verificar.py
```

Edite os dois arquivos da pasta `trabalho/` no seu editor e rode a verificação de novo. Ela apaga a `/pki`, executa o seu script, reinicia o nginx e tenta entrar de sete formas, incluindo três certificados que ela mesma fabrica: um de outra autoridade com o **mesmo nome** da sua, um vencido e um válido, mas de outro sistema.

Para experimentar comandos antes de pô-los no script:

```bash
docker exec -it sentinela-mtls bash
openssl x509 -in /pki/servidor.crt -noout -text
```

Se o nginx reclamar, a mensagem aparece na verificação. O registro de acessos fica em `/tmp/acesso.log`, e o de erros, em `/tmp/erro.log`.

Travou? Uma solução possível está em `solucao/`. Encerre com `docker compose down --rmi local`.

## Limites deste laboratório

A chave da autoridade fica em um arquivo sem senha, porque o container é descartável. Em um ambiente real, ela fica em um módulo de hardware ou em um serviço de cofre, e quem assina no dia a dia é uma autoridade intermediária.

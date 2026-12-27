# Lab 21A: a conta que confiava em todo mundo

A Editora Jatobá, uma empresa fictícia, descreve a própria nuvem em Terraform. A conta funciona. O problema é o que mais ela permite: manuscritos inéditos abertos na internet, uma chave criada em 2022, papéis que podem tudo e caminhos que levam de um pipeline até a administração.

Sua tarefa é corrigir os arquivos da pasta `conta/`. Um avaliador lê suas políticas e responde a cada pedido: permitido ou negado. Ele prova duas coisas ao mesmo tempo: **quem trabalha continua trabalhando**, e **o que não deveria ser possível deixou de ser**.

Não é preciso ter conta em provedor. Nada aqui é criado na nuvem, nada custa dinheiro, e o container roda sem rede. Requisitos: Docker e cerca de 200 MB em disco.

## Como fazer

```bash
docker compose up --build -d
docker exec sentinela-nuvem python3 verificar.py
```

Edite os arquivos em `conta/`, no seu computador, e rode o verificador quantas vezes quiser. Não é preciso reiniciar.

Duas ferramentas ajudam a investigar:

```bash
# Este pedido passaria? Qual regra decidiu?
docker exec sentinela-nuvem python3 nuvem.py pode papel:app-loja s3:DeleteObject arn:aws:s3:::jatoba-pedidos/1.json

# Quem consegue chegar à administração, e por qual caminho?
docker exec sentinela-nuvem python3 nuvem.py caminhos
```

Também valem `anonimo`, `usuario:NOME`, `servico:NOME` e `externo:ARN` no lugar de `papel:NOME`. Condições entram no fim, como `sts:ExternalId=valor`.

## O que cada um precisa fazer

Este é o levantamento feito com as equipes. O que não está aqui não é necessário.

| Quem | Precisa |
| --- | --- |
| `app-loja`, no servidor da loja | Ler `jatoba-livros/publicados/`. Gravar e reler objetos de `jatoba-pedidos` |
| CDN | Ler `jatoba-site` |
| Distribuidora, conta `444455556666` | Ler `jatoba-livros/publicados/` |
| `publicador`, pipeline do GitHub | Gravar objetos em `jatoba-site` e atualizar o **código** da função `jatoba-capas`. Só a branch `main` do repositório do site |
| `funcao-capas`, usada pela função | Ler `jatoba-livros/capas/` e gravar em `jatoba-site/capas/` |
| Servidor de backup | Listar e ler `jatoba-livros` e `jatoba-pedidos`. Gravar em `jatoba-copias`, sem ler nem apagar. Hoje usa a chave de `backup-antigo`; o papel `backup` já existe e está vazio |
| `suporte` | Ler `jatoba-registros`, consultar eventos (`cloudtrail:LookupEvents`) e **ler** políticas de papéis (`iam:GetRolePolicy`) |
| `auditoria`, empresa contratada, conta `777788889999` | Ler a configuração de IAM e dos baldes (como `s3:GetBucketPolicy`), nunca o conteúdo. O ID externo combinado é `jatoba-2026-a41c` |
| `administracao` | Administrar a conta. Ninguém, nem ela, pode parar, apagar ou alterar a trilha de auditoria |

O token do GitHub para a branch `main` traz `sub` igual a `repo:editora-jatoba@90125/site@77031:ref:refs/heads/main`. Os números identificam a organização e o repositório e não mudam nem são reaproveitados.

Travou? Uma solução possível está em `solucao/`. Ela substitui arquivos de mesmo nome: `cp -R solucao/. conta/`. Encerre com `docker compose down --rmi local`.

## O que o avaliador cobre

- Leitura de Terraform em sintaxe JSON (`.tf.json`), com os doze tipos de recurso usados aqui, `file()` e referências diretas.
- Negação implícita, `Allow`, `Deny` explícito, `NotAction`, `NotResource` e curingas.
- Políticas de identidade, de balde, de confiança e SCP, na mesma conta e a partir de outra conta.
- Condições de texto, de ARN e booleanas, com `IfExists`.
- Os quatro bloqueios de acesso público do S3, com uma versão simplificada do teste "esta política é pública?".
- Caminhos de escalada: assumir papéis, `iam:PassRole` com Lambda ou EC2, trocar o código de uma função, reescrever políticas em linha ou a confiança de um papel, e criar chaves para usuários.

## O que ele não cobre

Passar aqui **não** garante uma conta segura na AWS. O avaliador foi escrito para o curso e não conversa com o provedor.

- Ele não cobre limites de permissão, políticas de sessão, RCP, políticas gerenciadas, grupos, ACLs, políticas de chave do KMS, endpoints de VPC nem variáveis como `${aws:username}`.
- Ele não confere se a ação existe nem se ela aceita aquele tipo de recurso. Um erro de digitação em `Action` vira uma permissão que não serve para nada.
- Ele trata o ARN como um texto só. A AWS compara as condições de ARN parte por parte.
- Em pedidos de outra conta, ele olha só o lado da Jatobá. Na vida real, a outra conta também precisa permitir.
- A lista de caminhos de escalada é curta. Existem dezenas de outros, catalogados em [pathfinding.cloud](https://pathfinding.cloud/).
- As políticas são menores que as reais. Uma função de verdade, por exemplo, também precisa gravar os próprios registros.
- Os arquivos não foram aplicados com o Terraform. IDs de imagem, contas e o pacote da função são inventados.

Quando encontra algo que não sabe avaliar, ele para com erro, em vez de adivinhar. Em uma conta real, use o simulador de políticas do IAM e o IAM Access Analyzer, e teste em uma conta separada.

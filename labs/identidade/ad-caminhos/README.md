# Lab 11B — Do estagiário ao domínio

Um domínio Active Directory (Samba 4) com contas, grupos e permissões que cresceram sem revisão. Você parte de `ana.souza`, do suporte, sem nenhum privilégio administrativo.

O container não tem rede. O domínio só existe dentro dele, e as senhas de `lab/semear.py` servem apenas aqui.

```bash
docker compose up --build -d --wait
docker exec sentinela-ad python3 /lab/mapear.py
```

`mapear.py` lê o diretório por LDAP com a conta de Ana e procura caminhos até o controle do domínio. É a mesma ideia do BloodHound, em cerca de 100 linhas que você pode ler em [`lab/grafo.py`](lab/grafo.py).

## Roteiro

1. Desenhe cada caminho e escreva, em cada seta, por que ela existe.
2. Entre no container e veja as permissões dos objetos envolvidos:

   ```bash
   docker exec -it sentinela-ad bash
   python3 /lab/permissoes.py svc-deploy
   python3 /lab/permissoes.py "Sync Diretorio"
   python3 /lab/permissoes.py raiz
   ```

3. Feche os caminhos sem quebrar o trabalho legítimo. Comandos úteis:

   ```bash
   samba-tool group removemembers "<grupo>" "<membro>"
   samba-tool user setpassword <conta> --newpassword="<senha longa e aleatória>"
   ```

   Para voltar a exigir pré-autenticação de uma conta:

   ```bash
   printf '%s\n' "dn: CN=tiago.lima,OU=Usuarios,DC=lab,DC=local" "changetype: modify" \
     "replace: userAccountControl" "userAccountControl: 512" | ldbmodify -H /var/lib/samba/private/sam.ldb
   ```

4. Confira:

   ```bash
   python3 /lab/verificar.py
   ```

O objetivo é 9 de 9. O verificador também falha se você apagar contas, tirar Ana do suporte ou parar a sincronização. Uma solução está em [`solucao.sh`](solucao.sh).

## Diferenças para um domínio Windows

- O Samba não executa o SDProp, o processo que restaura as permissões de grupos protegidos.
- Em produção, você faria estas mudanças pelo console do AD ou por PowerShell, em etapas e com plano de retorno.

## Recomeçar ou encerrar

```bash
docker compose down                 # apaga o domínio; suba de novo para recomeçar
docker compose down --rmi local     # apaga também a imagem
```

Quer um ambiente Windows completo? O [GOAD](https://github.com/Orange-Cyberdefense/GOAD) cria domínios vulneráveis em máquinas virtuais, com exigência bem maior de memória e disco.

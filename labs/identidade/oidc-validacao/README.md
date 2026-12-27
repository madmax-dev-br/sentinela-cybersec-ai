# Lab 11A — Seis tokens que não deveriam entrar

O Portal RH aceita login com a conta corporativa por OpenID Connect. A validação do ID Token está em [`app/validar.py`](app/validar.py) e tem falhas. Seu trabalho é entrar usando tokens inválidos, entender por quê e corrigir o arquivo.

```bash
docker compose up --build -d --wait
```

- Portal RH: http://localhost:8471
- Provedor de identidade: http://localhost:8470

## Roteiro

1. Abra o Portal, clique em **Entrar com a conta corporativa** e escolha um usuário. Observe as claims.
2. Liste os ataques e execute um por um:

   ```bash
   docker exec sentinela-oidc python3 /lab/atacar.py
   docker exec sentinela-oidc python3 /lab/atacar.py outro-app
   ```

3. Para cada ataque aceito, anote qual claim ou campo denuncia o token.
4. Corrija `app/validar.py`. O Portal recarrega o arquivo sozinho; espere uns dois segundos depois de salvar.
5. Confira:

   ```bash
   docker exec sentinela-oidc python3 /lab/verificar.py
   ```

O arquivo original passa em 1 de 7 verificações. O objetivo é 7 de 7, e o login pelo navegador precisa continuar funcionando. Uma solução está em [`solucao/validar.py`](solucao/validar.py).

## Encerrar

```bash
docker compose down --rmi local
```

O provedor de identidade é didático: não pede senha e só escuta em `127.0.0.1`. Não use este código em produção.

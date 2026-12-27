# AegisAI Academy — Laboratório Docker Local (Opcional)

Além da **Máquina Virtual interativa integrada diretamente no navegador** (que funciona instantaneamente com 0 setup), este diretório traz um container Linux real, 100% isolado (`internal: true`, sem privilégios root e exposto apenas em `127.0.0.1:8888`), para praticar comandos reais de auditoria com `curl`, `jq` e `docker exec`.

## Como executar localmente

```bash
cd docker-lab
docker compose up --build -d
```

## Exemplos de Auditoria Prática

```bash
# 1. Entrar no shell real do container Linux
docker exec -it aegis-cyber-lab /bin/bash

# 2. Comparar busca RAG sem ACL vs com Pre-Filtering ACL
curl -s "http://127.0.0.1:8888/rag/search?secure=false" | jq
curl -s "http://127.0.0.1:8888/rag/search?secure=true" -H "X-User-Role: public" | jq

# 3. Verificar Hash Pinning (SHA-256) de definição de ferramenta MCP
curl -s "http://127.0.0.1:8888/mcp/verify" | jq

# 4. Encerrar o laboratório
docker compose down
```

# Sentinela — Curso & Laboratório de Cibersegurança Moderna e IA

🔗 **Site publicado (GitHub Pages):** https://madmax-dev-br.github.io/sentinela-cybersec-ai/

Plataforma interativa completa de **Cibersegurança Moderna com foco em Segurança de IA (Edição 2026)**:

- **10 Módulos (20 Aulas aprofundadas — carga horária total de 8h40 / 520 min)**: Zero Trust, Criptografia Pós-Quântica (NIST ML-KEM / ML-DSA), AppSec & APIs (BOLA/IDOR, SQLi, SSRF IMDSv2, JWT, Passkeys), Cloud/Kubernetes/DevSecOps, **OWASP Top 10 for LLM Applications (2026)**, Prompt Injection Direta & Indireta (**EchoLeak CVE-2025-32711**), Segurança de RAG & Embeddings, **Agentes Autônomos & Protocolo MCP** (Lethal Trifecta, Tool Poisoning, Rug Pull, CaMeL/Dual-LLM), **Pickle RCE vs Safetensors**, AI Red Teaming (Garak, PyRIT, Promptfoo), Blue Team/SOC (Sigma, YARA, Log Injection contra AI-SOC, Deepfakes) e Governança (NIST AI RMF, ISO/IEC 42001, EU AI Act, LGPD e Shadow AI).
- **Máquina Virtual Interativa (Cyber Range — 4 VMs no navegador)**: Terminal Linux stateful com pipes, `grep`, `nmap`, `curl`, `jwt-inspect`, `mcp-audit`, `model-scan`, `sigma-check`, `harden`, `ufw` e `revoke-key`, mais laboratório Docker local opcional em `docker-lab/`.
- **Laboratório de Segurança em IA**: Prompt Injection, Trace visual de Indirect IPI (EchoLeak), Inspetor MCP Tool Poisoning / Rug Pull, Calibrador de Guardrails (ASR vs FPR) e Auditoria Interativa de Código.
- **50 Flashcards com Repetição Espaçada (SM-2)**: Fichas 3D com atalhos de teclado e criação de cartões próprios.
- **Exame de Certificação (20 cenários) + Certificado imprimível**.
- **Checklist de Segurança de IA em Produção** (exportável em `.md`) + Manual de Comandos CLI.

## Executar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

## Laboratório Docker Local (Opcional)

```bash
cd docker-lab
docker compose up --build -d
```

# Sentinela — Curso & Laboratório de Cibersegurança Moderna e IA

🔗 **Site publicado (GitHub Pages):** https://madmax-dev-br.github.io/sentinela-cybersec-ai/

Plataforma interativa completa de **Cibersegurança Moderna com foco em Segurança de IA (Edição 2026)**:

- **19 Módulos (63 Aulas aprofundadas — carga horária total de 40h55 / 2455 min)**: Ética, autorização e lei brasileira, Linux, Windows e linha de comando, Redes na prática, Risco, Zero Trust e modelagem de ameaças, Engenharia social e fraudes, Programação para segurança, Criptografia e certificados, Zero Trust, Criptografia Pós-Quântica (NIST ML-KEM / ML-DSA), AppSec & APIs (BOLA/IDOR, SQLi, SSRF IMDSv2, JWT, Passkeys), Cloud/Kubernetes/DevSecOps, **OWASP Top 10 for LLM Applications (2026)**, Prompt Injection Direta & Indireta (**EchoLeak CVE-2025-32711**), Segurança de RAG & Embeddings, **Agentes Autônomos & Protocolo MCP** (Lethal Trifecta, Tool Poisoning, Rug Pull, CaMeL/Dual-LLM), **Pickle RCE vs Safetensors**, AI Red Teaming (Garak, PyRIT, Promptfoo), Blue Team/SOC (Sigma, YARA, Log Injection contra AI-SOC, Deepfakes) e Governança (NIST AI RMF, ISO/IEC 42001, EU AI Act, LGPD e Shadow AI), Gestão de vulnerabilidades e **Identidade & Active Directory** (sessões, passkeys, SAML/OAuth/OIDC, Kerberos, Entra ID, PAM e identidades de máquina).
- **Máquina Virtual Interativa (Cyber Range — 4 VMs no navegador)**: Terminal Linux stateful com pipes, `grep`, `nmap`, `curl`, `jwt-inspect`, `mcp-audit`, `model-scan`, `sigma-check`, `harden`, `ufw` e `revoke-key`, mais laboratório Docker local opcional em `docker-lab/`.
- **Laboratórios de identidade em Docker** ([`labs/identidade/`](labs/identidade/)): validação de tokens OpenID Connect e caminhos de ataque em Active Directory, com verificação automática e solução.
- **Laboratórios de redes em Docker** ([`labs/redes/`](labs/redes/)): investigação de um túnel DNS em uma captura e segmentação de três zonas, com verificação automática e solução.
- **[labs/programacao](labs/programacao/)**: achar uma chave no histórico do Git, trocá-la, revogá-la, limpar o repositório e impedir a repetição com um hook (B3B, Docker, ~340 MB); e o analisador de força bruta pronto para executar depois do laboratório do site (B3A, Python 3).
- **Laboratório de criptografia em Docker** ([`labs/criptografia/`](labs/criptografia/)): criar uma autoridade certificadora, ligar o mTLS em um nginx e provar quem fica de fora (B4B, ~210 MB), com verificação automática e solução.
- **Laboratório de vulnerabilidades em Docker** ([`labs/vulnerabilidades/`](labs/vulnerabilidades/)): validar à mão os seis achados de uma varredura, separar falhas reais de alarmes falsos e achar o serviço que a ferramenta não viu (13A, Docker, ~225 MB).
- **Laboratório de Segurança em IA**: Prompt Injection, Trace visual de Indirect IPI (EchoLeak), Inspetor MCP Tool Poisoning / Rug Pull, Calibrador de Guardrails (ASR vs FPR) e Auditoria Interativa de Código.
- **138 Flashcards com Repetição Espaçada (SM-2)**: Fichas 3D com atalhos de teclado e criação de cartões próprios.
- **Exame de Certificação (34 cenários) + Certificado imprimível**.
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

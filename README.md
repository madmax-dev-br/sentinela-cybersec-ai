# Sentinela — Curso & Laboratório de Cibersegurança Moderna e IA

🔗 **Site publicado (GitHub Pages):** https://madmax-dev-br.github.io/sentinela-cybersec-ai/

Plataforma interativa completa de **Cibersegurança Moderna com foco em Segurança de IA (Edição 2026)**:

- **33 Módulos (142 Aulas aprofundadas — carga horária total de 102h25 / 6145 min)**: Ética, autorização e lei brasileira, Linux, Windows e linha de comando, Redes na prática, Risco, Zero Trust e modelagem de ameaças, Engenharia social e fraudes, Programação para segurança, Criptografia e certificados, Zero Trust, Criptografia Pós-Quântica (NIST ML-KEM / ML-DSA), AppSec & APIs (BOLA/IDOR, SQLi, SSRF IMDSv2, JWT, Passkeys), Cloud/Kubernetes/DevSecOps, **OWASP Top 10 for LLM Applications (2026)**, Prompt Injection Direta & Indireta (**EchoLeak CVE-2025-32711**), Segurança de RAG & Embeddings, **Agentes Autônomos & Protocolo MCP** (Lethal Trifecta, Tool Poisoning, Rug Pull, CaMeL/Dual-LLM), **Pickle RCE vs Safetensors**, AI Red Teaming (Garak, PyRIT, Promptfoo), Blue Team/SOC (Sigma, YARA, Log Injection contra AI-SOC, Deepfakes) e Governança (NIST AI RMF, ISO/IEC 42001, EU AI Act, LGPD e Shadow AI), Gestão de vulnerabilidades, Endpoint, hardening, EDR e autenticação de e-mail, SOC, detecção e caça a ameaças, Resposta a incidentes e forense, Malware, ransomware e continuidade, Inteligência de ameaças e OSINT, Metodologia de pentest, Aplicações web e APIs, Infraestrutura, Active Directory e purple team, Segurança em nuvem, Mobile, IoT e OT, Containers, Kubernetes e cadeia de suprimentos, Segurança avançada de LLM e RAG, Segurança de agentes e MCP, Governança, privacidade e regulação e **Identidade & Active Directory** (sessões, passkeys, SAML/OAuth/OIDC, Kerberos, Entra ID, PAM e identidades de máquina).
- **Máquina Virtual Interativa (Cyber Range — 4 VMs no navegador)**: Terminal Linux stateful com pipes, `grep`, `nmap`, `curl`, `jwt-inspect`, `mcp-audit`, `model-scan`, `sigma-check`, `harden`, `ufw` e `revoke-key`, mais laboratório Docker local opcional em `docker-lab/`.
- **Laboratórios de identidade em Docker** ([`labs/identidade/`](labs/identidade/)): validação de tokens OpenID Connect e caminhos de ataque em Active Directory, com verificação automática e solução.
- **Laboratórios de redes em Docker** ([`labs/redes/`](labs/redes/)): investigação de um túnel DNS em uma captura e segmentação de três zonas, com verificação automática e solução.
- **Laboratórios de programação em Docker** ([`labs/programacao/`](labs/programacao/)): achar uma chave no histórico do Git, trocá-la, revogá-la, limpar o repositório e impedir a repetição com um hook (B3B, Docker, ~340 MB); e o analisador de força bruta pronto para executar depois do laboratório do site (B3A, Python 3).
- **Laboratório de criptografia em Docker** ([`labs/criptografia/`](labs/criptografia/)): criar uma autoridade certificadora, ligar o mTLS em um nginx e provar quem fica de fora (B4B, ~210 MB), com verificação automática e solução.
- **Laboratório de vulnerabilidades em Docker** ([`labs/vulnerabilidades/`](labs/vulnerabilidades/)): validar à mão os seis achados de uma varredura, separar falhas reais de alarmes falsos e achar o serviço que a ferramenta não viu (13A, Docker, ~225 MB).
- **Laboratório de hardening em Docker** ([`labs/endpoint/`](labs/endpoint/)): medir um servidor Linux fictício contra 13 controles, corrigir SSH, sudo, permissões e serviços e medir de novo, sem quebrar as 8 funções que ele precisa cumprir. Docker, sem rede.
- **Laboratório de detecção em Docker** ([`labs/deteccao/`](labs/deteccao/)): escrever três regras Sigma, testá-las contra eventos de ataque e de rotina e reduzir falsos positivos sem criar pontos cegos (Docker, sem rede).
- **Laboratório de forense em Docker** ([`labs/forense/`](labs/forense/)): investigar a imagem de disco de um servidor invadido, recuperar um arquivo apagado e montar a linha do tempo sem alterar a evidência (15A, Docker, ~310 MB), com verificação automática e solução.
- **Laboratório de continuidade em Docker** ([`labs/continuidade/`](labs/continuidade/)): escolher entre três cópias de segurança com problemas diferentes, restaurar um serviço dentro do RTO e do RPO e corrigir a rotina de cópia (16B, Docker, ~210 MB).
- **Laboratório de inteligência em Docker** ([`labs/inteligencia/`](labs/inteligencia/)): limpar um pacote STIX 2.1, dar validade a cada indicador e escrever uma regra de comportamento, medindo acertos e falsos positivos (17B, sem rede, ~205 MB).
- **Laboratório de pentest em Docker** ([`labs/pentest/`](labs/pentest/)): enumerar uma rede fictícia, montar o mapa de serviços e respeitar um endereço fora do escopo, vigiado por um sensor.
- **Laboratório de aplicações web em Docker** ([`labs/aplicacoes/`](labs/aplicacoes/)): uma loja fictícia com falhas de acesso, injeção e SSRF para corrigir, com um verificador que testa 12 grupos de ataque e 10 funções legítimas.
- **Laboratório de Active Directory em Docker** ([`labs/purple-team/`](labs/purple-team/)): cortar todos os caminhos até o controle do domínio de uma empresa fictícia com o menor número de mudanças, sem parar as 14 funções dela.
- **Laboratório de nuvem em Docker** ([`labs/nuvem/`](labs/nuvem/)): a conta de uma editora fictícia, descrita em Terraform, com permissões demais, dados abertos, chave antiga e caminhos até a administração. Um avaliador próprio confere 25 acessos, sem conta em provedor e sem custo.
- **Laboratório de firmware em Docker** ([`labs/dispositivos/`](labs/dispositivos/)): extrair a imagem de um termômetro de vacinas fictício, achar o que não devia estar lá e corrigir o aparelho até ele resistir a 12 ataques sem parar de funcionar.
- **Laboratório de cadeia de suprimentos em Docker** ([`labs/cadeia/`](labs/cadeia/)): corrigir a imagem, as dependências, o pipeline e a política de uma empresa fictícia até provar de onde veio cada parte. São 13 verificações.
- **Laboratório de LLM e RAG em Docker** ([`labs/llm-rag/`](labs/llm-rag/)): um assistente fictício com modelo simulado, busca sem permissão, documento de fornecedor malicioso e página que exibe qualquer HTML. Você corrige o código e um verificador mede ataques e funções legítimas.
- **Laboratório de agentes e MCP em Docker** ([`labs/agentes/`](labs/agentes/)): um servidor MCP que muda depois da aprovação e um agente de e-mails que precisa ser separado em dois fluxos. Roda sem rede e sem modelo real.
- **Laboratório de Segurança em IA**: Prompt Injection, Trace visual de Indirect IPI (EchoLeak), Inspetor MCP Tool Poisoning / Rug Pull, Calibrador de Guardrails (ASR vs FPR) e Auditoria Interativa de Código.
- **278 Flashcards com Repetição Espaçada (SM-2)**: Fichas 3D com atalhos de teclado e criação de cartões próprios.
- **Exame de Certificação (60 questões, 80 minutos) + Certificado imprimível**, com a prova salva no navegador para continuar depois.
- **Tema claro e escuro**, com a trilha do curso dividida em sete etapas e um botão que leva à próxima aula.
- **Login com o Google (opcional)** para levar o progresso a outro aparelho. Precisa de um projeto do Firebase: veja [`docs/login-google.md`](docs/login-google.md).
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

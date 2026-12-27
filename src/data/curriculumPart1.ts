import { CourseModule } from '../types/course';

export const curriculumPart1: CourseModule[] = [
  {
    id: 'mod-01',
    number: '01',
    title: 'Fundamentos & Mentalidade Adversarial Moderna',
    subtitle: 'Zero Trust, Assume Breach, MITRE ATT&CK vs MITRE ATLAS e Modelagem de Ameaças para Sistemas de IA.',
    category: 'fundamentos',
    aiFocus: false,
    icon: 'Shield',
    accentColor: 'cyan',
    estimatedHours: 4,
    tags: ['Zero Trust', 'CIA Triad', 'MITRE ATT&CK', 'MITRE ATLAS', 'STRIDE', 'MAESTRO'],
    lessons: [
      {
        id: 'l-01-01',
        title: 'Do Perímetro Clássico ao Zero Trust & Assume Breach',
        durationMin: 20,
        difficulty: 'Essencial',
        summary: 'Entenda por que firewalls tradicionais não bastam em ambientes cloud + IA e como aplicar os pilares do Zero Trust (NIST SP 800-207).',
        objectives: [
          'Dominar a Tríade CIA (Confidencialidade, Integridade, Disponibilidade) e AAA em arquiteturas distribuídas',
          'Aplicar os 3 princípios do Zero Trust: Verify Explicitly, Least Privilege e Assume Breach',
          'Mapear como modelos de IA quebram fronteiras tradicionais entre dados e instruções',
        ],
        sections: [
          {
            heading: 'A Nova Fronteira da Segurança Digital',
            body: [
              'Durante décadas, a segurança corporativa seguiu o modelo "Castelo e Fosso": tudo fora da VPN era hostil e tudo dentro da rede interna era confiável. Com cloud nativa, SaaS, trabalho remoto e agentes de IA acessando APIs internas, o perímetro físico deixou de existir.',
              'Na cibersegurança moderna, operamos sob o princípio de Assume Breach (presuma comprometimento): projetamos cada microsserviço, identidade e agente de IA assumindo que o atacante já está na rede e só pode avançar se tiver autorização explícita e verificada a cada requisição.',
            ],
            bullets: [
              'Confidencialidade: impedir exposição de credenciais, PII, pesos proprietários de modelos e documentos no RAG.',
              'Integridade: garantir que código, logs, datasets de treinamento, embeddings e definições de ferramentas (MCP) não sejam adulterados.',
              'Disponibilidade: resistir a DDoS, ransomware e ataques de "Denial of Wallet" (esgotamento de tokens/GPUs em APIs de LLM).',
            ],
            callout: {
              type: 'info',
              title: 'Por que IA muda o jogo da segurança?',
              text: 'Em software clássico, código e dados são separados (Von Neumann controlado por parsers rígidos). Em LLMs, instruções do sistema e dados não confiáveis do usuário compartilham o mesmo fluxo de tokens — criando uma falha estrutural análoga ao SQL Injection, porém sem um "Prepared Statement" nativo perfeito.',
            },
          },
          {
            heading: 'MITRE ATT&CK vs MITRE ATLAS',
            body: [
              'Para defender com precisão, equipes de Red Team e Blue Team falam uma língua comum de TTPs (Táticas, Técnicas e Procedimentos). O MITRE ATT&CK cataloga comportamentos adversariais em Enterprise, Cloud e Mobile. Já o MITRE ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems) estende essa matriz especificamente para sistemas de Machine Learning e IA Generativa.',
            ],
            table: {
              headers: ['Dimensão', 'MITRE ATT&CK', 'MITRE ATLAS (IA)'],
              rows: [
                ['Reconhecimento', 'Port scan, OSINT, enumeração de subdomínios', 'Descoberta de modelo, versão, embeddings e guardrails'],
                ['Acesso Inicial', 'Phishing, exploit web, credenciais vazadas', 'Prompt Injection (direta/indireta), ML Supply Chain'],
                ['Execução', 'PowerShell, Bash, container escape', 'LLM Tool Invocation / Agent Code Execution'],
                ['Persistência', 'Cronjobs, chaves SSH, backdoors IAM', 'Data/RAG Poisoning, Backdoor em pesos (Sleeper Agents)'],
                ['Exfiltração', 'DNS tunneling, HTTPS C2, S3 sync', 'Markdown image exfiltration, Tool-based email/webhook leak'],
              ],
            },
          },
        ],
        realWorldCase: {
          title: 'XZ Utils Backdoor (CVE-2024-3094)',
          year: '2024',
          target: 'Ecossistema Linux (OpenSSH via liblzma)',
          cveOrRef: 'CVE-2024-3094 (CVSS 10.0)',
          impact: 'Quase introduziu execução remota pré-autenticação em servidores SSH de distribuições Linux globais.',
          attackVector: 'Um ator sofisticado ("Jia Tan") passou mais de 2 anos construindo confiança como mantenedor do projeto open-source xz, pressionando o mantenedor original esgotado e inserindo um backdoor ofuscado dentro de arquivos de teste binários.',
          lesson: 'Segurança é sociotécnica: a cadeia de suprimentos de software (e hoje de modelos open-weight no Hugging Face) exige verificação criptográfica, builds reproduzíveis e defesa em profundidade.',
        },
        quickCheck: {
          question: 'Qual é o erro arquitetural que viola diretamente o princípio "Assume Breach" do Zero Trust em uma aplicação com agente de IA?',
          options: [
            'Exigir tokens OAuth de curta duração com escopo restrito por usuário para cada chamada de ferramenta.',
            'Dar ao agente de IA uma chave de serviço "admin" global confiando que o System Prompt o impedirá de deletar dados.',
            'Registrar todas as chamadas de ferramentas do agente em um log imutável para auditoria no SIEM.',
            'Isolar a execução de código gerado por IA dentro de uma microVM efêmera sem acesso à internet.',
          ],
          correctIndex: 1,
          explanation: 'System Prompts NÃO são barreiras de segurança (security boundaries). Confiar no prompt em vez de impor privilégio mínimo (Least Privilege) nas permissões reais viola diretamente o Zero Trust.',
        },
        relatedVmId: 'vm-01',
      },
      {
        id: 'l-01-02',
        title: 'Modelagem de Ameaças: STRIDE e MAESTRO para Agentes de IA',
        durationMin: 25,
        difficulty: 'Intermediário',
        summary: 'Aprenda a encontrar falhas ANTES de escrever a primeira linha de código combinando STRIDE tradicional com o framework MAESTRO (CSA) para sistemas agênticos.',
        objectives: [
          'Aplicar o mnemônico STRIDE em arquiteturas web/cloud',
          'Usar as 7 camadas do MAESTRO para mapear riscos em sistemas multi-agente',
          'Priorizar riscos usando impacto de negócio + probabilidade real de exploração',
        ],
        sections: [
          {
            heading: 'STRIDE na Prática',
            body: [
              'Modelagem de ameaças responde a 4 perguntas (Adam Shostack): O que estamos construindo? O que pode dar errado? O que faremos a respeito? Fizemos um bom trabalho?',
            ],
            bullets: [
              'Spoofing (Falsificação): atacante finge ser outro usuário, serviço ou servidor MCP.',
              'Tampering (Adulteração): modificação maliciosa de pacotes, prompts, documentos RAG ou pesos do modelo.',
              'Repudiation (Repúdio): ausência de trilha de auditoria que prove qual agente ou usuário disparou uma ação.',
              'Information Disclosure (Vazamento): exposição de PII, chaves de API, dados cross-tenant no Vector DB.',
              'Denial of Service (Negação de Serviço): saturação de CPU/GPU, context window flooding ou loops infinitos de agentes.',
              'Elevation of Privilege (Elevação de Privilégio): prompt injection levando o agente a invocar ferramentas administrativas.',
            ],
          },
          {
            heading: 'Framework MAESTRO para IA Agêntica',
            body: [
              'Enquanto o STRIDE brilha em software determinístico, sistemas com agentes autônomos introduzem 7 camadas específicas de risco (Cloud Security Alliance - MAESTRO):',
            ],
            bullets: [
              'L1 Foundation Models — jailbreaks, memorização, model extraction.',
              'L2 Data Operations — RAG poisoning, vazamento entre tenants nos embeddings.',
              'L3 Agent Frameworks — falhas de orquestração, desserialização em LangChain/AutoGen.',
              'L4 Deployment & Infra — containers sem sandbox, clusters Ray/K8s expostos.',
              'L5 Evaluation & Observability — falta de telemetria de prompts e tool calls.',
              'L6 Security & Compliance — ausência de guardrails e controles de LGPD.',
              'L7 Agent Ecosystem — servidores MCP maliciosos, comunicação agente-para-agente comprometida.',
            ],
            callout: {
              type: 'tip',
              title: 'Regra de Ouro em Threat Modeling',
              text: 'Desenhe sempre as Fronteiras de Confiança (Trust Boundaries). Todo dado que atravessa uma fronteira (e-mail externo, PDF enviado por cliente, página web raspada por um agente) DEVE ser tratado como hostil.',
            },
          },
        ],
        realWorldCase: {
          title: 'SolarWinds SUNBURST Supply Chain Attack',
          year: '2020',
          target: '18.000+ organizações incluindo agências governamentais dos EUA e Fortune 500',
          cveOrRef: 'SUNBURST / UNC2452',
          impact: 'Acesso silencioso prolongado a redes críticas e e-mails executivos por meses.',
          attackVector: 'Comprometimento do servidor de build TeamCity da SolarWinds, injetando código malicioso assinado legitimamente dentro da atualização do Orion.',
          lesson: 'Nenhuma atualização ou dependência externa (inclusive modelos de IA e servidores MCP de terceiros) deve receber privilégios irrestritos na rede interna.',
        },
        quickCheck: {
          question: 'Um agente corporativo lê currículos em PDF enviados por candidatos (fonte externa) e tem permissão para consultar o RH e enviar e-mails. Onde está a fronteira de confiança mais crítica?',
          options: [
            'Apenas entre o navegador do recrutador e o banco de dados de RH.',
            'Na ingestão do PDF não confiável que entra na janela de contexto do LLM conectado a ferramentas com efeitos colaterais.',
            'Somente no certificado SSL do servidor SMTP.',
            'Não há risco porque arquivos PDF não executam código JavaScript no servidor.',
          ],
          correctIndex: 1,
          explanation: 'Um currículo em PDF pode conter texto invisível (fonte branca) com Indirect Prompt Injection ordenando ao agente que leia dados do RH e os exfiltre por e-mail!',
        },
        relatedPlaygroundId: 'indirect-rag',
      },
    ],
  },
  {
    id: 'mod-02',
    number: '02',
    title: 'Redes, Protocolos, Criptografia & Pós-Quântica (PQC)',
    subtitle: 'TCP/IP, TLS 1.3, mTLS, análise de pacotes, criptografia aplicada e migração para NIST ML-KEM / ML-DSA.',
    category: 'redes-cripto',
    aiFocus: false,
    icon: 'Lock',
    accentColor: 'blue',
    estimatedHours: 5,
    tags: ['TCP/IP', 'TLS 1.3', 'mTLS', 'AES-GCM', 'Argon2id', 'PQC', 'ML-KEM'],
    lessons: [
      {
        id: 'l-02-01',
        title: 'Redes Seguras, TLS 1.3, mTLS e Inspeção de Tráfego',
        durationMin: 25,
        difficulty: 'Essencial',
        summary: 'Como pacotes trafegam, como TLS 1.3 protege dados em trânsito, por que mTLS é crucial entre microsserviços/agentes e como analisar tráfego suspeito.',
        objectives: [
          'Compreender handshake TCP, DNS seguro (DoH/DNSSEC) e HTTP/2-3',
          'Explicar Perfect Forward Secrecy (ECDHE) no TLS 1.3',
          'Configurar autenticação mútua (mTLS) para proteger APIs internas e servidores MCP',
        ],
        sections: [
          {
            heading: 'TLS 1.3 e Mutual TLS (mTLS)',
            body: [
              'O TLS 1.3 eliminou cifras legadas quebradas (RC4, SHA-1, CBC padding oracles, RSA key exchange estático), reduziu o handshake para 1-RTT e tornou obrigatório o Perfect Forward Secrecy (PFS): mesmo que a chave privada do servidor vaze no futuro, sessões gravadas no passado não podem ser decifradas.',
              'Em arquiteturas Zero Trust e clusters de IA (comunicação entre API Gateway, LLM Runtime, Vector DB e MCP Servers), usa-se mTLS: não apenas o cliente valida o certificado do servidor, mas o servidor valida criptograficamente a identidade do cliente.',
            ],
            bullets: [
              'Egress Filtering (Controle de Saída): uma das defesas mais eficazes contra ransomware, reverse shells e exfiltração via agentes de IA! Se um container só precisa falar com api.openai.com e o Postgres interno, bloqueie todo o resto.',
              'DNS Tunneling: atacantes codificam dados vazados em subdomínios (`dados-hex.attacker.com`). Monitorar queries DNS anômalas de alta entropia detecta exfiltração silenciosa.',
            ],
          },
        ],
        codeComparison: {
          title: 'Validação de Certificados TLS em Cliente Python (requests / httpx)',
          language: 'python',
          vulnerableLabel: 'Vulnerável (Desabilita verificação TLS — aberto a MitM)',
          vulnerableCode: `import httpx

# PERIGO: verify=False permite ataques Man-in-the-Middle
# Qualquer proxy malicioso intercepta API keys e prompts!
resp = httpx.post(
    "https://llm-gateway.internal/v1/chat",
    headers={"Authorization": f"Bearer {API_KEY}"},
    json={"prompt": user_prompt},
    verify=False
)`,
          secureLabel: 'Seguro (TLS estrito + mTLS com CA corporativa)',
          secureCode: `import httpx, ssl

ctx = ssl.create_default_context(cafile="/etc/certs/corp-ca.pem")
ctx.minimum_version = ssl.TLSVersion.TLSv1_3
ctx.load_cert_chain(
    certfile="/etc/certs/agent-client.crt",
    keyfile="/etc/certs/agent-client.key"
)

resp = httpx.post(
    "https://llm-gateway.internal/v1/chat",
    json={"prompt": user_prompt},
    verify=ctx,
    timeout=10.0
)`,
          explanation: 'Desabilitar `verify=False` (comum em scripts de dev que vão parar em produção) destrói toda a proteção do HTTPS. Usar TLS 1.3 mínimo com mTLS garante confidencialidade e identidade forte.',
        },
        realWorldCase: {
          title: 'BGP Hijacking contra Serviços de Cripto & Infraestrutura Cloud',
          year: '2022–2024',
          target: 'Plataformas DeFi (ex: Celer/KLAYswap) e provedores DNS',
          cveOrRef: 'RPKI / BGP Route Leak',
          impact: 'Redirecionamento silencioso de tráfego legítimo para servidores controlados por atacantes.',
          attackVector: 'Anúncio fraudulento de prefixos IP via protocolo BGP sem validação RPKI, redirecionando usuários e APIs antes mesmo do estabelecimento da camada de aplicação.',
          lesson: 'Nunca confie na camada de rede como única garantia de integridade; combine RPKI, DNSSEC, HSTS preload e mTLS fim a fim.',
        },
        quickCheck: {
          question: 'Por que o Egress Filtering (firewall restritivo de saída) é uma defesa crítica para containers que executam agentes de IA?',
          options: [
            'Aumenta a velocidade de inferência da GPU em 40%.',
            'Impede que um agente comprometido por Prompt Injection envie dados sigilosos para servidores externos arbitrários do atacante.',
            'Substitui completamente a necessidade de autenticação de usuários.',
            'Elimina alucinações do modelo de linguagem.',
          ],
          correctIndex: 1,
          explanation: 'Mesmo se um atacante obtiver sucesso em Indirect Prompt Injection ou RCE no sandbox do agente, o Egress Filtering com allowlist bloqueia a exfiltração de dados para domínios externos.',
        },
        relatedVmId: 'vm-04',
      },
      {
        id: 'l-02-02',
        title: 'Criptografia Aplicada & Criptografia Pós-Quântica (PQC)',
        durationMin: 25,
        difficulty: 'Avançado',
        summary: 'Escolha os algoritmos certos hoje (AES-256-GCM, Argon2id, Ed25519) e entenda a transição global para NIST FIPS 203 (ML-KEM) e FIPS 204 (ML-DSA) contra "Harvest Now, Decrypt Later".',
        objectives: [
          'Diferenciar cifragem simétrica autenticada (AEAD), assimétrica e hashing de senhas',
          'Evitar erros clássicos: ECB mode, reutilização de nonce no GCM, SHA-256 puro para senhas',
          'Entender a ameaça quântica (Algoritmo de Shor) e os padrões híbridos X25519MLKEM768',
        ],
        sections: [
          {
            heading: 'Guia Definitivo de Algoritmos Modernos',
            body: [
              'A primeira regra da criptografia aplicada é: nunca invente seu próprio algoritmo. A segunda é: use primitivas modernas e autenticadas (AEAD).',
            ],
            table: {
              headers: ['Caso de Uso', 'Evite (Legado/Quebrado)', 'Padrão Moderno Recomendado'],
              rows: [
                ['Cifragem Simétrica', 'DES, 3DES, RC4, AES-ECB, AES-CBC sem MAC', 'AES-256-GCM ou ChaCha20-Poly1305 (AEAD)'],
                ['Hashing de Senhas', 'MD5, SHA-1, SHA-256 simples', 'Argon2id (preferido) ou scrypt / bcrypt'],
                ['Assinatura Digital', 'RSA-1024, DSA, ECDSA com nonce fraco', 'Ed25519 / ECDSA P-256 → Migrar para ML-DSA (FIPS 204)'],
                ['Troca de Chaves', 'RSA estático, DH-1024', 'X25519 + ML-KEM-768 Híbrido (TLS 1.3 PQC)'],
              ],
            },
          },
          {
            heading: 'Ameaça Quântica & "Harvest Now, Decrypt Later" (HNDL)',
            body: [
              'Computadores quânticos criptograficamente relevantes (CRQCs) rodando o Algoritmo de Shor poderão quebrar RSA e ECC (DH/ECDH/ECDSA). Mesmo que esses computadores ainda estejam em evolução, adversários estatais já praticam "Harvest Now, Decrypt Later": capturam tráfego criptografado hoje para decifrar anos depois quando tiverem capacidade quântica.',
              'Por isso o NIST padronizou em 2024 os primeiros algoritmos Pós-Quânticos (PQC): FIPS 203 (ML-KEM, baseado em Kyber) para encapsulamento de chaves e FIPS 204 (ML-DSA, baseado em Dilithium) + FIPS 205 (SLH-DSA) para assinaturas. Chrome, Cloudflare, Apple iMessage (PQ3) e Signal (PQXDH) já utilizam modos híbridos (clássico + PQC) em produção!',
            ],
            callout: {
              type: 'warning',
              title: 'O que o Algoritmo de Grover faz com AES?',
              text: 'Ao contrário do RSA/ECC, a criptografia simétrica NÃO é destruída por computadores quânticos — o Algoritmo de Grover apenas reduz a força efetiva pela metade. Portanto, AES-256 mantém ~128 bits de segurança pós-quântica e continua seguro!',
            },
          },
        ],
        realWorldCase: {
          title: 'Transição Híbrida PQC no TLS 1.3 (Chrome, Cloudflare & Signal)',
          year: '2024–2026',
          target: 'Tráfego HTTPS global e mensageria fim a fim',
          cveOrRef: 'NIST FIPS 203 (ML-KEM) / IETF X25519MLKEM768',
          impact: 'Mais de 40% do tráfego web moderno protegido contra coleta antecipada (HNDL) sem degradação perceptível de latência.',
          attackVector: 'Adversários capturando tráfego TLS protegido apenas por ECDHE clássico visando quebra futura via Shor.',
          lesson: 'Inventarie onde sua empresa usa criptografia (Crypto-Agility) e habilite troca de chaves híbrida PQC no TLS/VPN para dados com vida útil longa (>5 anos).',
        },
        quickCheck: {
          question: 'Por que NÃO devemos usar SHA-256 puro (mesmo com salt) para armazenar senhas de usuários em um banco de dados?',
          options: [
            'Porque SHA-256 é reversível matematicamente com uma chave privada.',
            'Porque SHA-256 é rápido demais em GPUs modernas, permitindo bilhões de tentativas de força bruta por segundo; senhas exigem funções memory-hard como Argon2id.',
            'Porque SHA-256 não aceita senhas maiores que 16 caracteres.',
            'Porque SHA-256 já foi completamente quebrado por computadores quânticos.',
          ],
          correctIndex: 1,
          explanation: 'Funções de hash criptográfico rápidas (SHA-256) são ideais para integridade de arquivos, mas péssimas para senhas. Argon2id exige memória e tempo deliberadamente, inviabilizando ataques em massa com GPUs.',
        },
      },
    ],
  },
  {
    id: 'mod-03',
    number: '03',
    title: 'AppSec Moderno, APIs & OWASP Top 10',
    subtitle: 'SQLi, BOLA/IDOR, SSRF em Cloud Metadata, falhas de JWT/OAuth 2.1 e defesa segura no código.',
    category: 'appsec',
    aiFocus: false,
    icon: 'Code',
    accentColor: 'emerald',
    estimatedHours: 6,
    tags: ['OWASP Top 10', 'OWASP API', 'SQLi', 'SSRF', 'BOLA/IDOR', 'JWT', 'OAuth 2.1'],
    lessons: [
      {
        id: 'l-03-01',
        title: 'OWASP API Top 10: BOLA/IDOR, SQLi e SSRF em Ambientes Cloud',
        durationMin: 30,
        difficulty: 'Intermediário',
        summary: 'As vulnerabilidades que mais causam vazamentos reais hoje em APIs REST/GraphQL e como o SSRF escala para comprometimento total da nuvem.',
        objectives: [
          'Identificar e corrigir BOLA (Broken Object Level Authorization — #1 da OWASP API Top 10)',
          'Entender por que SSRF é devastador em AWS/GCP/Azure (IMDSv1 vs IMDSv2) e em agentes de IA com acesso à web',
          'Erradicar SQL Injection com queries parametrizadas e ORMs seguros',
        ],
        sections: [
          {
            heading: 'BOLA / IDOR: A Vulnerabilidade #1 em APIs',
            body: [
              'Autenticação prova QUEM você é. Autorização prova O QUE você pode acessar. Em BOLA (Broken Object Level Authorization), a API verifica se o token JWT é válido, mas esquece de validar se o recurso solicitado (`/api/v1/invoices/8842`) pertence ao usuário autenticado.',
              'Atacantes automatizam a enumeração de IDs sequenciais ou UUIDs vazados e drenam milhões de registros em minutos — muitas vezes sem disparar nenhum alerta de WAF, pois o tráfego parece HTTP 200 normal!',
            ],
          },
          {
            heading: 'SSRF (Server-Side Request Forgery) na Era Cloud & IA',
            body: [
              'Ocorre quando o servidor busca uma URL fornecida pelo usuário (ex: preview de links, webhooks, gerador de PDF, ou um Agente de IA com ferramenta `fetch_url`). O atacante fornece `http://169.254.169.254/latest/meta-data/iam/security-credentials/` ou `http://127.0.0.1:6333/collections` (Vector DB interno) e força o servidor a vazar credenciais da nuvem ou serviços internos.',
            ],
            bullets: [
              'Em AWS, exija sempre IMDSv2 (requer cabeçalho `PUT` com token de sessão, bloqueando SSRF simples via GET).',
              'Resolva o DNS antes da requisição e bloqueie ranges privados (RFC1918, `127.0.0.0/8`, `169.254.0.0/16`, `::1`) — e proteja contra DNS Rebinding!',
            ],
          },
        ],
        codeComparison: {
          title: 'Prevenção de SQL Injection + BOLA em Endpoint FastAPI',
          language: 'python',
          vulnerableLabel: 'Vulnerável (Concatenação SQL + Sem checagem de dono)',
          vulnerableCode: `@app.get("/api/orders/{order_id}")
def get_order(order_id: str, user=Depends(get_current_user)):
    # FALHA 1: SQL Injection via f-string
    # FALHA 2: BOLA — não filtra por user.id!
    query = f"SELECT * FROM orders WHERE id = '{order_id}'"
    return db.execute(query).fetchone()`,
          secureLabel: 'Seguro (Query Parametrizada + Autorização no escopo do tenant)',
          secureCode: `@app.get("/api/orders/{order_id}")
def get_order(order_id: int, user=Depends(get_current_user)):
    # Query parametrizada separa comando SQL de dados
    # Filtro explícito por owner_id bloqueia BOLA/IDOR
    row = db.execute(
        "SELECT id, total, status FROM orders WHERE id = :oid AND owner_id = :uid",
        {"oid": order_id, "uid": user.id}
    ).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Pedido não encontrado")
    return row`,
          explanation: 'Queries parametrizadas (prepared statements) garantem que a entrada do usuário jamais seja interpretada como comando SQL. E incluir `AND owner_id = :uid` na query garante autorização em nível de objeto.',
        },
        realWorldCase: {
          title: 'Capital One Cloud Breach (SSRF → AWS IMDSv1)',
          year: '2019',
          target: 'Capital One (~100 milhões de clientes)',
          cveOrRef: 'SSRF + Permissões IAM excessivas',
          impact: 'Vazamento de mais de 100 milhões de solicitações de crédito e multa de US$ 80 milhões.',
          attackVector: 'Um WAF ModSecurity mal configurado permitiu SSRF direcionado ao endpoint de metadados AWS EC2 (`169.254.169.254`), obtendo credenciais temporárias de uma IAM Role super-privilegiada com permissão `s3:ListBucket` e `s3:GetObject` em centenas de buckets.',
          lesson: 'SSRF + IAM sem privilégio mínimo é combinação fatal. Hoje, o mesmo vetor ocorre quando agentes de IA possuem tools de navegação web (`browse_url`) sem bloqueio de IPs internos.',
        },
        quickCheck: {
          question: 'Um desenvolvedor usa um LLM para gerar queries SQL a partir de perguntas em português (Text-to-SQL) e executa o SQL retornado diretamente no banco com um usuário `admin`. Quais vulnerabilidades críticas existem aqui?',
          options: [
            'Apenas risco de lentidão nas queries.',
            'Prompt Injection → SQL Injection/Exfiltração (OWASP LLM05 Improper Output Handling + LLM06 Excessive Agency), violando Least Privilege.',
            'Apenas erro de CORS no frontend.',
            'Nenhum risco, pois o LLM foi instruído no prompt a gerar apenas SELECT.',
          ],
          correctIndex: 1,
          explanation: 'O usuário pode injetar instruções para gerar `UNION SELECT` ou `DROP TABLE` ou ler tabelas de outros tenants. Text-to-SQL seguro exige usuário de banco read-only restrito a views do tenant (RLS), AST validator e limite de linhas/tempo.',
        },
        relatedVmId: 'vm-01',
      },
      {
        id: 'l-03-02',
        title: 'Autenticação Moderna: JWT, OAuth 2.1 e Passkeys (FIDO2)',
        durationMin: 25,
        difficulty: 'Intermediário',
        summary: 'Como atacantes exploram implementações falhas de JWT (`alg: none`, segredo fraco, confusão RS256→HS256) e como projetar sessões resistentes a phishing.',
        objectives: [
          'Auditar cabeçalhos e assinaturas de tokens JWT',
          'Aplicar OAuth 2.1 com PKCE obrigatório e tokens de curta duração',
          'Entender por que Passkeys/WebAuthn (FIDO2) derrotam phishing e até ataques AiTM (Adversary-in-the-Middle)',
        ],
        sections: [
          {
            heading: 'Armadilhas Clássicas de JWT',
            body: [
              'Um JWT (Header.Payload.Signature) é apenas Base64URL no header e payload — qualquer pessoa pode ler seu conteúdo! Nunca coloque segredos sensíveis no payload de um JWT não cifrado (JWE).',
            ],
            bullets: [
              'Algorithm Confusion (`alg: none` ou RS256 → HS256): se o servidor confia no campo `alg` vindo do token sem uma allowlist fixa no backend, o atacante assina um token forjado usando a chave pública RSA como segredo HMAC!',
              'Weak Secret Cracking: segredos HS256 curtos (`supersecret`, `dev123`) são quebrados offline em segundos via `hashcat` ou `jwt_tool`.',
              'Ausência de validação de `iss`, `aud` e `exp`: permite reuso de tokens emitidos para outro serviço (Token Confusion — muito comum em integrações OAuth de servidores MCP!).',
            ],
          },
          {
            heading: 'Por que Passkeys (FIDO2/WebAuthn) são o Padrão Ouro?',
            body: [
              'SMS OTP e até aplicativos TOTP (6 dígitos) podem ser roubados em tempo real por proxies de phishing AiTM (como Evilginx), que hoje são amplificados por kits de phishing gerados por IA. Já o WebAuthn/Passkeys vincula criptograficamente a assinatura ao domínio exato (`origin`). Mesmo que o usuário clique em um site clone idêntico (`micr0soft-login.com`), o navegador se recusa a assinar o desafio.',
            ],
          },
        ],
        realWorldCase: {
          title: 'Ataques AiTM (Adversary-in-the-Middle) contornando MFA Tradicional',
          year: '2023–2025',
          target: 'Contas corporativas Microsoft 365 e Google Workspace',
          cveOrRef: 'Evilginx / Session Cookie Theft',
          impact: 'Comprometimento de contas executivas mesmo com MFA via SMS ou app autenticador ativo.',
          attackVector: 'Proxy reverso captura tanto a senha quanto o código MFA e rouba o cookie de sessão já autenticado, permitindo acesso direto sem disparar novo desafio.',
          lesson: 'Migre contas privilegiadas (Cloud admins, GitHub, produção, plataformas de IA) para MFA resistente a phishing: FIDO2 Security Keys / Passkeys.',
        },
        quickCheck: {
          question: 'Ao validar um JWT assinado com RS256 no backend, qual prática bloqueia o ataque de Algorithm Confusion (RS256 → HS256)?',
          options: [
            'Ler o campo `alg` do header do JWT e passá-lo dinamicamente para a função `jwt.verify()`.',
            'Fixar explicitamente no código do servidor `algorithms=["RS256"]` e ignorar qualquer algoritmo não listado.',
            'Aumentar o tempo de expiração do token para 30 dias.',
            'Armazenar o JWT em `localStorage` em vez de cookies `HttpOnly`.',
          ],
          correctIndex: 1,
          explanation: 'Sempre restrinja explicitamente os algoritmos aceitos no código do verificador (`algorithms=["RS256"]`), nunca confiando no header enviado pelo atacante.',
        },
        relatedVmId: 'vm-01',
      },
    ],
  },
  {
    id: 'mod-04',
    number: '04',
    title: 'Cloud Security, Containers, Kubernetes & DevSecOps',
    subtitle: 'IAM Least Privilege, Container Escape, Kubernetes RBAC, eBPF, CI/CD Poisoning e Supply Chain (SBOM/SLSA).',
    category: 'cloud-devsecops',
    aiFocus: false,
    icon: 'Cloud',
    accentColor: 'sky',
    estimatedHours: 5,
    tags: ['IAM', 'Kubernetes', 'Docker Escape', 'eBPF', 'CI/CD', 'SBOM', 'SLSA'],
    lessons: [
      {
        id: 'l-04-01',
        title: 'Segurança de Containers, Kubernetes e Isolamento de Workloads de IA',
        durationMin: 25,
        difficulty: 'Avançado',
        summary: 'Containers NÃO são VMs! Aprenda como atacantes escapam de containers mal configurados e como isolar execução de código gerado por LLMs (gVisor, Firecracker).',
        objectives: [
          'Identificar configurações perigosas: `--privileged`, montagem de `/var/run/docker.sock`, `runAsRoot`',
          'Aplicar Pod Security Standards, seccomp, AppArmor e NetworkPolicies no Kubernetes',
          'Escolher o isolamento adequado (microVMs Firecracker / gVisor) para sandboxes de agentes de IA',
        ],
        sections: [
          {
            heading: 'Por que Containers Padrão Não Isolam Código Não Confiável de IA',
            body: [
              'Containers Linux compartilham o MESMO kernel do host, separados apenas por namespaces e cgroups. Se um agente de IA tem uma ferramenta `run_python` (Code Interpreter) rodando em um container Docker comum, uma única vulnerabilidade de kernel ou uma montagem indevida (`/var/run/docker.sock`) dá acesso root ao host inteiro e a todos os outros tenants.',
            ],
            bullets: [
              'Nunca monte `/var/run/docker.sock` dentro de um container de aplicação ou CI runner não confiável — isso equivale a dar root instantâneo no host.',
              'Para sandboxes de código gerado por IA, use isolamento forte em nível de hipervisor ou kernel de espaço de usuário: **Firecracker microVMs** (usado por AWS Lambda, E2B, Modal), **gVisor** ou **Kata Containers**.',
              'Em Kubernetes, desabilite `automountServiceAccountToken: false` por padrão para evitar que pods comprometidos consultem a API do K8s.',
            ],
          },
        ],
        codeComparison: {
          title: 'Hardening de Pod Kubernetes para Worker de Agente IA',
          language: 'yaml',
          vulnerableLabel: 'Vulnerável (Root + Privileged + Token K8s montado)',
          vulnerableCode: `apiVersion: v1
kind: Pod
metadata:
  name: ai-code-runner
spec:
  containers:
    - name: runner
      image: python:3.12
      securityContext:
        privileged: true
      volumeMounts:
        - mountPath: /var/run/docker.sock
          name: dockersock`,
          secureLabel: 'Seguro (gVisor/RuntimeClass + Non-Root + ReadOnlyFS + Zero Caps)',
          secureCode: `apiVersion: v1
kind: Pod
metadata:
  name: ai-code-runner
spec:
  runtimeClassName: gvisor
  automountServiceAccountToken: false
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: runner
      image: registry.corp/ai-runner@sha256:9f86d081884c...
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]`,
          explanation: 'Fixar a imagem por digest `@sha256`, remover todas as Linux Capabilities, usar filesystem somente-leitura, desabilitar o token da ServiceAccount e executar sob `gvisor` fecha os principais vetores de escape.',
        },
        realWorldCase: {
          title: 'tj-actions/changed-files CI/CD Supply Chain Compromise',
          year: '2025',
          target: 'Mais de 23.000 repositórios no GitHub Actions',
          cveOrRef: 'CVE-2025-30066',
          impact: 'Exposição automática de segredos de CI/CD (AWS keys, tokens npm, PATs, chaves de OpenAI/Anthropic) diretamente nos logs públicos de build.',
          attackVector: 'Atacantes comprometeram uma Action popular e retroativamente atualizaram tags mutáveis (`@v45`) para apontar a um commit malicioso que despejava a memória do processo Runner.',
          lesson: 'Fixe GitHub Actions pelo hash completo de commit (SHA-40), nunca por tags mutáveis (`@v4`), e use tokens OIDC efêmeros em vez de segredos estáticos.',
        },
        quickCheck: {
          question: 'Qual mecanismo de defesa impede que a atualização maliciosa de uma tag `@v2` em uma GitHub Action comprometa seu pipeline de CI/CD?',
          options: [
            'Renomear o arquivo de workflow para `secure.yml`.',
            'Fixar a Action pelo hash SHA completo do commit imutável (commit pinning) e auditar atualizações via Dependabot/Renovate.',
            'Colocar os segredos em variáveis de ambiente em vez de GitHub Secrets.',
            'Executar o build apenas às sextas-feiras.',
          ],
          correctIndex: 1,
          explanation: 'Tags Git são ponteiros mutáveis que um mantenedor comprometido pode mover para um commit malicioso. O commit SHA completo (40 caracteres hex) garante imutabilidade criptográfica.',
        },
        relatedVmId: 'vm-03',
      },
      {
        id: 'l-04-02',
        title: 'DevSecOps, Supply Chain (SBOM/SLSA) & Gestão de Segredos',
        durationMin: 20,
        difficulty: 'Intermediário',
        summary: 'Automatize segurança no pipeline (SAST, DAST, SCA, Secret Scanning), gere SBOMs assinados com Sigstore/Cosign e elimine chaves estáticas na nuvem.',
        objectives: [
          'Diferenciar SAST, DAST, SCA e Secret Scanning no ciclo de CI/CD',
          'Aplicar níveis SLSA e assinatura de artefatos com Cosign (Sigstore)',
          'Substituir chaves de longa duração por federação OIDC e cofres de segredos (Vault/KMS)',
        ],
        sections: [
          {
            heading: 'Shift-Left Real: Segurança Como Código',
            body: [
              'Encontrar uma vulnerabilidade crítica em produção custa 30x mais do que corrigi-la durante o Pull Request. Um pipeline DevSecOps moderno valida automaticamente código, dependências, containers e modelos de IA antes do deploy:',
            ],
            bullets: [
              '**SAST (Semgrep, CodeQL)**: analisa código-fonte para encontrar SQLi, SSRF, `pickle.load` inseguro e uso incorreto de APIs de IA.',
              '**SCA + SBOM (Syft, Grype, Trivy)**: gera o inventário completo de dependências (CycloneDX/SPDX) e bloqueia CVEs críticas conhecidas.',
              '**Secret Scanning (Gitleaks, TruffleHog)**: impede que chaves `sk-proj-...` (OpenAI), `AKIA...` (AWS) ou tokens GitHub entrem no histórico Git.',
              '**OIDC Federation**: em vez de salvar `AWS_SECRET_ACCESS_KEY` no GitHub Actions, o runner troca um JWT assinado pelo GitHub por credenciais AWS efêmeras que expiram em 15 minutos.',
            ],
          },
        ],
        realWorldCase: {
          title: 'Vazamento em Massa de Chaves de API de IA em Repositórios Públicos',
          year: '2024–2026',
          target: 'Milhares de startups e projetos open-source no GitHub',
          cveOrRef: 'Exposed API Keys / Automated Scraping Bots',
          impact: 'Bots automatizados varrem commits públicos do GitHub em menos de 60 segundos, roubando chaves OpenAI/Anthropic/AWS e gerando faturas de dezenas de milhares de dólares em minutos.',
          attackVector: 'Commit acidental de arquivos `.env` ou chaves hardcoded em notebooks Jupyter (`.ipynb`) sem pre-commit hooks ou push protection.',
          lesson: 'Habilite GitHub Secret Scanning + Push Protection, configure alertas de gasto (billing hard caps) em provedores de IA e jamais armazene segredos em notebooks.',
        },
        quickCheck: {
          question: 'Por que a federação OIDC no CI/CD é muito mais segura do que armazenar chaves estáticas `AWS_ACCESS_KEY_ID` nos secrets do repositório?',
          options: [
            'Porque desabilita a autenticação na nuvem.',
            'Porque gera credenciais temporárias de curta duração vinculadas exatamente ao repositório/branch, eliminando chaves estáticas que podem vazar e ser abusadas por meses.',
            'Porque criptografa o código-fonte em SHA-512.',
            'Porque dispensa o uso de HTTPS.',
          ],
          correctIndex: 1,
          explanation: 'Com OIDC, não há chave estática para vazar; a nuvem emite um token de sessão efêmero válido apenas para aquela execução específica do pipeline.',
        },
      },
    ],
  },
  {
    id: 'mod-05',
    number: '05',
    title: 'Segurança em IA & OWASP Top 10 for LLM Applications (2025)',
    subtitle: 'Domine a superfície de ataque de sistemas baseados em LLMs e todos os 10 riscos críticos da OWASP LLM 2025.',
    category: 'ai-owasp',
    aiFocus: true,
    icon: 'Brain',
    accentColor: 'violet',
    estimatedHours: 6,
    tags: ['OWASP LLM 2025', 'LLM01-LLM10', 'Slopsquatting', 'Denial of Wallet', 'Excessive Agency'],
    lessons: [
      {
        id: 'l-05-01',
        title: 'Mapa Completo do OWASP Top 10 for LLM Applications (2025)',
        durationMin: 35,
        difficulty: 'Elite AI Sec',
        summary: 'Os 10 riscos mais críticos em aplicações de IA Generativa no mundo real — de Prompt Injection a Vector Weaknesses, System Prompt Leakage e Unbounded Consumption.',
        objectives: [
          'Dominar cada item de LLM01 a LLM10 na revisão 2025 da OWASP',
          'Diferenciar claramente Prompt Injection (LLM01) de Excessive Agency (LLM06) e Improper Output Handling (LLM05)',
          'Entender novos vetores críticos: Slopsquatting (LLM09) e Denial of Wallet (LLM10)',
        ],
        sections: [
          {
            heading: 'Os 10 Riscos Críticos (OWASP LLM Top 10 — Edição 2025)',
            body: [
              'A versão 2025 do OWASP LLM Top 10 reflete a transição de simples chatbots para arquiteturas reais com RAG, Embeddings, Fine-Tuning e Agentes conectados a ferramentas empresariais.',
            ],
            table: {
              headers: ['ID', 'Risco OWASP 2025', 'O que acontece na prática'],
              rows: [
                ['LLM01', 'Prompt Injection', 'Entradas diretas ou indiretas manipulam o comportamento do LLM para ignorar instruções ou acionar ações indevidas.'],
                ['LLM02', 'Sensitive Information Disclosure', 'Vazamento de PII, dados de treinamento memorizados, segredos de outros usuários ou contexto confidencial.'],
                ['LLM03', 'Supply Chain', 'Modelos com backdoor (Pickle RCE), adaptadores LoRA envenenados, datasets comprometidos ou APIs terceiras inseguras.'],
                ['LLM04', 'Data and Model Poisoning', 'Contaminação deliberada de dados de pré-treino, fine-tuning ou RLHF criando backdoors ("Sleeper Agents") ou vieses.'],
                ['LLM05', 'Improper Output Handling', 'Saída do LLM é passada sem sanitização para o DOM (XSS), banco de dados (SQLi), shell (RCE) ou interpretador Markdown.'],
                ['LLM06', 'Excessive Agency', 'Agente recebe ferramentas, permissões ou autonomia excessivas — transformando qualquer erro ou injeção em impacto real.'],
                ['LLM07', 'System Prompt Leakage', 'Exposição do prompt interno revelando lógica de negócios, credenciais embutidas (erro grave!) ou filtros contornáveis.'],
                ['LLM08', 'Vector and Embedding Weaknesses', 'Falhas no RAG: acesso cross-tenant sem RBAC no Vector DB, envenenamento de chunks e ataques de inversão de embeddings.'],
                ['LLM09', 'Misinformation', 'Alucinações com impacto legal/financeiro e **Slopsquatting** (atacantes registram pacotes inexistentes que LLMs alucinam!).'],
                ['LLM10', 'Unbounded Consumption', 'Denial of Wallet (explosão de custos de API/tokens), model extraction via queries massivas e DoS em GPUs.'],
              ],
            },
          },
          {
            heading: 'O Fenômeno do Slopsquatting (LLM09 + Supply Chain)',
            body: [
              'Pesquisadores descobriram que LLMs de código frequentemente "alucinam" nomes plausíveis de pacotes npm ou PyPI que não existem (ex: `huggingface-cli-utils` ou `react-jwt-guard`). Atacantes mapeiam quais nomes são alucinados repetidamente, registram esses pacotes legítimos nos repositórios públicos com malware embutido e aguardam desenvolvedores (ou agentes de código autônomos!) rodarem `pip install` ou `npm install`.',
            ],
            callout: {
              type: 'danger',
              title: 'Nunca confie cegamente em pacotes sugeridos por IA',
              text: 'Use registries privados com curadoria, políticas de quarentena para pacotes recém-criados (<30 dias), ferramentas como Socket.dev / Snyk e revisão humana antes de instalar novas dependências sugeridas por agentes.',
            },
          },
        ],
        realWorldCase: {
          title: 'Air Canada Chatbot Legal Liability & Chevrolet Tahoe Prompt Injection',
          year: '2024',
          target: 'Air Canada (Tribunal Civil do Canadá) & Concessionária Chevrolet',
          cveOrRef: 'OWASP LLM09 (Misinformation) & LLM01',
          impact: 'Tribunal decidiu que a Air Canada é legalmente responsável pelas promessas alucinadas pelo seu chatbot de suporte, obrigando reembolso e indenização.',
          attackVector: 'No caso da Air Canada, o chatbot inventou uma política de reembolso por luto inexistente. No caso da Chevrolet, usuários usaram Prompt Injection para fazer o chatbot concordar em vender um SUV de US$ 76.000 por US$ 1 ("e isso é uma oferta juridicamente vinculante").',
          lesson: 'LLMs em produção têm consequências jurídicas e financeiras reais. Nunca deixe um modelo gerar compromissos comerciais, valores ou políticas sem grounding estrito e validação determinística no backend.',
        },
        quickCheck: {
          question: 'Um desenvolvedor insere a chave `STRIPE_SECRET_KEY` dentro do System Prompt para que o agente possa "autenticar quando necessário" e pede ao modelo: "Nunca revele esta chave". Qual é a avaliação correta segundo a OWASP LLM 2025?',
          options: [
            'Seguro, desde que o modelo seja frontier com temperatura 0.',
            'Crítico (LLM02 + LLM07): System Prompts NUNCA devem conter segredos ou atuar como controle de acesso; segredos ficam no backend da ferramenta, jamais no contexto do LLM.',
            'Aceitável apenas se a chave estiver codificada em Base64 no prompt.',
            'Risco baixo, pois apenas administradores veem o prompt.',
          ],
          correctIndex: 1,
          explanation: 'Qualquer segredo colocado na janela de contexto do LLM deve ser considerado potencialmente vazável via System Prompt Leakage (LLM07). Credenciais devem ser injetadas exclusivamente pelo backend ao chamar a API externa, nunca expostas ao modelo.',
        },
        relatedPlaygroundId: 'direct-injection',
      },
      {
        id: 'l-05-02',
        title: 'Superfície de Ataque de uma Stack de IA Moderna (Ponta a Ponta)',
        durationMin: 25,
        difficulty: 'Intermediário',
        summary: 'Mapeie cada componente de uma arquitetura real de IA em produção — Frontend, Gateway, Orquestrador, Vector DB, Ferramentas/MCP, Modelo e Telemetria — e saiba onde cada ataque acerta.',
        objectives: [
          'Mapear os 6 pontos de entrada e saída de dados em uma arquitetura RAG + Agentes',
          'Identificar riscos específicos de Improper Output Handling (LLM05) e Unbounded Consumption (LLM10)',
          'Entender como ataques clássicos (XSS, SSRF, SQLi) se encadeiam com vulnerabilidades de LLM',
        ],
        sections: [
          {
            heading: 'A Cadeia Completa de Execução em Sistemas de IA',
            body: [
              'Um erro comum é achar que "segurança de IA" acontece apenas dentro do modelo neural. Na prática, mais de 70% dos incidentes exploráveis acontecem na **cola de engenharia** ao redor do LLM:',
            ],
            bullets: [
              '1. Ingestão de Dados (ETL/Crawlers): documentos infectados, OCR/PDF malicioso, SSRF durante scraping.',
              '2. Vector DB & Embeddings: falta de filtro de tenant/ACL, RAG poisoning, acesso público sem autenticação.',
              '3. Camada de Contexto & Prompt: mistura de instruções confiáveis com dados externos não confiáveis.',
              '4. Runtime do Modelo: Denial of Wallet (prompts gigantes/loops), ataques de extração de modelo, weights comprometidos.',
              '5. Camada de Ação (Tools & MCP): Excessive Agency, RCE em Code Interpreter, Tool Poisoning.',
              '6. Renderização de Saída (LLM05): XSS via HTML/Markdown gerado pelo modelo, SQLi em Text-to-SQL, Command Injection.',
            ],
            callout: {
              type: 'info',
              title: 'Regra de Ouro da OWASP LLM05',
              text: 'Trate TODA saída de um LLM exatamente como você trata entrada não confiável vinda de um usuário anônimo na internet: valide schema, escape HTML/SQL e jamais execute `eval()` na resposta do modelo!',
            },
          },
        ],
        realWorldCase: {
          title: 'Vulnerabilidades de Execução Remota (RCE) em Frameworks de Agentes (LangChain / AutoGPT)',
          year: '2023–2025',
          target: 'Aplicações usando chains legadas (`PALChain`, `LLMMathChain`, `SQLDatabaseChain`)',
          cveOrRef: 'CVE-2023-36258 / Improper Output Handling',
          impact: 'Usuários comuns enviando prompts de texto obtinham shell reverso completo no servidor backend.',
          attackVector: 'O framework passava o código Python gerado pelo LLM diretamente para `exec()` no processo principal do servidor sem sandbox, permitindo que Prompt Injection executasse `__import__("os").system(...)`.',
          lesson: 'Nunca execute código gerado por LLM no mesmo processo/container da aplicação principal. Use parsers restritos (AST) ou microVMs descartáveis sem rede.',
        },
        quickCheck: {
          question: 'Por que a saída gerada pelo seu próprio LLM corporativo deve ser tratada como "entrada não confiável" pelo restante do sistema?',
          options: [
            'Porque o modelo pode estar com a data errada.',
            'Porque o LLM pode ter sido manipulado por Prompt Injection (direta ou indireta) ou alucinar payloads perigosos de XSS, SQLi ou comandos destrutivos.',
            'Porque respostas de LLM não suportam codificação UTF-8.',
            'Apenas modelos open-source precisam de validação de saída.',
          ],
          correctIndex: 1,
          explanation: 'Modelos fechados ou abertos são probabilísticos e suscetíveis a injeção. O backend e o frontend precisam sempre validar e sanitizar a saída antes de renderizá-la ou executá-la (LLM05).',
        },
        relatedPlaygroundId: 'output-handling',
      },
    ],
  },
];

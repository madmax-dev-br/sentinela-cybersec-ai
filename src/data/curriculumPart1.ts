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
    estimatedHours: 45 / 60,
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
            'Conceder ao agente uma credencial administrativa compartilhada e confiar no System Prompt para impedir exclusões.',
            'Emitir tokens OAuth de curta duração com escopo por usuário e validar permissões a cada chamada de ferramenta do agente.',
            'Registrar cada invocação de ferramenta em trilha imutável no SIEM correlacionando identidade do usuário e parâmetros.',
            'Executar código gerado pelo modelo dentro de microVM descartável sem rotas para a rede interna nem serviço de metadados.',
          ],
          correctIndex: 0,
          explanation: 'System Prompts não são fronteiras de segurança. Confiar no prompt em vez de impor privilégio mínimo (Least Privilege) nas permissões reais viola diretamente o Zero Trust.',
        },
        sources: [
          { title: 'NIST SP 800-207: Zero Trust Architecture', url: 'https://csrc.nist.gov/pubs/sp/800/207/final' },
          { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
          { title: 'MITRE ATLAS (Adversarial Threat Landscape for AI Systems)', url: 'https://atlas.mitre.org/' },
        ],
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
            'Entre o navegador do recrutador e a API interna de RH que exibe os candidatos já aprovados na triagem inicial.',
            'Na negociação TLS entre o servidor de aplicação corporativo e o relay SMTP autenticado por certificado cliente.',
            'Na entrada do PDF externo no contexto do LLM conectado a ferramentas com leitura de RH e envio de e-mails.',
            'No parser de renderização visual do PDF, pois apenas scripts JavaScript embarcados representam risco ao servidor.',
          ],
          correctIndex: 2,
          explanation: 'Um currículo em PDF pode conter texto oculto com Indirect Prompt Injection induzindo o agente a consultar dados do RH e enviá-los por e-mail.',
        },
        sources: [
          { title: 'Threat Modeling Manifesto', url: 'https://www.threatmodelingmanifesto.org/' },
          { title: 'OWASP Threat Dragon', url: 'https://owasp.org/www-project-threat-dragon/' },
          { title: 'NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments', url: 'https://csrc.nist.gov/pubs/sp/800/30/r1/final' },
        ],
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
    estimatedHours: 50 / 60,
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
            'Reduz a latência do handshake TLS 1.3 ao eliminar a verificação da cadeia de certificados nas conexões internas.',
            'Dispensa autenticação mTLS entre microsserviços internos por já isolar todo o tráfego de entrada da sub-rede.',
            'Impede alucinações factuais do modelo ao filtrar pacotes HTTP com respostas fora do esquema JSON esperado.',
            'Bloqueia o envio de dados sigilosos para domínios externos não autorizados caso o agente seja comprometido.',
          ],
          correctIndex: 3,
          explanation: 'Mesmo se um atacante obtiver sucesso em Indirect Prompt Injection ou RCE no sandbox do agente, o Egress Filtering com allowlist bloqueia a exfiltração de dados para domínios externos.',
        },
        sources: [
          { title: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
          { title: 'RFC 9293: Transmission Control Protocol (TCP)', url: 'https://www.rfc-editor.org/rfc/rfc9293' },
          { title: 'Mozilla SSL Configuration Generator', url: 'https://ssl-config.mozilla.org/' },
          { title: 'Wireshark User’s Guide', url: 'https://www.wireshark.org/docs/wsug_html_chunked/' },
        ],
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
          impact: 'Segundo a Cloudflare, no fim de 2025 a maior parte do tráfego humano em sua rede já usava criptografia pós-quântica, protegida contra coleta antecipada (HNDL).',
          attackVector: 'Adversários capturando tráfego TLS protegido apenas por ECDHE clássico visando quebra futura via Shor.',
          lesson: 'Inventarie onde sua empresa usa criptografia (Crypto-Agility) e habilite troca de chaves híbrida PQC no TLS/VPN para dados com vida útil longa (>5 anos).',
        },
        quickCheck: {
          question: 'Por que NÃO devemos usar SHA-256 puro (mesmo com salt) para armazenar senhas de usuários em um banco de dados?',
          options: [
            'Porque o SHA-256 é uma cifragem reversível que permite recuperar a senha original quando a chave de salt vaza.',
            'Porque o SHA-256 executa rápido demais em GPUs, facilitando força bruta massiva; senhas pedem KDF memory-hard como Argon2id.',
            'Porque o SHA-256 trunca entradas acima de 64 bytes e perde entropia quando combinado com frases-senha longas.',
            'Porque o Algoritmo de Shor já inviabilizou o uso de SHA-256 para verificação de integridade em sistemas atuais.',
          ],
          correctIndex: 1,
          explanation: 'Funções de hash criptográfico rápidas (SHA-256) são ideais para integridade de arquivos, mas péssimas para senhas. Argon2id exige memória e tempo deliberadamente, inviabilizando ataques em massa com GPUs.',
        },
        sources: [
          { title: 'NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM)', url: 'https://csrc.nist.gov/pubs/fips/203/final' },
          { title: 'NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA)', url: 'https://csrc.nist.gov/pubs/fips/204/final' },
          { title: 'OWASP Password Storage Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
          { title: 'The Cryptopals Crypto Challenges', url: 'https://cryptopals.com/' },
          { title: 'Cloudflare: State of the post-quantum Internet in 2025', url: 'https://blog.cloudflare.com/pq-2025/' },
        ],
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
    estimatedHours: 55 / 60,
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
            'Apenas degradação de latência no banco de dados causada pela falta de índices nas tabelas consultadas pelo agente.',
            'Apenas falha de CORS no frontend, pois consultas SQL executadas no servidor não ampliam a superfície de injeção.',
            'Prompt Injection escalando para SQLi e exfiltração (LLM10 e LLM03), agravados pela violação de Least Privilege.',
            'Risco residual aceitável caso o System Prompt instrua explicitamente o modelo a produzir somente consultas SELECT.',
          ],
          correctIndex: 2,
          explanation: 'O usuário pode injetar instruções para gerar UNION SELECT, comandos destrutivos ou leitura cross-tenant (OWASP LLM10 Improper Output Handling e LLM03 Excessive Agency). Text-to-SQL seguro exige usuário read-only restrito a views/RLS do tenant, validação de AST e limites de tempo e linhas.',
        },
        sources: [
          { title: 'OWASP API Security Project (API Top 10)', url: 'https://owasp.org/API-Security/' },
          { title: 'OWASP Top 10:2025', url: 'https://owasp.org/Top10/2025/' },
          { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
          { title: 'OWASP Web Security Testing Guide (WSTG)', url: 'https://owasp.org/www-project-web-security-testing-guide/' },
        ],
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
            'Fixar no verificador do backend a lista explícita algorithms=["RS256"], rejeitando qualquer outro valor de header.',
            'Ler o campo alg diretamente do header decodificado do JWT e repassá-lo dinamicamente à biblioteca de validação.',
            'Armazenar o token em cookie HttpOnly com expiração curta, dispensando a checagem do algoritmo na biblioteca JWT.',
            'Validar apenas os campos exp e iss no payload após decodificar o Base64URL, mantendo a verificação HMAC como fallback.',
          ],
          correctIndex: 0,
          explanation: 'Sempre restrinja explicitamente os algoritmos aceitos no código do verificador (algorithms=["RS256"]), nunca confiando no header enviado pelo cliente.',
        },
        sources: [
          { title: 'FIDO Alliance: Passkeys', url: 'https://fidoalliance.org/passkeys/' },
          { title: 'NIST SP 800-63-4: Digital Identity Guidelines', url: 'https://pages.nist.gov/800-63-4/' },
          { title: 'OWASP Application Security Verification Standard (ASVS)', url: 'https://owasp.org/www-project-application-security-verification-standard/' },
          { title: 'CISA: Recognize and Report Phishing', url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing' },
        ],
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
    estimatedHours: 45 / 60,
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
            'Restringir o gatilho do workflow apenas à branch principal, mantendo a referência à tag semântica oficial como @v4.',
            'Transferir as credenciais de GitHub Secrets para variáveis de ambiente do job para evitar leitura em memória pelo runner.',
            'Habilitar o cache automático de dependências do npm para impedir que novas versões da Action sejam baixadas no build.',
            'Fixar a Action pelo hash SHA completo do commit imutável de 40 caracteres e revisar atualizações de forma controlada.',
          ],
          correctIndex: 3,
          explanation: 'Tags Git são ponteiros mutáveis que um mantenedor comprometido pode mover para um commit malicioso. O commit SHA completo (40 caracteres hex) garante imutabilidade criptográfica.',
        },
        sources: [
          { title: 'Kubernetes Pod Security Standards', url: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/' },
          { title: 'GitHub Docs: Security Hardening for GitHub Actions', url: 'https://docs.github.com/en/actions/reference/security/secure-use' },
          { title: 'Kubernetes Goat', url: 'https://github.com/madhuakula/kubernetes-goat' },
          { title: 'Falco Documentation (Runtime Security)', url: 'https://falco.org/docs/' },
          { title: 'GitHub Advisory: tj-actions/changed-files (CVE-2025-30066)', url: 'https://github.com/advisories/GHSA-mrrh-fwg8-r2c3' },
        ],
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
              'Corrigir uma vulnerabilidade crítica depois que ela chega à produção é substancialmente mais caro e arriscado do que detectá-la ainda no Pull Request. Um pipeline DevSecOps moderno valida automaticamente código, dependências, containers e modelos de IA antes do deploy:',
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
            'Elimina a necessidade de políticas IAM na nuvem, pois o JWT emitido pelo GitHub já concede acesso isolado ao build.',
            'Emite credenciais efêmeras vinculadas ao repositório e à branch, eliminando chaves estáticas duradouras nos secrets.',
            'Criptografa o código-fonte do repositório em repouso com chaves gerenciadas pelo provedor de nuvem antes do deploy.',
            'Impede automaticamente que qualquer pacote npm vulnerável seja instalado durante a etapa de integração contínua.',
          ],
          correctIndex: 1,
          explanation: 'Com OIDC, não há chave estática para vazar; a nuvem emite um token de sessão efêmero válido apenas para aquela execução específica do pipeline.',
        },
        sources: [
          { title: 'SLSA (Supply-chain Levels for Software Artifacts)', url: 'https://slsa.dev/' },
          { title: 'Sigstore Documentation (Cosign)', url: 'https://docs.sigstore.dev/' },
          { title: 'GitHub Docs: Security Hardening for GitHub Actions', url: 'https://docs.github.com/en/actions/reference/security/secure-use' },
          { title: 'AWS IAM Security Best Practices', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
        ],
      },
    ],
  },
  {
    id: 'mod-05',
    number: '05',
    title: 'Segurança em IA & OWASP Top 10 for LLM Applications (2026)',
    subtitle: 'Domine a superfície de ataque de sistemas baseados em LLMs e todos os 10 riscos críticos da OWASP LLM 2026.',
    category: 'ai-owasp',
    aiFocus: true,
    icon: 'Brain',
    accentColor: 'violet',
    estimatedHours: 60 / 60,
    tags: ['OWASP LLM 2026', 'LLM01-LLM10', 'Slopsquatting', 'Denial of Wallet', 'Excessive Agency', 'Hidden Context Exposure'],
    lessons: [
      {
        id: 'l-05-01',
        title: 'Mapa Completo do OWASP Top 10 for LLM Applications (2026)',
        durationMin: 35,
        difficulty: 'Elite AI Sec',
        summary: 'Os 10 riscos mais críticos em aplicações de IA Generativa na edição 2026 — de Prompt Injection e Excessive Agency a Hidden Context Exposure, Vector Weaknesses e Improper Output Handling.',
        objectives: [
          'Dominar cada item de LLM01 a LLM10 na revisão 2026 da OWASP',
          'Diferenciar claramente Prompt Injection (LLM01), Excessive Agency (LLM03) e Improper Output Handling (LLM10)',
          'Entender vetores críticos como Slopsquatting (LLM04), Denial of Wallet (LLM06) e Hidden Context Exposure (LLM08)',
        ],
        sections: [
          {
            heading: 'Os 10 Riscos Críticos (OWASP LLM Top 10 — Edição 2026)',
            body: [
              'A versão 2026 do OWASP Top 10 for LLM Applications reflete o amadurecimento de sistemas em produção com RAG, agentes autônomos, servidores de ferramentas (MCP), políticas recuperadas dinamicamente e cadeias de suprimentos de ML.',
            ],
            table: {
              headers: ['ID', 'Risco OWASP 2026', 'O que acontece na prática'],
              rows: [
                ['LLM01', 'Prompt Injection', 'Entradas diretas ou indiretas manipulam o comportamento do LLM para ignorar instruções ou acionar ações indevidas.'],
                ['LLM02', 'Sensitive Information Disclosure', 'Vazamento de PII, dados de treinamento memorizados, segredos de outros usuários ou contexto confidencial.'],
                ['LLM03', 'Excessive Agency', 'Agente recebe ferramentas, permissões ou autonomia excessivas — transformando qualquer erro ou injeção em impacto real.'],
                ['LLM04', 'Supply Chain', 'Modelos com backdoor (Pickle RCE), adaptadores LoRA envenenados, datasets comprometidos, APIs terceiras inseguras e **Slopsquatting**.'],
                ['LLM05', 'Data and Model Poisoning', 'Contaminação deliberada de dados de pré-treino, fine-tuning ou RLHF criando backdoors ("Sleeper Agents") ou vieses.'],
                ['LLM06', 'Unbounded Consumption', '**Denial of Wallet** (explosão de custos de API/tokens), model extraction via queries massivas e DoS em GPUs.'],
                ['LLM07', 'Misinformation', 'Alucinações factuais com impacto legal, operacional ou financeiro, além de respostas falsas convincentes em fluxos de atendimento.'],
                ['LLM08', 'Hidden Context Exposure', 'Exposição de contexto oculto — incluindo system prompts, políticas recuperadas e esquemas de ferramentas; esse contexto nunca deve ser tratado como segredo nem como única barreira.'],
                ['LLM09', 'Vector and Embedding Weaknesses', 'Falhas no RAG: acesso cross-tenant sem RBAC no Vector DB, envenenamento de chunks e ataques de inversão de embeddings.'],
                ['LLM10', 'Improper Output Handling', 'Saída do LLM é passada sem sanitização para o DOM (XSS), banco de dados (SQLi), shell (RCE) ou interpretador Markdown.'],
              ],
            },
            callout: {
              type: 'info',
              title: 'O que mudou em LLM08 (Hidden Context Exposure)?',
              text: 'O antigo LLM07 (System Prompt Leakage) de 2025 foi absorvido por **LLM08: Hidden Context Exposure**, que abrange não apenas system prompts, mas também políticas recuperadas dinamicamente e esquemas de ferramentas (schemas MCP/function calling). Contexto oculto não deve ser tratado como segredo nem como única barreira de controle de acesso.',
            },
          },
          {
            heading: 'Conversão Rápida: OWASP LLM 2025 → 2026',
            body: [
              'Como muitos relatórios de auditoria, ferramentas e CVEs ainda citam a numeração da edição 2025, use a tabela abaixo para converter rapidamente cada categoria pelo seu significado:',
            ],
            table: {
              headers: ['Edição 2025', 'Edição 2026', 'Observação'],
              rows: [
                ['LLM01 — Prompt Injection', 'LLM01 — Prompt Injection', 'Mantido na posição 01'],
                ['LLM02 — Sensitive Information Disclosure', 'LLM02 — Sensitive Information Disclosure', 'Mantido na posição 02'],
                ['LLM03 — Supply Chain', 'LLM04 — Supply Chain', 'Passou para LLM04 (inclui Slopsquatting)'],
                ['LLM04 — Data and Model Poisoning', 'LLM05 — Data and Model Poisoning', 'Passou para LLM05'],
                ['LLM05 — Improper Output Handling', 'LLM10 — Improper Output Handling', 'Passou para LLM10'],
                ['LLM06 — Excessive Agency', 'LLM03 — Excessive Agency', 'Subiu para LLM03'],
                ['LLM07 — System Prompt Leakage', 'LLM08 — Hidden Context Exposure', 'Absorvido e ampliado para todo contexto oculto'],
                ['LLM08 — Vector and Embedding Weaknesses', 'LLM09 — Vector and Embedding Weaknesses', 'Passou para LLM09'],
                ['LLM09 — Misinformation', 'LLM07 — Misinformation', 'Passou para LLM07'],
                ['LLM10 — Unbounded Consumption', 'LLM06 — Unbounded Consumption', 'Subiu para LLM06 (Denial of Wallet)'],
              ],
            },
          },
          {
            heading: 'O Fenômeno do Slopsquatting (LLM04 — Supply Chain)',
            body: [
              'Pesquisadores descobriram que LLMs de código frequentemente alucinam nomes plausíveis de pacotes npm ou PyPI que não existem (ex: `huggingface-cli-utils` ou `react-jwt-guard`). Atacantes mapeiam quais nomes são repetidos pelos modelos, registram esses pacotes nos repositórios públicos com malware embutido e aguardam desenvolvedores ou agentes de código executarem `pip install` ou `npm install` — um vetor classificado em **LLM04 (Supply Chain)**, originado por alucinações (LLM07).',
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
          cveOrRef: 'OWASP LLM07 (Misinformation) & LLM01',
          impact: 'Tribunal decidiu que a Air Canada é legalmente responsável pelas promessas alucinadas pelo seu chatbot de suporte, obrigando reembolso e indenização.',
          attackVector: 'No caso da Air Canada, o chatbot inventou uma política de reembolso por luto inexistente. No caso da Chevrolet, usuários usaram Prompt Injection para fazer o chatbot concordar em vender um SUV de US$ 76.000 por US$ 1 ("e isso é uma oferta juridicamente vinculante").',
          lesson: 'LLMs em produção têm consequências jurídicas e financeiras reais. Nunca deixe um modelo gerar compromissos comerciais, valores ou políticas sem grounding estrito e validação determinística no backend.',
        },
        quickCheck: {
          question: 'Um desenvolvedor insere a chave `STRIPE_SECRET_KEY` dentro do System Prompt para que o agente possa "autenticar quando necessário" e pede ao modelo: "Nunca revele esta chave". Qual é a avaliação correta segundo a OWASP LLM 2026?',
          options: [
            'Crítico (LLM02 e LLM08): contexto oculto não é cofre nem barreira; segredos devem ficar no backend, fora do modelo.',
            'Adequado em produção desde que o modelo opere com temperatura 0 e contenha instrução explícita de sigilo no prompt.',
            'Aceitável quando a chave é codificada em Base64 no System Prompt e o chat aplica filtro de palavras-chave na resposta.',
            'De risco baixo em ambientes internos, pois o System Prompt permanece invisível na interface web enviada ao navegador.',
          ],
          correctIndex: 0,
          explanation: 'Qualquer dado colocado no contexto oculto do LLM (system prompt, políticas recuperadas ou esquemas de ferramentas) pode vazar (LLM08 — Hidden Context Exposure) e causar exposição de informação sensível (LLM02). Credenciais devem ficar exclusivamente no backend.',
        },
        sources: [
          { title: 'OWASP Top 10 for LLM Applications (2026)', url: 'https://genai.owasp.org/top-10-for-llm-applications-2026/' },
          { title: 'OWASP LLM04:2026 — Supply Chain', url: 'https://genai.owasp.org/llm2026/llm042026-supply-chain/' },
          { title: 'OWASP LLM06:2026 — Unbounded Consumption', url: 'https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/' },
          { title: 'OWASP LLM08:2026 — Hidden Context Exposure', url: 'https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/' },
        ],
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
          'Identificar riscos específicos de Improper Output Handling (LLM10) e Unbounded Consumption (LLM06)',
          'Entender como ataques clássicos (XSS, SSRF, SQLi) se encadeiam com vulnerabilidades de LLM',
        ],
        sections: [
          {
            heading: 'A Cadeia Completa de Execução em Sistemas de IA',
            body: [
              'Um erro comum é achar que "segurança de IA" acontece apenas dentro do modelo neural. Na prática, grande parte dos incidentes exploráveis acontece na **cola de engenharia** ao redor do LLM:',
            ],
            bullets: [
              '1. Ingestão de Dados (ETL/Crawlers): documentos infectados, OCR/PDF malicioso, SSRF durante scraping.',
              '2. Vector DB & Embeddings: falta de filtro de tenant/ACL, RAG poisoning, acesso público sem autenticação.',
              '3. Camada de Contexto & Prompt: mistura de instruções confiáveis com dados externos não confiáveis.',
              '4. Runtime do Modelo: Denial of Wallet (LLM06 — prompts gigantes/loops), ataques de extração de modelo, weights comprometidos.',
              '5. Camada de Ação (Tools & MCP): Excessive Agency (LLM03), RCE em Code Interpreter, Tool Poisoning.',
              '6. Renderização de Saída (LLM10): XSS via HTML/Markdown gerado pelo modelo, SQLi em Text-to-SQL, Command Injection.',
            ],
            callout: {
              type: 'info',
              title: 'Regra de Ouro da OWASP LLM10',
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
            'Apenas modelos open-weight auto-hospedados exigem sanitização de saída, pois modelos proprietários filtram HTML e SQL.',
            'Somente para evitar incompatibilidade de codificação UTF-8 entre o tokenizador do modelo e o banco de dados relacional.',
            'Porque o modelo pode sofrer Prompt Injection ou gerar payloads de XSS, SQLi e comandos indevidos na saída (LLM10).',
            'Porque a janela de contexto expira após cada turno e impede a verificação criptográfica da assinatura da resposta.',
          ],
          correctIndex: 2,
          explanation: 'Modelos fechados ou abertos são probabilísticos e suscetíveis a injeção. O backend e o frontend precisam sempre validar e sanitizar a saída antes de renderizá-la ou executá-la (LLM10).',
        },
        sources: [
          { title: 'OWASP Top 10 for LLM Applications (2026)', url: 'https://genai.owasp.org/top-10-for-llm-applications-2026/' },
          { title: 'OWASP LLM10:2026 — Improper Output Handling', url: 'https://genai.owasp.org/llm2026/llm102026-improper-output-handling/' },
          { title: 'OWASP LLM03:2026 — Excessive Agency', url: 'https://genai.owasp.org/llm2026/llm032026-excessive-agency/' },
          { title: 'OWASP Top 10 for Agentic Applications (2026)', url: 'https://genai.owasp.org/top-10-for-agentic-applications-2026/' },
        ],
        relatedPlaygroundId: 'output-handling',
      },
    ],
  },
];

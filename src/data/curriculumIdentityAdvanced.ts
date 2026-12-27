import { Lesson } from '../types/course';

export const identityLessonsAdvanced: Lesson[] = [
  {
    id: 'l-11-04',
    title: 'Active Directory: Kerberos, Permissões e Caminhos de Ataque',
    durationMin: 40,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Como o Active Directory decide quem entra em cada servidor e por que uma conta comum pode estar a três passos de controlar a empresa inteira.',
    objectives: [
      'Explicar o caminho de um tíquete Kerberos, do login ao servidor de arquivos',
      'Reconhecer Kerberoasting, AS-REP Roasting, Pass the Hash e DCSync pelos vestígios que deixam',
      'Ler o domínio como um grafo e escolher qual ligação cortar primeiro',
    ],
    sections: [
      {
        heading: 'Três passos do estagiário ao domínio',
        body: [
          'Ana trabalha no suporte. Ela redefine senhas, instala impressoras e não administra servidor nenhum. Há dois anos, alguém deu ao grupo do suporte o direito de redefinir também a senha de `svc-deploy`, uma conta de serviço, para resolver um chamado de sexta-feira.',
          'Um ano antes, outra pessoa tinha permitido que `svc-deploy` alterasse as permissões da raiz do domínio, para um projeto que já acabou. Cada decisão parecia pequena. Juntas, elas significam que **qualquer pessoa do suporte pode se tornar administradora de tudo**.',
          'Nenhum relatório de "quem é administrador" mostra Ana. Para encontrá-la, é preciso perguntar outra coisa: quem consegue **chegar** a administrador? Esta aula ensina a fazer essa pergunta.',
        ],
      },
      {
        heading: 'O mínimo para se orientar',
        body: [
          'O Active Directory (AD) é o diretório que guarda contas, grupos, computadores e políticas da maioria das empresas que usam Windows. Quem controla o AD controla o login de todos eles.',
        ],
        bullets: [
          '**Domínio**: conjunto de contas e máquinas sob a mesma administração. Vários domínios formam uma **floresta**, que é a fronteira real de segurança: um domínio comprometido põe os vizinhos em risco.',
          '**Controlador de domínio (DC)**: servidor que guarda o diretório e os segredos de todas as contas e responde aos logins.',
          '**GPO**: política aplicada a máquinas e usuários. Quem edita uma GPO executa comandos em todas as máquinas que a recebem.',
          '**ACL**: lista de permissões em cada objeto do diretório. É nela que se escondem atalhos como o de Ana.',
          '**SPN**: nome que liga um serviço à conta que o executa, para que o Kerberos saiba com qual segredo cifrar o tíquete.',
        ],
      },
      {
        heading: 'Kerberos em seis mensagens',
        body: [
          'No Kerberos, a senha não viaja pela rede. A pessoa prova uma vez ao DC que conhece o segredo, recebe um tíquete geral (TGT) e o troca por tíquetes específicos para cada serviço.',
        ],
        diagram: {
          title: 'acesso a um servidor de arquivos',
          actors: ['Computador', 'Controlador de domínio', 'Servidor'],
          steps: [
            { from: 0, to: 1, label: 'AS-REQ: sou Ana (hora cifrada com o segredo dela)' },
            { from: 1, to: 0, label: 'AS-REP: TGT, cifrado com o segredo de krbtgt' },
            { from: 0, to: 1, label: 'TGS-REQ: quero falar com o servidor' },
            { from: 1, to: 0, label: 'TGS-REP: tíquete cifrado com o segredo do serviço', tone: 'attack' },
            { from: 0, to: 2, label: 'AP-REQ: apresento o tíquete' },
            { from: 2, to: 0, label: 'O servidor decide o que Ana pode fazer', tone: 'defense' },
          ],
          caption: 'O passo 4 explica o Kerberoasting: **qualquer** usuário pode pedir o tíquete, e parte dele está cifrada com o segredo da conta de serviço.',
        },
        callout: {
          type: 'info',
          title: 'A conta mais importante',
          text: 'Todo TGT é cifrado com o segredo da conta `krbtgt`. Quem o obtém fabrica tíquetes para qualquer pessoa, técnica chamada de **Golden Ticket**. Por isso, depois de um comprometimento do domínio, essa senha é trocada **duas vezes**: o AD ainda aceita a anterior.',
        },
      },
      {
        heading: 'Quatro ataques e seus vestígios',
        body: [
          'Estes ataques abusam do funcionamento normal do AD. Não há correção a instalar: a defesa está na configuração e na observação dos registros.',
        ],
        table: {
          headers: ['Ataque', 'O que o torna possível', 'Vestígio', 'Defesa principal'],
          rows: [
            ['Kerberoasting', 'Conta de serviço com SPN e senha fraca, quebrada fora da rede', 'Evento 4769, muitos SPNs pedidos por uma conta ou uso de RC4 (`0x17`)', 'gMSA ou senha aleatória de 25+ caracteres, só AES'],
            ['AS-REP Roasting', 'Conta com pré-autenticação desligada', 'Evento 4768 com tipo de pré-autenticação 0', 'Religar a pré-autenticação'],
            ['Pass the Hash', 'Hash NTLM na memória de uma máquina serve como senha', 'Login de rede NTLM fora do padrão da conta', 'LAPS, Credential Guard, administrador não entra em estação comum'],
            ['DCSync', 'Conta com direito de replicação pede os segredos ao DC', 'Pedido de replicação vindo de máquina que não é DC', 'Revisar quem tem direitos de replicação na raiz'],
          ],
        },
      },
      {
        heading: 'O domínio é um grafo',
        body: [
          'Defensores costumam pensar em listas: lista de administradores, lista de servidores. O atacante pensa em **caminhos**. Cada conta, grupo e computador é um ponto; cada permissão é uma seta que diz "quem está aqui pode controlar o que está ali".',
          'O BloodHound popularizou essa leitura. Um usuário comum consegue ler quase todo o diretório, então o mapa que o atacante desenha você também pode desenhar, antes dele. Algumas setas comuns:',
        ],
        bullets: [
          '`MemberOf`: pertence ao grupo e herda tudo o que ele pode, inclusive por grupos dentro de grupos.',
          '`ForceChangePassword`: redefine a senha da conta sem conhecer a atual.',
          '`AddMember`: inclui qualquer conta no grupo, inclusive a própria.',
          '`WriteDacl`: altera as permissões do objeto e, portanto, concede a si mesmo qualquer outra.',
          '`DCSync`: lê os segredos de todas as contas do domínio.',
        ],
        callout: {
          type: 'tip',
          title: 'Corte onde vários caminhos se encontram',
          text: 'Uma empresa pode ter milhares de caminhos. Procure a seta que aparece em mais deles: tirar **um** grupo aninhado de Domain Admins pode fechar centenas de caminhos de uma vez.',
        },
      },
      {
        heading: 'Camadas: quem administra o quê, e de onde',
        body: [
          'Senhas e hashes ficam nas máquinas em que alguém entra. Se um administrador do domínio entra em uma estação comum para instalar uma impressora, deixa ali a chave do reino. O modelo em camadas impede isso por regra, e não por disciplina.',
          'A Microsoft organiza o acesso em planos. No de **controle** ficam os DCs e o sistema de identidade. No de **gestão**, servidores e ferramentas de administração. No de **dados e trabalho**, os sistemas do dia a dia. Uma credencial do plano mais alto nunca é usada em uma máquina de plano mais baixo.',
          'Na prática: contas separadas para administrar, estações dedicadas para os DCs, bloqueio por GPO do login de administradores do domínio em estações, e LAPS para que cada máquina tenha uma senha de administrador local diferente.',
        ],
      },
      {
        heading: 'NTLM e RC4 estão de saída',
        body: [
          'O NTLM é o protocolo antigo que o Kerberos substituiu, mas que continua ativo por compatibilidade. A Microsoft o declarou obsoleto em 2024, e o NTLMv1 foi removido do Windows 11 24H2 e do Windows Server 2025. Comece auditando quem ainda usa, corrija essas aplicações e só então bloqueie.',
          'O RC4 no Kerberos segue o mesmo caminho. As atualizações de 2026 mudaram o padrão dos controladores para AES, com uma fase de auditoria antes. Contas de serviço antigas, cuja senha não muda há muitos anos, podem não ter chaves AES: trocar a senha as cria.',
        ],
      },
    ],
    workedExample: {
      title: 'do mapa à primeira correção',
      intro: 'Este é o resultado do mapa no laboratório desta aula, a partir da conta de Ana. Há quatro caminhos e tempo para uma mudança hoje. Qual?',
      steps: [
        {
          text: 'Leia o mapa. As linhas que começam em `QUALQUER USUÁRIO` não dependem da conta inicial.',
          code: `[1] QUALQUER USUÁRIO --ASREPRoast--> tiago.lima --MemberOf--> Infra --AddMember--> Sync Diretorio --DCSync--> CONTROLE DO DOMÍNIO
[2] QUALQUER USUÁRIO --Kerberoast--> svc-backup --MemberOf--> Operadores Backup --MemberOf--> Domain Admins --AdminDe--> CONTROLE DO DOMÍNIO
[3] ana.souza --MemberOf--> Suporte --ForceChangePassword--> svc-deploy --WriteDacl--> CONTROLE DO DOMÍNIO
[4] ana.souza --MemberOf--> Suporte --ForceChangePassword--> tiago.lima --MemberOf--> Infra --AddMember--> Sync Diretorio --DCSync--> CONTROLE DO DOMÍNIO`,
        },
        { text: 'Conte as setas repetidas. `Infra --AddMember--> Sync Diretorio` aparece em dois caminhos, o 1 e o 4. Nenhuma outra seta de controle fecha dois de uma vez.' },
        { text: 'Pergunte quem precisa dela. A equipe de infraestrutura não gerencia a sincronização no dia a dia; o grupo tem um único membro, que não muda. Remover a seta não interrompe nada.' },
        { text: 'Compare com a alternativa óbvia: religar a pré-autenticação de `tiago.lima` fecha o caminho 1, mas o 4 continua aberto, porque o suporte ainda pode redefinir a senha dele.' },
      ],
      conclusion: 'Hoje, remova `AddMember`: uma mudança, dois caminhos fechados. Amanhã, os caminhos 2 e 3. E religue a pré-autenticação mesmo assim, porque a senha de Tiago continua exposta a quebra.',
    },
    commonErrors: [
      {
        error: 'Colocar grupos operacionais dentro de Domain Admins',
        consequence: 'Todo membro, inclusive contas de serviço com senha antiga, vira administrador sem aparecer na lista direta do grupo.',
        detection: 'Expanda os grupos privilegiados de forma recursiva, com `Get-ADGroupMember -Recursive`, e justifique cada nome.',
      },
      {
        error: 'Trocar a senha de krbtgt uma vez só depois de um incidente',
        consequence: 'O AD aceita a senha anterior, e os tíquetes forjados com ela continuam válidos.',
        detection: 'Confira a data da última troca de `krbtgt` e o registro da segunda, feita após a replicação e a validade dos tíquetes.',
      },
      {
        error: 'Revisar só os membros dos grupos e ignorar as ACLs',
        consequence: 'Atalhos como `ForceChangePassword` e `WriteDacl` não aparecem em nenhuma lista de membros.',
        detection: 'Gere o grafo todo mês e compare com o anterior. Um caminho novo é um achado, mesmo sem incidente.',
      },
    ],
    lab: {
      id: '11B',
      title: 'Do estagiário ao domínio',
      minutes: 120,
      requirement: 'Docker e cerca de 250 MB de memória livre',
      path: 'labs/identidade/ad-caminhos',
      safety: 'o domínio roda em um container sem rede. Nunca execute coleta ou ataques em um domínio real sem autorização por escrito.',
      goal: 'Você recebe um domínio Active Directory (Samba 4) com permissões acumuladas. Mapeie os caminhos até o controle do domínio e feche todos, sem quebrar o trabalho legítimo.',
      steps: [
        {
          text: 'Suba o domínio e gere o mapa com a conta de Ana, que não tem privilégio nenhum.',
          code: `cd labs/identidade/ad-caminhos
docker compose up --build -d --wait
docker exec sentinela-ad python3 /lab/mapear.py`,
        },
        { text: 'Desenhe os caminhos no papel e escreva, em cada seta, qual necessidade antiga pode tê-la criado.' },
        {
          text: 'Entre no container e examine as permissões. O comando mostra também como remover cada uma.',
          code: `docker exec -it sentinela-ad bash
python3 /lab/permissoes.py svc-deploy
python3 /lab/permissoes.py "Sync Diretorio"
python3 /lab/permissoes.py raiz`,
        },
        { text: 'Feche um caminho por vez e gere o mapa de novo após cada mudança. Os comandos para grupos, senhas e pré-autenticação estão no guia do laboratório.' },
        {
          text: 'Confira. Apagar contas ou parar a sincronização também conta como falha: o objetivo é 9 de 9.',
          code: 'python3 /lab/verificar.py',
        },
        { text: 'Saia do container e encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o mapa antes e depois, a saída com 9 de 9 e um parágrafo por caminho: por que existia, o que você removeu e como saberia se ele voltasse.',
    },
    realWorldCase: {
      title: 'Exercício da CISA em infraestrutura crítica',
      year: '2023',
      target: 'Uma grande organização de infraestrutura crítica dos EUA',
      cveOrRef: 'CISA AA23-059A',
      impact: 'A equipe de simulação de ataque chegou a sistemas sensíveis do negócio. A organização não detectou a atividade, mesmo quando a equipe tentou provocar uma resposta.',
      attackVector: 'O acesso começou com phishing em duas estações. Com ferramentas de consulta ao AD, a equipe encontrou máquinas com delegação irrestrita, obteve credenciais de um servidor, usou DCSync e criou um Golden Ticket.',
      lesson: 'A organização tinha boa maturidade em outros controles. O que faltou foi enxergar os caminhos do AD e alertar sobre consultas e tíquetes anormais.',
    },
    quickCheck: {
      question: 'Por que qualquer usuário comum do domínio consegue iniciar um Kerberoasting?',
      options: [
        'Porque o servidor de arquivos envia o hash da conta de serviço a quem se conecta.',
        'Porque o DC emite tíquetes de serviço a qualquer conta autenticada que os peça.',
        'Porque usuários comuns têm, por padrão, direito de replicar o diretório inteiro.',
        'Porque a conta krbtgt compartilha seu segredo com todos os membros do domínio.',
      ],
      correctIndex: 1,
      explanation: 'Pedir um tíquete é uma operação normal: a autorização é decidida depois, pelo servidor. Parte do tíquete é cifrada com o segredo do serviço e pode ser quebrada fora da rede.',
    },
    extraChecks: [
      {
        question: 'Uma conta de serviço com SPN precisa continuar existindo. Qual mudança elimina, na prática, o risco de Kerberoasting?',
        options: [
          'Mudar o nome da conta para algo que não pareça um serviço.',
          'Exigir que a conta troque uma senha de 10 caracteres por mês.',
          'Migrar para gMSA, com senha longa trocada pelo próprio Windows.',
          'Bloquear a conta depois de cinco tentativas de senha incorreta.',
        ],
        correctIndex: 2,
        explanation: 'A quebra acontece fora da rede, então bloqueio não ajuda. Uma senha longa e aleatória torna a quebra inviável, e a gMSA cuida dela sem intervenção humana.',
      },
      {
        question: 'Que evento sugere um ataque DCSync?',
        options: [
          'Pedido de replicação do diretório vindo de uma estação de trabalho.',
          'Vários logins recusados na mesma conta em poucos minutos seguidos.',
          'Tíquete Kerberos pedido por um computador fora do horário comercial.',
          'Edição de uma GPO por um administrador durante a janela de mudança.',
        ],
        correctIndex: 0,
        explanation: 'Replicação é conversa entre controladores de domínio. Quando a origem é outra máquina, alguém está pedindo segredos das contas.',
      },
      {
        question: 'O grupo Suporte tem `WriteDacl` sobre um grupo privilegiado, mas nenhum outro direito. Qual é o risco?',
        options: [
          'Nenhum, porque alterar permissões não inclui alterar membros.',
          'Baixo, porque só permite ler quem são os membros do grupo.',
          'Médio, porque permite apagar o grupo, mas não entrar nele.',
          'Alto, porque o Suporte pode conceder a si qualquer direito.',
        ],
        correctIndex: 3,
        explanation: 'Quem escreve a lista de permissões pode incluir uma nova regra para si, como a de adicionar membros, e usá-la em seguida.',
      },
      {
        question: 'Um administrador do domínio entra em estações comuns para dar suporte. Qual controle reduz melhor esse risco?',
        options: [
          'Pedir que ele encerre a sessão ao terminar cada atendimento.',
          'Bloquear por GPO o login dessas contas em estações comuns.',
          'Trocar a senha dele uma vez por mês, com aviso por e-mail.',
          'Registrar em planilha todas as estações em que ele entrou.',
        ],
        correctIndex: 1,
        explanation: 'O bloqueio impede que a credencial chegue à máquina. As demais dependem de disciplina ou agem depois que ela já ficou exposta.',
      },
    ],
    sources: [
      { title: 'Microsoft: visão geral da autenticação Kerberos', url: 'https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview' },
      { title: 'MITRE ATT&CK T1558.003: Kerberoasting', url: 'https://attack.mitre.org/techniques/T1558/003/' },
      { title: 'MITRE ATT&CK T1003.006: DCSync', url: 'https://attack.mitre.org/techniques/T1003/006/' },
      { title: 'Microsoft: modelo de acesso corporativo', url: 'https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model' },
      { title: 'Microsoft: detectar e corrigir RC4 no Kerberos', url: 'https://learn.microsoft.com/en-us/windows-server/security/kerberos/detect-remediate-rc4-kerberos' },
      { title: 'Microsoft: recursos obsoletos do Windows (NTLM)', url: 'https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features' },
      { title: 'BloodHound: relações do grafo', url: 'https://bloodhound.specterops.io/resources/edges/overview' },
      { title: 'CISA AA23-059A: lições de um red team', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-059a' },
    ],
  },
  {
    id: 'l-11-05',
    title: 'Entra ID e Identidade Híbrida',
    durationMin: 40,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Quando o diretório está na nuvem e no servidor ao mesmo tempo: acesso condicional, consentimento de aplicativos e as pontes que ligam os dois mundos.',
    objectives: [
      'Montar um conjunto mínimo de políticas de acesso condicional sem se trancar do lado de fora',
      'Avaliar um pedido de consentimento e reconhecer um aplicativo malicioso',
      'Impedir que a queda do ambiente local derrube a nuvem, e o contrário',
    ],
    sections: [
      {
        heading: 'A senha foi trocada, e o e-mail continuou vazando',
        body: [
          'Carla, do financeiro, clicou em um link que pedia acesso para "Visualizador de PDF". A tela era da Microsoft de verdade, no endereço verdadeiro. Ela nem precisou digitar a senha, porque já estava logada. Clicou em **Aceitar**.',
          'Dias depois, o time de segurança notou regras estranhas na caixa dela. Trocou a senha, confirmou a MFA, encerrou o chamado. O vazamento continuou.',
          'Carla não tinha entregado a senha. Tinha autorizado um **aplicativo** a ler seus e-mails em nome dela. Essa autorização é uma identidade própria, com vida própria, e ninguém a revogou. Na nuvem, proteger pessoas é só metade do trabalho.',
        ],
      },
      {
        heading: 'O que muda em relação ao AD',
        body: [
          'O Microsoft Entra ID (antigo Azure AD) não é o Active Directory hospedado na nuvem. Ele resolve outro problema, com outros protocolos, e as defesas de um não valem para o outro.',
        ],
        table: {
          headers: ['Aspecto', 'Active Directory', 'Entra ID'],
          rows: [
            ['Protocolos', 'Kerberos, NTLM, LDAP', 'OAuth, OpenID Connect, SAML'],
            ['Onde se chega', 'Pela rede interna', 'Pela internet, de qualquer lugar'],
            ['Regra de acesso', 'Grupos, ACLs e GPO', 'Acesso condicional, funções e consentimento'],
            ['Segredo que se rouba', 'Hash, tíquete', 'Token, cookie, credencial de aplicativo'],
            ['Atalho para o topo', 'ACL esquecida, grupo aninhado', 'Aplicativo com permissão excessiva'],
          ],
        },
      },
      {
        heading: 'Acesso condicional: a porta decide olhando em volta',
        body: [
          'O acesso condicional avalia sinais como pessoa, aplicativo, dispositivo, local e risco, e então permite, bloqueia ou exige algo mais. Ele roda **depois** do primeiro fator, portanto não impede tentativas de senha: limita o que uma senha correta consegue. O recurso exige licença P1; as políticas por risco, P2.',
          'Um conjunto mínimo cobre a maior parte do risco:',
        ],
        bullets: [
          '**Bloquear autenticação antiga** (POP, IMAP e similares), que não sabe pedir MFA.',
          '**Exigir MFA de todos**, e método resistente a phishing para funções administrativas.',
          '**Exigir dispositivo gerenciado** para sistemas sensíveis, o que reduz o valor de um token roubado.',
          '**Proteger o cadastro de fatores**, para que uma sessão roubada não registre a chave do atacante.',
          '**Bloquear o fluxo de código de dispositivo** onde ele não é usado, porque é comum em phishing.',
        ],
        callout: {
          type: 'warning',
          title: 'Não se tranque do lado de fora',
          text: 'Mantenha ao menos **duas contas de emergência**, só na nuvem, com chave FIDO2 ou certificado, fora das políticas que bloqueiam. Alerte sobre qualquer uso e teste a cada 90 dias. Publique toda política primeiro no modo **somente relatório**.',
        },
      },
      {
        heading: 'Consentimento: o phishing que não pede senha',
        body: [
          'Quando alguém clica em "Aceitar", concede a um aplicativo uma permissão, como ler e-mails. O aplicativo passa a ter um token próprio. Trocar a senha da pessoa não é a forma confiável de cortar esse acesso; é preciso **remover a concessão** e revogar as sessões.',
        ],
        diagram: {
          title: 'phishing de consentimento',
          actors: ['Vítima', 'Entra ID', 'App malicioso', 'E-mail'],
          steps: [
            { from: 2, to: 0, label: 'Link: "abra o documento"', tone: 'attack' },
            { from: 0, to: 1, label: 'Login legítimo, com MFA' },
            { from: 1, to: 0, label: 'Este app quer ler seus e-mails' },
            { from: 0, to: 1, label: 'Aceitar', tone: 'attack' },
            { from: 1, to: 2, label: 'Token do aplicativo', tone: 'attack' },
            { from: 2, to: 3, label: 'Lê as mensagens sem a senha', tone: 'attack' },
            { from: 1, to: 0, label: 'Com a política: precisa de aprovação do administrador', tone: 'defense' },
          ],
          caption: 'O endereço é verdadeiro e a MFA funciona. O golpe está no passo 4. O passo 7 mostra o que muda quando a empresa restringe o consentimento.',
        },
        table: {
          headers: ['Tipo de permissão', 'O que significa', 'Quem deve aprovar'],
          rows: [
            ['Delegada', 'O app age em nome da pessoa, limitado ao que ela pode', 'Pessoa, só para itens de baixo risco e editor verificado'],
            ['De aplicativo', 'O app age sozinho, sem ninguém logado, em toda a organização', 'Sempre um administrador, com revisão'],
          ],
        },
      },
      {
        heading: 'As pontes entre o local e a nuvem',
        body: [
          'A maioria das empresas é híbrida: o AD local continua, e um servidor de sincronização copia as contas para a nuvem. Esse servidor lê segredos de um lado e escreve no outro. Ele merece a mesma proteção de um controlador de domínio, e quase sempre está em uma máquina virtual que ninguém trata assim.',
          'O risco corre nos dois sentidos. Se um administrador global da nuvem é uma conta sincronizada do AD, quem domina o AD vira administrador da nuvem. E se a nuvem gerencia os servidores, quem domina a nuvem executa comandos neles.',
          'A regra é separar os topos: **administradores da nuvem são contas só da nuvem**, com método próprio, sem equivalente no AD. Prefira a sincronização de hash de senha à federação com servidor próprio, porque ela reduz a dependência do ambiente local e elimina a chave de assinatura que permite o Golden SAML.',
        ],
      },
      {
        heading: 'Investigar uma conta na nuvem',
        body: [
          'Em um incidente de identidade na nuvem, a ordem importa. Trocar a senha antes de olhar os aplicativos deixa o atacante dentro e o avisa de que foi visto.',
        ],
        bullets: [
          '**Registros de login**: país, dispositivo, aplicativo e método. Separe os logins interativos dos não interativos, que usam tokens já emitidos.',
          '**Registros de auditoria**: fatores cadastrados, aplicativos criados, credenciais adicionadas, consentimentos e funções concedidas.',
          '**Caixa de correio**: regras de encaminhamento e regras que escondem mensagens.',
          '**Contenção na mesma janela**: bloquear a conta, revogar sessões, remover fatores e aplicativos estranhos e, por fim, trocar a senha.',
        ],
      },
    ],
    codeComparison: {
      title: 'Quem pode autorizar aplicativos (Microsoft Graph)',
      language: 'json',
      vulnerableLabel: 'Qualquer pessoa, qualquer app',
      vulnerableCode: `PATCH /policies/authorizationPolicy
{
  "defaultUserRolePermissions": {
    "permissionGrantPoliciesAssigned": [
      "ManagePermissionGrantsForSelf.microsoft-user-default-legacy"
    ]
  }
}`,
      secureLabel: 'Só editor verificado e baixo risco',
      secureCode: `PATCH /policies/authorizationPolicy
{
  "defaultUserRolePermissions": {
    "permissionGrantPoliciesAssigned": [
      "ManagePermissionGrantsForSelf.microsoft-user-default-low"
    ]
  }
}`,
      explanation: 'A mudança vale para novos pedidos e **não revoga** o que já foi concedido. A lista enviada substitui a atual, então preserve as outras políticas que já existirem nela. Revise as concessões existentes e ligue o fluxo de aprovação do administrador, para que as pessoas tenham a quem pedir.',
    },
    workedExample: {
      title: 'avaliar um pedido de consentimento',
      intro: 'O aplicativo "Agenda Fácil" pede aprovação do administrador. O solicitante diz que quer mostrar reuniões na TV da recepção.',
      steps: [
        {
          text: 'Liste o que o aplicativo pede.',
          code: `Editor: não verificado
Tipo: permissões de aplicativo
- Calendars.Read      (todas as agendas da organização)
- Mail.Read           (todos os e-mails da organização)
- User.Read.All       (todos os perfis)`,
        },
        { text: 'Compare com a necessidade: mostrar as reuniões de **uma** sala. `Mail.Read` não tem relação com isso, e `Calendars.Read` alcança a agenda de todos, da diretoria inclusive.' },
        { text: 'Observe o tipo. São permissões de aplicativo: funcionam sem ninguém logado. Se o fornecedor for invadido, o atacante lê o e-mail da empresa inteira.' },
        { text: 'Responda com uma alternativa: recusar `Mail.Read` e `User.Read.All`; aceitar leitura de agenda **limitada à caixa da sala**; exigir editor verificado e certificado no lugar de segredo; registrar dono e data de revisão.' },
      ],
      conclusion: 'A resposta não é só "não". O pedido legítimo é atendido com acesso a 1 agenda, em vez de todas as agendas e todos os e-mails.',
    },
    commonErrors: [
      {
        error: 'Exceções permanentes no acesso condicional',
        consequence: 'O diretor que "não conseguia entrar" em 2024 continua sem MFA, e é a conta que o atacante mais quer.',
        detection: 'Exporte as exclusões de cada política todo mês. Cada nome precisa de dono, motivo e data de fim.',
      },
      {
        error: 'Ambiente de teste sem as proteções do principal',
        consequence: 'Uma conta antiga de teste com um aplicativo privilegiado vira a entrada para produção.',
        detection: 'Liste os aplicativos de outros locatários com permissão no seu e os seus com permissão em outros.',
      },
      {
        error: 'Ignorar credenciais novas em aplicativos existentes',
        consequence: 'O atacante adiciona um segredo a um aplicativo já aprovado e entra sem levantar suspeita.',
        detection: 'Alerte sobre inclusão de segredo ou certificado em aplicativo e confirme com o dono.',
      },
    ],
    realWorldCase: {
      title: 'Midnight Blizzard na Microsoft',
      year: '2024',
      target: 'E-mail corporativo da própria Microsoft',
      cveOrRef: 'Microsoft, janeiro de 2024',
      impact: 'Um grupo de espionagem acessou caixas de correio corporativas. A atividade foi detectada em 12 de janeiro de 2024.',
      attackVector: 'O grupo testou senhas comuns contra uma conta antiga de um locatário de teste, sem MFA. Dali, usou um aplicativo OAuth de teste com acesso elevado ao ambiente corporativo, criou outros aplicativos e concedeu a eles acesso completo às caixas do Exchange Online.',
      lesson: 'Ambientes de teste e aplicativos esquecidos fazem parte do perímetro. A cadeia toda dependia de uma conta sem MFA e de um aplicativo sem dono.',
    },
    quickCheck: {
      question: 'Uma pessoa autorizou um aplicativo malicioso a ler seus e-mails. Qual ação corta o acesso do aplicativo?',
      options: [
        'Trocar a senha da pessoa e pedir que ela entre de novo no computador.',
        'Cadastrar um novo fator de MFA e remover o celular que ela usava antes.',
        'Apagar o e-mail com o link e bloquear o remetente no filtro da empresa.',
        'Remover a concessão do aplicativo e revogar os tokens já emitidos a ele.',
      ],
      correctIndex: 3,
      explanation: 'O acesso pertence ao aplicativo, não ao login da pessoa. Senha, MFA e filtro de e-mail são úteis, mas não retiram a permissão concedida.',
    },
    extraChecks: [
      {
        question: 'Qual é a configuração adequada para uma conta de emergência do Entra ID?',
        options: [
          'Conta só da nuvem, com chave FIDO2, uso alertado e teste periódico.',
          'Conta sincronizada do AD, usada também no trabalho diário da equipe.',
          'Conta sem MFA nenhuma, com a senha conhecida por todo o time de TI.',
          'Conta criada na hora do incidente por quem ainda tiver algum acesso.',
        ],
        correctIndex: 0,
        explanation: 'Ela precisa funcionar quando o AD, o celular ou uma política falhar. Continua protegida por método forte, e qualquer uso fora do teste é um alerta.',
      },
      {
        question: 'O que o acesso condicional do Entra ID **não** faz?',
        options: [
          'Exigir dispositivo gerenciado para abrir um sistema sensível.',
          'Bloquear o login feito por protocolos antigos, que não têm MFA.',
          'Impedir que alguém teste senhas, pois age após o primeiro fator.',
          'Exigir um método mais forte de quem tem função administrativa.',
        ],
        correctIndex: 2,
        explanation: 'A política é avaliada depois do primeiro fator. Contra tentativas de senha, use bloqueio inteligente, senhas proibidas e, de preferência, contas sem senha.',
      },
      {
        question: 'Por que administradores globais não devem ser contas sincronizadas do AD local?',
        options: [
          'Porque contas sincronizadas não podem usar MFA nem chaves de segurança.',
          'Porque o comprometimento do AD passaria a dar controle também da nuvem.',
          'Porque a sincronização apaga as funções administrativas a cada ciclo.',
          'Porque o Entra ID cobra uma licença adicional por administrador local.',
        ],
        correctIndex: 1,
        explanation: 'Quem controla o AD redefine a senha da conta local, e a mudança chega à nuvem. Contas só da nuvem quebram essa ponte.',
      },
      {
        question: 'Um fornecedor pede permissão **de aplicativo** `Mail.Read` para ler os pedidos que chegam em uma caixa. O que fazer?',
        options: [
          'Aprovar, porque a permissão é somente de leitura e não altera nada.',
          'Aprovar por 30 dias e revisar os registros de acesso ao fim do prazo.',
          'Pedir que cada funcionário aceite a permissão na própria conta.',
          'Limitar o acesso à caixa de pedidos antes de aprovar o aplicativo.',
        ],
        correctIndex: 3,
        explanation: 'Sem limite, essa permissão alcança todas as caixas da organização. Ler já é suficiente para vazar tudo, com ou sem prazo de 30 dias.',
      },
    ],
    sources: [
      { title: 'Microsoft: visão geral do acesso condicional', url: 'https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview' },
      { title: 'Microsoft: configurar o consentimento de usuários', url: 'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent' },
      { title: 'Microsoft: contas de acesso de emergência', url: 'https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access' },
      { title: 'Microsoft: proteger o Microsoft 365 de ataques locais', url: 'https://learn.microsoft.com/en-us/entra/architecture/protect-m365-from-on-premises-attacks' },
      { title: 'Microsoft: orientações sobre o Midnight Blizzard', url: 'https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack/' },
      { title: 'MITRE ATT&CK T1528: roubo de token de aplicativo', url: 'https://attack.mitre.org/techniques/T1528/' },
    ],
  },
  {
    id: 'l-11-06',
    title: 'Acesso Privilegiado e Identidades de Máquina',
    durationMin: 40,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Contas de administrador, serviços, pipelines e agentes de IA: como dar poder pelo tempo necessário e saber de quem é cada credencial.',
    objectives: [
      'Substituir privilégio permanente por acesso temporário, aprovado e registrado',
      'Inventariar contas de serviço e tokens com dono, uso e validade',
      'Trocar segredos fixos por identidade de carga de trabalho e limitar o que um agente de IA pode fazer',
    ],
    sections: [
      {
        heading: 'Quatro credenciais entre milhares',
        body: [
          'Um fornecedor avisa que sofreu uma invasão e que seus arquivos de suporte vazaram. Sua equipe faz o certo: lista as credenciais que podem estar ali e troca todas. São milhares. Dias de trabalho.',
          'Quatro ficam de fora. Um token e três contas de serviço que alguém marcou como "sem uso". Não estavam sem uso; estavam sem dono. Semanas depois, um atacante entra por elas.',
          'Foi o que aconteceu com a Cloudflare em 2023, uma empresa com equipe de segurança experiente. Pessoas têm RH, gestor e data de saída. Máquinas não têm nada disso, a menos que você crie.',
        ],
      },
      {
        heading: 'Privilégio com hora para acabar',
        body: [
          'Uma conta que é administradora o tempo todo está exposta o tempo todo, mesmo que seja usada dez minutos por semana. A gestão de acesso privilegiado (PAM) reduz essa janela com quatro ideias.',
        ],
        bullets: [
          '**Conta separada**: a pessoa lê e-mail com uma conta e administra com outra. Um phishing no e-mail não alcança a segunda.',
          '**Elevação sob demanda (JIT)**: o acesso é pedido, justificado, aprovado e retirado automaticamente após uma ou duas horas.',
          '**Cofre**: senhas compartilhadas ficam em um sistema que as entrega por uso, registra quem pegou e as troca em seguida.',
          '**Sessão gravada**: em sistemas críticos, o acesso passa por um intermediário que registra os comandos.',
        ],
        diagram: {
          title: 'elevação sob demanda',
          actors: ['Administradora', 'Sistema PAM', 'Aprovador', 'Servidor'],
          steps: [
            { from: 0, to: 1, label: 'Preciso do banco por 1 hora, chamado 4821' },
            { from: 1, to: 2, label: 'Confirma?' },
            { from: 2, to: 1, label: 'Aprovado', tone: 'defense' },
            { from: 1, to: 3, label: 'Libera o acesso temporário' },
            { from: 0, to: 3, label: 'Trabalho registrado' },
            { from: 1, to: 3, label: 'Após 1 hora, retira o acesso', tone: 'defense' },
          ],
          caption: 'Quem roubar a credencial da administradora às 3h da manhã não encontra privilégio: precisa pedir, e o pedido alerta outra pessoa.',
        },
      },
      {
        heading: 'Identidades não humanas',
        body: [
          'Contas de serviço, chaves de API, tokens de integração, certificados e aplicativos OAuth são identidades não humanas. Em geral há bem mais delas do que pessoas, elas não usam MFA e ninguém reclama quando ficam com acesso demais.',
          'A OWASP mantém uma lista própria para elas. Os dois primeiros itens são desligamento inadequado, em que a credencial sobrevive ao projeto, e vazamento de segredos. Também aparecem privilégio excessivo, segredos de longa duração e reuso da mesma identidade em vários sistemas.',
        ],
        table: {
          headers: ['Campo do inventário', 'Pergunta que ele responde'],
          rows: [
            ['Dono (pessoa e equipe)', 'A quem ligo às 3h da manhã?'],
            ['Finalidade', 'O que para se eu desligar?'],
            ['Permissões', 'O que o atacante ganha se roubar?'],
            ['Onde o segredo está guardado', 'Que vazamento me obriga a trocar?'],
            ['Último uso', 'Ainda é necessária?'],
            ['Validade', 'Quando deixa de funcionar sozinha?'],
          ],
        },
      },
      {
        heading: 'O melhor segredo é o que não existe',
        body: [
          'Guardar um segredo em cofre é melhor do que deixá-lo no código. Não ter segredo é melhor ainda. Há três caminhos comuns, conforme o lugar em que o sistema roda.',
          '**No Windows**, a conta de serviço gerenciada por grupo (gMSA) tem uma senha longa que o próprio Active Directory gera e troca. Nenhuma pessoa a conhece, e só os servidores autorizados a obtêm.',
          '**Na nuvem**, a identidade da carga de trabalho dá à máquina ou ao container uma credencial temporária, sem arquivo de chave.',
          '**No pipeline**, o GitHub Actions e outros emitem um token OpenID Connect assinado, que vale poucos minutos e diz qual repositório, branch e ambiente está rodando. A nuvem confia nessas claims e devolve uma credencial temporária. É o mesmo protocolo da aula 3, agora entre máquinas, e o mesmo erro é possível: confiar no emissor sem conferir **quem** é o portador.',
        ],
      },
      {
        heading: 'Agentes de IA também são identidades',
        body: [
          'Um agente que lê e-mails, abre chamados e executa código age no mundo com credenciais. A diferença em relação a um serviço comum é que seu comportamento pode ser influenciado pelo texto que ele lê. Um e-mail com instruções escondidas pode tentar usar o acesso dele.',
          'Por isso, pergunte sempre: "se alguém controlasse este agente por dez minutos, o que faria?". A resposta depende da credencial, e não da qualidade do modelo.',
        ],
        bullets: [
          '**Identidade própria**: nunca a conta pessoal de quem o criou. Senão, o registro diz que a pessoa agiu, e o agente herda tudo o que ela pode.',
          '**Escopo por tarefa**: um agente que resume chamados precisa ler chamados, não administrar o sistema.',
          '**Token curto e destinado a um só serviço**, para que o vazamento valha pouco.',
          '**Aprovação humana** para ações sem volta: pagar, apagar, enviar para fora, mudar permissões.',
          '**Registro separado** do que o agente fez e a pedido de quem.',
        ],
        callout: {
          type: 'info',
          title: 'Ligação com os módulos de IA',
          text: 'Os módulos de IA do curso tratam a injeção de prompt em detalhe. Aqui o ponto é outro: presuma que ela vai funcionar um dia e limite o que a credencial permite.',
        },
      },
      {
        heading: 'Desligar sem medo',
        body: [
          'Contas antigas sobrevivem porque ninguém tem coragem de apagá-las. O receio é razoável: algo pode parar. Resolva com um processo que possa ser desfeito.',
          'Primeiro, **observe** por 30 a 90 dias se há uso, cobrindo rotinas mensais e trimestrais. Depois, **desative** sem apagar, em horário comercial e com a equipe avisada. Espere mais um ciclo. Só então **apague** e registre. Se algo parar no meio, reativar leva um minuto, e você acabou de descobrir o dono.',
        ],
      },
    ],
    codeComparison: {
      title: 'Confiança da nuvem no GitHub Actions (AWS)',
      language: 'json',
      vulnerableLabel: 'Qualquer repositório da organização',
      vulnerableCode: `"Condition": {
  "StringLike": {
    "token.actions.githubusercontent.com:sub":
      "repo:minha-empresa/*"
  }
}`,
      secureLabel: 'Um repositório, um ambiente, um destino',
      secureCode: `"Condition": {
  "StringEquals": {
    "token.actions.githubusercontent.com:aud":
      "sts.amazonaws.com",
    "token.actions.githubusercontent.com:sub":
      "repo:minha-empresa/loja:environment:producao"
  }
}`,
      explanation: 'Na versão ampla, um repositório de teste com um fluxo descuidado implanta em produção. Repositórios criados depois de 15 de julho de 2026 usam no `sub` identificadores imutáveis: confira o valor real emitido pelo seu antes de escrever a regra.',
    },
    workedExample: {
      title: 'triagem de contas de serviço',
      intro: 'Uma exportação traz cinco contas. Vamos definir o que tratar primeiro com um critério simples e executável: 3 pontos para privilégio alto, 2 para sem dono, 2 para segredo com mais de 365 dias e 1 para sem uso há mais de 90 dias.',
      steps: [
        {
          text: 'Escreva o critério como código, para que qualquer pessoa da equipe chegue ao mesmo resultado.',
          code: `contas = [
    # nome, privilégio alto, dono, idade do segredo, dias sem uso
    ("svc-backup",  True,  None,      2190, 0),
    ("svc-relat",   False, "dados",   400,  2),
    ("tok-legado",  True,  None,      800,  210),
    ("ci-loja",     True,  "loja",    30,   0),
    ("svc-impress", False, None,      1500, 400),
]

def pontos(alto, dono, idade, parado):
    return 3 * alto + 2 * (dono is None) + 2 * (idade > 365) + (parado > 90)

for nome, *dados in sorted(contas, key=lambda c: -pontos(*c[1:])):
    print(pontos(*dados), nome)`,
        },
        {
          text: 'Execute e leia o resultado.',
          code: `8 tok-legado
7 svc-backup
5 svc-impress
3 ci-loja
2 svc-relat`,
        },
        { text: 'Decida por conta, não só por nota. `tok-legado` está parado há 210 dias: desative hoje e observe. `svc-backup` está em uso: encontre o dono, tire o privilégio excessivo e migre para gMSA.' },
        { text: '`ci-loja` tem privilégio alto, mas também dono e segredo recente. O próximo passo dela é trocar o segredo por OpenID Connect.' },
      ],
      conclusion: 'A nota ordena a fila; ela não decide sozinha. O ganho rápido é `tok-legado`: maior nota e menor risco de parar alguma coisa.',
    },
    commonErrors: [
      {
        error: 'Usar uma conta de serviço para vários sistemas',
        consequence: 'O vazamento em um deles compromete todos, e ninguém troca o segredo por medo do que pode parar.',
        detection: 'Agrupe os logins de cada conta por máquina de origem. Mais de uma aplicação indica reuso.',
      },
      {
        error: 'Pessoas entrando com conta de serviço',
        consequence: 'O registro mostra a conta, não a pessoa. MFA e desligamento deixam de funcionar.',
        detection: 'Alerte sobre login interativo de qualquer conta de serviço.',
      },
      {
        error: 'Trocar o segredo sem revogar o anterior',
        consequence: 'Os dois ficam válidos, e o segredo vazado continua abrindo a porta.',
        detection: 'Depois da troca, tente autenticar com o segredo antigo. O resultado esperado é recusa.',
      },
    ],
    realWorldCase: {
      title: 'Cloudflare e as credenciais esquecidas',
      year: '2023',
      target: 'Sistemas internos de documentação e código da Cloudflare',
      cveOrRef: 'Relato da empresa, fevereiro de 2024',
      impact: 'O invasor atuou de 14 a 24 de novembro de 2023. A empresa trocou mais de 5 mil credenciais e analisou 4.893 sistemas. Segundo ela, nenhum dado de cliente foi afetado.',
      attackVector: 'Um token e três contas de serviço, expostos na invasão da Okta em outubro de 2023, não tinham sido trocados porque se acreditava que estavam sem uso. Eram quatro entre milhares.',
      lesson: 'Depois de um vazamento em fornecedor, "sem uso" é motivo para desativar, não para pular. A segmentação da rede limitou o alcance do invasor.',
    },
    quickCheck: {
      question: 'Um fornecedor vazou, e uma das credenciais expostas consta como "sem uso". O que fazer com ela?',
      options: [
        'Revogar junto com as outras, porque ela ainda funciona para quem a tem.',
        'Deixar por último, porque uma credencial sem uso não interessa a ninguém.',
        'Manter e monitorar, porque a troca pode avisar o invasor da investigação.',
        'Anotar no inventário e revisar na próxima auditoria anual de acessos.',
      ],
      correctIndex: 0,
      explanation: '"Sem uso" descreve a sua empresa, não o atacante. É também a credencial mais fácil de revogar, porque nada deveria depender dela.',
    },
    extraChecks: [
      {
        question: 'Qual é o principal ganho da elevação sob demanda (JIT)?',
        options: [
          'Dispensa a MFA, porque a aprovação do gestor já confirma a identidade.',
          'Evita que a pessoa precise de duas contas para executar o trabalho.',
          'Reduz o tempo em que uma credencial roubada encontra privilégio ativo.',
          'Garante que nenhum comando perigoso seja executado durante a sessão.',
        ],
        correctIndex: 2,
        explanation: 'Fora da janela aprovada, a conta não tem poder. JIT complementa MFA e contas separadas, e não impede erros durante a sessão.',
      },
      {
        question: 'Um pipeline guarda uma chave de nuvem permanente como segredo. Qual mudança reduz mais o risco?',
        options: [
          'Trocar a chave manualmente uma vez por ano, na revisão de acessos.',
          'Usar OpenID Connect com confiança restrita ao repositório e ambiente.',
          'Dividir a chave em duas variáveis que o script junta na execução.',
          'Mover a chave para um arquivo cifrado dentro do próprio repositório.',
        ],
        correctIndex: 1,
        explanation: 'Com OpenID Connect não há chave permanente para vazar. A restrição ao repositório e ao ambiente evita que outro fluxo use a mesma confiança.',
      },
      {
        question: 'Um agente de IA que responde chamados usa a conta pessoal da gestora. Qual é o problema mais grave?',
        options: [
          'As respostas saem com o nome da gestora, o que confunde os clientes.',
          'O agente fica mais lento, porque divide o limite de uso com a gestora.',
          'A gestora precisa aprovar cada resposta antes que ela seja enviada.',
          'Quem manipular o agente alcança tudo o que a gestora pode acessar.',
        ],
        correctIndex: 3,
        explanation: 'O texto de um chamado pode influenciar o agente, e a credencial define o dano. Uma identidade própria com escopo mínimo limita esse dano.',
      },
      {
        question: 'Como desligar uma conta de serviço que parece abandonada, com menor risco?',
        options: [
          'Apagar no fim de semana e aguardar para ver se alguém abre chamado.',
          'Trocar a senha, guardar no cofre e manter a conta ativa por segurança.',
          'Observar o uso, desativar, aguardar um ciclo completo e só então apagar.',
          'Perguntar em uma reunião se alguém usa e apagar se ninguém responder.',
        ],
        correctIndex: 2,
        explanation: 'Desativar pode ser desfeito em um minuto; apagar, não. Observar um ciclo completo revela rotinas mensais que ninguém lembra na reunião.',
      },
    ],
    sources: [
      { title: 'OWASP: Top 10 de identidades não humanas (2025)', url: 'https://owasp.org/www-project-non-human-identities-top-10/2025/' },
      { title: 'Microsoft: contas de serviço gerenciadas por grupo', url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/group-managed-service-accounts-overview' },
      { title: 'GitHub: OpenID Connect em Actions', url: 'https://docs.github.com/en/actions/concepts/security/openid-connect' },
      { title: 'Cloudflare: incidente do Dia de Ação de Graças de 2023', url: 'https://blog.cloudflare.com/thanksgiving-2023-security-incident/' },
    ],
  },
];

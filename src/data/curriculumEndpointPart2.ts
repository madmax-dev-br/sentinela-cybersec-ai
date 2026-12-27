import { Lesson } from '../types/course';
import { telemetryLab } from './endpointLab';

export const endpointLessonsPart2: Lesson[] = [
  {
    id: 'l-19-04',
    title: 'EDR e XDR: O Que o Sensor Vê e o Que Escapa',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'De onde vem a telemetria de uma máquina, como ela vira alerta, o que fazer com o alerta e como atacantes tentam cegar o sensor.',
    objectives: [
      'Ligar cada tipo de evento à pergunta de investigação que ele responde',
      'Decidir entre ataque, rotina e falta de dados a partir de uma família de processos',
      'Reconhecer os limites do EDR e montar controles que não dependam dele',
    ],
    sections: [
      {
        heading: 'O protetor que derrubou o prédio',
        body: [
          '19 de julho de 2024. Computadores Windows no mundo todo mostram a tela azul e não voltam. Voos são cancelados. A Microsoft estimou, no dia seguinte, 8,5 milhões de aparelhos.',
          'Não era um ataque. A CrowdStrike tinha distribuído um arquivo de conteúdo para o seu EDR. O arquivo fazia o sensor ler um 21º campo, e o código só fornecia **20**. Como ele rodava no núcleo do sistema, a falha derrubou a máquina inteira.',
          'O programa que mais enxerga em um computador é também o que mais pode quebrá-lo. Esta aula trata das duas metades.',
        ],
      },
      {
        heading: 'Do antivírus ao XDR',
        body: [
          'As siglas se confundem porque os fabricantes as usam para vender. O que importa é a pergunta que cada uma responde.',
        ],
        table: {
          headers: ['Sigla', 'Pergunta', 'Limite'],
          rows: [
            ['Antivírus', 'Este arquivo é conhecido como ruim?', 'Não julga um programa legítimo usado para o mal'],
            ['EDR', 'O que aconteceu nesta máquina, e em que ordem?', 'Só vê onde está instalado'],
            ['XDR', 'Como isso se liga ao e-mail, à identidade e à nuvem?', 'Depende das fontes que você conecta'],
            ['MDR', 'Quem olha às três da manhã?', 'É um serviço de pessoas; combine o que elas podem fazer'],
          ],
        },
      },
      {
        heading: 'Do evento à decisão',
        body: [
          'Um sensor na máquina observa o sistema e envia **telemetria**: fatos pequenos, como "este processo iniciou aquele". Regras e modelos procuram combinações suspeitas. O que passa de um limite vira alerta, e alguém decide.',
        ],
        diagram: {
          title: 'um anexo visto pelo EDR',
          actors: ['Estação', 'Sensor', 'Central do EDR', 'Analista'],
          steps: [
            { from: 0, to: 1, label: 'Word iniciou o PowerShell', tone: 'attack' },
            { from: 1, to: 2, label: 'Processo, pai, comando e hash' },
            { from: 0, to: 1, label: 'PowerShell saiu para a internet', tone: 'attack' },
            { from: 1, to: 2, label: 'Processo, destino e porta' },
            { from: 2, to: 3, label: 'Alerta: os dois em 4 segundos' },
            { from: 3, to: 2, label: 'Isolar a máquina', tone: 'defense' },
            { from: 2, to: 1, label: 'Só falar com a central', tone: 'defense' },
          ],
          caption: 'Cada fato sozinho poderia ser inocente. O alerta nasce da combinação e termina em uma decisão humana ou em uma regra que alguém aprovou antes.',
        },
      },
      {
        heading: 'Os eventos que respondem perguntas',
        body: [
          'O **Sysmon**, gratuito, da Microsoft, é a melhor forma de aprender telemetria: ele registra os mesmos tipos de fato que um EDR usa, e você vê tudo. No Windows 11 e no Windows Server 2025, ele também existe como recurso opcional do sistema. Ele registra e não bloqueia por padrão, não analisa e não se esconde de um invasor.',
        ],
        table: {
          headers: ['Evento do Sysmon', 'O que registra', 'Pergunta que responde'],
          rows: [
            ['1', 'Processo criado, com pai, comando e hash', 'Quem começou isto, e com que ordem?'],
            ['3', 'Conexão de rede por processo', 'Com quem este programa falou?'],
            ['10', 'Um processo abriu outro', 'Alguém tocou no LSASS?'],
            ['11', 'Arquivo criado', 'O que foi deixado no disco?'],
            ['22', 'Consulta DNS por processo', 'Que nome ele procurou?'],
            ['4 e 16', 'Serviço parado, configuração mudada', 'Mexeram no próprio Sysmon?'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O evento 3 vem desligado',
          text: 'O registro de conexões de rede não vem ativo por padrão no Sysmon. Muita gente procura a conexão na investigação e só então descobre que ela nunca foi gravada. Escolha uma configuração, teste e confirme cada tipo de evento antes de precisar dele.',
        },
      },
      {
        heading: 'Família, comando, destino, momento',
        body: [
          'Para julgar um evento, faça quatro perguntas, nesta ordem. **Quem é o pai?** O Word iniciar o PowerShell é raro; o agente de inventário iniciar o PowerShell é rotina. **O que diz o comando?** Texto codificado, janela oculta e pastas públicas pedem explicação.',
          '**Com quem fala?** Um servidor interno conhecido pesa menos do que um endereço novo na internet. **Isso já aconteceu antes?** A mesma tarefa, na mesma hora, há seis meses, em duzentas máquinas, quase sempre é da casa.',
          'Quase sempre. Um invasor que toma o servidor de inventário usa justamente o caminho de confiança. Por isso o histórico reduz a prioridade e não encerra a investigação. Se o destino mudou ou o hash do script é outro, a pergunta volta.',
        ],
      },
      {
        heading: 'A terceira resposta: falta dado',
        body: [
          'Diante de um alerta, a pressão é por um veredito. Às vezes, o honesto é dizer que os dados não bastam. Um acesso ao LSASS sem o evento de criação do processo não diz quem foi. Pode ser o antivírus. Pode ser um roubo de credenciais.',
          'Dizer "falta dado" só ajuda com um pedido concreto: o hash e a assinatura do programa, a linha de comando, o processo pai, o chamado de mudança, a mesma busca em outras máquinas. Defina também quanto tempo a dúvida pode durar. Se o risco for alto, isole primeiro e pergunte depois.',
          'Anote cada lacuna. "Não pudemos saber porque o servidor web não tinha sensor" é a frase que justifica instalar um.',
        ],
      },
      {
        heading: 'Isolar sem apagar as provas',
        body: [
          'O **isolamento** corta a rede da máquina e mantém só a conversa com o EDR. O invasor perde o controle, e você continua investigando. Desligar o computador parece equivalente e não é: a memória some, e com ela chaves, conexões e programas que nunca tocaram o disco.',
        ],
        bullets: [
          'Combine antes quais máquinas podem ser isoladas sem pedir licença. Uma estação, sim. O servidor de pagamentos, só com uma pessoa definida.',
          'Isolar a máquina não encerra as sessões da pessoa na nuvem. Revogue os acessos também.',
          'Procure o mesmo hash, destino e comando em todas as outras máquinas antes de comemorar.',
          'Teste o isolamento em um dia calmo, inclusive a volta. Alguns acessos remotos deixam de funcionar.',
        ],
      },
      {
        heading: 'Como tentam cegar o sensor',
        body: [
          'Hoje, antes de cifrar os arquivos, grupos de ransomware tentam desligar o EDR. Em março de 2026, a ESET descreveu quase **90** ferramentas feitas para isso. Mais da metade, 54, usava a mesma ideia: instalar um driver legítimo e assinado, mas com uma falha conhecida, e usá-lo para agir dentro do núcleo do sistema. O nome em inglês é **BYOVD**, traga seu próprio driver vulnerável.',
          'O ATT&CK mudou para acompanhar essa separação. Desde a versão 19, de abril de 2026, a antiga tática Defense Evasion virou duas: **Stealth**, passar despercebido, e **Defense Impairment**, estragar a defesa. Desligar o EDR é a técnica T1685. Regras antigas com os nomes anteriores precisam de revisão.',
        ],
        bullets: [
          'Mantenha ativa a **lista de drivers vulneráveis** da Microsoft. Ela vem ligada desde o Windows 11 22H2 e não cobre todos os casos: a própria Microsoft segura alguns bloqueios para não quebrar equipamentos.',
          'Some a ela a regra ASR de drivers, que impede gravar o driver no disco. Uma cuida do que entra; a outra, do que já está lá.',
          'Ative a proteção contra adulteração do EDR e tire o administrador local, sem o qual instalar um driver fica muito mais difícil.',
          'Trate o **silêncio** como alerta: um sensor que parou de falar em uma máquina ligada merece uma visita.',
        ],
      },
      {
        heading: 'O sensor também é um risco a administrar',
        body: [
          'Voltemos à tela azul. O conteúdo novo foi para todos quase ao mesmo tempo, sem passar por grupos. Entre as correções, a CrowdStrike adotou a distribuição em etapas e deu ao cliente mais controle sobre quando receber.',
          'Pergunte ao seu fornecedor o que vai em etapas: a versão do programa, o conteúdo das regras ou os dois. Mantenha um grupo piloto com máquinas de verdade. E ensaie a recuperação de um computador que não inicia, com a chave do BitLocker em mãos.',
          'A plataforma também mudou. Em novembro de 2026, a Microsoft liberou no Windows 11 uma forma de produtos de segurança trabalharem **fora do núcleo**. Os fabricantes estão migrando aos poucos, até 2027, e nada obriga o fim dos drivers. Uma falha fora do núcleo derruba um programa, e não a máquina.',
          'Para saber se o conjunto funciona, teste. O **Atomic Red Team** traz pequenos testes ligados ao ATT&CK. Rode-os em uma máquina virtual sua, com autorização, e confira três coisas: o evento foi gravado, o alerta apareceu e alguém respondeu.',
        ],
      },
    ],
    workedExample: {
      title: 'montar a família e somar os sinais',
      intro: 'Nove eventos fictícios de uma estação, no formato simplificado do Sysmon. O programa reconstrói a árvore de processos e junta os sinais. Um deles vai ficar sem família de propósito.',
      steps: [
        { text: 'Guarde os eventos. O `id` segue a numeração do Sysmon: 1 é processo, 3 é rede e 10 é acesso a outro processo.', code: `EVENTOS = [
    {"id": 1, "pid": 410, "pai": 300, "nome": "outlook.exe", "cmd": "outlook.exe"},
    {"id": 1, "pid": 512, "pai": 410, "nome": "winword.exe", "cmd": "winword.exe proposta.docm"},
    {"id": 1, "pid": 640, "pai": 512, "nome": "powershell.exe", "cmd": "powershell.exe -w hidden -enc SQBFAFgA..."},
    {"id": 3, "pid": 640, "destino": "203.0.113.45:443"},
    {"id": 1, "pid": 655, "pai": 640, "nome": "rundll32.exe", "cmd": "rundll32.exe C:\\\\Users\\\\Public\\\\a.dll,Start"},
    {"id": 10, "pid": 655, "alvo": "lsass.exe"},
    {"id": 1, "pid": 700, "pai": 80, "nome": "powershell.exe", "cmd": "powershell.exe -File C:\\\\TI\\\\inventario.ps1"},
    {"id": 3, "pid": 700, "destino": "10.20.0.15:443"},
    {"id": 10, "pid": 720, "alvo": "lsass.exe"},
]
processos = {e["pid"]: e for e in EVENTOS if e["id"] == 1}` },
        { text: 'Suba de pai em pai para montar a família e procure sinais simples em cada processo.', code: `def familia(pid):
    nomes = []
    while pid in processos:
        nomes.append(processos[pid]["nome"])
        pid = processos[pid]["pai"]
    return nomes[::-1]

def sinais(pid):
    f, achados = familia(pid), []
    cmd = processos.get(pid, {}).get("cmd", "")
    if len(f) > 1 and f[-2] in ("winword.exe", "excel.exe"):
        achados.append("filho do Office")
    if "-enc" in cmd or "hidden" in cmd:
        achados.append("comando escondido")
    if "\\\\Users\\\\Public\\\\" in cmd:
        achados.append("programa em pasta pública")
    for e in EVENTOS:
        if e["pid"] == pid and e["id"] == 10 and e["alvo"] == "lsass.exe":
            achados.append("abriu o LSASS")
        if e["pid"] == pid and e["id"] == 3 and not e["destino"].startswith("10."):
            achados.append("saiu para a internet")
    return achados` },
        { text: 'Mostre só quem tem algum sinal, junto com os do processo pai.', code: `for pid in sorted({e["pid"] for e in EVENTOS}):
    s, f = sinais(pid), familia(pid)
    if not s:
        continue
    herdados = sum(len(sinais(p)) for p in processos if p != pid and familia(p) == f[:-1])
    print(pid, " > ".join(f) or "ORIGEM DESCONHECIDA")
    print("    sinais:", ", ".join(s), f"| no pai: {herdados}")` },
        { text: 'Saem três linhas. A 640 é o PowerShell filho do Word, com três sinais. A 655 é o `rundll32.exe`, que abriu o LSASS e tem um pai com três sinais. A 720 também abriu o LSASS, mas aparece como `ORIGEM DESCONHECIDA`. O inventário, processo 700, não aparece.' },
      ],
      conclusion: 'As linhas 640 e 655 formam uma história completa e pedem isolamento. A 720 pede coleta: qual programa é, quem o iniciou e por que o evento de criação não foi gravado. Tratar as três do mesmo jeito seria errar em uma delas.',
    },
    commonErrors: [
      {
        error: 'Instalar o EDR e não definir quem lê os alertas',
        consequence: 'O aviso existe, com hora e detalhes, e ninguém o vê até o dano aparecer.',
        detection: 'Gere um alerta de teste em uma noite de sábado e meça quanto tempo passa até uma pessoa agir.',
      },
      {
        error: 'Confundir "sem alertas" com "sem problemas"',
        consequence: 'Máquinas sem sensor ou com o sensor parado parecem as mais saudáveis da rede.',
        detection: 'Cruze o inventário com a lista de sensores que falaram nas últimas 24 horas e investigue a diferença.',
      },
      {
        error: 'Criar exclusões amplas para acabar com o ruído',
        consequence: 'A pasta excluída vira o lugar ideal para o invasor guardar ferramentas.',
        detection: 'Liste as exclusões, com autor, data e motivo. Teste uma delas com o arquivo inofensivo EICAR.',
      },
    ],
    browserLab: telemetryLab,
    realWorldCase: {
      title: 'Três semanas dentro de uma agência com EDR',
      year: '2024, relatado em 2025',
      target: 'Uma agência civil do governo federal dos Estados Unidos',
      cveOrRef: 'CISA AA25-266A',
      impact: 'Os invasores ficaram cerca de três semanas na rede, passaram por dois servidores de mapas e chegaram a um servidor web e a um de banco de dados antes de serem contidos.',
      attackVector: 'A entrada foi uma falha pública do GeoServer, a CVE-2024-36401, divulgada onze dias antes. O EDR gerou um alerta no servidor de mapas, que não foi visto na época. O servidor web não tinha proteção de endpoint. O alerta que iniciou a resposta veio do servidor de banco.',
      lesson: 'O EDR fez a parte dele em uma das máquinas. Faltaram cobertura nas outras, leitura contínua dos alertas e um plano de resposta ensaiado.',
    },
    quickCheck: {
      question: 'Um servidor crítico parou de enviar telemetria há seis horas. Ele responde a consultas normalmente. Como tratar?',
      options: [
        'Como um alerta: verificar no servidor por que o sensor parou.',
        'Como normal: se houvesse um ataque, o sensor teria enviado um alerta.',
        'Como falha da central: esperar que o sensor volte a se conectar sozinho.',
        'Como invasão: desligar o servidor da tomada e restaurar o último backup.',
      ],
      correctIndex: 0,
      explanation: 'Desligar o sensor é um passo comum antes do ransomware, e uma falha simples produz o mesmo silêncio. Só a verificação separa os dois. Esperar dá tempo ao invasor, e desligar sem evidência para o serviço e apaga a memória.',
    },
    extraChecks: [
      {
        question: 'O EDR mostra `lsass.exe` acessado por um programa sem nome de pai nem assinatura registrados. Qual resposta é a mais útil?',
        options: [
          'Fechar como rotina, porque antivírus costumam acessar o LSASS.',
          'Declarar roubo de credenciais e trocar as senhas de toda a empresa.',
          'Buscar hash, assinatura e origem do programa, com prazo para decidir.',
          'Criar uma exclusão para o programa e observar se o alerta retorna.',
        ],
        correctIndex: 2,
        explanation: 'Os dados não sustentam nenhum veredito, e a coleta pedida é curta e concreta. O prazo evita que a dúvida se arraste. Uma exclusão cegaria o sensor bem no ponto em que ele viu algo.',
      },
      {
        question: 'Por que o isolamento pela central costuma ser melhor do que desligar a máquina suspeita?',
        options: [
          'Porque a máquina isolada continua atendendo os usuários da empresa.',
          'Porque corta a rede do invasor e preserva a memória para análise.',
          'Porque o isolamento remove o programa malicioso automaticamente.',
          'Porque o isolamento encerra também as sessões abertas na nuvem.',
        ],
        correctIndex: 1,
        explanation: 'A máquina para de atender a rede, e o conteúdo da memória permanece. Nada é removido sozinho, e as sessões na nuvem seguem válidas até alguém revogá-las.',
      },
      {
        question: 'Um grupo de ransomware instala um driver assinado e antigo antes de cifrar os arquivos. Para que serve o driver?',
        options: [
          'Para acelerar a gravação no disco durante a cifragem dos arquivos.',
          'Para assinar o ransomware e fazê-lo parecer um programa legítimo.',
          'Para ler a chave do BitLocker que está guardada dentro do TPM.',
          'Para alcançar o núcleo por uma falha dele e parar o EDR.',
        ],
        correctIndex: 3,
        explanation: 'O driver é legítimo e tem uma falha conhecida. Com ela, o invasor alcança um nível em que consegue encerrar o sensor. A assinatura vale para o driver, e não se estende ao ransomware.',
      },
      {
        question: 'Qual lição do caso CrowdStrike cabe no contrato e na operação de qualquer EDR?',
        options: [
          'Trocar de fornecedor a cada ano, para não depender de um só.',
          'Desligar as atualizações automáticas e aplicá-las a cada semestre.',
          'Usar dois EDRs em cada máquina, para um cobrir a falha do outro.',
          'Receber programa e conteúdo em etapas, com um grupo piloto.',
        ],
        correctIndex: 3,
        explanation: 'O arquivo com defeito chegou a todos quase juntos. Etapas limitam o dano a poucos aparelhos. Seis meses sem atualizar deixam o sensor cego para ataques novos, e dois EDRs disputam os mesmos pontos do sistema.',
      },
    ],
    sources: [
      { title: 'CrowdStrike: análise da causa do arquivo 291 (PDF)', url: 'https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf' },
      { title: 'CISA AA25-266A: lições de uma resposta a incidente', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-266a' },
      { title: 'ESET: ferramentas que desligam o EDR', url: 'https://www.welivesecurity.com/en/eset-research/edr-killers-explained-beyond-the-drivers/' },
      { title: 'MITRE ATT&CK: Defense Impairment (TA0112)', url: 'https://attack.mitre.org/tactics/TA0112/' },
      { title: 'Microsoft: Sysmon', url: 'https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon' },
    ],
  },
  {
    id: 'l-19-05',
    title: 'E-mail e Navegador: Proteger o Domínio e a Sessão',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'SPF, DKIM e DMARC do zero à política de bloqueio, as regras atuais dos grandes provedores e como anexos, extensões e infostealers chegam às contas.',
    objectives: [
      'Publicar SPF, DKIM e DMARC e explicar o alinhamento entre eles',
      'Levar um domínio de monitoramento a bloqueio sem perder e-mail legítimo',
      'Reduzir o risco de extensões e reagir ao roubo de uma sessão',
    ],
    sections: [
      {
        heading: 'Uma permissão na véspera de Natal',
        body: [
          '24 de dezembro de 2024. Uma pessoa da Cyberhaven, empresa de proteção de dados, recebe um aviso: a extensão da empresa seria removida da loja do Chrome. O link leva a uma tela **verdadeira** do Google, que pede permissão para um aplicativo.',
          'A conta tinha MFA e proteção avançada. Nada disso foi quebrado: a pessoa autorizou. O aplicativo podia publicar extensões, e uma versão maliciosa foi para a loja.',
          'Quem usava a extensão a recebeu pela atualização automática. Ela procurava sessões e chaves de acesso. Cerca de uma dúzia de extensões caiu na mesma campanha.',
        ],
      },
      {
        heading: 'Por que o e-mail precisa de três peças',
        body: [
          'O protocolo de e-mail nasceu sem verificar o remetente. Qualquer servidor pode escrever `financeiro@loja-aurora.example` no campo De. SPF, DKIM e DMARC foram acrescentados depois, e cada um resolve uma parte. A aula B6.2 ensina a **ler** o resultado em uma mensagem recebida. Aqui você está do outro lado, configurando o próprio domínio.',
          'Uma mensagem tem dois remetentes. O do **envelope**, também chamado Return-Path, é usado entre servidores e recebe os avisos de erro. O do **cabeçalho**, o campo De, é o que a pessoa lê. Boa parte da confusão vem de verificar um e mostrar o outro.',
        ],
        table: {
          headers: ['Peça', 'O que afirma', 'O que não resolve sozinha'],
          rows: [
            ['SPF', 'Estes servidores podem enviar pelo domínio do envelope', 'Não olha o campo De; quebra em encaminhamentos'],
            ['DKIM', 'Este domínio assinou, e o que foi assinado não mudou', 'O domínio da assinatura pode ser outro'],
            ['DMARC', 'SPF ou DKIM passou **e combina** com o campo De', 'Não barra domínios parecidos com o seu'],
          ],
        },
      },
      {
        heading: 'SPF: a lista de quem envia',
        body: [
          'O SPF é um texto no DNS do domínio. Para a loja, ficaria assim: `v=spf1 ip4:192.0.2.10 include:_spf.correio-massa.example -all`. Lê-se: este endereço pode, os do provedor de promoções também, e o resto não.',
          'Há um limite que derruba muita gente. A RFC 7208 permite, por avaliação, no máximo **10** consultas ao DNS, contando as que cada `include` provoca. Passou disso, o resultado é um erro permanente, e o SPF deixa de proteger. A cada ferramenta de marketing ou de chamados contratada, a conta cresce.',
          'Publique um único registro SPF por domínio. Remova os fornecedores que saíram: cada `include` esquecido autoriza alguém a enviar em seu nome. E não termine com `+all`, que autoriza o mundo inteiro.',
        ],
      },
      {
        heading: 'DKIM: uma assinatura que viaja junto',
        body: [
          'No DKIM, o servidor de saída assina a mensagem com uma chave privada. A chave pública fica no DNS, em um nome como `s2027a._domainkey.loja-aurora.example`. O trecho `s2027a` é o **seletor**, que permite ter várias chaves ao mesmo tempo, uma para cada serviço, e trocá-las sem parar o envio.',
          'Como a assinatura acompanha a mensagem, ela costuma sobreviver a um encaminhamento, situação em que o SPF falha. Se uma lista de discussão altera o assunto ou acrescenta um rodapé, a assinatura quebra.',
          'Peça a cada fornecedor que assine com o **seu** domínio. Muitos assinam com o deles por padrão: o DKIM passa, e isso não ajuda o seu DMARC.',
        ],
      },
      {
        heading: 'DMARC: juntar as peças e dizer o que fazer',
        body: [
          'O DMARC compara o domínio do campo De com os que passaram no SPF e no DKIM. Essa combinação se chama **alinhamento**. Basta um dos dois estar alinhado. No modo relaxado, o padrão, `ajuda.loja-aurora.example` combina com `loja-aurora.example`. No modo estrito, os nomes precisam ser iguais.',
          'O registro fica em `_dmarc.loja-aurora.example`: `v=DMARC1; p=none; rua=mailto:dmarc@loja-aurora.example`. O `p` diz o que você pede para as mensagens que falham: nada, quarentena ou rejeição. O `rua` recebe relatórios diários com as origens que usaram seu nome, e é aí que está o valor no começo.',
        ],
        diagram: {
          title: 'uma promoção que passa no SPF e falha no DMARC',
          actors: ['Provedor de promoções', 'Servidor que recebe', 'DNS da loja', 'Equipe da loja'],
          steps: [
            { from: 0, to: 1, label: 'De: loja-aurora.example' },
            { from: 1, to: 1, label: 'SPF passa para correio-massa.example' },
            { from: 1, to: 2, label: 'Qual é o DMARC da loja?' },
            { from: 2, to: 1, label: 'p=quarantine e endereço rua' },
            { from: 1, to: 1, label: 'Não combina com o De: spam', tone: 'defense' },
            { from: 1, to: 3, label: 'Relatório: 9.800 falhas dessa origem' },
            { from: 3, to: 0, label: 'Assine com o nosso domínio', tone: 'defense' },
          ],
          caption: 'A mensagem era legítima e foi para o spam porque faltou o alinhamento. O relatório mostrou o problema a quem podia corrigir.',
        },
      },
      {
        heading: 'O que mudou em 2026',
        body: [
          'Em maio de 2026, o IETF publicou três documentos que substituem a RFC 7489: a **RFC 9989**, com o protocolo, a 9990, com os relatórios agregados, e a 9991, com os de falha. O DMARC entrou na trilha de padrões da internet. Registros antigos com `v=DMARC1` continuam valendo.',
        ],
        bullets: [
          'Saiu o `pct`, que aplicava a política a uma porcentagem das mensagens. Na prática, só 0 e 100 funcionavam de forma confiável. Um registro com `p=reject; pct=10` pode ser lido como rejeição total.',
          'Entrou o `t=y`, modo de teste: você publica a política e pede que ela ainda não seja aplicada.',
          'Entrou o `np`, uma política para subdomínios que **não existem**, muito usados em fraudes. Sem ele, vale o `sp` e, na falta dele, o `p`.',
          'A busca pelo domínio principal agora sobe pelo DNS, nível a nível, em vez de usar uma lista mantida à parte.',
          'Quem publica `p=reject` não pode depender só do SPF: a norma exige DKIM válido. E, para domínios com pessoas que escrevem em listas de discussão, ela desaconselha `p=reject`.',
        ],
      },
      {
        heading: 'O que os grandes provedores exigem',
        body: [
          'A partir de 2024, a autenticação deixou de ser opcional para quem envia muito. Quem envia pouco também precisa: o Gmail pede SPF ou DKIM a **todos**.',
        ],
        table: {
          headers: ['Provedor', 'Quem é remetente em massa', 'O que exige', 'Desde'],
          rows: [
            ['Gmail', 'Mais de 5.000 mensagens por dia', 'SPF, DKIM, DMARC alinhado e saída da lista em um clique', 'Fevereiro de 2024; rejeições ampliadas em novembro de 2025'],
            ['Yahoo', 'Volume significativo, sem número divulgado', 'SPF, DKIM, DMARC aprovado e saída da lista em um clique', 'Fevereiro de 2024'],
            ['Outlook.com', 'Mais de 5.000 mensagens por dia', 'SPF, DKIM e DMARC', 'Maio de 2025'],
          ],
        },
        callout: {
          type: 'info',
          title: 'O mínimo deles não é a sua meta',
          text: 'Os três aceitam `p=none` como política. Isso atende a regra de entrega e não impede ninguém de falsificar o seu domínio. Monitorar é o primeiro passo do caminho.',
        },
      },
      {
        heading: 'De p=none ao bloqueio, sem susto',
        body: [
          'O erro comum é publicar `p=reject` no primeiro dia e descobrir, pelo silêncio dos clientes, que as notas fiscais saíam por um serviço esquecido.',
        ],
        bullets: [
          '**Semanas 1 a 4**: `p=none` com `rua`. Liste cada origem dos relatórios e procure o dono.',
          '**Corrija**: ligue o DKIM com o seu domínio em cada serviço legítimo. Comece pelo de maior volume.',
          '**Depois de um mês limpo**: `p=quarantine`, com `t=y` por alguns dias, se quiser ensaiar. A RFC sugere pelo menos um mês em cada etapa.',
          '**Por fim**: `p=reject`, se o domínio só envia mensagens de sistema ou se as pessoas não usam listas. Se usam, `p=quarantine` bem mantido é uma escolha legítima.',
          '**Domínios que não enviam e-mail**: publique hoje `v=spf1 -all` e `p=reject`. Não há o que quebrar.',
          'Continue lendo os relatórios. Um fornecedor novo aparece neles antes de aparecer em uma reclamação.',
        ],
      },
      {
        heading: 'Anexos e extensões: o programa que você convida',
        body: [
          'O DMARC garante a origem. Ele não diz nada sobre o conteúdo, e uma conta legítima invadida passa em tudo. Bloqueie na entrada os tipos que ninguém troca por e-mail, como scripts, atalhos e imagens de disco. Abra os documentos em modo protegido. Para arquivos com senha, que o filtro não consegue ler, combine outro canal.',
          'Extensões merecem o mesmo cuidado que programas. Com a permissão de ler dados em todos os sites, uma extensão vê o e-mail, o banco e o sistema interno, já com a sessão aberta. O caso da abertura mostra que uma extensão boa pode ficar ruim em uma atualização.',
          'Na empresa, use a política do navegador para bloquear tudo e liberar uma lista curta. Para cada item, registre dono, motivo e permissões. Revise também os **aplicativos autorizados** nas contas Google e Microsoft: foi uma autorização, e não uma senha, que abriu a porta da Cyberhaven.',
        ],
      },
      {
        heading: 'Infostealers: levar tudo em dois minutos',
        body: [
          'Um **infostealer** é um programa que copia senhas salvas, cookies e dados de preenchimento do navegador, envia o pacote e, muitas vezes, some. Os pacotes são vendidos. A aula 11.1 contou o efeito: contas da Snowflake invadidas em 2024 com senhas roubadas assim, algumas anos antes.',
          'O cookie é a parte mais valiosa. Ele prova que o login **já aconteceu**, com MFA e tudo. Quem o copia entra sem senha e sem segundo fator. Por isso, trocar a senha não basta: é preciso encerrar as sessões.',
          'A defesa nova é prender a sessão ao aparelho. O Chrome no Windows ganhou as **credenciais de sessão vinculadas ao dispositivo**, que usam uma chave guardada no TPM. Um cookie copiado deixa de funcionar em pouco tempo fora daquela máquina. O recurso está ativo por padrão para contas do Google Workspace desde maio de 2026, e outros sites precisam adotá-lo.',
        ],
        callout: {
          type: 'danger',
          title: 'Se aconteceu, siga a ordem',
          text: 'Isole a máquina. De **outro** aparelho, encerre todas as sessões, revogue tokens e aplicativos autorizados e só então troque as senhas, começando pelo e-mail. Trocar a senha na máquina infectada entrega a nova. Depois, reinstale o sistema.',
        },
      },
    ],
    workedExample: {
      title: 'ler um relatório DMARC antes de endurecer',
      intro: 'O domínio fictício `loja-aurora.example` está em `p=none`. Cinco origens aparecem no relatório do mês. O programa aplica a regra do alinhamento e responde: o que quebraria se a política virasse `p=reject` hoje?',
      steps: [
        { text: 'Escreva a regra. O resultado do SPF ou do DKIM só conta se o domínio combinar com o campo De.', code: `def organizacional(dominio):
    # Simplificação: os dois últimos nomes. O cálculo real consulta o DNS.
    return ".".join(dominio.lower().split(".")[-2:])

def alinhado(de, autenticado, estrito=False):
    if estrito:
        return de.lower() == autenticado.lower()
    return organizacional(de) == organizacional(autenticado)

def dmarc(de, spf, dkim):
    """spf e dkim são pares (resultado, domínio autenticado)."""
    ok = [nome for nome, (r, d) in (("SPF", spf), ("DKIM", dkim)) if r == "pass" and alinhado(de, d)]
    return ok` },
        { text: 'Traga o resumo do relatório. A última coluna é o conhecimento da equipe, que nenhum relatório traz.', code: `DE = "loja-aurora.example"
# origem, mensagens, SPF, DKIM, conhecida pela equipe?
RELATORIO = [
    ("servidor da empresa", 4210, ("pass", "loja-aurora.example"), ("pass", "loja-aurora.example"), True),
    ("envio de promoções", 9800, ("pass", "retorno.correio-massa.example"), ("pass", "correio-massa.example"), True),
    ("sistema de chamados", 640, ("pass", "ajuda.loja-aurora.example"), ("none", ""), True),
    ("lista de discussão", 35, ("fail", "lista.associacao.example"), ("pass", "loja-aurora.example"), True),
    ("198.51.100.77", 1200, ("pass", "servidor-barato.example"), ("none", ""), False),
]` },
        { text: 'Avalie cada origem e calcule o impacto.', code: `for origem, n, spf, dkim, conhecida in RELATORIO:
    ok = dmarc(DE, spf, dkim)
    if "DKIM" in ok:
        acao = "pronta"
    elif ok:
        acao = "passa, mas um encaminhamento a derruba: ligar o DKIM"
    else:
        acao = "corrigir antes de endurecer" if conhecida else "não reconhecida: é o que a política deve barrar"
    print(f"{origem:20} {n:5}  DMARC {'passa (' + '+'.join(ok) + ')' if ok else 'falha'} -> {acao}")

total = sum(r[1] for r in RELATORIO if r[4])
perdidas = sum(r[1] for r in RELATORIO if r[4] and not dmarc(DE, r[2], r[3]))
print(f"Com p=reject hoje, {perdidas} de {total} mensagens legítimas falhariam ({perdidas / total:.0%}).")` },
        { text: 'As promoções passam no SPF e no DKIM e **falham** no DMARC, porque os dois são do domínio do provedor. O sistema de chamados passa só pelo SPF. A origem `198.51.100.77` é desconhecida. O impacto seria de 9.800 em 14.685 mensagens legítimas, 67%.' },
      ],
      conclusion: 'Uma única correção, ligar o DKIM da loja no provedor de promoções, resolve quase todo o risco. A função `organizacional` é uma simplificação: em domínios como `.com.br`, use uma biblioteca que siga a RFC 9989.',
    },
    commonErrors: [
      {
        error: 'Parar em `p=none` e considerar o domínio protegido',
        consequence: 'A falsificação continua chegando à caixa de clientes e fornecedores, agora com relatório.',
        detection: 'Consulte o registro com `dig +short TXT _dmarc.seudominio.example` e veja há quanto tempo a política é a mesma.',
      },
      {
        error: 'Acumular `include` até passar de 10 consultas',
        consequence: 'O SPF vira erro permanente para todas as mensagens, inclusive as do servidor principal.',
        detection: 'Conte as consultas com um validador de SPF a cada fornecedor novo e procure `permerror` nos relatórios.',
      },
      {
        error: 'Responder a um infostealer trocando só a senha',
        consequence: 'O cookie roubado continua válido, e o invasor permanece na conta.',
        detection: 'Após o incidente, confira a lista de sessões ativas. Nenhuma pode ter começado antes da limpeza.',
      },
    ],
    realWorldCase: {
      title: 'Cyberhaven: a extensão de segurança que virou ladra',
      year: '2024',
      target: 'Usuários da extensão da Cyberhaven e de cerca de uma dúzia de outras extensões do Chrome',
      cveOrRef: 'Cyberhaven, Sekoia e TechTarget, 2024 e 2025',
      impact: 'A versão maliciosa procurava sessões e tokens de sites. A empresa concluiu que o alvo principal eram contas de anúncios do Facebook. A Sekoia estimou que a campanha pode ter alcançado centenas de milhares de pessoas.',
      attackVector: 'Um e-mail com uma falsa violação de regras da loja levou à autorização de um aplicativo chamado "Privacy Policy Extension". Com essa permissão, o atacante publicou uma atualização. A empresa percebeu em 25 de dezembro e removeu a versão em menos de uma hora.',
      lesson: 'O MFA protege o login, e uma autorização concedida passa ao largo dele. Limite quem pode autorizar aplicativos, separe a conta que publica e controle quais extensões entram na empresa.',
    },
    quickCheck: {
      question: 'Uma ferramenta envia e-mails com o seu domínio no campo De. SPF e DKIM passam, ambos para o domínio da ferramenta. O que acontece no DMARC?',
      options: [
        'Passa, porque as duas verificações tiveram resultado positivo.',
        'Falha, porque nenhum dos dois domínios combina com o campo De.',
        'Passa, desde que o domínio da ferramenta também tenha DMARC.',
        'Falha, porque o DMARC só aceita envio pelo servidor da empresa.',
      ],
      correctIndex: 1,
      explanation: 'O DMARC exige alinhamento, além do "pass". A solução é assinar com o seu domínio na ferramenta, o que é permitido e comum. O DMARC da ferramenta não entra na conta, porque a consulta é feita ao domínio do campo De.',
    },
    extraChecks: [
      {
        question: 'Seu domínio publica `p=quarantine; pct=20`. O que a RFC 9989 muda para você?',
        options: [
          'O `pct` saiu da norma, e a política pode valer para todas as falhas.',
          'O `pct` virou obrigatório, e valores abaixo de 50 são recusados.',
          'O registro perdeu a validade, e é preciso publicar `v=DMARC2`.',
          'O `pct` continua igual, mas agora vale só para os subdomínios.',
        ],
        correctIndex: 0,
        explanation: 'Quem segue a norma nova ignora o `pct` e lê apenas a política. Para ensaiar, use `t=y`. A versão continua `DMARC1`, e os registros existentes seguem válidos.',
      },
      {
        question: 'Uma empresa tem 300 pessoas que participam de listas de discussão. Os relatórios estão limpos há dois meses. Qual política escolher?',
        options: [
          'Voltar a `p=none`, porque listas são incompatíveis com o DMARC.',
          'Usar `p=reject` já, porque dois meses limpos eliminam o risco.',
          'Usar `p=quarantine` com DKIM e seguir lendo os relatórios.',
          'Remover o DKIM, que as listas quebram, e manter somente o SPF.',
        ],
        correctIndex: 2,
        explanation: 'A RFC 9989 desaconselha `p=reject` para domínios com usuários de listas, que podem alterar mensagens e quebrar a assinatura. A quarentena ainda protege. Só com SPF, qualquer encaminhamento falharia.',
      },
      {
        question: 'Um infostealer rodou no notebook de uma pessoa que usa MFA. Qual ação corta o acesso do invasor às contas?',
        options: [
          'Trocar as senhas no próprio notebook, logo depois do antivírus.',
          'Ativar um segundo fator mais forte nas contas que a pessoa usa.',
          'Apagar os cookies do navegador no notebook que foi infectado.',
          'Encerrar as sessões e revogar os tokens em outro aparelho.',
        ],
        correctIndex: 3,
        explanation: 'O invasor usa uma sessão que já passou pelo MFA. Só o encerramento no serviço a invalida. Apagar os cookies locais não afeta a cópia roubada, e senhas digitadas na máquina infectada podem ser capturadas.',
      },
      {
        question: 'Qual medida teria mais efeito contra uma extensão confiável que recebe uma atualização maliciosa?',
        options: [
          'Pedir que cada pessoa leia as avaliações antes de instalar algo.',
          'Permitir uma lista curta de extensões e limitar os sites que leem.',
          'Exigir MFA de todas as pessoas que têm extensões no navegador.',
          'Aceitar só extensões publicadas por empresas de segurança.',
        ],
        correctIndex: 1,
        explanation: 'Menos extensões e menos sites alcançados reduzem a chance e o dano. As avaliações eram boas até o dia do ataque, a vítima da abertura era uma empresa de segurança, e o MFA não protege uma sessão já aberta.',
      },
    ],
    sources: [
      { title: 'RFC 9989: DMARC', url: 'https://www.rfc-editor.org/rfc/rfc9989' },
      { title: 'Google: diretrizes para remetentes de e-mail', url: 'https://support.google.com/a/answer/81126?hl=pt-BR' },
      { title: 'Microsoft: exigências do Outlook para grandes remetentes', url: 'https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730' },
      { title: 'Sekoia: ataque às extensões do Chrome', url: 'https://blog.sekoia.io/targeted-supply-chain-attack-against-chrome-browser-extensions/' },
      { title: 'TechTarget: o relato da Cyberhaven', url: 'https://www.techtarget.com/cybersecurity/news/366617636/Dozens-of-Chrome-extensions-hacked-in-threat-campaign' },
    ],
  },
];

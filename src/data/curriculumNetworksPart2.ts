import { Lesson } from '../types/course';

export const networkLessonsPart2: Lesson[] = [
  {
    id: 'l-14-04',
    title: 'Segmentação: Uma Falha não Pode Virar Todas',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Dividir a rede em zonas, escrever regras que alguém entenda daqui a um ano e provar com testes o que está bloqueado.',
    objectives: [
      'Desenhar zonas a partir do que precisa conversar, e não do organograma',
      'Escrever regras com bloqueio por padrão, na direção certa',
      'Encontrar regras inúteis, amplas demais ou encobertas por outras',
    ],
    sections: [
      {
        heading: 'Um computador, oitenta hospitais',
        body: [
          'Sexta-feira, 12 de maio de 2017. O WannaCry começa a cifrar computadores e a se copiar sozinho para os vizinhos. No sistema de saúde inglês, pelo menos 80 das 236 organizações hospitalares são afetadas. Consultas são canceladas, e ambulâncias, desviadas.',
          'A correção existia havia quase dois meses. Mas a auditoria do governo anotou outro ponto: com ou sem ela, **cuidar dos firewalls** voltados à internet teria protegido as organizações.',
          'Nenhuma empresa corrige tudo a tempo. A segmentação decide se a falha de hoje atinge uma máquina ou o prédio inteiro.',
        ],
      },
      {
        heading: 'Zonas: quem precisa falar com quem',
        body: [
          'Uma **zona** reúne o que tem risco e necessidade parecidos. O erro comum é copiar o organograma: uma rede para o financeiro, outra para o RH. Se as duas têm computadores iguais, acessando os mesmos sistemas, separá-las muda pouco.',
          'Comece pelos fluxos. Liste cada sistema, o que ele precisa alcançar e quem precisa alcançá-lo. O que sobra é bloqueado.',
        ],
        table: {
          headers: ['Zona', 'O que contém', 'Pode iniciar conexão para', 'Nunca deve alcançar'],
          rows: [
            ['DMZ', 'O que a internet acessa', 'O banco, em uma única porta', 'Usuários, administração e a internet em geral'],
            ['Usuários', 'Notebooks e celulares', 'Aplicações e internet, com filtro', 'Bancos de dados, direto'],
            ['Dados', 'Bancos e arquivos', 'Cópia de segurança', 'A internet'],
            ['Administração', 'Acesso aos equipamentos', 'As outras zonas', 'E-mail e navegação comum'],
            ['Dispositivos', 'Câmeras, impressoras, TVs', 'Só o servidor delas', 'Todo o resto'],
          ],
        },
      },
      {
        heading: 'VLAN separa, firewall decide',
        body: [
          'Uma **VLAN** divide um switch em várias redes. Sozinha, ela não filtra nada: assim que um roteador liga duas VLANs, tudo volta a passar. A filtragem acontece no **firewall** entre elas.',
          'Há ainda um limite importante. Duas máquinas na **mesma** VLAN conversam sem passar pelo firewall. Se um notebook for invadido, ele alcança os vizinhos. Para isso, use o firewall do próprio sistema operacional, ou o recurso de isolamento do switch e do Wi-Fi. Um notebook quase nunca precisa aceitar conexão de outro.',
          'Levar essa ideia a cada carga de trabalho é a **microsegmentação**: a regra acompanha a aplicação, e não o cabo.',
        ],
        diagram: {
          title: 'um site invadido em uma rede com zonas',
          actors: ['Atacante', 'Site (DMZ)', 'Firewall', 'Banco (dados)', 'Estação (usuários)'],
          steps: [
            { from: 0, to: 1, label: 'Explora falha na porta 443', tone: 'attack' },
            { from: 1, to: 2, label: 'Conectar ao atacante', tone: 'attack' },
            { from: 2, to: 1, label: 'Bloqueado: DMZ não sai', tone: 'defense' },
            { from: 1, to: 2, label: 'Varredura nas estações', tone: 'attack' },
            { from: 2, to: 1, label: 'Bloqueado e registrado', tone: 'defense' },
            { from: 1, to: 3, label: 'Consulta na 5432: permitida', tone: 'attack' },
          ],
          caption: 'A segmentação não impediu a invasão. Cortou o controle remoto e o avanço, e gerou alertas. O último passo mostra o que ainda precisa de outra defesa: a permissão dentro do banco.',
        },
      },
      {
        heading: 'Como um firewall lê suas regras',
        body: [
          'Um firewall **com estado** lembra das conexões. Você permite o início, e as respostas voltam sozinhas. Por isso, a pergunta de cada regra é "quem **inicia**?".',
          'Em muitos firewalls, a primeira regra que combina decide, e o restante nem é lido. A ordem muda o resultado. Uma regra ampla no topo pode **encobrir** as específicas abaixo dela, que passam a existir só no papel.',
        ],
        bullets: [
          'Política final: **bloquear**. O que não foi pensado não passa.',
          'Prefira **descartar** em silêncio para fora e **recusar** com resposta para dentro. O usuário interno recebe o erro na hora, em vez de esperar.',
          'Cada regra tem dono, motivo e data de revisão, no próprio comentário.',
          'Registre os bloqueios, com limite de quantidade, para não encher o disco.',
        ],
      },
      {
        heading: 'A direção esquecida: a saída',
        body: [
          'A maioria das redes filtra o que entra e libera o que sai. O invasor aproveita: depois de entrar, o programa dele **liga para casa**, e a conexão nasce de dentro.',
          'Servidores têm poucos motivos para iniciar conexões. Um banco de dados que tenta falar com a internet é um alerta de altíssima qualidade. Bloqueie a saída de servidores e libere destinos específicos, como o repositório de atualizações.',
          'Para usuários, bloquear tudo não é viável, mas há ganhos fáceis: só o servidor de e-mail envia pela porta 25, só o resolvedor interno usa a porta 53, e a 445, de compartilhamento de arquivos, nunca sai para a internet.',
        ],
        callout: {
          type: 'info',
          title: 'NAT não é firewall',
          text: 'O NAT esconde endereços e dificulta conexões de fora, como efeito colateral. Ele não filtra a saída, não separa zonas e não existe no IPv6 da forma que muitos esperam. Escreva a regra que você quer, em vez de contar com o efeito.',
        },
      },
      {
        heading: 'As pontes que anulam o desenho',
        body: [
          'A rede fica linda no diagrama, e um único equipamento desfaz tudo. Procure máquinas com **duas placas de rede**, uma em cada zona; o notebook ligado ao cabo e ao Wi-Fi de visitantes; a VPN de um fornecedor que termina no meio da rede; e o servidor de monitoramento, ou de backup, que alcança todas as zonas com a mesma senha.',
          'Esse último é o preferido dos invasores. Trate as ferramentas que alcançam tudo como parte da zona de administração, com a mesma proteção.',
        ],
      },
      {
        heading: 'Quando alguém pede uma liberação',
        body: [
          'O pedido típico é "preciso que liberem o acesso". Quatro perguntas o transformam em uma regra boa: de **qual máquina**, para **qual destino**, em **qual porta** e **até quando**. Se a resposta for "qualquer uma", ajude a descobrir, em vez de liberar.',
          'Registre o motivo em linguagem comum, com o nome de quem aprovou. Na data final, a regra é desativada, e não apagada. Se ninguém reclamar em um mês, apague.',
        ],
      },
      {
        heading: 'Começar sem parar a empresa',
        body: [
          'Ligar o bloqueio em uma rede antiga, de uma vez, garante uma segunda-feira memorável. Siga em etapas: registre o tráfego por algumas semanas, incluindo um fechamento de mês; escreva as regras a partir do que viu; ative primeiro só o **registro** do que seria bloqueado; corrija; e então bloqueie.',
          'Comece pelo que dá mais resultado com menos atrito: isolar câmeras e impressoras, impedir conexões entre estações e fechar a saída dos bancos de dados.',
        ],
      },
      {
        heading: 'Regra sem teste é opinião',
        body: [
          'Guarde uma lista de fluxos: os que devem passar e os que devem ser bloqueados. Rode-a depois de cada mudança. Bloquear tudo passaria em todos os testes de bloqueio, e a empresa pararia; por isso, os dois lados precisam estar na lista.',
          'É exatamente o que você fará no laboratório: três zonas, um firewall aberto e 19 conexões reais para acertar.',
        ],
      },
    ],
    workedExample: {
      title: 'achar regras que nunca serão usadas',
      intro: 'Este programa lê regras em ordem e aponta as que estão encobertas por uma anterior. Ele vale para firewalls em que a primeira combinação decide.',
      steps: [
        {
          text: 'Represente cada regra com origem, destino, porta e ação. `None` significa "qualquer porta".',
          code: `from ipaddress import ip_network as rede

REGRAS = [
    ("usuários ao site",    "10.10.2.0/24",  "10.10.1.10/32", 443,  "permitir"),
    ("teste do fornecedor", "10.10.0.0/16",  "10.10.3.0/24",  None, "permitir"),
    ("usuários ao banco",   "10.10.2.0/24",  "10.10.3.10/32", 5432, "bloquear"),
    ("admin ao banco",      "10.10.2.20/32", "10.10.3.10/32", 22,   "permitir"),
    ("final",               "0.0.0.0/0",     "0.0.0.0/0",     None, "bloquear"),
]`,
        },
        {
          text: 'Uma regra está encoberta se tudo o que ela descreve já cabe em uma anterior.',
          code: `def cobre(a, b):
    return (rede(b[1]).subnet_of(rede(a[1])) and rede(b[2]).subnet_of(rede(a[2]))
            and a[3] in (None, b[3]))

def revisar(regras):
    for i, b in enumerate(regras):
        for a in regras[:i]:
            if cobre(a, b):
                tipo = "CONTRADITA" if a[4] != b[4] else "repetida"
                yield f'{b[0]}: {tipo} por "{a[0]}"'
                break

for linha in revisar(REGRAS):
    print(linha)`,
        },
        {
          text: 'A saída mostra dois achados.',
          code: `# usuários ao banco: CONTRADITA por "teste do fornecedor"
# admin ao banco: repetida por "teste do fornecedor"`,
        },
        { text: 'O bloqueio do banco nunca funcionou. Uma liberação temporária, larga e sem data de fim, ficou acima dele.' },
      ],
      conclusion: 'Quem lesse só a regra "usuários ao banco: bloquear" juraria que o banco estava protegido. Uma conexão de teste, saindo de uma estação, revelaria o engano em um segundo.',
    },
    commonErrors: [
      {
        error: 'Regra "temporária" sem data de fim',
        consequence: 'Ela sobrevive ao projeto e à pessoa que a pediu, e contradiz outras regras.',
        detection: 'Liste as regras com contador zerado há 90 dias e as que não têm dono. Comece a limpeza por elas.',
      },
      {
        error: 'Confiar que a VLAN filtra',
        consequence: 'O roteador liga as redes, e a separação existe só no nome.',
        detection: 'A partir de uma câmera ou da rede de visitantes, tente abrir a porta 445 de um servidor. O resultado diz a verdade.',
      },
      {
        error: 'Liberar toda a saída dos servidores',
        consequence: 'O invasor recebe ordens e envia dados por uma conexão que o seu firewall permitiu.',
        detection: 'Dentro de um servidor de banco, rode `curl -m 5 https://example.com`. Se responder, a saída está aberta.',
      },
    ],
    lab: {
      id: 'B2B',
      title: 'Três zonas e um firewall',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/redes/tres-zonas',
      safety: 'as redes existem só dentro do container, sem acesso à rede do seu computador. O container recebe duas capacidades administrativas para criá-las; não as use em serviços reais.',
      goal: 'O firewall entre a internet, a DMZ, os usuários e os dados deixa tudo passar. Você vai escrever as regras em `regras/firewall.nft` e provar, com 19 conexões reais, o que passa e o que ficou bloqueado.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/redes/tres-zonas
docker compose up --build -d --wait`,
        },
        { text: 'Veja a situação inicial: 7 de 19 fluxos corretos, porque nada é bloqueado.', code: 'docker exec sentinela-zonas python3 /lab/verificar.py' },
        { text: 'Leia no `README.md` a tabela de zonas e os quatro fluxos que devem funcionar. Desenhe-os no papel, com a direção de quem inicia.' },
        { text: 'Troque a política para `drop` e rode de novo. O resultado sobe para 12 de 19, e o site para. Bloquear tudo não é segmentar.' },
        { text: 'Libere as respostas de conexões existentes e, depois, um fluxo por vez. Verifique após cada regra até chegar a 19 de 19.' },
        { text: 'Teste uma hipótese sua: qual linha você precisaria apagar para o site invadido alcançar as estações?' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o arquivo de regras com um comentário por regra, a saída com 19 de 19 e um parágrafo explicando o que ainda aconteceria se o site fosse invadido.',
    },
    realWorldCase: {
      title: 'WannaCry no sistema de saúde inglês',
      year: '2017',
      target: 'NHS, o sistema público de saúde da Inglaterra',
      cveOrRef: 'Relatório do National Audit Office',
      impact: 'Pelo menos 80 de 236 organizações hospitalares foram afetadas. O NHS identificou 6.912 consultas canceladas e estimou mais de 19 mil no total. Algumas unidades se desconectaram da rede por precaução.',
      attackVector: 'O programa explorava uma falha do compartilhamento de arquivos do Windows e se espalhava sozinho, inclusive pela rede que ligava as unidades. As máquinas atingidas não tinham a correção ou usavam versões sem suporte.',
      lesson: 'Correção e segmentação se completam. Quando uma atrasa, a outra limita o estrago. O auditor registrou que gerir os firewalls teria protegido até quem não corrigiu.',
    },
    quickCheck: {
      question: 'As câmeras estão em uma VLAN própria, e o roteador liga todas as VLANs sem regras. Qual é a situação?',
      options: [
        'As câmeras estão isoladas, porque VLANs diferentes não conversam.',
        'As câmeras alcançam as outras redes, porque nada filtra o caminho.',
        'As câmeras só alcançam a internet, porque o roteador aplica NAT.',
        'As câmeras estão isoladas, desde que usem endereços de outra faixa.',
      ],
      correctIndex: 1,
      explanation: 'A VLAN separa no switch, e o roteador volta a ligar. Sem regras no ponto de encontro, o tráfego passa. Usar outra faixa de endereços não filtra nada.',
    },
    extraChecks: [
      {
        question: 'O site precisa consultar o banco. Como escrever a regra em um firewall com estado?',
        options: [
          'Permitir do site ao banco na 5432; as respostas voltam pela conexão existente.',
          'Permitir do site ao banco na 5432 e do banco ao site em todas as portas.',
          'Permitir do banco ao site na 5432, já que é o banco que envia os dados.',
          'Permitir entre as duas zonas em qualquer porta, para evitar falhas futuras.',
        ],
        correctIndex: 0,
        explanation: 'A regra descreve quem inicia. O firewall reconhece a volta. Abrir o caminho inverso daria a um banco comprometido acesso ao site.',
      },
      {
        question: 'Qual destes bloqueios mais atrapalha um invasor que já controla o servidor web?',
        options: [
          'Bloquear a entrada de visitantes na porta 443 do servidor web.',
          'Bloquear a resolução de nomes feita pelas estações dos usuários.',
          'Bloquear conexões iniciadas pelo servidor web para a internet.',
          'Bloquear o acesso das estações à porta 443 do servidor web.',
        ],
        correctIndex: 2,
        explanation: 'O invasor costuma precisar de uma conexão de saída para receber ordens, baixar ferramentas e enviar dados. Bloquear a 443 de entrada tiraria o site do ar.',
      },
      {
        question: 'Uma regra no topo permite `10.0.0.0/8` para qualquer destino. Abaixo dela, outra bloqueia `10.10.2.0/24` para o banco. O que acontece?',
        options: [
          'O bloqueio vence, porque a regra mais específica tem prioridade.',
          'O bloqueio vence, porque negar sempre tem prioridade sobre permitir.',
          'As duas se anulam, e o firewall aplica a política final.',
          'O tráfego passa, porque a primeira regra que combina decide.',
        ],
        correctIndex: 3,
        explanation: 'Nos firewalls que leem em ordem, a segunda regra nunca é alcançada. Alguns produtos funcionam de outro modo, e por isso o teste de conexão é indispensável.',
      },
      {
        question: 'Você vai segmentar uma rede antiga e mal documentada. Qual sequência reduz o risco de parar a empresa?',
        options: [
          'Bloquear tudo na sexta-feira e liberar conforme surgirem reclamações.',
          'Observar o tráfego, escrever regras, só registrar bloqueios e então ativar.',
          'Pedir a cada área a lista de portas e bloquear o que não for citado.',
          'Trocar os endereços de toda a rede e depois escrever as novas regras.',
        ],
        correctIndex: 1,
        explanation: 'As áreas não conhecem as portas que usam. Observar, inclusive em um fechamento de mês, e simular os bloqueios revela o que falta antes de haver impacto.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-41: firewalls e políticas', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' },
      { title: 'NIST SP 800-207: Zero Trust', url: 'https://csrc.nist.gov/pubs/sp/800/207/final' },
      { title: 'National Audit Office: WannaCry e o NHS', url: 'https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/' },
    ],
  },
  {
    id: 'l-14-05',
    title: 'Acesso Remoto e Wi-Fi: A Borda que Anda com Você',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'VPN, acesso por aplicação e Wi-Fi: o que cada um protege, onde falham e por que a senha sozinha não serve para nenhum deles.',
    objectives: [
      'Escolher entre VPN e acesso por aplicação conforme o caso',
      'Comparar WPA2, WPA3 e as versões pessoal e corporativa',
      'Explicar por que uma senha fraca de Wi-Fi pode ser descoberta longe da rede',
    ],
    sections: [
      {
        heading: 'O invasor do outro lado do mundo, no Wi-Fi da sala',
        body: [
          'Fevereiro de 2022. Um grupo ligado à Rússia tem a senha de um funcionário de uma organização que acompanha a Ucrânia. Os serviços na internet pedem MFA, e a senha não basta. O **Wi-Fi corporativo** não pede.',
          'Mas o Wi-Fi exige estar perto. Então o grupo invade uma empresa vizinha, acha um computador ligado por cabo que também tem placa sem fio e, dele, entra na rede do alvo.',
          'A empresa que investigou chamou isso de ataque do vizinho mais próximo. A distância física deixou de ser uma proteção.',
        ],
      },
      {
        heading: 'VPN: um cabo longo',
        body: [
          'Uma VPN cria um túnel cifrado até a empresa. Quem conecta passa a estar **dentro**, como se tivesse ligado um cabo. Isso resolve o sigilo do caminho e cria dois problemas.',
          'O primeiro é o alcance. Se a VPN dá acesso à rede inteira, um notebook infectado também ganha esse acesso. O segundo é a exposição: o equipamento de VPN fica voltado para a internet, dia e noite. Falhas nesses equipamentos são exploradas em massa. Em 2024, a CISA mandou as agências federais **desconectarem** os equipamentos de VPN de um fabricante, com prazo de cerca de dois dias.',
        ],
        bullets: [
          'Exija MFA resistente a phishing, sem exceção para diretoria, fornecedor ou conta antiga.',
          'Limite cada grupo aos sistemas de que precisa.',
          'Corrija o equipamento em dias, e não no próximo trimestre. Tenha um plano para desligá-lo.',
          'Feche a administração do equipamento para a internet.',
          'Desative contas sem uso: uma conta esquecida é a porta preferida.',
        ],
      },
      {
        heading: 'ZTNA: acesso à aplicação, não à rede',
        body: [
          'No acesso por aplicação, chamado de **ZTNA**, a pessoa se conecta a um intermediário. Ele verifica identidade, aparelho e contexto e libera **um sistema**, não a rede.',
        ],
        table: {
          headers: ['Pergunta', 'VPN tradicional', 'ZTNA'],
          rows: [
            ['O que se alcança?', 'Uma rede ou parte dela', 'Aplicações específicas'],
            ['Quando verifica?', 'Na conexão', 'A cada sessão, e muitas vezes durante ela'],
            ['O que fica exposto?', 'O equipamento de VPN', 'O intermediário, em geral de um fornecedor'],
            ['Onde é melhor?', 'Administração de rede, sistemas antigos', 'Aplicações web, fornecedores, equipe remota'],
            ['Qual é o risco próprio?', 'Alcance amplo demais', 'Dependência do fornecedor e regras mal feitas'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O nome não faz o serviço',
          text: 'Muitos produtos vendidos como "zero trust" podem ser configurados para liberar uma rede inteira. Pergunte: depois de entrar, o que um usuário comum consegue alcançar? Teste a resposta.',
        },
      },
      {
        heading: 'Wi-Fi: três perguntas',
        body: [
          'O rádio atravessa paredes, e qualquer pessoa por perto recebe os sinais. A proteção depende de três respostas: como cada um prova quem é, como o tráfego é cifrado e o que se alcança depois.',
        ],
        table: {
          headers: ['Modo', 'Como se entra', 'Avaliação'],
          rows: [
            ['Aberto', 'Sem senha', 'Tráfego visível a quem estiver perto, salvo com Enhanced Open'],
            ['WPA2 pessoal', 'Uma senha para todos', 'Senha fraca pode ser descoberta fora da rede'],
            ['WPA3 pessoal', 'Uma senha, com o protocolo SAE', 'Cada tentativa exige falar com a rede'],
            ['WPA2 ou WPA3 corporativo', 'Conta individual ou certificado', 'Melhor opção com **certificado**; com senha, repete o caso da abertura'],
          ],
        },
      },
      {
        heading: 'Por que a senha do WPA2 vaza longe dali',
        body: [
          'No WPA2 pessoal, o aparelho e o ponto de acesso provam que conhecem a senha trocando mensagens calculadas a partir dela. Quem grava essa troca pode ir para casa e testar bilhões de senhas, até achar a que produz as mesmas mensagens.',
          'O **SAE**, do WPA3, muda isso. A troca gravada não permite testar senhas depois. Cada palpite exige uma conversa com a rede, que pode limitar as tentativas.',
          'O WPA3 não é perfeito: pesquisadores acharam falhas em implementações, corrigidas por atualização. E o modo de **transição**, que aceita WPA2 e WPA3 com a mesma senha, mantém o caminho antigo aberto. Use-o como etapa, e não como destino.',
        ],
        diagram: {
          title: 'dois palpites de senha',
          actors: ['Atacante', 'Rede WPA2', 'Rede WPA3 (SAE)'],
          steps: [
            { from: 1, to: 0, label: 'Uma troca gravada', tone: 'attack' },
            { from: 0, to: 0, label: 'Bilhões de testes, em casa', tone: 'attack' },
            { from: 0, to: 2, label: 'Um palpite', tone: 'attack' },
            { from: 2, to: 0, label: 'Errado. Tente de novo, aqui', tone: 'defense' },
            { from: 2, to: 2, label: 'Limita as tentativas', tone: 'defense' },
          ],
          caption: 'No WPA2, a única defesa é o tamanho da senha. No WPA3, a rede participa de cada tentativa.',
        },
      },
      {
        heading: 'Perder o notebook não pode ser perder a empresa',
        body: [
          'O aparelho remoto fica fora do prédio, em táxis e hotéis. Antes de liberar o acesso, verifique o próprio aparelho: disco cifrado, sistema atualizado, bloqueio de tela e gestão que permita apagar os dados à distância. Muitas soluções de acesso conferem isso a cada conexão e recusam o que estiver fora do padrão.',
        ],
      },
      {
        heading: 'A rede gêmea',
        body: [
          'Criar uma rede com o nome "Aeroporto Gratis" leva um minuto. O celular que já usou esse nome pode se conectar sozinho. A partir daí, o dono da rede falsa responde ao DNS e mostra uma página de login copiada.',
          'O HTTPS protege o conteúdo dos sites sérios mesmo nesse cenário. O que ele não impede é a pessoa **digitar** a senha em uma página falsa. Na empresa, o risco maior é a rede gêmea que imita a corporativa e recolhe a senha do domínio.',
        ],
        bullets: [
          'Use certificado no aparelho e configure-o para verificar o servidor da rede. Assim, o aparelho recusa a imitação.',
          'Apague redes públicas da memória do celular e desligue a conexão automática.',
          'Oriente a equipe a usar a internet do próprio celular quando houver dúvida.',
          'Nunca peça a senha do domínio em um portal de Wi-Fi.',
        ],
      },
      {
        heading: 'Visitantes de verdade isolados',
        body: [
          'A rede de visitantes deve chegar à internet e a mais nada. No caso da abertura, depois de expulso, o grupo voltou pela rede de visitantes. Ela era considerada isolada, mas **um único sistema** tinha acesso aos dois lados.',
          'Teste a partir dela: conecte um notebook e tente abrir o endereço de um servidor, de uma impressora e da administração do roteador. Repita a cada mudança. Ative também o isolamento entre clientes, para que um visitante não alcance o outro.',
        ],
      },
      {
        heading: 'Em casa e no hotel',
        body: [
          'O roteador doméstico passou a fazer parte da empresa. Três medidas cobrem a maior parte do risco: trocar a senha de administração, manter a atualização automática ligada e separar os aparelhos da casa em uma rede própria. O WPS por PIN deve ficar desligado.',
          'E uma palavra sobre VPNs comerciais: elas transferem a confiança do dono da rede para o dono da VPN. Podem ajudar em uma rede suspeita, mas não protegem contra phishing nem contra programas maliciosos.',
        ],
      },
    ],
    workedExample: {
      title: 'por que "senha12345" não protege um WPA2',
      intro: 'No WPA2 pessoal, a chave principal é calculada a partir da senha e do nome da rede. Vamos reproduzir o cálculo com um valor de referência conhecido e testar uma lista curta contra uma rede inventada. Nenhuma rede real é usada.',
      steps: [
        {
          text: 'Calcule a chave. A função repete o cálculo 4.096 vezes para atrasar quem testa senhas. O nome da rede entra como sal.',
          code: `import hashlib, time

def chave(senha, rede):
    return hashlib.pbkdf2_hmac("sha1", senha.encode(), rede.encode(), 4096, 32)

# Valor de referência publicado para a senha "password" e a rede "IEEE".
assert chave("password", "IEEE").hex().startswith("f42c6fc52df0ebef9ebb4b90b38a5f90")`,
        },
        {
          text: 'Simule o ataque: o atacante tem algo derivado da chave e testa uma lista de senhas comuns.',
          code: `alvo = chave("senha12345", "Escritorio-Ficticio")
lista = ["12345678", "brasil2026", "escritorio", "senha12345", "flamengo10"]
for tentativa, s in enumerate(lista, 1):
    if chave(s, "Escritorio-Ficticio") == alvo:
        print(f"achada na tentativa {tentativa}: {s}")`,
        },
        {
          text: 'Meça quantas senhas por segundo o seu computador testa, com um único núcleo.',
          code: `t = time.perf_counter()
for i in range(200):
    chave(f"teste{i:04}", "Escritorio-Ficticio")
print(f"{200 / (time.perf_counter() - t):.0f} senhas por segundo")`,
        },
        { text: 'Um computador comum testa centenas ou milhares por segundo. Placas de vídeo testam milhões. Uma senha de dicionário cai em minutos; quatro ou cinco palavras sorteadas resistem.' },
      ],
      conclusion: 'O nome da rede como sal significa que listas prontas funcionam melhor contra nomes comuns, como o padrão de fábrica. Um nome próprio ajuda, e uma senha longa e sorteada ajuda muito mais.',
    },
    commonErrors: [
      {
        error: 'MFA em tudo, menos no Wi-Fi e na VPN antiga',
        consequence: 'O invasor usa a senha exatamente onde ela basta.',
        detection: 'Liste todos os lugares que aceitam a senha do domínio. Marque os que não pedem um segundo fator.',
      },
      {
        error: 'Senha do Wi-Fi igual há anos',
        consequence: 'Todo ex-funcionário e todo prestador ainda conseguem entrar, do estacionamento.',
        detection: 'Pergunte quando a senha foi trocada e quem saiu desde então. Contas individuais acabam com o problema.',
      },
      {
        error: 'Supor que a rede de visitantes está isolada',
        consequence: 'Uma impressora ou um servidor com duas conexões vira ponte.',
        detection: 'Conecte-se como visitante e faça a varredura autorizada das faixas internas. Nada deve responder.',
      },
    ],
    realWorldCase: {
      title: 'O ataque do vizinho mais próximo',
      year: '2022, divulgado em 2024',
      target: 'Uma organização com trabalhos ligados à Ucrânia',
      cveOrRef: 'Volexity, novembro de 2024',
      impact: 'O grupo APT28 acessou a rede do alvo e buscou dados de pessoas e projetos relacionados à Ucrânia.',
      attackVector: 'Senhas foram descobertas por tentativas em um serviço público. O MFA impediu o uso na internet, mas o Wi-Fi corporativo aceitava só usuário e senha. O grupo invadiu organizações próximas e usou a placa sem fio de um computador para se conectar ao alvo.',
      lesson: 'Trate o Wi-Fi corporativo como um serviço exposto: exija certificado ou segundo fator e separe a rede sem fio da rede com dados sensíveis.',
    },
    quickCheck: {
      question: 'No ataque do vizinho mais próximo, qual controle teria impedido a entrada pelo Wi-Fi?',
      options: [
        'Exigir um certificado instalado no aparelho para entrar na rede.',
        'Esconder o nome da rede, para que ela não aparecesse na lista.',
        'Diminuir a potência do sinal, para não alcançar a rua ao lado.',
        'Trocar a senha de cada funcionário a cada noventa dias corridos.',
      ],
      correctIndex: 0,
      explanation: 'O grupo tinha senhas válidas. Um certificado no aparelho não se descobre por tentativas. Redes ocultas são visíveis para quem procura, e o atacante estava em um prédio vizinho.',
    },
    extraChecks: [
      {
        question: 'Qual é a diferença mais importante entre WPA2 e WPA3 no modo pessoal?',
        options: [
          'O WPA3 dispensa a senha e identifica o aparelho pelo endereço MAC.',
          'O WPA3 aumenta o alcance do sinal e reduz as quedas de conexão.',
          'O WPA3 impede testar senhas fora da rede com uma troca gravada.',
          'O WPA3 impede que alguém crie outra rede com o mesmo nome.',
        ],
        correctIndex: 2,
        explanation: 'Com o SAE, cada palpite exige uma interação com a rede. A senha continua existindo, e nomes iguais continuam possíveis.',
      },
      {
        question: 'Um fornecedor precisa acessar um único sistema web interno. Qual opção dá o menor alcance?',
        options: [
          'Uma conta de VPN com acesso à rede e uma cláusula no contrato.',
          'Acesso por aplicação, com MFA e liberação só desse sistema.',
          'A publicação do sistema na internet, com uma senha bem longa.',
          'Uma conta de VPN compartilhada entre os técnicos do fornecedor.',
        ],
        correctIndex: 1,
        explanation: 'O acesso por aplicação limita o que se alcança mesmo se a conta for roubada. A cláusula não bloqueia tráfego, e a conta compartilhada impede saber quem fez o quê.',
      },
      {
        question: 'Um fabricante anuncia uma falha grave, já explorada, no seu equipamento de VPN. A correção sai em três dias. O que fazer hoje?',
        options: [
          'Aguardar a correção, porque o tráfego do túnel continua cifrado.',
          'Trocar as senhas dos usuários e manter o equipamento no ar.',
          'Avisar os usuários para evitarem a VPN fora do horário comercial.',
          'Aplicar a mitigação ou desligar, e procurar sinais de invasão.',
        ],
        correctIndex: 3,
        explanation: 'A falha está no equipamento, e a cifra do túnel não o protege. Com exploração em andamento, ele pode já ter sido invadido, e a correção não expulsa quem entrou.',
      },
      {
        question: 'Alguém usa o Wi-Fi aberto de um café e acessa o banco por HTTPS, no endereço certo. O que o dono da rede consegue fazer?',
        options: [
          'Ver os sites acessados, mas não ler nem alterar o conteúdo.',
          'Ler a senha do banco, porque a rede não tem cifra própria.',
          'Alterar o valor das transferências sem que o banco perceba.',
          'Nada, porque o HTTPS esconde até quais sites são acessados.',
        ],
        correctIndex: 0,
        explanation: 'O HTTPS protege o conteúdo mesmo em redes abertas. O nome do site e os endereços IP costumam continuar visíveis. O risco maior é ser levado a uma página falsa.',
      },
    ],
    sources: [
      { title: 'Volexity: o ataque do vizinho mais próximo', url: 'https://www.volexity.com/blog/2024/11/22/the-nearest-neighbor-attack-how-a-russian-apt-weaponized-nearby-wi-fi-networks-for-covert-access/' },
      { title: 'Wi-Fi Alliance: segurança e WPA3', url: 'https://www.wi-fi.org/discover-wi-fi/security' },
      { title: 'Dragonblood: análise do WPA3', url: 'https://wpa3.mathyvanhoef.com/' },
      { title: 'NIST SP 800-46: acesso remoto', url: 'https://csrc.nist.gov/pubs/sp/800/46/r2/final' },
      { title: 'CISA ED 24-01: equipamentos de VPN da Ivanti', url: 'https://www.cisa.gov/news-events/directives/ed-24-01-mitigate-ivanti-connect-secure-and-ivanti-policy-secure-vulnerabilities' },
    ],
  },
  {
    id: 'l-14-06',
    title: 'Análise de Tráfego: Ler uma Captura e Contar o que Houve',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Capturar com critério, reduzir milhares de pacotes a poucas perguntas e chegar a uma conclusão que outra pessoa consiga repetir.',
    objectives: [
      'Escolher onde e o que capturar sem recolher dados demais',
      'Ir da visão geral ao pacote com filtros do Wireshark e do `tshark`',
      'Separar o que a captura prova do que ela apenas sugere',
    ],
    sections: [
      {
        heading: 'O endereço que não parava de mudar',
        body: [
          'Em 2020, uma atualização legítima do SolarWinds Orion trazia um programa espião. Ele esperava até duas semanas em silêncio. Depois, fazia algo discreto: uma consulta DNS.',
          'O nome consultado parecia aleatório e terminava sempre em `avsvmcloud.com`. No meio das letras, ia **codificada a identidade da vítima**. A resposta dizia ao programa se devia continuar, parar ou se conectar a outro servidor.',
          'Nenhum anexo, nenhuma falha de senha. O rastro estava no tráfego, para quem guardasse as consultas e soubesse perguntar.',
        ],
      },
      {
        heading: 'Captura, fluxo ou log?',
        body: [
          'Guardar todos os pacotes é caro e recolhe dados pessoais. Muitas vezes, um resumo basta. Escolha pela pergunta.',
        ],
        table: {
          headers: ['Fonte', 'O que guarda', 'Tempo viável', 'Responde bem a'],
          rows: [
            ['Captura (pcap)', 'Todos os bytes', 'Horas ou dias', 'O que exatamente foi enviado?'],
            ['Fluxo (NetFlow, Zeek)', 'Quem, quando, quanto', 'Meses', 'Quais máquinas falaram com este IP?'],
            ['Log de DNS e proxy', 'Nomes e endereços pedidos', 'Meses', 'Alguém consultou este domínio?'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Capturar também tem regra',
          text: 'Uma captura pode conter senhas, mensagens e dados de saúde. Capture só com autorização, no menor escopo e tempo possíveis, guarde cifrado e defina a data de exclusão. Interceptar comunicação alheia sem autorização é crime no Brasil.',
        },
      },
      {
        heading: 'Capturar no lugar certo',
        body: [
          'Em uma rede com switch, sua placa só recebe o próprio tráfego e os avisos gerais. Para ver o dos outros, capture na própria máquina investigada, no firewall ou em uma porta de **espelhamento** do switch.',
          'O ponto muda o que você vê. Do lado de fora do NAT, todas as máquinas aparecem com o mesmo endereço. Do lado de dentro, você sabe quem é quem.',
        ],
        bullets: [
          '`tcpdump -i eth0 -w caso.pcap host 10.20.0.47`: grava só uma máquina.',
          '`-G 3600 -w "caso-%Y%m%d-%H%M.pcap"`: abre um arquivo por hora.',
          '`-s 128`: guarda só o começo de cada pacote. Reduz o espaço e a quantidade de dados pessoais.',
          'Ao terminar, calcule o hash e trabalhe em uma cópia.',
        ],
      },
      {
        heading: 'Do geral ao particular',
        body: [
          'Quem abre a captura e começa a ler o primeiro pacote se perde. Faça sempre o mesmo caminho, do todo para a parte.',
        ],
        diagram: {
          title: 'afunilar uma captura',
          actors: ['Captura inteira', 'Protocolos', 'Conversas', 'Nomes', 'Pacote'],
          steps: [
            { from: 0, to: 1, label: 'O que existe aqui?' },
            { from: 1, to: 2, label: 'Quem fala com quem? Quanto?' },
            { from: 2, to: 3, label: 'Quais nomes: DNS, SNI, Host?' },
            { from: 3, to: 3, label: 'O que foge do padrão?', tone: 'attack' },
            { from: 3, to: 4, label: 'Abrir só o que importa', tone: 'defense' },
          ],
          caption: 'Cada etapa produz uma pergunta para a seguinte. Anote o filtro usado: ele é parte da evidência.',
        },
      },
      {
        heading: 'Filtros que resolvem',
        body: [
          'O Wireshark tem dois tipos de filtro. O de **captura** decide o que será gravado e usa a sintaxe do `tcpdump`. O de **exibição** só esconde na tela e tem muito mais recursos. Não os confunda: o que o primeiro descartou não volta.',
        ],
        table: {
          headers: ['Filtro de exibição', 'Mostra'],
          rows: [
            ['`ip.addr == 10.20.0.47`', 'Tudo de uma máquina'],
            ['`dns.flags.response == 0`', 'Só as perguntas de DNS'],
            ['`tls.handshake.extensions_server_name`', 'Conexões TLS que informam o nome do site'],
            ['`http.request.method == "POST"`', 'Envios por HTTP sem cifra'],
            ['`tcp.flags.syn == 1 && tcp.flags.ack == 0`', 'Inícios de conexão: bom para ver varreduras'],
            ['`frame.len > 1000 && ip.src == 10.20.0.47`', 'Pacotes grandes que saem de uma máquina'],
          ],
        },
      },
      {
        heading: 'Comportamentos que denunciam',
        body: [
          'Com o tráfego cifrado, o conteúdo some, mas o **ritmo** e o **volume** ficam.',
        ],
        bullets: [
          '**Batida regular**: a mesma máquina fala com o mesmo destino a cada 60 segundos, inclusive de madrugada. Programas de atualização também fazem isso; confira o destino.',
          '**Volume invertido**: estações costumam baixar mais do que enviam. Um envio de vários gigabytes para um destino novo pede explicação.',
          '**Varredura**: muitos inícios de conexão, para muitos destinos, com poucas respostas.',
          '**Conexão direta a um IP**, sem consulta DNS antes. É incomum em navegação normal.',
          '**Protocolo na porta errada**: algo na 443 que não é TLS.',
        ],
      },
      {
        heading: 'Quando o tráfego está cifrado',
        body: [
          'Quase tudo hoje é TLS, e isso não encerra a análise. O nome do site no SNI, o endereço, o tamanho e o ritmo continuam visíveis. O início da conexão TLS também traz a lista de opções que o programa oferece, e ela varia de um programa para outro. Um resumo dessa lista, chamado de **JA4**, ajuda a notar que uma máquina com navegadores comuns também tem algo que fala TLS de um jeito diferente.',
          'Trate o JA4 como uma pista. Programas diferentes podem ter o mesmo resumo, e um invasor cuidadoso imita um navegador.',
        ],
      },
      {
        heading: 'Um método de comparação',
        body: [
          'A pergunta mais útil diante de um comportamento estranho é "**as máquinas parecidas também fazem isso?**". Escolha três computadores com a mesma função e compare destinos, volumes e tipos de consulta no mesmo período.',
          'Depois, compare a máquina com ela mesma, uma semana antes. O que é diferente das vizinhas **e** diferente do próprio passado merece a próxima hora de trabalho. O que é igual nos dois casos costuma ser só um programa que você ainda não conhecia. Anote-o na linha de base, para que ninguém repita a investigação.',
        ],
      },
      {
        heading: 'O que a captura prova',
        body: [
          'A captura prova que certos bytes passaram por certo ponto, em certa hora. Ela não prova quem estava no teclado, nem qual programa enviou os dados. Para isso, cruze com o registro da máquina: processo, usuário e conexão no mesmo instante.',
          'Cuide também da ausência. "Não há sinal de vazamento na captura" só vale para o período e o ponto capturados. Se ela começou depois do ataque, diga isso no relatório.',
          'Extrair arquivos ajuda: o Wireshark reconstrói o que passou por HTTP sem cifra. Trate cada arquivo como suspeito. Calcule o hash, pesquise-o e não abra o arquivo no seu computador.',
        ],
      },
      {
        heading: 'Escrever a conclusão',
        body: [
          'Um bom parágrafo responde em ordem: qual máquina, para onde, quando, quanto, por qual meio e com que certeza. Depois, a lista de filtros e comandos, para que outra pessoa chegue ao mesmo lugar.',
          '"Entre 13h15 e 13h20, o endereço 10.20.0.47 enviou um arquivo de cerca de 9 KB ao domínio X, dentro de consultas DNS do tipo TXT. O arquivo foi reconstruído, e o hash está no anexo" é uma frase que a diretoria entende e que um perito consegue verificar.',
        ],
      },
    ],
    workedExample: {
      title: 'os primeiros cinco minutos com uma captura',
      intro: 'Estes comandos usam a captura do laboratório desta aula. Suba o container e entre nele. O túnel fica para você; aqui, o objetivo é a visão geral.',
      steps: [
        {
          text: 'Descubra o período e o tamanho. Sem o período, nenhuma conclusão se sustenta.',
          code: `capinfos -acu /lab/captura.pcap
# 6460 pacotes, 2399 segundos, a partir de 2026-12-10 16:00:00 (UTC)`,
        },
        {
          text: 'Veja os protocolos. O DNS responde por 2.628 dos 6.460 pacotes. É muito para uma rede pequena e merece uma segunda olhada.',
          code: 'tshark -r /lab/captura.pcap -q -z io,phs',
        },
        {
          text: 'Veja quem conversa com quem, da maior conversa para a menor.',
          code: 'tshark -r /lab/captura.pcap -q -z conv,ip | head -12',
        },
        {
          text: 'Liste os nomes que aparecem no TLS, por máquina. São os sites que as pessoas usam.',
          code: `tshark -r /lab/captura.pcap -Y 'tls.handshake.type == 1' \\
  -T fields -e ip.src -e tls.handshake.extensions_server_name | sort | uniq -c | sort -rn | head`,
        },
        { text: 'Os sites são comuns, e as conversas com o servidor DNS são quase iguais entre as máquinas. O volume total **não** denuncia ninguém. A diferença está em **quais** nomes cada uma pergunta. Esse é o seu ponto de partida no laboratório.' },
      ],
      conclusion: 'Em cinco minutos, você sabe o período, os protocolos e as máquinas, e trocou "será que houve algo?" por "por que há tanto DNS, e para quais domínios?".',
    },
    commonErrors: [
      {
        error: 'Acusar a máquina com mais consultas DNS',
        consequence: 'O antivírus leva a culpa, e o túnel segue funcionando.',
        detection: 'Compare por domínio, e não só por máquina. Um comportamento igual em cinco computadores raramente é um ataque a um deles.',
      },
      {
        error: 'Ignorar o fuso da captura',
        consequence: 'O horário não bate com os logs, e a linha do tempo fica errada.',
        detection: 'O arquivo guarda UTC, e o Wireshark mostra a hora local de quem abre. Mude a exibição para UTC e anote isso.',
      },
      {
        error: 'Compartilhar a captura inteira por e-mail',
        consequence: 'Senhas e dados pessoais de quem não tem relação com o caso circulam sem controle.',
        detection: 'Antes de enviar, filtre só as conversas relevantes em um arquivo novo e procure por `password`, `Cookie` e `Authorization`.',
      },
    ],
    lab: {
      id: 'B2A',
      title: 'O arquivo que saiu pelo DNS',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/redes/captura-dns',
      safety: 'a captura é inteiramente fictícia, e o container roda sem rede. Só capture tráfego real com autorização por escrito.',
      goal: 'Uma captura de 40 minutos tem navegação comum, um antivírus barulhento e um túnel DNS. Você vai apontar a máquina e o domínio e reconstruir o arquivo que saiu.',
      steps: [
        {
          text: 'Baixe o repositório, suba o laboratório e entre no container.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/redes/captura-dns
docker compose up --build -d
docker exec -it sentinela-captura bash`,
        },
        { text: 'Faça a visão geral, como no exemplo resolvido.' },
        {
          text: 'Extraia só as perguntas de DNS: quem perguntou, o tipo e o nome.',
          code: `tshark -r /lab/captura.pcap -Y 'dns.flags.response == 0' \\
  -T fields -e ip.src -e dns.qry.type -e dns.qry.name > ~/consultas.txt`,
        },
        { text: 'Agrupe pelo domínio de base e compare quantidade, tamanho e número de máquinas. Decida qual é o antivírus e qual é o túnel, e escreva por quê.' },
        { text: 'Observe os nomes do túnel em ordem. Que parte é um número de sequência? Que parte carrega dados? Que alfabeto eles usam? Dica: só letras e os números de 2 a 7.' },
        { text: 'Junte os pedaços e decodifique com `base32 -d`, depois de passar para maiúsculas e completar com `=`. A primeira consulta traz o nome do arquivo.' },
        {
          text: 'Confira as respostas. Os campos errados são apontados, sem revelar o certo.',
          code: 'python3 /lab/conferir.py host=... dominio=... consultas=... arquivo=... bytes=...',
        },
        { text: 'Saia do container e encerre.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'os cinco campos conferidos, os comandos usados e um parágrafo de conclusão no formato da aula, com horário em UTC e grau de certeza.',
    },
    realWorldCase: {
      title: 'SUNBURST: a vítima escrita no nome',
      year: '2020',
      target: 'Clientes do SolarWinds Orion, no setor público e no privado',
      cveOrRef: 'Mandiant (Google Cloud), dezembro de 2020',
      impact: 'A atualização adulterada chegou a organizações do mundo todo. Os invasores escolheram algumas para continuar.',
      attackVector: 'O programa esperava até duas semanas e fazia consultas a subdomínios gerados, que levavam a identificação da vítima. A resposta DNS definia o próximo passo e podia indicar, por um CNAME, o servidor de comando. O tráfego seguinte imitava o do próprio produto.',
      lesson: 'Quem guardava os logs de DNS tinha como procurar o domínio e responder "fomos afetados?". Sem eles, restava presumir o pior.',
    },
    quickCheck: {
      question: 'Qual é o melhor primeiro passo ao receber uma captura de 40 minutos com milhares de pacotes?',
      options: [
        'Ler os pacotes desde o primeiro, anotando o que parecer estranho.',
        'Procurar palavras como "senha" e "vírus" no conteúdo dos pacotes.',
        'Extrair todos os arquivos e abri-los para ver o que continham.',
        'Ver o período, os protocolos e as conversas antes dos pacotes.',
      ],
      correctIndex: 3,
      explanation: 'A visão geral produz as perguntas que orientam os filtros. O conteúdo costuma estar cifrado, e abrir arquivos extraídos põe o seu computador em risco.',
    },
    extraChecks: [
      {
        question: 'Uma estação se conecta ao mesmo destino a cada 60 segundos, dia e noite. O que concluir?',
        options: [
          'É comando e controle, porque pessoas não navegam nesse ritmo.',
          'É um programa automático; falta saber qual, e se o destino é legítimo.',
          'É uma varredura de rede, porque o intervalo é sempre o mesmo.',
          'É uma falha da placa de rede, que repete o envio dos pacotes.',
        ],
        correctIndex: 1,
        explanation: 'A regularidade indica automação, e não maldade. Atualizadores e monitores fazem o mesmo. O destino e o processo que iniciou a conexão decidem.',
      },
      {
        question: 'Você capturou com o filtro `port 443` e depois percebeu que precisava do DNS. O que fazer?',
        options: [
          'Trocar o filtro de exibição para `dns` e continuar a análise.',
          'Reabrir o arquivo em outro programa, que mostre o que foi oculto.',
          'Buscar o DNS em outra fonte, porque ele não foi gravado.',
          'Decifrar o tráfego da porta 443, onde o DNS também aparece.',
        ],
        correctIndex: 2,
        explanation: 'O filtro de captura descarta antes de gravar. O log do resolvedor pode suprir a falta. O filtro de exibição só atua sobre o que existe no arquivo.',
      },
      {
        question: 'A captura foi feita do lado externo do NAT e mostra o vazamento. O que falta para achar a máquina?',
        options: [
          'O registro de NAT, com a porta de origem e a hora exata.',
          'O endereço MAC da máquina, que aparece em cada pacote.',
          'O certificado TLS que a máquina apresentou ao servidor.',
          'O nome da máquina, que o DNS informa em cada consulta.',
        ],
        correctIndex: 0,
        explanation: 'Do lado de fora, todos têm o mesmo IP. A tabela de tradução liga porta e hora ao endereço interno. O MAC visto ali é o do próprio roteador.',
      },
      {
        question: 'Qual frase é uma conclusão correta para o relatório?',
        options: [
          'O funcionário da máquina .47 roubou a lista de clientes da empresa.',
          'Não houve outro vazamento, pois a captura não mostra mais nada.',
          'O antivírus gerou o alerta, então o caso pode ser encerrado agora.',
          'No período capturado, a máquina .47 enviou o arquivo por DNS.',
        ],
        correctIndex: 3,
        explanation: 'Ela afirma só o que os bytes mostram e delimita o período. A primeira atribui autoria sem prova, e a segunda conclui sobre o que não foi capturado.',
      },
    ],
    sources: [
      { title: 'Guia do usuário do Wireshark', url: 'https://www.wireshark.org/docs/wsug_html_chunked/' },
      { title: 'Manual do tshark', url: 'https://www.wireshark.org/docs/man-pages/tshark.html' },
      { title: 'Malware-Traffic-Analysis: exercícios com capturas', url: 'https://www.malware-traffic-analysis.net/' },
      { title: 'Mandiant: detalhes técnicos do SUNBURST', url: 'https://cloud.google.com/blog/topics/threat-intelligence/sunburst-additional-technical-details/' },
      { title: 'MITRE ATT&CK: exfiltração por protocolo alternativo', url: 'https://attack.mitre.org/techniques/T1048/' },
    ],
  },
];

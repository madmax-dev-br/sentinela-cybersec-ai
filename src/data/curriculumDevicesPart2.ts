import { Lesson } from '../types/course';
import { otZonesLab } from './devicesLab';

export const devicesLessonsPart2: Lesson[] = [
  {
    id: 'l-30-04',
    title: 'OT e Sistemas Industriais: Quando o Erro Tem Peso',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que muda quando o computador move uma válvula: prioridades, peças, protocolos sem senha, sistemas de proteção e o mapa de técnicas do ATT&CK para ICS.',
    objectives: [
      'Explicar por que a indústria põe a segurança das pessoas antes do sigilo',
      'Reconhecer as peças de uma planta e o que cada uma pode causar',
      'Ler uma mensagem Modbus e dizer se ela apenas consulta ou altera algo',
    ],
    sections: [
      {
        heading: 'A última barreira',
        body: [
          'Meados de 2017, em uma petroquímica. O processo para sozinho. O desligamento veio dos controladores que existem para isso: eles levam a planta a um estado seguro quando algo sai do limite.',
          'A investigação encontra um programa, depois chamado de **Triton**, tentando reescrever esses controladores. Uma falha na conferência interna causou a parada.',
          'Quem investigou concluiu, com confiança moderada, que o invasor buscava a capacidade de causar **dano físico**. A parada foi um acidente dele.',
        ],
      },
      {
        heading: 'Outra ordem de prioridades',
        body: [
          'Tecnologia operacional, ou **OT**, é o conjunto de sistemas que medem e movem coisas no mundo físico: água, energia, fábricas, elevadores, refrigeração de um hospital. O guia do NIST para esse mundo, o SP 800-82r3, coloca a segurança humana acima de tudo, seguida da proteção do processo.',
          'Isso muda decisões que parecem óbvias no escritório. Bloquear a conta depois de cinco erros é bom para o e-mail. Na tela de quem opera uma caldeira, durante um alarme, pode ser desastroso.',
        ],
        table: {
          headers: ['Assunto', 'No escritório', 'Na planta'],
          rows: [
            ['Pior resultado', 'Dados expostos, serviço fora', 'Pessoas feridas, dano ambiental, equipamento destruído'],
            ['Parar para corrigir', 'Uma madrugada', 'Uma parada programada, às vezes anual'],
            ['Vida útil', 'Três a cinco anos', 'Quinze anos ou mais'],
            ['Resposta a um alerta', 'Isolar a máquina na hora', 'Falar com a operação antes de qualquer corte'],
            ['Quem conhece o risco', 'Equipe de TI', 'Engenharia, operação e segurança do trabalho'],
          ],
        },
        callout: {
          type: 'danger',
          title: 'A regra que vem antes de todas',
          text: 'Ninguém da equipe de segurança muda, varre ou desliga algo na planta sem o aval de quem responde pela operação. Se você notar risco a pessoas, avise a operação primeiro e escreva o relatório depois.',
        },
      },
      {
        heading: 'As peças, do sensor à tela',
        body: [
          'Uma planta tem nomes próprios. Aprendê-los é o primeiro sinal de respeito por quem trabalha ali.',
        ],
        bullets: [
          '**Sensor e atuador**: medem e movem. Um lê a pressão; o outro abre a válvula.',
          '**CLP** (em inglês, PLC): o controlador. Lê os sensores, segue uma lógica e comanda os atuadores, muitas vezes por segundo.',
          '**IHM**: a tela por onde a pessoa opera uma máquina ou um setor.',
          '**SCADA** ou **DCS**: a supervisão. Reúne telas, alarmes e comandos de muitos controladores.',
          '**Historiador**: o banco com as medidas ao longo do tempo. É o dado que o escritório mais pede.',
          '**Estação de engenharia**: o computador que programa os controladores. Quem a controla muda o comportamento da planta.',
          '**Sistema instrumentado de segurança** (SIS): o vigia independente que leva tudo ao estado seguro.',
        ],
      },
      {
        heading: 'O protocolo que obedece a qualquer um',
        body: [
          'Muitos protocolos industriais nasceram em cabos isolados, quando estar conectado já provava que você era da casa. O **Modbus** é o exemplo clássico. A mensagem traz o número do equipamento, uma função, como "ler" ou "escrever", e os valores. Não há campo para dizer **quem** pede.',
          'Existe uma versão com TLS e certificados, que usa a porta 802, mas equipamentos antigos não a entendem. Portanto, um comando de um invasor e um comando do operador são **idênticos** no cabo. Nenhum antivírus aponta algo errado, porque nada ali é malicioso por si.',
        ],
        diagram: {
          title: 'o mesmo comando, duas origens',
          actors: ['Supervisão', 'Invasor na rede', 'Controlador', 'Bomba', 'Sensor de rede'],
          steps: [
            { from: 0, to: 2, label: 'Ler registradores' },
            { from: 2, to: 0, label: 'Pressão e vazão' },
            { from: 1, to: 2, label: 'Escrever novo limite', tone: 'attack' },
            { from: 2, to: 3, label: 'Obedece ao comando', tone: 'attack' },
            { from: 4, to: 4, label: 'Escrita de origem inédita', tone: 'defense' },
            { from: 4, to: 0, label: 'Alerta à operação', tone: 'defense' },
          ],
          caption: 'A diferença não está na mensagem, e sim em quem a envia, quando e para onde. Por isso a defesa depende de restringir caminhos e de conhecer o comportamento normal.',
        },
      },
      {
        heading: 'O vigia precisa ser independente',
        body: [
          'O sistema instrumentado de segurança funciona porque não confia no resto. O NIST o descreve como, em geral, independente dos outros controles, para que uma falha no controle comum não o derrube. Por muito tempo, ficava em uma rede separada de fato.',
          'A integração trouxe conforto: ver tudo na mesma tela, dar manutenção do mesmo computador. Trouxe também um caminho. No caso Triton, o invasor chegou à **estação de engenharia** do sistema de segurança pela rede.',
          'Um invasor que altera só o processo encontra o vigia. Um que altera só o vigia causa uma parada. Quem controla os dois remove a barreira e cria o perigo. Daí três exigências: rede própria, estação de engenharia que não serve para mais nada e **chave física** do controlador na posição de operação, e não na de programação. A CISA repetiu essa última recomendação em 2026, para todo controlador que tenha essa chave.',
        ],
      },
      {
        heading: 'Níveis, zonas e a família IEC 62443',
        body: [
          'Dois mapas aparecem em toda conversa. O **modelo Purdue** desenha níveis: no 0, sensores e atuadores; no 1, os controladores; no 2, a supervisão local; no 3, a operação da planta; no 4 e no 5, a empresa. Entre o 3 e o 4 fica uma zona intermediária, a **DMZ industrial**.',
          'A família **IEC 62443** traz a linguagem para decidir. Uma **zona** agrupa equipamentos com necessidade parecida de proteção. Um **conduíte** é o caminho controlado entre zonas. Cada zona recebe um nível de segurança alvo, de 1, contra erro ou descuido, a 4, contra um adversário com muitos recursos.',
        ],
        table: {
          headers: ['Parte da IEC 62443', 'A quem se dirige', 'O que ajuda a decidir'],
          rows: [
            ['2-1 (edição de 2024)', 'Dono da planta', 'O programa de segurança, inclusive para sistemas antigos'],
            ['2-4', 'Integradores e manutenção', 'O que exigir de quem presta serviço'],
            ['3-2', 'Projeto', 'Como dividir em zonas e conduítes a partir do risco'],
            ['3-3', 'Projeto do sistema', 'Requisitos para cada nível de segurança'],
            ['4-1 e 4-2', 'Fabricante', 'Como desenvolver e o que o componente deve ter'],
          ],
        },
      },
      {
        heading: 'ATT&CK para ICS: o que o invasor quer da planta',
        body: [
          'A matriz de ICS tem táticas que não existem no escritório. **Inibir a resposta** é impedir que alarmes e proteções atuem. **Prejudicar o controle do processo** é mudar parâmetros e comandos. Em **impacto**, há perda de visão, perda de controle e perda da proteção.',
          'A versão 20, de outubro de 2026, trouxe técnicas novas de execução e de comando para ICS e indicou, em cada estratégia de detecção, a que plataforma e tipo de equipamento ela serve. Isso ajuda a responder rápido se um alerta faz sentido para um controlador ou para uma estação Windows.',
          'Use a matriz como lista de perguntas. Para cada técnica de impacto, pergunte à engenharia: "isto é possível aqui? O que a pessoa na sala veria?". As respostas costumam ser melhores do que qualquer varredura.',
        ],
      },
      {
        heading: 'O que 2026 mostrou',
        body: [
          'Os alertas deste ano repetem um ponto: **controladores expostos à internet**. O aviso AA26-097A, da CISA e parceiros, de abril e atualizado em julho, descreve um grupo ligado ao Irã que mexeu em projetos de controladores e em dados mostrados nas telas, com paradas em água, energia e prefeituras. Em agosto, o AA26-231A tratou de controladores Siemens S7 e citou programas de ataque gerados com IA.',
          'No fim de julho, mais de 30 serviços municipais de água e esgoto em Minnesota foram atingidos. Os controladores ficavam acessíveis por modems celulares em caixas d\'água e estações de bombeamento. O invasor trocou endereços e senhas e deixou os operadores do lado de fora. O ATT&CK registra que a autoria não foi confirmada.',
          'Nenhum desses casos exigiu algo como o Triton. A porta estava na internet.',
        ],
        callout: {
          type: 'info',
          title: 'O caso que mudou de versão',
          text: 'Em 2021, a cidade de Oldsmar, na Flórida, anunciou que um invasor remoto tentara envenenar a água. Virou exemplo em palestras. Em 2023, o FBI disse que **não conseguiu confirmar** uma invasão, e um ex-gestor da cidade atribuiu o episódio a um funcionário. Antes de repetir um caso, procure o que foi dito depois.',
        },
      },
      {
        heading: 'Começar pelo pior dia',
        body: [
          'Em vez de listar vulnerabilidades, comece pela consequência. Reúna engenharia, operação, segurança do trabalho e segurança digital em uma sala. Peça os três piores resultados possíveis e, para cada um, o que precisaria acontecer.',
          'Depois procure as barreiras. A melhor muitas vezes não é digital: uma válvula de alívio mecânica, um limitador na bomba, uma dose máxima imposta pelo tamanho do reservatório. Uma barreira que não aceita comando pela rede não pode ser invadida pela rede.',
          'O que sobrar orienta o investimento. A próxima aula transforma essa lista em inventário, acesso de fornecedores e segmentação, sem parar a operação.',
        ],
      },
    ],
    workedExample: {
      title: 'ler Modbus e separar consulta de mudança',
      intro: 'O programa interpreta mensagens Modbus/TCP já capturadas e avisa sobre escritas inesperadas. Ele só lê dados. Não envia nada, e o mesmo código não deve ser adaptado para falar com equipamentos reais.',
      steps: [
        {
          text: 'O cabeçalho tem sete bytes: transação, protocolo (sempre zero), tamanho e unidade. Depois vêm a função e os dados. Crie uma captura fictícia.',
          code: `import struct

def quadro(unidade, funcao, *valores):
    corpo = struct.pack(">BB", unidade, funcao) + b"".join(struct.pack(">H", v) for v in valores)
    return struct.pack(">HHH", 1, 0, len(corpo)) + corpo

CAPTURA = [
    ("08:00:01", "10.40.2.10", quadro(1, 3, 100, 4)),   # supervisão lê
    ("08:00:02", "10.40.2.10", quadro(1, 6, 200, 75)),  # supervisão ajusta
    ("08:03:40", "10.40.2.30", quadro(1, 3, 100, 4)),   # historiador lê
    ("02:14:09", "10.40.2.30", quadro(1, 6, 200, 0)),   # historiador escreve
    ("02:14:10", "10.40.9.77", quadro(1, 3, 0, 125)),   # desconhecido lê
    ("02:14:11", "10.40.2.10", b"\\x00\\x01\\x00\\x07\\x00\\x02\\x01\\x03"),
]`,
        },
        {
          text: 'Interprete com desconfiança. Uma mensagem que mente sobre o protocolo ou o tamanho também é informação.',
          code: `ESCRITAS = {5: "liga ou desliga uma saída", 6: "altera um registrador",
            15: "altera várias saídas", 16: "altera vários registradores"}

def interpretar(dados):
    if len(dados) < 8:
        return None
    _, protocolo, tamanho, _, funcao = struct.unpack(">HHHBB", dados[:8])
    if protocolo != 0 or tamanho != len(dados) - 6:
        return None
    endereco = struct.unpack(">H", dados[8:10])[0] if len(dados) >= 10 else None
    return funcao, endereco`,
        },
        {
          text: 'Compare com o que a engenharia confirmou: quem pode ler e quem pode escrever.',
          code: `LEEM = {"10.40.2.10", "10.40.2.30"}
ESCREVEM = {"10.40.2.10"}

for hora, origem, dados in CAPTURA:
    lido = interpretar(dados)
    if lido is None:
        print(hora, origem, "mensagem fora do formato")
    elif lido[0] in ESCRITAS and origem not in ESCREVEM:
        print(hora, origem, "ESCRITA indevida:", ESCRITAS[lido[0]], lido[1])
    elif origem not in LEEM | ESCREVEM:
        print(hora, origem, "origem desconhecida, função", lido[0])`,
        },
        { text: 'A saída tem três linhas: o historiador que escreveu no registrador 200, a origem desconhecida que consultou a função 3 e a mensagem fora do formato. As leituras e o ajuste da supervisão não geram aviso.' },
      ],
      conclusion: 'O programa não sabe se zero no registrador 200 é perigoso. A engenharia sabe. E há um ponto cego: um comando enviado **da própria supervisão**, já invadida, passaria sem aviso. Por isso a detecção de rede não substitui os limites físicos.',
    },
    commonErrors: [
      {
        error: 'Fazer uma varredura de portas na rede da planta',
        consequence: 'Equipamentos antigos podem travar com tráfego que não esperam, e o processo para.',
        detection: 'Procure na agenda de varreduras as faixas de endereço da planta. Se estiverem lá, suspenda e combine com a operação.',
      },
      {
        error: 'Ligar o sistema de segurança na mesma rede do controle comum',
        consequence: 'Um só invasor alcança o processo e o vigia, e a última barreira deixa de existir.',
        detection: 'A partir do desenho da rede, liste tudo o que alcança a estação de engenharia do sistema de segurança. O ideal é uma lista vazia.',
      },
      {
        error: 'Aplicar a política do escritório à sala de controle',
        consequence: 'Tela bloqueada ou reinício automático durante um alarme deixa o operador cego.',
        detection: 'Acompanhe um turno. Pergunte o que acontece com cada tela se ninguém tocar nela por 15 minutos.',
      },
    ],
    realWorldCase: {
      title: 'Triton: o ataque ao sistema de proteção',
      year: '2017',
      target: 'Uma petroquímica, com controladores Triconex',
      cveOrRef: 'ATT&CK C0030, CISA ICSA-18-107-02',
      impact: 'Controladores de segurança entraram em falha segura e pararam o processo. Não houve dano físico divulgado, mas o alvo era a barreira que protege vidas.',
      attackVector: 'O invasor obteve acesso remoto a uma estação de engenharia do sistema de segurança e usou um programa feito para conversar com os controladores e reprogramá-los. Uma diferença entre processadores redundantes disparou a parada.',
      lesson: 'Uma parada sem explicação merece investigação digital junto com a mecânica. E o sistema de proteção não pode depender da rede que ele vigia.',
    },
    quickCheck: {
      question: 'Às três da manhã, um alerta indica que a estação de supervisão de uma caldeira pode estar invadida. Qual é a primeira ação?',
      options: [
        'Desligar a estação pela rede, para conter o invasor logo no começo.',
        'Falar com a operação e decidir junto como manter o processo seguro.',
        'Reiniciar o controlador, para apagar qualquer lógica que foi alterada.',
        'Abrir um chamado e esperar a equipe de engenharia chegar às oito.',
      ],
      correctIndex: 1,
      explanation: 'Sem a tela, o operador pode perder a visão da caldeira. Quem conhece o processo decide se passa ao modo manual, se para ou se segue. Reiniciar o controlador interfere no processo, e esperar cinco horas também é uma escolha perigosa.',
    },
    extraChecks: [
      {
        question: 'Por que um comando Modbus enviado por um invasor costuma passar pelo antivírus sem aviso?',
        options: [
          'Porque o comando chega cifrado e o antivírus não tem a chave.',
          'Porque o antivírus ignora qualquer tráfego de uma rede interna.',
          'Porque o comando usa uma falha ainda não corrigida no controlador.',
          'Porque o comando é legítimo; só a origem e o momento são errados.',
        ],
        correctIndex: 3,
        explanation: 'O protocolo comum não identifica quem pede nem cifra. Não há falha sendo explorada: o controlador faz o que foi projetado para fazer. A detecção precisa conhecer quem costuma escrever, e quando.',
      },
      {
        question: 'A engenharia propõe usar um único computador para programar o controle comum e o sistema de segurança. Qual é a objeção principal?',
        options: [
          'Um único invasor nesse computador alcançaria o processo e a barreira.',
          'Os dois programas de engenharia disputariam a memória do computador.',
          'A norma impede que o mesmo engenheiro conheça os dois sistemas.',
          'O computador teria de ser atualizado com o dobro da frequência.',
        ],
        correctIndex: 0,
        explanation: 'A independência existe para que uma falha não leve à outra. O computador comum vira o ponto único. A pessoa pode ser a mesma, desde que o equipamento e o caminho sejam separados.',
      },
      {
        question: 'Um colega cita Oldsmar como prova de que hackers envenenaram a água de uma cidade. Qual resposta é a mais correta?',
        options: [
          'O caso está confirmado, e a água chegou contaminada a parte das casas.',
          'O caso foi inventado, e por isso o risco às estações de água é baixo.',
          'O FBI não confirmou a invasão; os alertas de 2026 são exemplos melhores.',
          'O caso foi confirmado em 2023, quando o FBI identificou o responsável.',
        ],
        correctIndex: 2,
        explanation: 'A versão inicial não se sustentou. Isso não reduz o risco: em 2026 houve ataques documentados a serviços de água. Usar o exemplo certo protege a sua credibilidade com a engenharia.',
      },
      {
        question: 'A reunião de risco de uma estação de tratamento vai começar. Qual pergunta abre melhor a conversa?',
        options: [
          'Quantas vulnerabilidades críticas há nos controladores da estação?',
          'Qual é o pior resultado físico, e o que o impede de acontecer hoje?',
          'Que ferramenta de detecção industrial cabe no orçamento do ano?',
          'Quais senhas dos operadores estão fora da política da empresa?',
        ],
        correctIndex: 1,
        explanation: 'A consequência reúne as áreas e revela as barreiras que já existem, inclusive as mecânicas. Vulnerabilidades, ferramentas e senhas entram depois, na ordem que o pior dia indicar.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-82r3: segurança de OT', url: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final' },
      { title: 'Mandiant: o ataque Triton', url: 'https://cloud.google.com/blog/topics/threat-intelligence/attackers-deploy-new-ics-attack-framework-triton/' },
      { title: 'MITRE ATT&CK: matriz para ICS', url: 'https://attack.mitre.org/matrices/ics/' },
      { title: 'CISA AA26-097A: ataques a controladores em 2026', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-097a' },
      { title: 'CyberScoop: o que mudou no caso Oldsmar', url: 'https://cyberscoop.com/water-oldsmar-incident-cyberattack/' },
    ],
  },
  {
    id: 'l-30-05',
    title: 'Defender a Planta: Proteger sem Parar',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Inventariar ouvindo, dar ao fornecedor uma porta com hora marcada, dividir em zonas e conduítes e treinar a operação manual.',
    objectives: [
      'Montar um inventário de OT sem enviar pacotes aos equipamentos',
      'Desenhar o acesso de um fornecedor que a operação consegue cortar',
      'Planejar a segmentação em etapas que a planta suporta',
    ],
    sections: [
      {
        heading: 'Dois dias sem aquecimento',
        body: [
          'Janeiro de 2024, Lviv, na Ucrânia. Faz frio abaixo de zero. Mais de 600 prédios perdem o aquecimento. Invasores enviaram comandos **Modbus** aos controladores, que passaram a informar medidas erradas. O conserto leva quase dois dias.',
          'A entrada provável aconteceu meses antes, por um roteador voltado para a internet. Entre ele, os servidores e os controladores não havia separação suficiente.',
          'O programa ligado ao caso, o **FrostyGoop**, fala um protocolo comum em todo o mundo. O que faltou ali também falta em muitos lugares.',
        ],
      },
      {
        heading: 'Primeiro, a confiança de quem opera',
        body: [
          'Um projeto de segurança na planta fracassa menos por tecnologia do que por chegada errada. Se o primeiro contato é uma proibição, o próximo desvio será escondido de você.',
        ],
        bullets: [
          'Tenha um **responsável com nome** na operação e outro na segurança. Mudança só com os dois.',
          'Trabalhe nas janelas que já existem. Toda mudança tem um plano de volta e alguém ao lado do equipamento.',
          'Siga as regras do local: treinamento, equipamento de proteção, permissão de trabalho. Elas valem para você.',
          'Leve algo útil logo no início, como uma cópia de segurança testada da lógica dos controladores.',
          'Pergunte pelos atalhos sem acusar. O modem esquecido apareceu porque alguém precisava resolver um problema às duas da manhã.',
        ],
      },
      {
        heading: 'Inventário: ouvir antes de perguntar',
        body: [
          'Uma varredura ativa faz perguntas a cada endereço. Em um servidor, não custa nada. Em um controlador antigo, pode custar a comunicação. O NIST recomenda testar esse tipo de ferramenta em equipamentos fora de operação e usar processo manual quando a automação não for viável.',
          'A alternativa é **ouvir**. O switch copia o tráfego para uma porta de espelhamento, e um sensor escuta sem enviar nada. Ele revela quem fala, com quem e por qual protocolo. Não vê o equipamento calado, nem o que está atrás de um cabo serial. Por isso, combine três fontes.',
        ],
        table: {
          headers: ['Fonte', 'O que mostra bem', 'O que deixa passar'],
          rows: [
            ['Escuta passiva', 'Conversas reais, inclusive as inesperadas', 'Equipamento desligado, serial, reserva'],
            ['Caminhada com a operação', 'Modems, notebooks, chaves físicas', 'O que mudou depois da visita'],
            ['Projetos e contratos', 'Modelo, versão, fornecedor', 'O que foi trocado sem registro'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Poucos campos, sempre atualizados',
          text: 'O guia da CISA e parceiros, de 2025, prioriza campos como função, criticidade, endereço, fabricante, modelo, protocolos, local e contas. Acrescente dois: **o que acontece se ele parar** e **quem chamar**. São os que você vai procurar no pior dia.',
        },
      },
      {
        heading: 'O fornecedor tem hora marcada',
        body: [
          'Quem fez a máquina precisa dar manutenção, muitas vezes a distância. O problema é o acesso permanente: uma VPN sempre ligada, uma senha usada por toda a equipe do fornecedor, um modem que ninguém na planta sabe desligar. O alerta de 2026 sobre controladores Siemens lembra que o dono, às vezes, **nem sabe** que o equipamento está exposto por um prestador.',
        ],
        diagram: {
          title: 'manutenção remota que a operação controla',
          actors: ['Técnico do fornecedor', 'Portal na DMZ', 'Operação', 'Máquina intermediária', 'Controlador'],
          steps: [
            { from: 0, to: 1, label: 'Conta própria e MFA' },
            { from: 1, to: 2, label: 'Pede abertura, com motivo' },
            { from: 2, to: 1, label: 'Libera por duas horas', tone: 'defense' },
            { from: 1, to: 3, label: 'Abre a sessão gravada', tone: 'defense' },
            { from: 3, to: 4, label: 'Só este equipamento' },
            { from: 2, to: 1, label: 'Encerra ou corta na hora', tone: 'defense' },
          ],
          caption: 'O computador do fornecedor nunca toca a rede da planta. Os arquivos entram por um ponto de verificação. A operação tem um botão para cortar e já o testou.',
        },
        bullets: [
          'Contas nominais, sem senha compartilhada. Quem sai do fornecedor perde o acesso no mesmo dia: ponha isso no contrato.',
          'Acesso fechado por padrão. Abrir é um evento com começo, fim e número de ordem de serviço.',
          'O notebook que o técnico traz também é uma ponte. Prefira uma estação da casa.',
          'Compare a lógica do controlador com a cópia de referência depois de cada visita.',
        ],
      },
      {
        heading: 'Zonas e conduítes, na prática',
        body: [
          'A aula de redes ensina a escrever regras com bloqueio por padrão. Na planta, a novidade é a ordem, o ritmo e a direção. Comece pelos cortes com maior efeito e menor risco para o processo.',
        ],
        bullets: [
          '**1. Tirar da internet**: nenhum controlador, tela ou modem com endereço público. É a primeira recomendação das autoridades e quase nunca afeta o processo.',
          '**2. Separar escritório e planta**: uma DMZ no meio. Nada atravessa direto. O dado do historiador é copiado para lá, e o escritório lê a cópia.',
          '**3. Isolar o sistema de segurança**: rede própria, sem caminho de volta.',
          '**4. Dividir a planta por processo**: a falha na linha 1 não alcança a linha 2.',
          '**5. Restringir comandos**: só a supervisão escreve nos controladores. Um firewall que entende o protocolo pode liberar leitura e barrar escrita.',
        ],
        callout: {
          type: 'warning',
          title: 'Observe antes de bloquear',
          text: 'Coloque as regras em modo de registro por um ciclo completo do processo, inclusive fechamento de mês e partida depois de uma parada. O fluxo que só ocorre na partida é exatamente o que você não pode bloquear.',
        },
      },
      {
        heading: 'Quando o dado só precisa sair',
        body: [
          'Muitos pedidos de conexão querem apenas ver números. Para isso existe o **diodo de dados**: um equipamento em que a transmissão só é possível em um sentido, por construção. O NIST dá o exemplo de um diodo entre os níveis 2 e 3, que protege a supervisão e os controladores de um problema vindo de cima. Não há regra para configurar errado.',
          'O preço é perder a volta. Atualizações, relógio e confirmações precisam de outro caminho. Em uma planta pequena, uma cópia por agendamento, iniciada de dentro para a DMZ, atende boa parte dos casos com menos custo.',
        ],
      },
      {
        heading: 'Falhas que não dá para corrigir hoje',
        body: [
          'A correção existe, mas a próxima parada é em outubro. Isso não é descuido: é a realidade do processo. O erro é não fazer nada até lá. Para cada falha, responda se o equipamento é alcançável, por quem, e o que a exploração causaria.',
        ],
        bullets: [
          '**Reduzir o alcance**: fechar o caminho no conduíte até a parada.',
          '**Desligar a função**: a página web do controlador, se ninguém usa.',
          '**Travar fisicamente**: chave na posição de operação, armário fechado.',
          '**Vigiar**: alerta para qualquer escrita ou mudança de programa naquele equipamento.',
          '**Marcar a data**: correção testada em um equipamento reserva e incluída na lista da parada.',
        ],
      },
      {
        heading: 'Vigiar o que quase não muda',
        body: [
          'Aqui a planta tem uma vantagem sobre o escritório: ela é repetitiva. Os mesmos equipamentos trocam as mesmas mensagens, dia após dia. Uma conversa nova quase sempre tem uma explicação, e vale a pena procurá-la.',
          'Escolha poucos alertas, combinados com a operação: escrita de origem nova, mudança de programa ou de modo no controlador, equipamento novo na rede, conexão para fora e acesso remoto fora da janela. Em Lviv, os invasores trocaram o firmware dos controladores por uma versão **sem monitoramento**. Portanto, silêncio também é alerta: um sensor que para de informar merece uma ligação.',
        ],
      },
      {
        heading: 'Operar no manual e voltar',
        body: [
          'O plano de resposta da planta começa com uma pergunta que o do escritório não tem: **conseguimos operar sem os computadores?** Por quanto tempo, com quantas pessoas, com quais medidores? As autoridades americanas incluem essa capacidade entre as medidas principais, e ela só existe se for treinada.',
          'Guarde fora da rede a lógica dos controladores, os projetos, as telas, as licenças e os instaladores nas versões certas. Uma cópia de segurança que ninguém restaurou em um equipamento reserva é uma esperança. Defina também o **plano de isolamento**: quem decide cortar a ligação com o escritório, qual cabo ou regra se usa e o que deixa de funcionar.',
          'Um bom primeiro trimestre cabe em quatro entregas: nada exposto à internet, inventário com dono, acesso de fornecedor com hora marcada e um exercício de operação manual.',
        ],
      },
    ],
    workedExample: {
      title: 'do tráfego observado à lista de conduítes',
      intro: 'Com registros de conexão coletados por escuta, o programa monta o inventário, propõe os conduítes entre zonas e aponta o que aparece de novo. Os endereços são fictícios, e nada é enviado à rede.',
      steps: [
        {
          text: 'Separe o período de aprendizado do período vigiado. As zonas vêm da conversa com a engenharia, e não do programa.',
          code: `from collections import defaultdict

ZONAS = {"10.40.1.": "controle", "10.40.2.": "supervisão", "10.40.3.": "dmz", "10.10.": "escritório"}
APRENDIZADO = [  # (dia, origem, destino, porta)
    (1, "10.40.2.10", "10.40.1.5", 502), (1, "10.40.2.10", "10.40.1.6", 502),
    (2, "10.40.2.30", "10.40.3.8", 5432), (2, "10.10.7.21", "10.40.3.8", 443),
    (3, "10.10.7.90", "10.40.1.6", 502), (9, "10.40.2.10", "10.40.1.5", 502),
]
VIGIADO = [
    (31, "10.40.2.10", "10.40.1.5", 502), (31, "10.40.2.30", "10.40.1.5", 502),
    (32, "10.40.1.6", "203.0.113.50", 443), (33, "10.40.2.10", "10.40.1.7", 502),
]

def zona(ip):
    return next((z for prefixo, z in ZONAS.items() if ip.startswith(prefixo)), "externo")`,
        },
        {
          text: 'Agrupe por conduíte e compare com o que o desenho permite. O aprendizado também pode conter erro: conversa antiga não é conversa aprovada.',
          code: `PERMITIDO = {("supervisão", "controle", 502), ("supervisão", "dmz", 5432), ("escritório", "dmz", 443)}

conduites = defaultdict(set)
for _, origem, destino, porta in APRENDIZADO:
    conduites[zona(origem), zona(destino), porta].add((origem, destino))

for chave, pares in sorted(conduites.items()):
    situacao = "ok" if chave in PERMITIDO else "REVER: " + ", ".join(f"{o} > {d}" for o, d in sorted(pares))
    print(f"{chave[0]} > {chave[1]}:{chave[2]}  {situacao}")`,
        },
        {
          text: 'No período vigiado, avise sobre qualquer par inédito e diga se ele ao menos respeita o desenho.',
          code: `conhecidos = {(o, d, p) for _, o, d, p in APRENDIZADO}
print("---")
for dia, origem, destino, porta in VIGIADO:
    if (origem, destino, porta) not in conhecidos:
        dentro = (zona(origem), zona(destino), porta) in PERMITIDO
        print(f"dia {dia}: {origem} > {destino}:{porta}", "novo, dentro do desenho" if dentro else "novo e FORA do desenho")`,
        },
        { text: 'No aprendizado, três conduítes estão certos, e um computador do escritório, `10.10.7.90`, falava direto com um controlador. No período vigiado, há três novidades. A mais grave é o controlador `10.40.1.6` tentando sair para a internet. As outras duas, `10.40.2.30` e `10.40.1.7`, respeitam o desenho e precisam de uma pergunta à engenharia.' },
      ],
      conclusion: 'Repare que o historiador, `10.40.2.30`, passou a falar com um controlador, e a regra por zona considerou isso normal. Zona grande demais esconde desvio. Uma melhoria é permitir escrita só a partir de `10.40.2.10`, e não da zona inteira.',
    },
    commonErrors: [
      {
        error: 'Deixar o acesso do fornecedor sempre ligado',
        consequence: 'Uma senha roubada do prestador abre a planta a qualquer hora, sem ninguém notar.',
        detection: 'Peça a lista de acessos remotos do último mês e compare com as ordens de serviço. Acesso sem ordem precisa de explicação.',
      },
      {
        error: 'Bloquear o que não apareceu em uma semana de observação',
        consequence: 'O fluxo da partida ou do fechamento mensal falha no pior momento.',
        detection: 'Mostre a lista de bloqueios a um operador experiente e pergunte o que acontece só uma vez por mês, por ano ou depois de uma parada.',
      },
      {
        error: 'Guardar a cópia da lógica na própria rede da planta',
        consequence: 'O ataque que derruba os controladores leva junto o que serviria para refazê-los.',
        detection: 'Escolha um controlador e restaure a cópia em um equipamento reserva, com a rede desligada. Marque o tempo.',
      },
    ],
    realWorldCase: {
      title: 'FrostyGoop: comandos legítimos, prédios frios',
      year: '2024',
      target: 'Empresa municipal de aquecimento em Lviv, Ucrânia',
      cveOrRef: 'ATT&CK C0041 e S1165',
      impact: 'Mais de 600 prédios ficaram sem aquecimento por quase dois dias, com temperatura abaixo de zero.',
      attackVector: 'Os invasores entraram, provavelmente, por uma falha em um roteador exposto, meses antes. Sem segmentação adequada, enviaram comandos Modbus aos controladores e instalaram neles um firmware sem monitoramento. A Dragos avalia que o FrostyGoop foi usado, com confiança moderada.',
      lesson: 'Feche o caminho até o controlador, já que ele obedece a quem chegar. E treine o conserto sem depender das medidas que o invasor pode falsificar.',
    },
    quickCheck: {
      question: 'Você precisa do inventário de uma linha de produção que não pode parar, com controladores de 2004. Como começar?',
      options: [
        'Escuta em porta espelhada, visita com a operação e leitura dos projetos.',
        'Varredura rápida de madrugada, quando a linha produz em ritmo menor.',
        'Agente instalado nos controladores, que envia os dados ao inventário.',
        'Lista de compras do financeiro, que já tem o modelo de cada máquina.',
      ],
      correctIndex: 0,
      explanation: 'Escutar não envia nada aos equipamentos, e as outras duas fontes cobrem o que não fala na rede. Uma varredura pode derrubar um controlador em qualquer horário, agentes não rodam ali, e a lista de compras não mostra trocas nem conexões.',
    },
    extraChecks: [
      {
        question: 'O fabricante exige VPN permanente para "monitorar a saúde da máquina". Qual contraproposta atende aos dois lados?',
        options: [
          'Aceitar a VPN, desde que a senha seja trocada a cada noventa dias.',
          'Recusar qualquer envio de dados e chamar o técnico só em caso de falha.',
          'Enviar as medidas pela DMZ e abrir acesso só com ordem de serviço.',
          'Aceitar a VPN, desde que ela termine na rede do escritório da empresa.',
        ],
        correctIndex: 2,
        explanation: 'Monitorar exige dados saindo, e não uma entrada aberta. A troca de senha não limita o alcance, e terminar no escritório cria uma ponte. Recusar tudo piora a manutenção e incentiva atalhos.',
      },
      {
        question: 'Uma falha crítica atinge um controlador, e a próxima parada é daqui a sete meses. O que fazer agora?',
        options: [
          'Aplicar a correção hoje, porque falhas críticas têm prazo de poucos dias.',
          'Aguardar a parada, porque a operação já registrou que aceita o risco.',
          'Trocar o controlador por um modelo novo antes do fim deste mês.',
          'Fechar o acesso a ele, vigiar escritas e agendar a correção testada.',
        ],
        correctIndex: 3,
        explanation: 'As medidas compensatórias reduzem o risco até a janela segura. Corrigir sem teste pode parar o processo, uma troca apressada traz riscos próprios, e aceitar sem fazer nada deixa sete meses de exposição.',
      },
      {
        question: 'No terceiro mês de vigilância, uma estação da supervisão conversa pela primeira vez com um controlador reserva. Como tratar?',
        options: [
          'Bloquear na hora, porque conversa nova na planta sempre é ataque.',
          'Perguntar à operação se houve teste ou troca e registrar a resposta.',
          'Ignorar, porque a origem e o destino pertencem a zonas permitidas.',
          'Incluir na lista de normais, já que o protocolo usado é o esperado.',
        ],
        correctIndex: 1,
        explanation: 'A planta é repetitiva, então a novidade merece uma pergunta. Pode ser uma troca legítima, e bloquear nesse momento causaria a falha. Ignorar ou aprovar sem perguntar desperdiça o alerta.',
      },
      {
        question: 'Qual destas conexões combina melhor com um diodo de dados?',
        options: [
          'Medidas de produção que o escritório acompanha em um painel.',
          'Manutenção remota do fabricante nos controladores da linha.',
          'Distribuição de correções para as estações da sala de controle.',
          'Ajuste de receitas enviado pelo escritório para a produção.',
        ],
        correctIndex: 0,
        explanation: 'O diodo só deixa passar em um sentido. O painel precisa apenas receber. Manutenção, correções e receitas exigem que algo entre na planta, por outro caminho, com controle.',
      },
    ],
    sources: [
      { title: 'Dragos: FrostyGoop', url: 'https://www.dragos.com/blog/protect-against-frostygoop-ics-malware-targeting-operational-technology' },
      { title: 'MITRE ATT&CK: o incidente FrostyGoop', url: 'https://attack.mitre.org/campaigns/C0041/' },
      { title: 'CISA e parceiros: inventário de ativos de OT', url: 'https://www.cisa.gov/resources-tools/resources/foundations-ot-cybersecurity-asset-inventory-guidance-owners-and-operators' },
      { title: 'NCSC: princípios de conectividade segura em OT', url: 'https://www.ncsc.gov.uk/collection/operational-technology/secure-connectivity' },
      { title: 'ISA: série ISA/IEC 62443', url: 'https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards' },
    ],
    browserLab: otZonesLab,
  },
];

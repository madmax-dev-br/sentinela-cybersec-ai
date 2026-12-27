import { CourseModule, Lesson } from '../types/course';
import { socialLessonsPart2 } from './curriculumSocialPart2';
import { inboxTriageLab } from './socialLabs';

const lessons: Lesson[] = [
  {
    id: 'l-18-01',
    title: 'Por Que Funciona: O Golpe Mira a Decisão',
    durationMin: 40,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Como um golpista monta um pretexto, quais pressões ele usa e por que a melhor defesa é olhar para o pedido, e não para a história.',
    objectives: [
      'Separar, em qualquer abordagem, o pretexto, a pressão e o pedido',
      'Reconhecer os gatilhos mais usados e a resposta prática para cada um',
      'Aplicar uma regra de verificação que funcione mesmo com cansaço e pressa',
    ],
    sections: [
      {
        heading: 'Uma ligação do suporte',
        body: [
          'Tarde de 14 de julho de 2020. Funcionários do Twitter recebem ligações do "suporte de TI" sobre um problema na VPN. Todos trabalham de casa, e a VPN vive falhando. A história faz sentido.',
          'Quem liga conhece dados pessoais do funcionário e indica uma página igual à verdadeira. Alguns desconfiam e avisam a equipe interna. Pelo menos um acredita.',
          'No dia seguinte, contas de políticos e empresários publicam um golpe de bitcoin. O relatório do regulador de Nova York resume: **nenhum programa malicioso, nenhuma falha explorada**. Só telefonemas.',
        ],
      },
      {
        heading: 'O que é engenharia social',
        body: [
          '**Engenharia social** é enganar uma pessoa para que ela faça algo que ajuda o atacante: entregar uma senha, aprovar um acesso, pagar uma conta, instalar um programa. O sistema funciona como foi projetado. Quem é desviada é a decisão.',
          'Isso explica por que ela convive tão bem com boas defesas técnicas. Um firewall não questiona um pagamento feito pela pessoa autorizada a pagar. Um antivírus não estranha uma senha digitada no teclado.',
          'E desfaz um mito: vítimas não são pessoas ingênuas. O golpe é escolhido para o momento, o cargo e a rotina de alguém. Um profissional de segurança cansado, esperando uma entrega, clica no aviso da entrega. Quem se considera imune costuma verificar menos.',
        ],
      },
      {
        heading: 'Três peças: pretexto, pressão e pedido',
        body: [
          'Quase toda abordagem pode ser desmontada em três peças. O **pretexto** é a história que explica o contato. A **pressão** é o que empurra você a agir agora. O **pedido** é a ação que o golpista precisa.',
          'O pretexto muda o tempo todo: entrega, banco, tribunal, suporte, parente. A pressão varia menos. O pedido quase não muda, porque existem poucas coisas de valor: dinheiro, credencial, código, acesso remoto e dados. Por isso, comece a análise pelo fim.',
        ],
        table: {
          headers: ['Peça', 'Pergunta a fazer', 'Exemplo no caso Twitter'],
          rows: [
            ['Pretexto', 'Que história explica este contato?', 'O suporte viu seu problema na VPN'],
            ['Pressão', 'O que acontece se eu esperar uma hora?', 'Você precisa da VPN para trabalhar'],
            ['Pedido', 'O que exatamente querem que eu faça?', 'Digitar a senha em uma página e aprovar o acesso'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Julgue o pedido, não a história',
          text: 'Discutir se a história é verdadeira é jogar no campo do golpista, que se preparou para isso. Pergunte: "se esta pessoa for quem diz, ela precisaria disto, por este caminho?". O suporte verdadeiro não precisa da sua senha.',
        },
      },
      {
        heading: 'As pressões mais comuns',
        body: [
          'As pressões funcionam porque se apoiam em qualidades. Queremos ajudar, respeitar quem manda, evitar prejuízo e resolver logo. O golpista não cria o impulso. Ele o aproveita.',
          'O fascículo do CERT.br sobre golpes lista sinais parecidos: ameaça, pressa, apelo afetivo, pedido de segredo, vantagem boa demais e obediência à autoridade. Veja o que cada um tenta impedir.',
        ],
        table: {
          headers: ['Pressão', 'Como aparece', 'O que tenta impedir', 'Resposta prática'],
          rows: [
            ['Urgência', 'Prazo de minutos', 'Que você pense', 'Adiar dez minutos, de propósito'],
            ['Autoridade', 'Diretoria, polícia, banco', 'Que você questione', 'Verificar igual para todos os cargos'],
            ['Medo', 'Bloqueio, processo, prejuízo', 'Que você fique calmo', 'Desligar e abrir o canal oficial'],
            ['Segredo', '"Não comente com ninguém"', 'Que alguém avise você', 'Contar a uma pessoa antes de agir'],
            ['Afeto', 'Parente ou amigo em apuros', 'Que você duvide', 'Ligar para o número antigo da pessoa'],
            ['Vantagem', 'Prêmio, desconto, reembolso', 'Que você compare', 'Procurar a oferta no site oficial'],
          ],
        },
      },
      {
        heading: 'O segredo é o sinal mais forte',
        body: [
          'Urgência existe na vida real. Contas vencem, e chefes têm pressa. Autoridade também é comum. Sozinhas, essas pressões geram muitos alarmes falsos, e quem grita "golpe" para todo pedido urgente deixa de ser ouvido.',
          'O pedido de **segredo** é diferente. Ele existe para afastar você de quem perceberia o engano: o colega ao lado, o gerente, a família. Empresas têm assuntos confidenciais, mas eles têm um processo conhecido, com pessoas autorizadas. Um segredo que nasce em uma ligação e exige quebrar o processo é motivo para parar.',
          'O mesmo vale para quem tenta manter você na linha. "Não desligue" serve para que você não consulte ninguém. Desligar não ofende nenhuma instituição séria.',
        ],
      },
      {
        heading: 'A pesquisa que vem antes',
        body: [
          'Um bom pretexto usa fatos. Eles vêm de lugares comuns: redes sociais, o site da empresa, vagas de emprego que citam os sistemas usados, vazamentos antigos com CPF e endereço. No caso Twitter, dados pessoais dos funcionários ajudaram a convencer os próprios donos.',
          'A conclusão prática é importante: **saber seus dados não prova nada**. Nome completo, CPF, os últimos números do cartão, o nome do seu gerente e a compra de ontem podem estar nas mãos de um estranho. Quem usa esses dados para se identificar está pedindo confiança com uma prova que não vale.',
          'Vale reduzir a exposição, sem ilusão. Faça uma busca pelo seu nome e pelo da empresa, e veja o que um estranho aprende em meia hora: quem paga as contas, quem está de férias, qual fornecedor atende. Remova o que não precisa estar ali e avise as pessoas mais expostas.',
        ],
      },
      {
        heading: 'Quem inicia o contato muda tudo',
        body: [
          'Existe uma assimetria que serve de defesa. Quando **você** liga para o número do cartão, sabe com quem fala. Quando **ligam** para você, não sabe. O número exibido na tela pode ser falsificado, e o nome do remetente é um texto livre.',
          'A regra que nasce daí tem o nome de **confirmação por outro canal**: encerre o contato recebido e inicie outro, por um caminho que você já conhecia antes. O número informado na própria mensagem não serve. Ele leva de volta ao golpista.',
        ],
        diagram: {
          title: 'o mesmo pedido, com confirmação por outro canal',
          actors: ['Golpista', 'Você', 'Cadastro', 'Pessoa verdadeira'],
          steps: [
            { from: 0, to: 1, label: 'História, pressa e pedido', tone: 'attack' },
            { from: 0, to: 1, label: '"Se quiser, ligue neste número"', tone: 'attack' },
            { from: 1, to: 0, label: 'Encerra sem discutir', tone: 'defense' },
            { from: 1, to: 2, label: 'Busca o contato já conhecido' },
            { from: 1, to: 3, label: 'Liga e pergunta', tone: 'defense' },
            { from: 3, to: 1, label: '"Não pedi nada disso"', tone: 'defense' },
          ],
          caption: 'O golpista controla tudo o que está na conversa dele. Ele não controla um canal que já existia antes. Por isso, o contato vem do cadastro, e nunca da mensagem.',
        },
      },
      {
        heading: 'Uma regra que funciona em um dia ruim',
        body: [
          'Conselhos como "fique atento" falham, porque atenção acaba. Uma boa regra é curta e dispara por algo fácil de perceber. Esta cabe em um cartão:',
        ],
        bullets: [
          '**Pare** quando houver dinheiro, senha, código, acesso ou dados de outras pessoas. Esses cinco pedidos são o gatilho, qualquer que seja a história.',
          '**Troque de canal**: desligue, feche a mensagem e procure o contato que você já tinha.',
          '**Conte a alguém** antes de agir. Explicar o caso em voz alta costuma revelar o que está estranho.',
          '**Relate** mesmo que não tenha caído. Outras pessoas estão recebendo a mesma abordagem neste momento.',
        ],
      },
      {
        heading: 'Se você já respondeu',
        body: [
          'Perceber no meio do caminho é comum, e o que se faz em seguida vale mais do que o erro. Corte o contato sem se justificar. Não tente enganar o golpista de volta, nem negociar.',
          'Depois, pense no que foi entregue. Uma senha pede troca e encerramento das sessões abertas. Dinheiro pede contato imediato com o banco, assunto da quarta aula. Um programa instalado pede desligar a rede do aparelho e chamar o suporte. Dados pessoais pedem atenção redobrada, porque o próximo golpe virá mais convincente.',
          'Na empresa, avise a segurança em minutos, com o que você lembra. No caso Twitter, alguns funcionários relataram as ligações. Relatos assim, quando chegam a uma equipe pronta para agir, são a forma mais barata de detectar um ataque em andamento.',
        ],
      },
    ],
    workedExample: {
      title: 'decidir pelo pedido, sem julgar a história',
      intro: 'Este programa transforma a regra em código. Repare no que ele ignora: o motivo alegado e o cargo de quem pede não mudam a decisão.',
      steps: [
        {
          text: 'Liste os pedidos sensíveis e escreva a decisão. O contato só conta como verificado se você o iniciou por um canal que já conhecia.',
          code: `SENSIVEIS = {"dinheiro", "senha", "codigo", "acesso", "dados"}
NUNCA = {"senha", "codigo"}

def decidir(pedido, eu_iniciei, canal_do_cadastro, segredo=False, **alegacoes):
    if pedido in NUNCA and not eu_iniciei:
        return "recusar e relatar"
    if pedido not in SENSIVEIS:
        return "seguir a rotina"
    if eu_iniciei and canal_do_cadastro and not segredo:
        return "seguir o processo"
    return "parar e confirmar por outro canal"`,
        },
        {
          text: 'Teste com cinco situações. As alegações entram só como registro.',
          code: `casos = [
    ("suporte pede a senha", dict(pedido="senha", eu_iniciei=False, canal_do_cadastro=False, cargo="TI")),
    ("diretora pede pagamento", dict(pedido="dinheiro", eu_iniciei=False, canal_do_cadastro=False, cargo="diretora")),
    ("liguei ao numero que veio no SMS", dict(pedido="dinheiro", eu_iniciei=True, canal_do_cadastro=False)),
    ("liguei ao fornecedor pelo cadastro", dict(pedido="dinheiro", eu_iniciei=True, canal_do_cadastro=True)),
    ("colega pergunta o horario", dict(pedido="informacao publica", eu_iniciei=False, canal_do_cadastro=False)),
]
for nome, c in casos:
    print(f"{nome}: {decidir(**c)}")`,
        },
        {
          text: 'A saída:',
          code: `# suporte pede a senha: recusar e relatar
# diretora pede pagamento: parar e confirmar por outro canal
# liguei ao numero que veio no SMS: parar e confirmar por outro canal
# liguei ao fornecedor pelo cadastro: seguir o processo
# colega pergunta o horario: seguir a rotina`,
        },
        { text: 'O terceiro caso é o mais instrutivo. A pessoa ligou por iniciativa própria e se sentiu segura, mas o número veio do SMS. Ela telefonou para o golpista.' },
      ],
      conclusion: 'O código não detecta golpes. Ele garante que os pedidos perigosos passem por um caminho que o golpista não controla, sejam verdadeiros ou falsos. Essa troca é boa: verificar um pedido legítimo custa minutos.',
    },
    commonErrors: [
      {
        error: 'Confirmar a história com a própria pessoa que ligou',
        consequence: 'O golpista responde bem a todas as perguntas, porque se preparou. A conversa aumenta a confiança em vez de testá-la.',
        detection: 'Lembre-se da última vez em que você confirmou algo por telefone. De onde veio o número discado: do seu cadastro ou de quem fez o contato?',
      },
      {
        error: 'Aceitar dados pessoais como prova de identidade',
        consequence: 'Qualquer pessoa com um vazamento antigo passa pela verificação.',
        detection: 'Leia o roteiro do seu atendimento. Se CPF, data de nascimento e endereço bastam para alterar uma conta, o roteiro está vencido.',
      },
      {
        error: 'Abrir exceção para cargos altos',
        consequence: 'O golpista escolhe se passar justamente por quem não é questionado.',
        detection: 'Pergunte a quem paga as contas: "se a presidente ligar agora e pedir pressa, o que você faz?". A resposta deve ser a mesma de qualquer outro pedido.',
      },
    ],
    realWorldCase: {
      title: 'Twitter: as contas mais famosas do mundo, por telefone',
      year: '2020',
      target: 'Twitter e usuários de alta visibilidade',
      cveOrRef: 'Relatório do NYDFS, outubro de 2020',
      impact: 'Foram comprometidas 130 contas, e 45 publicaram mensagens. O golpe rendeu cerca de US$ 118 mil em bitcoin. O regulador destacou que o mesmo acesso poderia ter manipulado mercados ou eleições.',
      attackVector: 'Os invasores ligaram para vários funcionários fingindo ser do suporte e falaram de um problema real, a VPN. A página falsa repassava a senha ao sistema verdadeiro, que enviava um pedido de aprovação ao celular. Alguns aprovaram. Com o primeiro acesso, eles estudaram a empresa e chegaram a quem podia usar as ferramentas internas.',
      lesson: 'Um pretexto apoiado em um problema verdadeiro convence. O relatório recomenda segunda aprovação para ações sensíveis e chaves físicas de autenticação, que teriam barrado esse caminho.',
    },
    quickCheck: {
      question: 'Alguém liga em nome do seu banco, informa seu CPF e sua última compra e pede que você confirme um código recebido por SMS. O que os dados corretos provam?',
      options: [
        'Que a ligação vem do banco, pois só ele conhece a sua última compra.',
        'Que a pessoa tem seus dados, o que não diz nada sobre quem ela é.',
        'Que a conta já foi invadida e que o código serve para recuperá-la.',
        'Que o atendimento é legítimo, desde que o número exibido confira.',
      ],
      correctIndex: 1,
      explanation: 'Dados pessoais circulam em vazamentos e não identificam quem liga. O número exibido pode ser falsificado. O código é o que falta ao golpista, e nenhum banco precisa que você o dite.',
    },
    extraChecks: [
      {
        question: 'Um SMS avisa sobre uma compra suspeita e traz um 0800. Você liga para ele. Essa confirmação foi feita por outro canal?',
        options: [
          'Sim, porque a iniciativa de ligar foi sua, e não de quem enviou o SMS.',
          'Sim, porque números 0800 só são concedidos a empresas verificadas.',
          'Não, porque a confirmação precisa ser feita sempre em uma agência.',
          'Não, porque o número veio da mensagem que você queria confirmar.',
        ],
        correctIndex: 3,
        explanation: 'O canal precisa existir antes do contato: o verso do cartão ou o aplicativo. Criminosos usam números 0800, como mostrou uma operação da Polícia Federal em 2026. A agência é uma opção, mas não a única.',
      },
      {
        question: 'Qual destes elementos mais justifica interromper um pedido vindo da diretoria?',
        options: [
          'A orientação de não comentar o pagamento com ninguém do setor.',
          'O prazo curto, porque o contrato precisa ser assinado ainda hoje.',
          'O valor alto, acima da média dos pagamentos feitos naquele mês.',
          'O tom seco da mensagem, sem saudação e com erros de digitação.',
        ],
        correctIndex: 0,
        explanation: 'O segredo afasta você de quem notaria o problema. Prazos curtos e valores altos existem em pedidos verdadeiros e já devem ter controles próprios. Tom e ortografia dizem muito pouco.',
      },
      {
        question: 'Por que analisar primeiro o pedido, e não a história?',
        options: [
          'Porque a história costuma ter erros de português que confundem a análise.',
          'Porque a história só pode ser verificada pela polícia, com ordem judicial.',
          'Porque as histórias mudam sempre, e os pedidos perigosos são poucos.',
          'Porque os pedidos verdadeiros nunca envolvem dinheiro nem credenciais.',
        ],
        correctIndex: 2,
        explanation: 'Dinheiro, senha, código, acesso e dados formam uma lista curta e estável. Pedidos verdadeiros também envolvem dinheiro, e por isso a resposta é verificar, e não recusar tudo.',
      },
      {
        question: 'Você percebe que digitou a senha do trabalho em uma página falsa há cinco minutos. Qual é a melhor sequência?',
        options: [
          'Trocar a senha, encerrar as sessões abertas e avisar a segurança agora.',
          'Observar a conta por um dia e avisar a segurança se algo aparecer nela.',
          'Voltar à página falsa e digitar uma senha errada para confundir o golpista.',
          'Apagar a mensagem e o histórico do navegador, para que o link não abra mais.',
        ],
        correctIndex: 0,
        explanation: 'O golpista pode usar a senha em segundos. Esperar dá tempo a ele, e apagar a mensagem destrói a pista que protegeria os colegas. Voltar à página só aumenta a exposição.',
      },
    ],
    sources: [
      { title: 'NYDFS: relatório sobre a invasão do Twitter (PDF)', url: 'https://www.dfs.ny.gov/system/files/documents/2026/07/Twitter-Investigation-Report.pdf' },
      { title: 'CERT.br: Golpes, não se deixe enganar (PDF)', url: 'https://cartilha.cert.br/fasciculos/golpes/fasciculo-golpes.pdf' },
      { title: 'Polícia Federal: Operação Linha Fantasma', url: 'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/06/pf-deflagra-operacao-contra-fraudes-com-falsas-centrais-telefonicas' },
    ],
  },
  {
    id: 'l-18-02',
    title: 'Phishing Moderno: Ler o Cabeçalho e o Link',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Páginas intermediárias, QR code e ClickFix, e como usar remetente, autenticação e endereço para separar o golpe da mensagem legítima.',
    objectives: [
      'Encontrar o domínio real em um link e compará-lo com o do remetente',
      'Interpretar SPF, DKIM, DMARC e Return-Path sem tratar "pass" como selo de confiança',
      'Reconhecer o ClickFix e agir nos primeiros minutos depois de um clique',
    ],
    sections: [
      {
        heading: 'O CAPTCHA que pedia um atalho',
        body: [
          'Julho de 2025. A CISA e o FBI publicam um alerta sobre o grupo de ransomware Interlock. Em alguns casos, a entrada não usou nenhuma falha de programa.',
          'A pessoa abria uma página e encontrava uma verificação de "não sou um robô". Em vez de escolher imagens, ela recebia instruções: abrir a janela Executar do Windows, colar e confirmar. O que estava na área de transferência era um comando do atacante.',
          'A técnica se chama **ClickFix**. O programa malicioso não precisou invadir o computador. **A própria pessoa o executou.**',
        ],
      },
      {
        heading: 'Quatro formatos que você vai encontrar',
        body: [
          'O phishing clássico, com um link para uma página que copia a senha, continua existindo. Os formatos abaixo surgiram para contornar as defesas que ele provocou. A coluna mais útil é a última.',
        ],
        table: {
          headers: ['Formato', 'O que faz', 'Que defesa contorna', 'O que ainda protege'],
          rows: [
            ['Página intermediária', 'Repassa senha e código ao site real e copia a sessão', 'MFA por código', 'Passkey ou chave física'],
            ['QR code', 'Esconde o endereço em uma imagem', 'Filtro de links do e-mail', 'Ler o endereço antes de abrir'],
            ['ClickFix', 'Convence a pessoa a colar um comando', 'Bloqueio de anexos e downloads', 'Nunca colar comando de uma página'],
            ['Serviço legítimo', 'Usa um arquivo compartilhado em plataforma conhecida', 'Reputação do domínio', 'Confirmar quem compartilhou'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Onde aprofundar',
          text: 'A página intermediária é explicada passo a passo na aula "Passkeys e MFA Resistente a Phishing". O que acontece com a sessão roubada está em "Autenticação, Sessão e Autorização". Aqui, o assunto é reconhecer a mensagem antes disso.',
        },
      },
      {
        heading: 'ClickFix: a regra de uma linha',
        body: [
          'O pretexto varia: um CAPTCHA, um erro para corrigir, um documento que não abre, uma atualização. O pedido é sempre o mesmo: copiar algo de uma página e colar na janela Executar, no PowerShell ou no Terminal. Muitas vezes, a página já copiou o comando para você, sem mostrar o que é.',
          'A regra é curta: **nenhum site precisa que você cole um comando para provar que é humano ou para ver um documento**. Um CAPTCHA de verdade termina dentro do navegador.',
          'Na empresa, some barreiras técnicas. Quem não usa a janela Executar no trabalho pode tê-la desativada por política. O registro de comandos do PowerShell permite descobrir o que foi executado. E o alerta mais valioso é a pessoa dizer: "colei uma coisa estranha".',
        ],
      },
      {
        heading: 'Ler um link da direita para a esquerda',
        body: [
          'Em um endereço, o que manda é o **domínio registrado**: a parte imediatamente antes da primeira barra, lida da direita para a esquerda. Tudo o que vem antes dela são subdomínios, e o dono do domínio escreve ali o que quiser.',
          'Em `https://banco-atlas.example.verifica-conta.example/entrar`, o dono é `verifica-conta.example`. O nome do banco é enfeite. Em `https://banco-atlas.example@verifica-conta.example`, tudo o que vem antes do `@` é ignorado como destino. Já em `https://app.banco-atlas.example/x`, o dono é mesmo `banco-atlas.example`.',
          'Domínios brasileiros pedem um cuidado a mais: em `loja.com.br`, o domínio registrado tem três partes, porque `com.br` é um sufixo público. E o cadeado só informa que a conversa com aquele domínio é cifrada. Um site falso também tem cadeado.',
        ],
        bullets: [
          'No computador, passe o mouse sobre o link e leia o endereço no rodapé da janela. No celular, toque e segure.',
          'No QR code, leia o endereço que a câmera mostra antes de abrir. Em locais públicos, confira se não há um adesivo por cima.',
          'Encurtadores e plataformas de envio escondem o destino. Se a mensagem importa, digite você mesmo o endereço do serviço.',
        ],
      },
      {
        heading: 'Cabeçalhos: o bastidor da mensagem',
        body: [
          'O nome exibido no e-mail é texto livre. O **cabeçalho completo** conta mais. No Gmail, use "Mostrar original"; no Outlook do computador, abra a mensagem, vá em Arquivo e depois em Propriedades.',
          'Três verificações aparecem resumidas em uma linha chamada `Authentication-Results`. O tema terá uma aula completa no módulo de endpoint e e-mail. Para ler uma mensagem, isto basta:',
        ],
        table: {
          headers: ['Campo', 'Pergunta que responde', 'Cuidado'],
          rows: [
            ['From', 'Quem a mensagem diz ser?', 'Pode ser falsificado se o DMARC não proteger'],
            ['Return-Path', 'Para onde voltam os erros de entrega?', 'Ser diferente é comum em plataformas de envio'],
            ['SPF', 'Este servidor pode enviar pelo domínio do Return-Path?', 'Quebra quando a mensagem é encaminhada'],
            ['DKIM', 'O domínio em `d=` assinou, e o conteúdo está intacto?', 'O domínio que assina pode não ser o do From'],
            ['DMARC', 'SPF ou DKIM passou **e combina** com o domínio do From?', 'Fala do domínio que aparece no From, e não da empresa que você imagina'],
            ['Received', 'Por quais servidores a mensagem passou?', 'Só confie nas linhas escritas pelos seus servidores'],
          ],
        },
      },
      {
        heading: 'O que "pass" garante',
        body: [
          'Um `dmarc=pass` prova que a mensagem veio do domínio que aparece no remetente. Só isso. Um golpista registra `atlas-bloqueio.example`, configura tudo direito e recebe três "pass". A autenticação está certa; o domínio é que não é o do banco.',
          'O inverso também acontece. Uma lista de discussão ou um encaminhamento quebra o SPF de uma mensagem honesta. Se a assinatura DKIM sobreviver e combinar com o remetente, o DMARC ainda passa. Um `spf=fail` isolado, portanto, não condena ninguém.',
          'E há o caso mais difícil: a **caixa verdadeira invadida**. Tudo passa, o domínio é o certo, e a mensagem até responde a uma conversa antiga. Nenhum cabeçalho revela isso. O que revela é o pedido, como uma mudança de conta bancária, e a confirmação por outro canal.',
        ],
        diagram: {
          title: 'três "pass" para o domínio errado',
          actors: ['Golpista', 'Domínio parecido', 'Seu servidor de e-mail', 'Você'],
          steps: [
            { from: 0, to: 1, label: 'Registra e configura SPF, DKIM e DMARC', tone: 'attack' },
            { from: 1, to: 2, label: 'Envia como atlas-bloqueio.example', tone: 'attack' },
            { from: 2, to: 1, label: 'Consulta as regras desse domínio' },
            { from: 2, to: 3, label: 'Entrega com dmarc=pass' },
            { from: 3, to: 3, label: 'Compara com o domínio do cadastro', tone: 'defense' },
          ],
          caption: 'O servidor respondeu à pergunta dele: a mensagem veio desse domínio? A sua pergunta é outra: esse é o domínio da empresa que eu conheço?',
        },
      },
      {
        heading: 'Uma ordem de leitura que economiza tempo',
        body: [
          'Ninguém abre o cabeçalho de todo e-mail. Reserve isso para o que pede algo sensível ou parece fora do lugar, e siga sempre a mesma ordem:',
        ],
        bullets: [
          '**Pedido**: há dinheiro, senha, código, acesso ou dados? Se não houver, o risco já caiu muito.',
          '**Domínio do From**: é exatamente o do seu cadastro? Compare letra por letra.',
          '**DMARC**: passou para esse domínio? Se um remetente que sempre passa hoje falhou, pare.',
          '**Links**: o domínio registrado é o da empresa, ou de uma plataforma conhecida que ela usa?',
          '**Contexto**: você esperava isto? O valor, a data e o canal são os de sempre?',
          '**Decisão**: rotina, golpe ou confirmar por outro canal. "Não sei" é uma resposta válida e leva à terceira opção.',
        ],
      },
      {
        heading: 'O legítimo que parece golpe',
        body: [
          'Empresas sérias enviam mensagens péssimas: domínios que ninguém conhece, links de rastreamento, assunto em letras maiúsculas e prazo para hoje. Quem marca tudo como golpe perde contas, prazos e a confiança dos colegas.',
          'Por isso, o treino precisa incluir mensagens boas. A pergunta a fazer é "o que esta evidência prova?". Um Return-Path estranho sugere uma plataforma de envio. Um erro de português sugere pressa. Já um domínio que não é o da empresa, somado a um pedido de senha, é evidência forte.',
          'Se a sua empresa é a que assusta os clientes, conserte: use sempre o mesmo domínio, avise no site quais endereços utiliza e não peça login por link.',
        ],
      },
      {
        heading: 'Cliquei. E agora?',
        body: [
          'Clicar, por si só, raramente é o fim. O que importa é o que aconteceu depois, e a ordem das ações muda conforme o caso.',
        ],
        bullets: [
          '**Só abri a página**: feche, relate e siga atento. Guarde o endereço para a equipe de segurança.',
          '**Digitei a senha**: troque-a pelo site verdadeiro, em outro aparelho se possível, e **encerre todas as sessões**. Com uma página intermediária, só trocar a senha pode deixar a sessão roubada ativa.',
          '**Aprovei um acesso ou ditei um código**: faça o mesmo e confira se surgiu um novo dispositivo, uma nova chave ou uma regra de encaminhamento de e-mail.',
          '**Colei um comando ou abri um programa**: tire o aparelho da rede, não o desligue sem orientação e chame a segurança. Troque as senhas a partir de **outro** aparelho.',
        ],
      },
      {
        heading: 'Relatar bem ajuda todo mundo',
        body: [
          'Use o botão de relato do programa de e-mail, se houver. Ele envia a mensagem com os cabeçalhos. Encaminhar do jeito comum descarta justamente a parte que a equipe precisa ler. Sem o botão, encaminhe **como anexo**.',
          'Do lado da equipe, um relato permite procurar a mesma mensagem nas outras caixas, removê-la, bloquear o domínio e descobrir quem clicou. Responda a quem relatou, mesmo que seja só "era legítima, obrigado". Quem nunca recebe resposta para de avisar.',
          'No laboratório desta aula, você vai triar 14 mensagens de uma empresa fictícia. Algumas legítimas parecem golpe, e alguns golpes passam em todas as verificações.',
        ],
      },
    ],
    workedExample: {
      title: 'ler cabeçalho e link sem abrir a mensagem',
      intro: 'Este programa usa só a biblioteca padrão do Python. Ele extrai o remetente, a autenticação e o destino real dos links, e compara tudo com o cadastro. As duas mensagens são fictícias.',
      steps: [
        {
          text: 'Descubra o domínio dono de um endereço. Usar os dois últimos rótulos basta para `.example`; em produção, use a Public Suffix List, por causa de sufixos como `com.br`.',
          code: `import re
from email import message_from_string
from email.utils import parseaddr
from urllib.parse import urlsplit

CADASTRO = {"banco-atlas.example", "transportes-serra.example"}

def dono(host):
    return ".".join(host.lower().rstrip(".").split(".")[-2:])

print(dono(urlsplit("https://banco-atlas.example.atlas-bloqueio.example/entrar").hostname))
print(dono(urlsplit("https://banco-atlas.example@atlas-bloqueio.example/").hostname))
print(dono(urlsplit("https://app.banco-atlas.example/x").hostname))`,
        },
        {
          text: 'Leia a mensagem. O programa só aceita o resultado escrito pelo servidor da própria empresa, porque um golpista pode incluir uma linha igual por conta própria.',
          code: `MEU_SERVIDOR = "mx.ceramica-ipe.example"

def ler(texto):
    m = message_from_string(texto)
    nome, endereco = parseaddr(m["From"])
    remetente = dono(endereco.split("@")[1])
    dmarc = "sem resultado"
    for linha in m.get_all("Authentication-Results", []):
        servidor, _, resto = linha.partition(";")
        achado = re.search(r"dmarc=(\\w+)", resto)
        if servidor.strip() == MEU_SERVIDOR and achado:
            dmarc = achado[1]
    links = {dono(urlsplit(u).hostname) for u in re.findall(r"https?://\\S+", m.get_payload())}
    return {"nome": nome, "remetente": remetente, "no cadastro": remetente in CADASTRO,
            "dmarc": dmarc, "links fora do remetente": sorted(links - {remetente})}`,
        },
        {
          text: 'Compare duas mensagens. A primeira passa em tudo e é golpe. A segunda traz um "pass" escrito por outro servidor.',
          code: `m1 = """From: "Banco Atlas" <seguranca@atlas-bloqueio.example>
Return-Path: <seguranca@atlas-bloqueio.example>
Authentication-Results: mx.ceramica-ipe.example; spf=pass; dkim=pass; dmarc=pass

https://banco-atlas.example.atlas-bloqueio.example/entrar
"""
m2 = """From: Cobranca <cobranca@transportes-serra.example>
Return-Path: <a19@servidor-barato.example>
Authentication-Results: mx.servidor-barato.example; dmarc=pass
Authentication-Results: mx.ceramica-ipe.example; spf=fail; dkim=none; dmarc=fail

https://faturas-serra.example/2201
"""
for m in (m1, m2):
    print(ler(m))`,
        },
        {
          text: 'A saída completa:',
          code: `# atlas-bloqueio.example
# atlas-bloqueio.example
# banco-atlas.example
# {'nome': 'Banco Atlas', 'remetente': 'atlas-bloqueio.example', 'no cadastro': False, 'dmarc': 'pass', 'links fora do remetente': []}
# {'nome': 'Cobranca', 'remetente': 'transportes-serra.example', 'no cadastro': True, 'dmarc': 'fail', 'links fora do remetente': ['faturas-serra.example']}`,
        },
      ],
      conclusion: 'As duas mensagens falham em testes diferentes. Na primeira, o domínio autenticado não é o do banco. Na segunda, o domínio é o certo, mas não foi ele que enviou. É por isso que você precisa das duas perguntas: "é autêntico?" e "é quem eu conheço?".',
    },
    commonErrors: [
      {
        error: 'Tratar "pass" como selo de mensagem segura',
        consequence: 'O golpe enviado de um domínio parecido, bem configurado, ganha a sua confiança.',
        detection: 'Pegue um e-mail publicitário indesejado e abra o cabeçalho. É provável que as três verificações tenham passado.',
      },
      {
        error: 'Trocar a senha e esquecer as sessões',
        consequence: 'Quem copiou o cookie pela página intermediária pode continuar dentro da conta.',
        detection: 'Na sua conta de e-mail, encontre hoje a lista de sessões e dispositivos. Se você não sabe onde ela fica, não saberá em um incidente.',
      },
      {
        error: 'Encaminhar o phishing do jeito comum para a segurança',
        consequence: 'Os cabeçalhos originais se perdem, e a equipe não consegue achar as outras cópias.',
        detection: 'Envie uma mensagem de teste pelo botão de relato e peça à equipe que mostre o Return-Path original.',
      },
    ],
    browserLab: inboxTriageLab,
    realWorldCase: {
      title: 'Interlock: ransomware que entrou por um CAPTCHA falso',
      year: '2025',
      target: 'Empresas e infraestrutura crítica na América do Norte e na Europa',
      cveOrRef: 'CISA AA25-203A',
      impact: 'O grupo copiava os dados antes de cifrar os sistemas e usava as duas coisas para pressionar as vítimas. O alerta conjunto reúne CISA, FBI, o departamento de saúde americano e o MS-ISAC.',
      attackVector: 'O FBI observou entradas por sites legítimos comprometidos e, em alguns casos, por ClickFix: um CAPTCHA falso orientava a pessoa a abrir a janela Executar, colar e confirmar um comando de PowerShell.',
      lesson: 'Quando a pessoa executa o comando, o bloqueio de anexos não ajuda. Ensine a regra de nunca colar comandos vindos de páginas e limite, por política, quem pode executá-los.',
    },
    quickCheck: {
      question: 'Um e-mail do "Banco Atlas" vem de `aviso@atlas-clientes.example`, com SPF, DKIM e DMARC aprovados. Seu cadastro diz `banco-atlas.example`. O que concluir?',
      options: [
        'É legítimo, porque as três verificações só passam para remetentes confiáveis.',
        'É legítimo, mas o banco usa uma plataforma de envio com outro Return-Path.',
        'É inconclusivo, porque o DMARC precisa ser repetido em outro servidor.',
        'É suspeito: a mensagem é autêntica de um domínio que não é o do banco.',
      ],
      correctIndex: 3,
      explanation: 'A autenticação confirma o domínio que está no From, e ele é outro. Uma plataforma de envio mudaria o Return-Path, mas manteria o domínio do banco no From. Repetir a verificação daria o mesmo resultado.',
    },
    extraChecks: [
      {
        question: 'Uma página pede, para provar que você é humano, que abra a janela Executar, cole e aperte Enter. O que fazer?',
        options: [
          'Colar primeiro em um editor de texto e executar se parecer inofensivo.',
          'Fechar a página, não colar nada e relatar o endereço à segurança.',
          'Seguir, desde que o endereço tenha cadeado e o site seja conhecido.',
          'Seguir em uma janela anônima, para que o site não acesse suas senhas.',
        ],
        correctIndex: 1,
        explanation: 'Nenhum CAPTCHA sai do navegador. Sites conhecidos podem estar comprometidos, comandos podem estar disfarçados, e a janela anônima não limita um programa executado no computador.',
      },
      {
        question: 'Qual é o domínio dono de `https://correio.suporte-ti.example/login?site=empresa.example`?',
        options: [
          '`empresa.example`, porque aparece no fim do endereço completo.',
          '`correio.example`, porque junta o começo e o fim do nome.',
          '`suporte-ti.example`, porque é o que vem logo antes da barra.',
          '`login.example`, porque é a página que o navegador vai abrir.',
        ],
        correctIndex: 2,
        explanation: 'O domínio termina na primeira barra. O que vem depois, inclusive `empresa.example`, é só um parâmetro que qualquer um escreve. `correio` é um subdomínio.',
      },
      {
        question: 'Uma mensagem mostra spf=fail, dkim=pass (d=parceiro.example) e dmarc=pass. O From é `ana@parceiro.example`, e ela chegou por uma lista. Como interpretar?',
        options: [
          'O encaminhamento quebrou o SPF, e a assinatura do parceiro continua válida.',
          'A mensagem é falsa, porque uma verificação reprovada invalida as outras duas.',
          'O DMARC está com defeito, porque deveria exigir SPF e DKIM ao mesmo tempo.',
          'A caixa da Ana foi invadida, porque o servidor de origem não é o habitual.',
        ],
        correctIndex: 0,
        explanation: 'O DMARC pede que pelo menos uma das duas passe e combine com o From. Listas trocam o servidor de envio e derrubam o SPF. Nada disso indica, nem descarta, uma caixa invadida.',
      },
      {
        question: 'Um fornecedor antigo, com DMARC aprovado e na mesma conversa de sempre, pede pagamento em outra conta. O que o cabeçalho resolve?',
        options: [
          'Tudo: com DMARC aprovado no domínio certo, o pedido pode ser atendido.',
          'Nada: cabeçalhos são texto livre e podem ser escritos pelo remetente.',
          'Só a origem: a caixa pode estar invadida, e é preciso ligar ao cadastro.',
          'Só o conteúdo: o DKIM garante que o número da conta é do fornecedor.',
        ],
        correctIndex: 2,
        explanation: 'O resultado escrito pelo seu servidor é confiável e confirma o domínio. O DKIM garante que o texto não mudou no caminho, e não que ele é verdadeiro. A conta nova se confirma por telefone já conhecido.',
      },
    ],
    sources: [
      { title: 'CISA AA25-203A: ransomware Interlock', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-203a' },
      { title: 'MITRE ATT&CK: copiar e colar malicioso (T1204.004)', url: 'https://attack.mitre.org/techniques/T1204/004/' },
      { title: 'RFC 8601: cabeçalho Authentication-Results', url: 'https://www.rfc-editor.org/rfc/rfc8601' },
      { title: 'RFC 9989: DMARC', url: 'https://www.rfc-editor.org/rfc/rfc9989' },
      { title: 'Google: ver o cabeçalho completo de um e-mail', url: 'https://support.google.com/mail/answer/29436?hl=pt-BR' },
    ],
  },
  {
    id: 'l-18-03',
    title: 'Voz, Vídeo e IA: Quando Ver Não Basta',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Ligações falsas, voz clonada e deepfake em videochamada, e por que a resposta está no processo, e não na busca por defeitos na imagem.',
    objectives: [
      'Explicar por que reconhecer voz e rosto deixou de ser prova de identidade',
      'Criar uma verificação que funcione em família, no suporte e no financeiro',
      'Desenhar regras de pagamento que resistam a uma reunião inteira falsa',
    ],
    sections: [
      {
        heading: 'A reunião em que só uma pessoa era real',
        body: [
          'Hong Kong, janeiro de 2024. Alguém do financeiro da Arup, empresa britânica de engenharia, entra em uma videochamada com executivos. As vozes e os rostos são conhecidos. Pedem transferências.',
          'Ao final, foram **15 transferências**, somando cerca de 200 milhões de dólares de Hong Kong, ou US$ 26 milhões. Segundo a polícia, todos os outros participantes eram imitações, feitas a partir de vídeos públicos.',
          'A empresa declarou depois que nenhum sistema interno foi comprometido. O ataque passou por uma pessoa autorizada, fazendo o trabalho dela.',
        ],
      },
      {
        heading: 'Três nomes para não confundir',
        body: [
          '**Vishing** é o phishing por voz: uma ligação com pretexto. Dispensa qualquer tecnologia nova: basta um telefone e uma boa história. **Clonagem de voz** é gerar, com IA, uma fala que imita alguém a partir de gravações. **Deepfake** é o termo geral para imagem, vídeo ou áudio sintético que se passa por real.',
          'A IA não inventou o golpe. Ela barateou partes dele: textos sem erros em qualquer idioma, vozes parecidas, fotos de perfis que não existem. O FBI alertou, no fim de 2024, que criminosos usam essas ferramentas para ganhar escala e para apagar sinais que antes denunciavam a fraude.',
          'Uma consequência prática: aposente o conselho de procurar erros de português. Ele deixa passar os golpes bem escritos e acusa colegas que digitam com pressa.',
        ],
      },
      {
        heading: 'O que a polícia contou sobre o vídeo',
        body: [
          'Um detalhe do caso Arup vale mais do que a tecnologia. Segundo a polícia de Hong Kong, os vídeos eram **pré-gravados** e não houve diálogo com a vítima. A reunião funcionou como uma encenação: autoridade, colegas presentes e um pedido.',
          'Isso mostra o que realmente convenceu. A presença de várias pessoas conhecidas dá a sensação de que o assunto já foi discutido e aprovado. Quem discordaria sozinho, na frente da diretoria?',
          'A tecnologia avança, e hoje há ferramentas que respondem ao vivo. Não conte com a próxima encenação sendo tão limitada. A defesa precisa funcionar mesmo que a imitação seja perfeita.',
        ],
        diagram: {
          title: 'o mesmo pedido, com e sem processo',
          actors: ['Falsos executivos', 'Analista', 'Sistema de pagamento', 'Aprovador', 'Executivo real'],
          steps: [
            { from: 0, to: 1, label: 'Videochamada com pedido urgente', tone: 'attack' },
            { from: 1, to: 2, label: 'Registra o pedido' },
            { from: 2, to: 1, label: 'Beneficiário novo: exige retorno', tone: 'defense' },
            { from: 1, to: 4, label: 'Liga para o ramal do cadastro', tone: 'defense' },
            { from: 4, to: 1, label: '"Não participei dessa reunião"', tone: 'defense' },
            { from: 1, to: 3, label: 'Bloqueia e relata', tone: 'defense' },
          ],
          caption: 'Em nenhum passo alguém precisou decidir se o vídeo era falso. O sistema fez uma pergunta que a encenação não consegue responder.',
        },
      },
      {
        heading: 'Procurar defeitos ajuda pouco',
        body: [
          'Listas de sinais circulam muito: piscadas estranhas, mãos deformadas, boca fora de sincronia. O próprio FBI sugere observar imperfeições. Use como motivo para **desconfiar**, nunca como motivo para **confiar**.',
          'Há duas razões. Os defeitos diminuem a cada versão das ferramentas. E uma chamada verdadeira, em uma rede ruim, também trava, borra e perde a sincronia. Quem decide pela imagem erra dos dois lados.',
        ],
        table: {
          headers: ['Teste', 'O que ele prova', 'Vale como única defesa?'],
          rows: [
            ['A voz é igual', 'Que existe uma gravação da pessoa', 'Não'],
            ['O rosto se move bem', 'Que a ferramenta é boa, ou a pessoa é real', 'Não'],
            ['Virar o rosto ou passar a mão na frente', 'Que ferramentas simples falhariam', 'Não, só como apoio'],
            ['Palavra combinada antes', 'Que a pessoa conhece o combinado', 'Em família, ajuda muito'],
            ['Ligação de volta ao contato do cadastro', 'Que o dono daquele contato confirma', 'Sim, somada a uma segunda aprovação'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Biometria também é imitada',
          text: 'Se um serviço libera acesso só por reconhecimento de voz, trate isso como um risco. A voz é pública para quem publica vídeos. Peça outro fator de verificação.',
        },
      },
      {
        heading: 'Em família: uma palavra e um hábito',
        body: [
          'O golpe do parente em apuros ficou mais convincente com a voz clonada. Uma ligação chorosa, barulho ao fundo e um pedido de Pix. O CERT.br e o FBI recomendam a mesma medida simples: combinar uma **palavra secreta** com as pessoas próximas.',
          'Escolha algo que não esteja nas redes sociais, combine pessoalmente e treine uma vez. O nome do cachorro não serve. Se a pessoa esquecer a palavra na hora do nervosismo, use o hábito que não depende de memória: **desligue e ligue para o número antigo**.',
          'Explique o motivo a quem é mais visado, sem assustar. Uma frase ajuda: "se eu precisar mesmo de dinheiro, não vou ficar bravo por você conferir".',
        ],
      },
      {
        heading: 'No suporte: o atendente é o alvo',
        body: [
          'O golpe também funciona ao contrário. No aviso atualizado em julho de 2025 sobre o grupo Scattered Spider, a CISA e o FBI descrevem ligações em que o criminoso finge ser um **funcionário** e pede ao suporte a troca da senha e a transferência da MFA para um aparelho novo.',
          'As ligações vêm em camadas. As primeiras só descobrem como funciona a redefinição. As seguintes juntam as informações pedidas. A última faz o pedido, já com todas as respostas certas.',
          'O roteiro do suporte, portanto, não pode depender de perguntas com resposta pesquisável. A aula "Passkeys e MFA Resistente a Phishing" trata da recuperação de conta em detalhe. Para esta aula, guarde três regras:',
        ],
        bullets: [
          'O atendente **liga de volta** para o número do cadastro, ou confirma com o gestor por um canal interno.',
          'Trocar a MFA de uma conta com privilégios exige uma **segunda pessoa** e gera aviso ao dono da conta em todos os canais antigos.',
          'Ligações que só perguntam "como funciona a redefinição?" são registradas. Três delas no mesmo dia são um alerta.',
        ],
      },
      {
        heading: 'No financeiro: regras que não olham o rosto',
        body: [
          'O caso Arup teve 15 transferências. Cada uma era uma nova chance de o processo intervir. Um bom processo faz perguntas sobre o **pagamento**, e não sobre a pessoa que o pediu.',
        ],
        bullets: [
          '**Beneficiário novo**: exige confirmação por um contato que já existia, e o primeiro pagamento espera um prazo mínimo.',
          '**Soma por período**: o limite vale para o total pago ao mesmo destino, ou pedido pela mesma pessoa, em alguns dias. Fatiar não adianta.',
          '**Dois aprovadores independentes**: o segundo consulta a evidência por conta própria. Dois participantes da mesma reunião falsa valem por um.',
          '**Reunião não aprova**: a chamada pode discutir, mas a aprovação só existe no sistema, com a conta de cada aprovador.',
          '**Direito de parar**: qualquer pessoa pode segurar um pagamento por algumas horas, e ninguém é cobrado por isso.',
        ],
      },
      {
        heading: 'O que dizer na hora',
        body: [
          'Muita gente percebe algo errado e segue em frente por não saber como interromper sem ofender. Frases prontas tiram esse peso. "Vou desligar e ligar para o seu ramal, é a regra para todo mundo." "Não consigo fazer por aqui; abra o pedido no sistema, e eu acompanho." "Preciso de dez minutos e já retorno."',
          'Quem é verdadeiro espera. Quem insiste, ameaça ou oferece outro número acabou de lhe dar uma informação. A direção tem um papel nisso: quando um diretor é submetido à regra e agradece, a empresa inteira aprende que verificar é normal.',
        ],
      },
      {
        heading: 'Reduzir a matéria-prima, com realismo',
        body: [
          'Executivos dão entrevistas, e pessoas publicam vídeos. Não é possível apagar a própria voz da internet. Limite o que não precisa ser público, principalmente gravações internas de reuniões, organogramas e agendas de viagem.',
          'Concentre o esforço no que você controla: os caminhos por onde o dinheiro e o acesso saem. Se eles exigem uma confirmação independente, a qualidade da imitação deixa de importar.',
          'Se receber um áudio ou um vídeo falso, preserve o arquivo original, o número, a data e o convite da reunião. Reencaminhar por aplicativos costuma comprimir a mídia e apagar informações úteis para a investigação.',
        ],
      },
    ],
    workedExample: {
      title: 'um processo que barra a reunião falsa',
      intro: 'Vamos escrever as regras de pagamento de uma empresa fictícia e aplicá-las a uma sequência de pedidos feitos em uma videochamada. O programa não recebe a informação de que a chamada é falsa.',
      steps: [
        {
          text: 'Defina os dados e as regras. A soma considera os últimos sete dias, por solicitante e por beneficiário.',
          code: `from datetime import date, timedelta

LIMITE = 20_000          # acima disto, dois aprovadores e retorno de ligação
JANELA = timedelta(days=7)
CONHECIDOS = {"Transportes Serra"}

def travas(pedido, historico):
    recentes = [p for p in historico if pedido["dia"] - p["dia"] < JANELA]
    def soma(campo):
        return pedido["valor"] + sum(p["valor"] for p in recentes if p[campo] == pedido[campo])
    faltam = []
    novo = pedido["para"] not in CONHECIDOS
    alto = max(soma("para"), soma("pediu")) > LIMITE
    if (novo or alto) and not pedido.get("retorno_cadastro"):
        faltam.append("ligar para o contato do cadastro")
    if alto and len(set(pedido.get("aprovadores", [])) - {pedido["pediu"]}) < 2:
        faltam.append("dois aprovadores independentes")
    return faltam`,
        },
        {
          text: 'Aplique a uma sequência: um frete comum, três pedidos fatiados na "reunião" e um pagamento alto feito do jeito certo.',
          code: `d = date(2026, 11, 3)
pedidos = [
    dict(dia=d, pediu="Joana", para="Transportes Serra", valor=4_800),
    dict(dia=d, pediu="Diretor", para="Conta A", valor=15_000),
    dict(dia=d, pediu="Diretor", para="Conta B", valor=15_000),
    dict(dia=d + timedelta(days=1), pediu="Diretor", para="Conta C", valor=15_000, aprovadores=["Diretor", "Ivo"]),
    dict(dia=d + timedelta(days=9), pediu="Joana", para="Transportes Serra", valor=60_000,
         retorno_cadastro=True, aprovadores=["Ivo", "Marta"]),
]
historico = []
for p in pedidos:
    f = travas(p, historico)
    print(f'{p["para"]} R$ {p["valor"]}: {"liberado" if not f else "PARADO: " + "; ".join(f)}')
    historico.append(p)`,
        },
        {
          text: 'A saída:',
          code: `# Transportes Serra R$ 4800: liberado
# Conta A R$ 15000: PARADO: ligar para o contato do cadastro
# Conta B R$ 15000: PARADO: ligar para o contato do cadastro; dois aprovadores independentes
# Conta C R$ 15000: PARADO: ligar para o contato do cadastro; dois aprovadores independentes
# Transportes Serra R$ 60000: liberado`,
        },
        { text: 'O pedido da Conta A já parou por ser um beneficiário novo. A partir da Conta B, a soma por solicitante revelou o fatiamento. Na Conta C, o próprio Diretor constava como aprovador e não foi contado.' },
      ],
      conclusion: 'O programa conta também os pedidos parados, e isso é proposital: tentativas repetidas são um sinal. Ele não sabe o que é deepfake e não precisa saber. O pagamento alto e verdadeiro passou, porque alguém fez a ligação e duas pessoas aprovaram.',
    },
    commonErrors: [
      {
        error: 'Treinar as pessoas para achar defeitos no vídeo',
        consequence: 'Elas ganham confiança em um teste que falha contra ferramentas melhores e que acusa chamadas verdadeiras com conexão ruim.',
        detection: 'Leia o material de treinamento. Se ele termina em "observe as mãos" e não diz para quem ligar, falta a parte principal.',
      },
      {
        error: 'Contar como duas aprovações o "sim" de duas pessoas na mesma chamada',
        consequence: 'As duas foram enganadas pela mesma encenação. Existe um controle, e não dois.',
        detection: 'Escolha um pagamento alto recente e peça a evidência que o segundo aprovador consultou sozinho.',
      },
      {
        error: 'Suporte que redefine MFA com perguntas pessoais',
        consequence: 'Quem pesquisou o funcionário assume a conta, com senha e segundo fator novos.',
        detection: 'Com autorização, peça a um colega que ligue ao suporte dizendo ter trocado de celular. Anote o que foi exigido dele.',
      },
    ],
    realWorldCase: {
      title: 'Arup: 15 transferências depois de uma videochamada',
      year: '2024',
      target: 'Escritório de Hong Kong da Arup, empresa britânica de engenharia',
      impact: 'Cerca de HK$ 200 milhões, ou US$ 26 milhões, foram enviados aos golpistas. A Arup confirmou em maio de 2024 que era a vítima e que vozes e imagens falsas foram usadas.',
      attackVector: 'Criminosos se passaram por executivos, entre eles o diretor financeiro, em uma videochamada com vários participantes. A polícia disse que as imitações usaram vídeos e áudios públicos, que o material era pré-gravado e que só a vítima era real.',
      lesson: 'Nenhum sistema foi invadido. O controle que faltou é de processo: confirmar por um canal já conhecido e exigir aprovações independentes, por mais convincente que seja a reunião.',
    },
    quickCheck: {
      question: 'Em uma videochamada, a diretora pede um pagamento a um beneficiário novo. A imagem é perfeita. O que fazer?',
      options: [
        'Pedir que ela vire o rosto e, se a imagem não falhar, fazer o pagamento.',
        'Registrar o pedido no sistema e ligar para o ramal dela que está no cadastro.',
        'Pagar uma parte pequena primeiro, para testar se o destino é verdadeiro.',
        'Gravar a chamada e pagar, já que a gravação comprova quem fez o pedido.',
      ],
      correctIndex: 1,
      explanation: 'A ligação ao ramal conhecido usa um canal fora do controle de quem montou a chamada. Testes visuais falham contra ferramentas melhores, um pagamento pequeno já é prejuízo e a gravação só documenta a fraude.',
    },
    extraChecks: [
      {
        question: 'Seu pai recebe uma ligação com a sua voz, chorando e pedindo um Pix. Qual orientação dada antes seria mais útil?',
        options: [
          'Fazer perguntas sobre a infância, que só alguém da família saberia responder.',
          'Prestar atenção em ruídos metálicos e em pausas estranhas durante a fala.',
          'Mandar só metade do valor e esperar uma mensagem de texto de confirmação.',
          'Desligar e ligar para o seu número de sempre, ou pedir a palavra combinada.',
        ],
        correctIndex: 3,
        explanation: 'Desligar e retornar tira o golpista da conversa. A infância costuma estar nas redes sociais, os ruídos somem com ferramentas melhores, e metade do valor continua sendo prejuízo.',
      },
      {
        question: 'O suporte recebeu, no mesmo dia, quatro ligações perguntando como funciona a troca de MFA. Ninguém pediu a troca. Como tratar?',
        options: [
          'Como possível preparação de ataque: registrar e avisar a segurança.',
          'Como dúvida comum: publicar o passo a passo completo no site aberto.',
          'Como erro de sistema: abrir um chamado para a equipe de telefonia.',
          'Como irrelevante: só registrar quando alguém pedir de fato a troca.',
        ],
        correctIndex: 0,
        explanation: 'O aviso sobre o Scattered Spider descreve esse padrão: primeiro aprender o procedimento, depois juntar as respostas e só então pedir. Publicar o passo a passo entregaria a primeira etapa.',
      },
      {
        question: 'Por que limitar cada pagamento a R$ 20 mil não resolveria sozinho um caso como o da Arup?',
        options: [
          'Porque o limite só valeria para pagamentos feitos dentro do mesmo país.',
          'Porque golpistas sempre pedem valores menores do que o limite interno.',
          'Porque o total pode ser dividido em várias transferências, como ocorreu.',
          'Porque a videochamada autoriza qualquer valor, conforme o regulamento.',
        ],
        correctIndex: 2,
        explanation: 'Foram 15 transferências. O limite precisa considerar a soma por beneficiário e por solicitante em um período. Uma chamada não deveria autorizar valor nenhum.',
      },
      {
        question: 'Qual destas regras depende de a pessoa perceber que o vídeo é falso?',
        options: [
          'Exigir retorno ao contato do cadastro para todo beneficiário novo.',
          'Suspender o pagamento quando a boca parecer fora de sincronia.',
          'Somar os pedidos feitos pela mesma pessoa em um prazo de sete dias.',
          'Aceitar aprovação só no sistema, com a conta de cada um dos aprovadores.',
        ],
        correctIndex: 1,
        explanation: 'A sincronia da boca exige julgar a imagem, e isso falha com ferramentas boas ou com rede ruim. As outras três olham para o pagamento e funcionam mesmo com uma imitação perfeita.',
      },
    ],
    sources: [
      { title: 'Hong Kong Free Press/AFP: o relato da polícia', url: 'https://hongkongfp.com/2024/02/05/multinational-loses-hk200-million-to-deepfake-video-conference-scam-hong-kong-police-say/' },
      { title: 'CNN: Arup confirma que foi a vítima', url: 'https://edition.cnn.com/2024/05/16/tech/arup-deepfake-scam-loss-hong-kong-intl-hnk' },
      { title: 'FBI IC3: uso de IA generativa em fraudes', url: 'https://www.ic3.gov/PSA/2024/PSA241203' },
      { title: 'CISA AA23-320A: Scattered Spider (julho de 2025)', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a' },
      { title: 'CERT.br: Golpes, não se deixe enganar (PDF)', url: 'https://cartilha.cert.br/fasciculos/golpes/fasciculo-golpes.pdf' },
    ],
  },
  ...socialLessonsPart2,
];

export const socialModule: CourseModule = {
  id: 'mod-18',
  number: 'B6',
  title: 'Base: Engenharia Social & Fraudes',
  subtitle: 'Do pretexto ao Pix: ler mensagens e cabeçalhos, resistir a voz e vídeo falsos, agir nos primeiros minutos e desenhar processos que aguentam uma boa mentira.',
  category: 'fundamentos',
  aiFocus: false,
  icon: 'Users',
  accentColor: 'emerald',
  estimatedHours: 230 / 60,
  tags: ['Phishing', 'ClickFix', 'Deepfake', 'Pix e MED', 'SPF/DKIM/DMARC', 'Processos'],
  lessons,
};

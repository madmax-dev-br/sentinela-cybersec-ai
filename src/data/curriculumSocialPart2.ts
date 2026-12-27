import { Lesson } from '../types/course';
import { paymentFraudLab } from './socialLabs';

export const socialLessonsPart2: Lesson[] = [
  {
    id: 'l-18-04',
    title: 'Fraudes no Brasil: Pix, Falsa Central, Chip e Boleto',
    durationMin: 50,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Como funcionam os golpes mais comuns, o que as regras do Pix oferecem em dezembro de 2026 e o que fazer nos primeiros minutos.',
    objectives: [
      'Executar, na ordem certa, as ações dos primeiros minutos depois de um golpe',
      'Explicar o que o MED faz, os prazos dele e os casos que ele não cobre',
      'Configurar limites, aparelho e linha telefônica para reduzir o prejuízo',
    ],
    sections: [
      {
        heading: 'A compra que nunca existiu',
        body: [
          'Chega um SMS sobre uma compra suspeita, com um 0800 para cancelar. Você liga. A gravação parece a do banco, e o atendente é educado. Ele pede dados e orienta alguns "procedimentos de segurança".',
          'Em 2 de junho de 2026, a Polícia Federal deflagrou a Operação Linha Fantasma contra um esquema desse tipo. A investigação começou com uma operadora de telefonia, que notou o envio em massa das mensagens.',
          'O grupo, segundo a PF, usava empresas formalmente abertas para parecer legítimo. **A vítima ligava para o golpista achando que tinha tomado cuidado.**',
        ],
      },
      {
        heading: 'Primeiros minutos: faça nesta ordem',
        body: [
          'Comece por aqui, mesmo que você leia o resto depois. O dinheiro do Pix pula de conta em conta, e o bloqueio só alcança o que ainda estiver lá. **Contestar vem antes de entender, de contar para a família e de fazer o boletim.**',
        ],
        bullets: [
          '**1. Corte o contato.** Desligue, não discuta e não envie mais nada, nem para "liberar o estorno".',
          '**2. Conteste no banco agora.** No aplicativo, abra a área Pix, escolha a transação e conteste por golpe ou fraude. Isso aciona o MED. Se não conseguir entrar, ligue para o número do verso do cartão. Anote o protocolo.',
          '**3. Peça o bloqueio** do aplicativo, da senha e dos cartões se você passou dados, instalou algo ou perdeu o aparelho.',
          '**4. Isole o aparelho** se instalou um aplicativo indicado pelo golpista: tire-o da rede e use **outro** para trocar senhas, começando pelo e-mail, e encerrar sessões. O CERT.br orienta restaurar o celular às configurações de fábrica.',
          '**5. Ficou sem sinal de repente?** Fale com a operadora por outro telefone. Pode ser sequestro da linha.',
          '**6. Guarde provas**: comprovantes, conversas, números, links, horários e protocolos.',
          '**7. Registre o boletim de ocorrência**, em geral pela internet, com essas provas.',
          '**8. Não resolveu?** Reclame no Banco Central e procure o Procon. Consulte o Registrato para achar contas e dívidas abertas em seu nome.',
        ],
        callout: {
          type: 'danger',
          title: 'O segundo golpe',
          text: 'Depois do prejuízo, aparecem "advogados", "peritos" e "funcionários do Banco Central" que prometem recuperar o valor mediante uma taxa. Quem já caiu uma vez vira um alvo preferido. Contestar o Pix no seu banco não exige pagar nada a ninguém.',
        },
      },
      {
        heading: 'MED: como o dinheiro pode voltar',
        body: [
          'O **Mecanismo Especial de Devolução** é o procedimento do Pix para casos de fraude. Ele vale mesmo que você tenha digitado a senha, porque o consentimento foi obtido com um golpe. Coação e roubo do celular também entram.',
          'Na versão antiga, a cobrança chegava só à primeira conta, que os golpistas esvaziam depressa. A versão atual, conhecida como **MED 2.0**, usa um processo que o Banco Central chama de recuperação de valores. Ele rastreia as transações seguintes e bloqueia saldo em **várias contas** do caminho. O uso é obrigatório para as instituições desde 2 de fevereiro de 2026, e o rastreamento ganhou profundidade em 11 de maio.',
          'O banco deve abrir o processo logo após a sua reclamação. O guia do Banco Central recomenda até 10 minutos e diz que ele não deve julgar o mérito nem exigir boletim de ocorrência nesse momento.',
        ],
        diagram: {
          title: 'a recuperação de valores em um golpe',
          actors: ['Você', 'Seu banco', 'Banco Central (DICT)', 'Banco da conta 1', 'Banco da conta 2'],
          steps: [
            { from: 0, to: 1, label: 'Contesta no aplicativo', tone: 'defense' },
            { from: 1, to: 2, label: 'Abre a recuperação de valores', tone: 'defense' },
            { from: 2, to: 3, label: 'Notifica: bloqueie o saldo' },
            { from: 2, to: 4, label: 'Rastreia e notifica também' },
            { from: 3, to: 2, label: 'Analisa em até 7 dias' },
            { from: 1, to: 2, label: 'Pede a devolução em até 72 h' },
            { from: 4, to: 1, label: 'Devolve o saldo bloqueado' },
          ],
          caption: 'O DICT é o diretório de chaves do Pix. O bloqueio ocorre quando o banco de destino recebe a notificação; por isso, cada minuto antes da contestação conta. A devolução pode ser parcial, ou nenhuma, se não houver saldo.',
        },
      },
      {
        heading: 'Prazos e limites do MED',
        body: [
          'Os prazos abaixo estão na versão 4.4 do guia do Banco Central, consultada em dezembro de 2026. Regras do Pix mudam com frequência. Confira a versão vigente antes de orientar alguém.',
        ],
        table: {
          headers: ['Etapa', 'Prazo', 'O que lembrar'],
          rows: [
            ['Contestar o Pix enviado', 'Até 80 dias da transação', 'É o máximo. A chance real está nos primeiros minutos'],
            ['Análise pelos bancos que receberam', 'Até 7 dias corridos', 'O saldo encontrado fica bloqueado'],
            ['Seu banco pedir a devolução', 'Até 72 horas depois da análise', 'Acompanhe pelo protocolo no aplicativo'],
            ['Cada banco devolver', 'Até 6 horas após receber o pedido', 'Os pedidos são feitos em sequência'],
            ['Contestar uma devolução indevida', 'Até 80 dias da devolução', 'Eram 30 dias até agosto de 2026'],
          ],
        },
        bullets: [
          '**Não cobre**: Pix enviado por engano, arrependimento, produto atrasado ou diferente sem fraude, nem dinheiro que o golpista já gastou com um vendedor de boa-fé.',
          '**Não cobre boleto nem cartão**: o MED é do Pix. No cartão, conteste a compra com o emissor. No boleto, avise o seu banco e a empresa cobrada imediatamente.',
          '**Recebeu um Pix "por engano"?** Use a função **devolver** da própria transação. Fazer um Pix novo para outra chave pode custar duas vezes, porque o golpista também contesta o original.',
        ],
      },
      {
        heading: 'Travas que já existem, e como usá-las',
        body: [
          'Parte da defesa é automática. O **bloqueio cautelar** permite ao banco de quem recebe reter um Pix suspeito por até 72 horas, para analisar. Outras travas dependem dos seus ajustes, e vale fazê-los hoje. As regras da tabela vêm das Instruções Normativas 512 (limites) e 491 (aparelhos).',
        ],
        table: {
          headers: ['Trava', 'Regra do Banco Central', 'O que fazer'],
          rows: [
            ['Limite noturno', 'R$ 1.000 para pessoa física, em geral das 20h às 6h, salvo se você pedir outro valor', 'Mantenha, ou reduza'],
            ['Reduzir limite', 'O banco deve atender na hora', 'Baixe os limites que você não usa'],
            ['Aumentar limite', 'Só passa a valer entre 24 e 48 horas', 'Desconfie de quem pede para você aumentar'],
            ['Aparelho não cadastrado', 'Até R$ 200 por Pix e R$ 1.000 por dia', 'Revise a lista de aparelhos no aplicativo'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Ajuste de cinco minutos',
          text: 'Abra o aplicativo do banco, reduza o limite noturno, remova aparelhos antigos e ative avisos de movimentação. Depois, ligue o BC Protege+, serviço do Banco Central que ajuda a impedir a abertura de contas com o seu CPF.',
        },
      },
      {
        heading: 'Falsa central: o roteiro e a resposta',
        body: [
          'O nome do golpe muda, mas o caminho é estável: um susto, uma transferência entre "setores" para dar realismo e um pedido final. O número exibido pode ser igual ao do banco, porque a identificação de chamadas pode ser falsificada.',
          'A Febraban publicou, em julho de 2026, o que os bancos **nunca** fazem. Decore a lista, porque ela resolve a dúvida sem exigir nenhuma análise da ligação:',
        ],
        bullets: [
          'Ligar pedindo senha, token ou dados pessoais e financeiros.',
          'Pedir uma transferência para resolver um problema, "testar" o Pix ou levar o dinheiro a uma "conta segura".',
          'Pedir a instalação ou a atualização de um aplicativo.',
          'Mandar um motoboy buscar o cartão.',
          'Pressionar para que você resolva tudo naquele momento.',
        ],
      },
      {
        heading: 'Sequestro da linha: quando o sinal some',
        body: [
          'No **SIM swap**, o criminoso convence a operadora, engana ou alicia alguém dela, e passa o seu número para um chip dele. Também pode usar a portabilidade. A partir daí, ele recebe suas ligações e os códigos por SMS.',
          'A Anatel descreve o primeiro sinal: o telefone para de ligar e de usar dados **fora do Wi-Fi**. Se o Wi-Fi funciona e a linha não, em um lugar onde sempre houve sinal, fale com a operadora por outro aparelho, avise o banco e registre o boletim.',
          'A prevenção é tirar valor do seu número. Troque o SMS por aplicativo autenticador ou passkey, começando pelo e-mail. Ponha senha (PIN) no chip, o que impede o uso dele em outro aparelho se for furtado. Ative a verificação em duas etapas do aplicativo de mensagens.',
          'A regra também está mudando. Em outubro de 2026, a Anatel aprovou a validação facial para linhas móveis de pessoas físicas. Para troca de chip e portabilidade, as operadoras têm até 31 de dezembro de 2027. Até lá, não conte com ela.',
        ],
      },
      {
        heading: 'Boleto adulterado: olhe quem recebe',
        body: [
          'O boleto falso pode ter logotipo, valor e vencimento corretos. Pode vir de um e-mail invadido, de um site falso de segunda via ou de um programa malicioso no computador. O que o golpista precisa mudar é o **destino do dinheiro**, e isso aparece antes de você confirmar.',
          'Na tela de pagamento, compare o nome e o CNPJ do **beneficiário** com o contrato ou uma fatura antiga paga. Se aparecer uma pessoa física ou uma empresa desconhecida, pare. Algumas empresas usam intermediários de pagamento; nesse caso, confirme com o SAC, por um número que não esteja no boleto.',
          'O **DDA**, oferecido pelos bancos, mostra os boletos registrados em seu CPF ou CNPJ direto no aplicativo. Ele reduz a dependência do e-mail e do papel. Mesmo assim, confira se você reconhece a dívida, porque uma cobrança indevida também pode ser registrada.',
        ],
      },
      {
        heading: 'O que diz a lei',
        body: [
          'O artigo 171 do Código Penal trata do estelionato. O parágrafo 2º-A prevê a **fraude eletrônica**: quando o golpe usa informações dadas pela vítima, ou por alguém enganado, por redes sociais, telefone, e-mail fraudulento e meios parecidos. A pena é de **4 a 8 anos de reclusão, e multa**.',
          'Em 2026, a Lei 15.397 atualizou esse texto e incluiu a duplicação de dispositivo e os aplicativos de internet. Também criou a figura da **cessão de conta laranja**: ceder uma conta bancária, de graça ou por dinheiro, para movimentar recursos do crime. "Emprestar" a conta por uma comissão pode terminar em processo.',
          'A mesma lei revogou o parágrafo que, em regra, condicionava o processo por estelionato à manifestação formal da vítima. O boletim de ocorrência continua essencial: sem relato, a polícia não liga o seu caso aos outros. Este resumo é educativo e não substitui um advogado.',
        ],
      },
    ],
    workedExample: {
      title: 'a linha do tempo de uma contestação',
      intro: 'O programa recebe a hora do Pix e a hora da contestação e calcula os prazos do guia do Banco Central. Serve para acompanhar o caso e cobrar o banco com datas na mão.',
      steps: [
        {
          text: 'Registre os prazos em um só lugar, com a fonte e a data de consulta. Quando a regra mudar, você altera uma linha.',
          code: `from datetime import datetime, timedelta

# Guia do MED, versão 4.4 (Banco Central), consultado em 27/12/2026
CONTESTAR = timedelta(days=80)
ANALISE = timedelta(days=7)
PEDIR_DEVOLUCAO = timedelta(hours=72)

def linha_do_tempo(pix, contestacao):
    if contestacao < pix:
        raise ValueError("a contestação não pode ser anterior ao Pix")
    if contestacao - pix > CONTESTAR:
        return None
    analise = contestacao + ANALISE
    return {
        "espera antes de contestar": contestacao - pix,
        "análise termina até": analise,
        "banco pede a devolução até": analise + PEDIR_DEVOLUCAO,
    }`,
        },
        {
          text: 'Compare duas pessoas que caíram no mesmo golpe, no mesmo minuto.',
          code: `pix = datetime(2026, 12, 1, 16, 10)
for nome, quando in [("Ana", datetime(2026, 12, 1, 16, 22)),
                     ("Beto", datetime(2026, 12, 3, 9, 0)),
                     ("Caio", datetime(2027, 3, 1, 10, 0))]:
    t = linha_do_tempo(pix, quando)
    print(nome)
    if t is None:
        print("  fora do prazo de 80 dias")
        continue
    for etapa, valor in t.items():
        print(f"  {etapa}: {valor:%d/%m/%Y %H:%M}" if isinstance(valor, datetime) else f"  {etapa}: {valor}")`,
        },
        {
          text: 'A saída:',
          code: `# Ana
#   espera antes de contestar: 0:12:00
#   análise termina até: 08/12/2026 16:22
#   banco pede a devolução até: 11/12/2026 16:22
# Beto
#   espera antes de contestar: 1 day, 16:50:00
#   análise termina até: 10/12/2026 09:00
#   banco pede a devolução até: 13/12/2026 09:00
# Caio
#   fora do prazo de 80 dias`,
        },
        { text: 'No papel, Ana e Beto têm o mesmo direito. Na prática, o pedido de bloqueio de Ana chegou 12 minutos depois do Pix, e o de Beto, quase 41 horas depois. É essa linha que decide se ainda há saldo.' },
      ],
      conclusion: 'As datas são limites máximos, contados a partir da abertura, e a análise pode terminar antes. O programa não prevê se o dinheiro volta: isso depende do saldo encontrado nas contas rastreadas.',
    },
    commonErrors: [
      {
        error: 'Fazer o boletim de ocorrência antes de falar com o banco',
        consequence: 'O dinheiro continua circulando enquanto você preenche o formulário.',
        detection: 'Abra o aplicativo do seu banco agora e encontre a opção de contestar um Pix. Se demorou mais de um minuto, anote o caminho.',
      },
      {
        error: 'Devolver um Pix "enganado" para outra chave',
        consequence: 'Você envia o seu dinheiro, e o Pix original ainda pode ser contestado e retirado da sua conta.',
        detection: 'No extrato, abra um Pix recebido e localize o botão de devolução. É só por ele que a devolução fica ligada ao original.',
      },
      {
        error: 'Deixar o SMS como única chave das contas importantes',
        consequence: 'Quem assume a sua linha redefine as senhas e recebe os códigos.',
        detection: 'Pergunte: "se meu número fosse de outra pessoa hoje, em quais contas ela entraria?". Comece a troca pelo e-mail.',
      },
    ],
    realWorldCase: {
      title: 'Operação Linha Fantasma: falsas centrais com número 0800',
      year: '2026',
      target: 'Clientes de bancos em várias instituições',
      cveOrRef: 'Polícia Federal, 2 de junho de 2026',
      impact: 'Vítimas entregaram dados ou seguiram orientações que abriram suas contas aos criminosos. A PF cumpriu três mandados de busca, em São Paulo e na Bahia, e dois de prisão temporária, além de duas prisões em flagrante. O valor do prejuízo não foi divulgado na nota.',
      attackVector: 'SMS em massa falavam de compras suspeitas e indicavam um 0800, que levava à falsa central. O grupo usava empresas formalmente constituídas e movimentava o dinheiro em partes, possivelmente para dificultar o rastreamento.',
      lesson: 'Um 0800 e uma empresa registrada não provam nada. Ligue apenas para o número do cartão ou do aplicativo. E o relato importa: a investigação começou com uma operadora que percebeu o padrão.',
    },
    quickCheck: {
      question: 'Você percebe que fez um Pix para um golpista há dez minutos. O que fazer primeiro?',
      options: [
        'Registrar o boletim de ocorrência, porque o banco precisa do número dele.',
        'Pedir ao golpista a devolução, para tentar resolver sem abrir um processo.',
        'Contestar o Pix no aplicativo do banco e só depois reunir as provas do caso.',
        'Esperar o dia útil seguinte, quando a análise de fraudes volta a funcionar.',
      ],
      correctIndex: 2,
      explanation: 'O bloqueio depende de haver saldo no destino, e a contestação dispara as notificações. O banco não deve exigir boletim para abri-la. Falar com o golpista dá tempo a ele, e o Pix funciona todos os dias.',
    },
    extraChecks: [
      {
        question: 'O golpista já passou o dinheiro da primeira conta para outras duas. O que a versão atual do MED permite?',
        options: [
          'Rastrear as transações seguintes e bloquear o saldo que houver nelas.',
          'Bloquear somente a primeira conta, que é a que recebeu o seu Pix.',
          'Cobrar o valor inteiro do seu banco, que assume o risco da operação.',
          'Cancelar a transação original, como se o Pix não tivesse existido.',
        ],
        correctIndex: 0,
        explanation: 'O rastreamento em várias contas é a principal mudança do MED 2.0. O Pix não é cancelado: há uma devolução, limitada ao saldo encontrado. O mecanismo não obriga o seu banco a cobrir a diferença.',
      },
      {
        question: 'Um desconhecido enviou R$ 500 à sua loja e pede, por mensagem, que você devolva em outra chave. Qual é a resposta segura?',
        options: [
          'Fazer um Pix para a chave informada e guardar o comprovante do envio.',
          'Usar a opção de devolver, dentro da própria transação que você recebeu.',
          'Ficar com o valor até que a pessoa apresente um boletim de ocorrência.',
          'Enviar metade agora e metade depois que o banco confirmar o engano.',
        ],
        correctIndex: 1,
        explanation: 'A devolução pela transação volta à conta de origem e fica ligada a ela. Um Pix novo, inteiro ou pela metade, não impede que o original seja contestado, e você perde duas vezes. Reter o valor cria outro problema.',
      },
      {
        question: 'Em casa, o Wi-Fi funciona, mas o celular está sem linha há uma hora, o que nunca aconteceu. Qual é o melhor passo?',
        options: [
          'Reiniciar o aparelho e aguardar até o dia seguinte por uma normalização.',
          'Trocar a senha do Wi-Fi, porque alguém pode ter entrado na sua rede.',
          'Pedir à operadora, pelo SMS do próprio aparelho, um novo chip em casa.',
          'Falar com a operadora por outro meio e avisar o banco sobre a suspeita.',
        ],
        correctIndex: 3,
        explanation: 'Perder a linha com o Wi-Fi ativo é o sinal descrito pela Anatel para o sequestro da linha. Esperar dá tempo ao criminoso, a rede de casa não tem relação com o chip, e sem linha o SMS não sai.',
      },
      {
        question: 'Um conhecido oferece R$ 300 para receber alguns depósitos na sua conta e repassá-los. O que essa proposta representa?',
        options: [
          'Um favor sem risco, desde que você declare o valor no imposto de renda.',
          'Uma infração do banco, que deveria impedir os depósitos de terceiros.',
          'A cessão de conta para o crime, prevista no Código Penal desde 2026.',
          'Um empréstimo informal, que só se torna crime se ele não for devolvido.',
        ],
        correctIndex: 2,
        explanation: 'A Lei 15.397/2026 incluiu a cessão de conta laranja no artigo 171, seja gratuita ou paga. Declarar o valor não muda o fato. A responsabilidade é de quem cede a conta sabendo para que ela serve, e não do banco.',
      },
    ],
    sources: [
      { title: 'Banco Central: guia do MED, versão 4.4 (PDF)', url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf' },
      { title: 'Banco Central: IN 512, limites do Pix', url: 'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Instru%C3%A7%C3%A3o%20Normativa%20BCB&numero=512' },
      { title: 'CERT.br: Caiu em um golpe? Veja o que fazer (PDF)', url: 'https://cartilha.cert.br/fasciculos/golpes-o-que-fazer/fasciculo-golpes-o-que-fazer.pdf' },
      { title: 'Febraban: versões do golpe da falsa central', url: 'https://portal.febraban.org.br/noticia/4471/pt-br/' },
      { title: 'Lei 15.397/2026: mudanças no Código Penal', url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15397.htm' },
    ],
  },
  {
    id: 'l-18-05',
    title: 'Defesa de Pessoas e Processos: Errar sem Quebrar',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como desenhar confirmações e aprovações que resistem a uma boa mentira e medir uma campanha simulada sem punir quem errou.',
    objectives: [
      'Escrever um processo de pagamento com canal de confirmação e aprovação independente',
      'Escolher métricas de simulação que mostrem capacidade de resposta',
      'Construir uma cultura em que relatar um erro seja rápido e seguro',
    ],
    sections: [
      {
        heading: 'Oito meses, dez iscas',
        body: [
          'Um sistema de saúde da Califórnia enviou dez campanhas de phishing simulado a mais de 19.500 funcionários, durante oito meses. Parte recebeu treinamento ao clicar. Outra parte, sorteada, não recebeu.',
          'A diferença média na taxa de falha foi de **1,7 ponto percentual**. E, ao final, 56% das pessoas tinham clicado em pelo menos uma isca.',
          'O estudo, publicado em 2025, não diz que pessoas são inúteis. Diz que uma defesa que depende de ninguém clicar vai falhar. A pergunta passa a ser: **o que acontece depois do clique?**',
        ],
      },
      {
        heading: 'Quatro camadas, nesta ordem',
        body: [
          'O NCSC, centro de cibersegurança do Reino Unido, organiza a defesa contra phishing em quatro camadas. Quase toda empresa investe na segunda e esquece as outras.',
        ],
        table: {
          headers: ['Camada', 'Exemplos', 'Pergunta de teste'],
          rows: [
            ['Dificultar a chegada', 'Filtro de e-mail, DMARC no próprio domínio, menos dados expostos', 'Alguém de fora consegue enviar em nosso nome?'],
            ['Ajudar a reconhecer e relatar', 'Botão de relato, processos conhecidos, treino curto', 'Quanto tempo leva para relatar pelo celular?'],
            ['Limitar o dano do que passou', 'Passkeys, menos privilégios, bloqueio de programas', 'Uma senha digitada no lugar errado abre o quê?'],
            ['Responder rápido', 'Remover a mensagem, encerrar sessões, plano ensaiado', 'Quem faz isso às 18h de uma sexta?'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Tecnologia que dispensa atenção',
          text: 'Uma passkey se recusa a funcionar no domínio errado, mesmo com a pessoa convencida. Os pesquisadores do estudo de abertura recomendam concentrar esforços em medidas técnicas como essa. A aula "Passkeys e MFA Resistente a Phishing" mostra como adotá-las.',
        },
      },
      {
        heading: 'Desenhar para o dia em que a mentira for boa',
        body: [
          'Escolha os poucos processos em que um engano custa caro: pagar um beneficiário novo, trocar uma conta bancária, redefinir um acesso, enviar dados pessoais em massa. Para cada um, suponha que a mensagem é perfeita e que a pessoa acreditou. O processo ainda para o golpe?',
          'Se a resposta depende de alguém "estranhar", falta um controle. Estes são os que mais ajudam:',
        ],
        bullets: [
          '**Canal de confirmação**: retorno para um contato cadastrado antes, com registro de quem atendeu e quando.',
          '**Separação de funções**: quem altera o cadastro não libera o pagamento, e o sistema garante isso.',
          '**Aprovação independente**: o segundo aprovador consulta a evidência, e não o resumo do primeiro.',
          '**Espera**: uma conta recém-alterada só recebe depois de um prazo, e o contato **antigo** é avisado da mudança.',
          '**Soma por período**: limites que enxergam pagamentos fatiados.',
          '**Emergência prevista**: um caminho rápido, com pessoas nomeadas, para o caso raro em que esperar é pior. Sem ele, cada urgência vira uma exceção improvisada.',
        ],
      },
      {
        heading: 'A troca de conta, passo a passo',
        body: [
          'A fraude do fornecedor é um bom teste, porque a mensagem pode sair da caixa verdadeira dele. O diagrama mostra o processo parando o golpe sem que ninguém tenha desconfiado.',
        ],
        diagram: {
          title: 'pedido de troca de conta em um processo resistente',
          actors: ['Caixa invadida', 'Analista', 'Sistema', 'Fornecedor (cadastro)', 'Aprovador'],
          steps: [
            { from: 0, to: 1, label: 'Pede a troca da conta', tone: 'attack' },
            { from: 1, to: 2, label: 'Registra a solicitação' },
            { from: 2, to: 3, label: 'Avisa os contatos antigos', tone: 'defense' },
            { from: 1, to: 3, label: 'Liga para o número do cadastro', tone: 'defense' },
            { from: 3, to: 1, label: '"Não pedimos isso"', tone: 'defense' },
            { from: 1, to: 4, label: 'Encerra o pedido com a evidência' },
            { from: 4, to: 3, label: 'Orienta: sua caixa foi invadida', tone: 'defense' },
          ],
          caption: 'Duas defesas independentes funcionaram: o aviso automático e a ligação. A última etapa protege os outros clientes do fornecedor.',
        },
      },
      {
        heading: 'Treinar o gesto, não o medo',
        body: [
          'Um treinamento útil é curto, frequente e ligado ao trabalho de cada área. O financeiro ensaia uma troca de conta. O suporte ensaia uma redefinição de MFA. A recepção ensaia um técnico sem agendamento. Em 15 minutos, cada pessoa pratica a frase que vai dizer.',
          'Ensine o processo normal com clareza. Quem sabe como um pagamento **deve** acontecer percebe o desvio sem precisar de uma lista de golpes, que envelhece em meses.',
          'Corrija também o que a própria empresa ensina de errado. Se o RH manda links de um domínio desconhecido e pede login com urgência, ele está treinando as pessoas a aceitar phishing.',
        ],
      },
      {
        heading: 'Simulação: antes de enviar qualquer coisa',
        body: [
          'Uma campanha simulada pode revelar se o relato funciona. Também pode destruir a confiança e gerar problema trabalhista. O NCSC alerta que punir quem clica em uma isca enviada pela própria empresa se aproxima de uma armadilha, e recomenda consultar o RH antes.',
          'Defina por escrito, antes do envio:',
        ],
        bullets: [
          '**Autorização** da direção, do RH e do jurídico, com data, público e responsável. Fazer por conta própria é problema, como visto no módulo de ética.',
          '**Pergunta**: o que queremos aprender? "Quantos clicam" é uma pergunta fraca. "Em quanto tempo a equipe fica sabendo e remove a mensagem?" é uma boa.',
          '**Temas proibidos**: demissão, doença, bônus falso e tragédias. O dano à confiança é maior do que o aprendizado.',
          '**Dados**: não capture a senha digitada, só o fato. Defina quem vê nomes e quando eles são apagados.',
          '**Encerramento**: conte a todos o que foi feito, o que se aprendeu e o que vai mudar.',
        ],
      },
      {
        heading: 'As métricas que importam',
        body: [
          'A taxa de clique é a mais famosa e a mais fácil de manipular. No estudo de abertura, ela foi de 1,8% com um tema e 30,8% com outro, na mesma população. Quem escolhe a isca escolhe o resultado.',
        ],
        table: {
          headers: ['Métrica', 'O que mostra', 'Cuidado'],
          rows: [
            ['Tempo até o primeiro relato', 'Quando a defesa pode começar a agir', 'Compare com a hora do primeiro clique'],
            ['Taxa de relato', 'Quantos sabem e aceitam avisar', 'Conte também quem clicou e avisou'],
            ['Tempo até remover a mensagem', 'Se a equipe age sobre o relato', 'Meça fora do horário comercial também'],
            ['Taxa de credencial digitada', 'Exposição enquanto houver senha', 'A correção é passkey, e não cobrança'],
            ['Taxa de clique', 'A força daquela isca', 'Não compare campanhas de temas diferentes'],
          ],
        },
      },
      {
        heading: 'O que não punir, e o que tratar',
        body: [
          '**Não puna o clique, o engano nem o relato tardio.** O próximo incidente real será descoberto pela pessoa que acabou de errar, e ela decide em segundos se vai contar. O NCSC é direto: quem teme represália não avisa.',
          'Isso não é ausência de responsabilidade. Desligar um controle de propósito, compartilhar a senha depois de avisado ou pressionar alguém a pular a confirmação são escolhas, e não enganos. Trate-as com quem escolheu, inclusive na direção.',
          'Uma pessoa que clica sempre merece uma conversa, e não um castigo. Talvez o trabalho dela seja abrir anexos de desconhecidos, como em vendas ou recrutamento. Nesse caso, mude o ambiente: visualização isolada de arquivos, conta com menos privilégios e um colega para consultar.',
        ],
      },
      {
        heading: 'Quando o relato chega',
        body: [
          'O relato só tem valor se algo acontece em seguida. Ensaie a sequência: confirmar o recebimento, procurar a mesma mensagem nas outras caixas, removê-la, bloquear o domínio, descobrir quem clicou ou digitou a senha, encerrar as sessões dessas pessoas e avisar todos em linguagem simples.',
          'Para dinheiro, o plano precisa de um item a mais: quem descobriu **já tem autorização** para acionar o banco, sem esperar um gestor. Deixe o canal oficial, o número do contrato e os prazos do MED na mesma página. Teste uma vez por ano, com cronômetro.',
        ],
      },
      {
        heading: 'Um começo possível em trinta dias',
        body: [
          'Primeira semana: liste os cinco processos em que um engano custa mais caro e descubra como eles funcionam **de verdade**, conversando com quem os executa. Segunda: implante o retorno de ligação e a separação de funções na troca de conta. Terceira: crie um único canal de relato e responda a todos. Quarta: ensaie um Pix fraudulento e meça o tempo até o banco ser acionado.',
          'No laboratório, você fará esse caminho com uma empresa fictícia: escolherá as regras do processo e depois interpretará os números de uma campanha, decidindo o que mudar e o que não cobrar das pessoas.',
        ],
      },
    ],
    workedExample: {
      title: 'medir uma campanha pela resposta',
      intro: 'Os dados são de uma campanha simulada fictícia com 12 pessoas. O programa calcula as métricas da aula sem mostrar nomes, e responde à pergunta principal: o relato chegou antes do estrago?',
      steps: [
        {
          text: 'Registre os eventos em minutos desde o envio. As pessoas aparecem só como códigos.',
          code: `from statistics import median

ENVIADAS = 12
eventos = [  # (minutos, pessoa, evento)
    (2, "p03", "clicou"), (3, "p03", "digitou"), (5, "p07", "relatou"),
    (6, "p01", "clicou"), (8, "p01", "relatou"), (15, "p09", "clicou"),
    (18, "p09", "digitou"), (25, "p04", "relatou"), (40, "p11", "clicou"),
]
REMOVIDA = 30  # minuto em que a equipe tirou a mensagem das caixas

def quem(tipo):
    return {p for _, p, e in eventos if e == tipo}

def minutos(tipo):
    return [t for t, _, e in eventos if e == tipo]`,
        },
        {
          text: 'Calcule taxas e tempos. Quem clicou e relatou entra como um resultado positivo, em uma linha própria.',
          code: `for tipo in ("clicou", "digitou", "relatou"):
    n = len(quem(tipo))
    print(f"{tipo}: {n} de {ENVIADAS} ({n / ENVIADAS:.0%})")
print("clicou e relatou:", len(quem("clicou") & quem("relatou")))
print("primeiro clique, min:", min(minutos("clicou")))
print("primeiro relato, min:", min(minutos("relatou")))
print("relato mediano, min:", median(minutos("relatou")))`,
        },
        {
          text: 'Agora a pergunta que interessa: o que teria sido evitado se a equipe removesse a mensagem assim que recebeu o primeiro relato?',
          code: `def depois_de(minuto, tipos=("clicou", "digitou")):
    return sum(1 for t, _, e in eventos if e in tipos and t > minuto)

primeiro = min(minutos("relatou"))
print("demora entre relato e remoção, min:", REMOVIDA - primeiro)
print("cliques e senhas evitáveis:", depois_de(primeiro))
print("eventos depois da remoção:", depois_de(REMOVIDA))`,
        },
        {
          text: 'A saída:',
          code: `# clicou: 4 de 12 (33%)
# digitou: 2 de 12 (17%)
# relatou: 3 de 12 (25%)
# clicou e relatou: 1
# primeiro clique, min: 2
# primeiro relato, min: 5
# relato mediano, min: 8
# demora entre relato e remoção, min: 25
# cliques e senhas evitáveis: 4
# eventos depois da remoção: 1`,
        },
        { text: 'As pessoas avisaram em cinco minutos. A equipe levou outros 25 para agir, e quatro eventos aconteceram depois do primeiro aviso. Um clique veio até depois da remoção: a mensagem provavelmente continuava em algum lugar, como uma cópia no celular.' },
      ],
      conclusion: 'Um relatório apressado diria "33% clicaram, treinem as pessoas". Os tempos contam outra história: o gargalo está na resposta. A próxima ação é automatizar a remoção, e não marcar outro curso.',
    },
    commonErrors: [
      {
        error: 'Publicar um ranking de quem clicou',
        consequence: 'O próximo erro real fica escondido até virar um incidente grande.',
        detection: 'Conte quantas pessoas, no último ano, relataram um engano **próprio**. Se o número for zero, o medo está funcionando.',
      },
      {
        error: 'Aprovação dupla em que o segundo só confirma',
        consequence: 'O controle existe na auditoria e não existe na prática.',
        detection: 'Meça o tempo entre as duas aprovações nos pagamentos altos. Segundos de diferença indicam que ninguém leu.',
      },
      {
        error: 'Usar a queda da taxa de clique como meta',
        consequence: 'A equipe escolhe iscas mais fáceis, e o gráfico melhora sem que nada tenha mudado.',
        detection: 'Ponha lado a lado os temas das últimas campanhas. Se a dificuldade mudou, a comparação não vale.',
      },
    ],
    browserLab: paymentFraudLab,
    realWorldCase: {
      title: 'UC San Diego Health: o experimento que mediu o treinamento',
      year: '2025',
      target: 'Mais de 19.500 funcionários de um sistema de saúde',
      cveOrRef: 'Ho e outros, "Understanding the Efficacy of Phishing Training in Practice"',
      impact: 'A diferença média entre grupos treinados e não treinados foi de 1,7 ponto percentual. No primeiro mês, 9,7% haviam clicado em uma isca; depois de oito meses, 56% haviam clicado em pelo menos uma.',
      attackVector: 'Foram dez campanhas simuladas, com sorteio dos grupos. O tema pesou mais do que o treino: 1,8% de falha em uma troca de senha e 30,8% em uma suposta mudança na política de férias. A maioria passou muito pouco tempo no material de treinamento.',
      lesson: 'Com tempo suficiente, muita gente boa clica. Invista em autenticação que resiste ao erro, em processos com confirmação e em relato rápido. O treino complementa esses controles e não os substitui.',
    },
    quickCheck: {
      question: 'Em uma campanha simulada, 20% clicaram e o primeiro relato veio em três minutos, mas a mensagem só foi removida em duas horas. Qual é a prioridade?',
      options: [
        'Repetir o treinamento com os 20% que clicaram, antes da próxima campanha.',
        'Reduzir o tempo entre o relato e a remoção, com um procedimento ensaiado.',
        'Escolher uma isca mais fácil, para que a taxa de clique fique abaixo de 5%.',
        'Avisar os gestores de quem clicou, para que façam um acompanhamento.',
      ],
      correctIndex: 1,
      explanation: 'As pessoas fizeram a parte delas em três minutos. As duas horas são da equipe de resposta. Treinar de novo rende pouco, trocar a isca só muda o gráfico, e expor quem clicou reduz os relatos futuros.',
    },
    extraChecks: [
      {
        question: 'Qual segunda aprovação acrescenta mais proteção a um pagamento alto?',
        options: [
          'A de um colega que participou da mesma reunião e ouviu o mesmo pedido.',
          'A de um gestor que confia no analista e aprova pelo celular, em segundos.',
          'A de um diretor que recebe um resumo do caso escrito pelo solicitante.',
          'A de alguém que abre a evidência e confere o beneficiário por conta própria.',
        ],
        correctIndex: 3,
        explanation: 'A proteção vem da independência. Quem ouviu a mesma história, leu o mesmo resumo ou apenas confia no colega repete o engano dele. Dois "sim" com a mesma origem valem por um.',
      },
      {
        question: 'Uma pessoa clicou em um phishing real e avisou em quatro minutos. Outra percebeu o golpe e apagou a mensagem sem contar. Como reconhecer as duas?',
        options: [
          'Agradecer à primeira pelo aviso e explicar à segunda por que o relato importa.',
          'Elogiar a segunda em público e pedir à primeira que refaça o treinamento anual.',
          'Advertir as duas, porque a política exige não clicar e também exige relatar.',
          'Não comentar nenhum dos casos, para evitar constrangimento entre as equipes.',
        ],
        correctIndex: 0,
        explanation: 'O aviso rápido permitiu proteger os outros, e o silêncio deixou a mensagem ativa nas caixas dos colegas. Advertir ensina a esconder. Não comentar desperdiça a chance de ensinar o relato.',
      },
      {
        question: 'O fornecedor confirma, por e-mail, a troca da conta bancária. Por que o processo ainda exige uma ligação?',
        options: [
          'Porque o e-mail não tem valor legal como prova em nenhuma situação.',
          'Porque a ligação é gravada pela operadora e fica disponível à empresa.',
          'Porque quem controla a caixa invadida também responde à confirmação.',
          'Porque o fornecedor pode ter digitado errado o número da própria conta.',
        ],
        correctIndex: 2,
        explanation: 'Confirmar pelo canal que pode estar comprometido é perguntar ao golpista se ele é golpista. O telefone cadastrado antes é um caminho separado. E-mails podem servir de prova, e operadoras não guardam a conversa para você.',
      },
      {
        question: 'A direção quer simular um phishing com o tema "lista de demissões", porque "atrai mais cliques". O que recomendar?',
        options: [
          'Aceitar, porque criminosos reais usariam esse tema sem nenhum pudor.',
          'Aceitar, desde que os nomes de quem clicar fiquem só com a diretoria.',
          'Recusar o tema e desistir de qualquer simulação, já que nenhuma funciona.',
          'Recusar o tema e propor outro, com a pergunta e as métricas já definidas.',
        ],
        correctIndex: 3,
        explanation: 'O sofrimento causado custa mais do que o aprendizado, e uma taxa alta provaria só que o tema assusta. A simulação ainda pode ajudar a testar o relato e a resposta, com autorização e um objetivo claro.',
      },
    ],
    sources: [
      { title: 'UC San Diego: eficácia do treinamento contra phishing (PDF)', url: 'https://sysnet.ucsd.edu/~voelker/pubs/phishtrain-oakland25.pdf' },
      { title: 'NCSC (Reino Unido): defender a organização de phishing', url: 'https://www.ncsc.gov.uk/guidance/phishing' },
      { title: 'FBI IC3: fraude com e-mail corporativo (BEC)', url: 'https://www.ic3.gov/PSA/2024/PSA240911' },
      { title: 'CISA: reconhecer e relatar phishing', url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing' },
    ],
  },
];

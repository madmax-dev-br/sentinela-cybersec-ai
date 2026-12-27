import { Lesson } from '../types/course';
import { impactReportLab } from './governanceLabs';

export const governanceLessonsPart2: Lesson[] = [
  {
    id: 'l-34-04',
    title: 'LGPD na Prática: Do Motivo do Tratamento ao Relatório de Impacto',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Escolha a hipótese legal antes de coletar, responda ao titular no prazo e use o relatório de impacto para mudar o projeto.',
    objectives: [
      'Registrar cada tratamento com finalidade, hipótese legal, prazo de guarda e responsável',
      'Decidir quando fazer um RIPD e o que ele precisa conter para ser útil',
      'Atender um pedido de titular e saber o que a ANPD pode exigir e aplicar',
    ],
    sections: [
      {
        heading: 'Um vídeo, nenhum cadastro, 153 milhões',
        body: [
          'Brasil, 25 de agosto de 2026. O Diário Oficial publica uma multa de **R$ 153,7 milhões** contra a ByteDance, dona do TikTok.',
          'O problema começava antes do cadastro. O aplicativo mostrava vídeos a quem nem tinha conta, e tratava dados para isso. Entre essas pessoas havia crianças e adolescentes.',
          'A autoridade perguntou qual artigo da lei permitia aquilo e pediu provas de que as proteções funcionavam. As respostas não convenceram. Esta aula mostra como responder às duas perguntas **antes** de lançar o produto.',
        ],
      },
      {
        heading: 'Cinco palavras para começar',
        body: [
          'A **LGPD**, Lei 13.709 de 2018, trata de dados pessoais. O **titular** é a pessoa a quem o dado se refere. O **controlador** decide por que e como usar. O **operador** trata os dados em nome do controlador e segue as instruções dele (artigo 39). **Tratamento** é quase tudo: coletar, consultar, guardar, enviar, apagar.',
          'A quinta palavra é **ANPD**. A Lei 15.352, de fevereiro de 2026, transformou a antiga Autoridade em **Agência** Nacional de Proteção de Dados, ligada ao Ministério da Justiça e Segurança Pública. Textos anteriores usam o nome antigo.',
        ],
        callout: {
          type: 'warning',
          title: 'Isto não é orientação jurídica',
          text: 'Citamos artigos lidos no texto oficial em 27/12/2026 e avisamos quando algo é interpretação nossa. Para decidir um caso real, chame o jurídico e o encarregado de dados da empresa.',
        },
      },
      {
        heading: 'Primeiro a finalidade, depois a hipótese legal',
        body: [
          'Todo tratamento precisa de uma **hipótese legal**, que é a permissão prevista na lei. O artigo 7º lista dez para dados comuns. Para **dados sensíveis**, como saúde, religião e biometria, vale a lista do artigo 11, que é mais curta e **não tem** legítimo interesse nem proteção do crédito.',
          'A ordem importa. Escreva a finalidade em uma frase, liste os dados mínimos para ela e só então escolha a hipótese. Quem faz o contrário acaba usando "consentimento" para tudo, até quando a pessoa não tem escolha real.',
        ],
        table: {
          headers: ['Situação', 'Hipótese provável', 'Cuidado'],
          rows: [
            ['Entregar um pedido comprado', 'Execução de contrato (7º, V)', 'Só os dados da entrega'],
            ['Guardar nota fiscal', 'Obrigação legal (7º, II)', 'Só pelo prazo exigido'],
            ['Detectar fraude no site', 'Legítimo interesse (7º, IX)', 'Avaliar expectativa e direitos (art. 10)'],
            ['Enviar novidades por e-mail', 'Consentimento (7º, I)', 'Sair tão fácil quanto entrar'],
            ['Agendar consulta médica', 'Tutela da saúde (11, II, f)', 'Restrita a quem a lei indica'],
          ],
        },
      },
      {
        heading: 'Legítimo interesse não é coringa',
        body: [
          'O **legítimo interesse** permite tratar dados para uma necessidade real da empresa, sem pedir autorização. O artigo 10 põe limites: situação concreta, só os dados estritamente necessários, respeito à expectativa da pessoa e transparência. A ANPD pode pedir o relatório de impacto.',
          'Um teste de três perguntas ajuda, e ele é interpretação nossa a partir da lei. O interesse é **real** e lícito? Existe um jeito **menos invasivo**? A pessoa se **surpreenderia** ao saber? Se a resposta da última for sim, pare e repense.',
          'Com crianças e adolescentes, o cuidado aumenta. O artigo 14 manda tratar os dados no **melhor interesse** deles. E a Lei 15.211 de 2025, chamada de ECA Digital, em vigor desde 17 de março de 2026, proíbe no artigo 26 criar perfis de comportamento deles para publicidade.',
        ],
      },
      {
        heading: 'O registro que sustenta todo o resto',
        body: [
          'O artigo 37 pede que controlador e operador mantenham **registro das operações** de tratamento. Na prática, é uma planilha: finalidade, dados, titulares, hipótese, quem recebe, onde fica, por quanto tempo, quem responde.',
          'Esse registro resolve problemas de segurança também. Ele diz onde estão os dados quando um titular pergunta, o que vazou quando um servidor cai e o que já deveria ter sido apagado. Dado que não existe mais não vaza.',
          'Se os dados saem do país, inclua o destino. A Resolução CD/ANPD 19 de 2024 define os mecanismos aceitos, como cláusulas-padrão no contrato e decisão de adequação. Em 27/12/2026, a página da ANPD listava a União Europeia como destino reconhecido como adequado.',
        ],
      },
      {
        heading: 'RIPD: o relatório que muda o projeto',
        body: [
          'O **Relatório de Impacto à Proteção de Dados Pessoais**, ou RIPD, descreve um tratamento, seus riscos para as **pessoas** e as medidas para reduzi-los. O artigo 38 traz o conteúdo mínimo: tipos de dados, método de coleta e de segurança e a análise das medidas adotadas.',
          'Quando fazer? A orientação da ANPD recomenda antes de começar um tratamento de alto risco. Como parâmetro, ela combina critérios: pelo menos um **geral** (larga escala, ou efeito significativo sobre interesses e direitos) e pelo menos um **específico** (tecnologia emergente, vigilância, decisão só automatizada, ou dados sensíveis ou de crianças, adolescentes e idosos).',
          'O relatório fica com o controlador e vai para a ANPD quando ela pedir. A agência informava, na nossa verificação, que ainda não havia regulamento específico. O melhor teste de qualidade é simples: o que **mudou** no projeto por causa dele? Se nada mudou, foi só papel.',
        ],
        diagram: {
          title: 'um RIPD que muda o produto',
          actors: ['Equipe do produto', 'Encarregado', 'Segurança', 'Direção'],
          steps: [
            { from: 0, to: 1, label: 'Descreve dados e finalidade' },
            { from: 1, to: 0, label: 'Corta o dado sem uso', tone: 'defense' },
            { from: 1, to: 2, label: 'Pede riscos e proteções' },
            { from: 2, to: 1, label: 'Devolve medidas e o que resta' },
            { from: 1, to: 3, label: 'Dá parecer com condições' },
            { from: 3, to: 0, label: 'Aprova, muda ou para', tone: 'defense' },
          ],
          caption: 'O encarregado opina. Quem decide sobre o tratamento é o controlador, por meio da direção.',
        },
      },
      {
        heading: 'O titular escreveu. O relógio começou',
        body: [
          'O artigo 18 lista direitos como confirmar o tratamento, acessar, corrigir e pedir a eliminação em certos casos. Para confirmação e acesso, o artigo 19 dá duas formas: resposta simplificada, de imediato, ou declaração completa em até **15 dias**.',
          'Prepare o caminho antes do primeiro pedido. Confira a **identidade** sem pedir documentos demais, porque um golpista também sabe escrever "quero meus dados". Busque em todos os sistemas do registro, inclusive no fornecedor. Responda em linguagem simples e guarde a prova da resposta.',
          'Apagar tem limites. Uma nota fiscal pode precisar ficar por obrigação legal. Nesse caso, explique o motivo, guarde só o necessário e apague o resto. E se uma decisão foi tomada **só** por máquina, o artigo 20 permite pedir revisão e critérios claros.',
        ],
      },
      {
        heading: 'Encarregado, incidente e punição',
        body: [
          'O **encarregado** é o canal entre a empresa, os titulares e a ANPD. O regulamento de 2024 pede indicação por ato formal e evita conflito de interesse. Um diretor de tecnologia que decide os tratamentos e fiscaliza a si mesmo é o exemplo clássico de problema. Agentes de pequeno porte podem ser dispensados da indicação, mas precisam de um canal de atendimento.',
          'Em um incidente, as regras de aviso estão na aula 00.2 e o papel de cada um, no módulo 15. Aqui vai só a ligação: o registro e o RIPD já trazem metade das respostas que o formulário pede.',
          'O artigo 52 vai de advertência a proibição de tratar dados. A multa simples chega a 2% do faturamento no Brasil, com teto de R$ 50 milhões **por infração**. Isso explica o caso da abertura: foram cinco infrações somadas. Para muitos negócios, eliminar os dados ou parar o tratamento dói mais que a multa.',
        ],
      },
    ],
    workedExample: {
      title: 'O filtro que separa registro de relatório de impacto',
      intro: 'O programa aplica os critérios da orientação da ANPD a quatro casos e depois confere um registro de operações. Ele ajuda a não esquecer perguntas. A decisão continua sendo de uma pessoa.',
      steps: [
        { text: 'Combine os critérios: um geral **e** um específico. A folha de pagamento e o boletim saem como `registrar o motivo`. A triagem de pacientes e o crédito negado saem como `RIPD antes de começar`.', code: `GERAIS = {"larga escala", "afeta direitos"}
ESPECIFICOS = {"tecnologia emergente", "vigilância", "decisão só automatizada", "sensível ou vulnerável"}

def alto_risco(sinais):
    return bool(sinais & GERAIS) and bool(sinais & ESPECIFICOS)

casos = {
    "Folha de pagamento de 40 pessoas":   {"sensível ou vulnerável"},
    "Boletim por e-mail, 300 mil nomes":  {"larga escala"},
    "Triagem de pacientes por chatbot":   {"larga escala", "tecnologia emergente", "sensível ou vulnerável"},
    "Crédito negado por modelo":          {"afeta direitos", "decisão só automatizada"},
}
for nome, sinais in casos.items():
    print("RIPD antes de começar" if alto_risco(sinais) else "registrar o motivo   ", "|", nome)` },
        { text: 'Confira o registro. O chatbot tem dois problemas: `legítimo interesse não está no art. 11; guarda estourada em 138 dias`. Os currículos aparecem com `sem hipótese legal; guarda estourada em 555 dias`. O cadastro de clientes passa.', code: `from datetime import date
hoje = date(2027, 1, 15)
# tratamento: (hipótese, tem dado sensível?, guarda em dias, registro mais antigo)
registro = {
    "Cadastro de clientes": ("contrato",           False, 1825, date(2024, 2, 1)),
    "Conversas do chatbot": ("legítimo interesse", True,  90,   date(2026, 6, 1)),
    "Currículos":           ("",                   False, 180,  date(2025, 1, 10)),
}
for nome, (hipotese, sensivel, guarda, antigo) in registro.items():
    avisos = []
    if not hipotese:
        avisos.append("sem hipótese legal")
    if sensivel and hipotese == "legítimo interesse":
        avisos.append("legítimo interesse não está no art. 11")
    excesso = (hoje - antigo).days - guarda
    if excesso > 0:
        avisos.append(f"guarda estourada em {excesso} dias")
    print(f"{nome}: {'; '.join(avisos) or 'ok'}")` },
      ],
      conclusion: 'Repare no primeiro resultado: a folha tem dados sensíveis e não caiu no filtro, por ser pequena. Isso não dispensa proteção nem impede um RIPD. O filtro mostra onde ele é mais urgente, e o motivo de não fazer fica escrito.',
    },
    commonErrors: [
      { error: 'Pedir consentimento para tudo.', consequence: 'A pessoa retira a autorização e a empresa descobre que não podia parar aquele tratamento, ou que a escolha nunca foi livre.', detection: 'Pergunte: se a pessoa disser não, o serviço continua igual? Se a resposta for não, a hipótese provavelmente está errada.' },
      { error: 'Escrever o RIPD depois do lançamento.', consequence: 'O relatório justifica o que já foi feito, e corrigir custa muito mais.', detection: 'Compare a data do relatório com a data do primeiro dado real em produção.' },
      { error: 'Apagar no sistema principal e esquecer as cópias.', consequence: 'O dado "eliminado" continua em planilhas, relatórios, cópias de segurança e fornecedores.', detection: 'Escolha um cliente de teste já apagado e procure o e-mail dele em todos os sistemas do registro.' },
    ],
    realWorldCase: {
      title: 'ANPD multa o TikTok por dados de crianças e adolescentes',
      year: '2026',
      target: 'ByteDance, controladora do TikTok',
      cveOrRef: 'Processo sancionador da ANPD, DOU de 25/08/2026',
      impact: 'Multa de R$ 153,7 milhões por cinco infrações e ordem para eliminar os dados coletados de forma irregular. A decisão ainda admitia recurso ao Conselho Diretor. Em 27/12/2026, não localizamos o resultado final desse recurso.',
      attackVector: 'Não houve invasão. Segundo a ANPD, a plataforma tratava dados desse público sem hipótese legal válida, com e sem cadastro, e não demonstrou que suas medidas de prevenção eram eficazes.',
      lesson: 'Ter uma medida e provar que ela funciona são coisas diferentes. Para cada proteção do RIPD, defina um número que mostre o resultado, como quantas contas de menores passaram pela barreira no mês.',
    },
    browserLab: impactReportLab,
    quickCheck: {
      question: 'Um chatbot de clínica vai guardar relatos de sintomas para "melhorar o serviço". A equipe escolheu legítimo interesse. Qual é o problema?',
      options: [
        'Nenhum, porque melhorar o serviço é um interesse real da clínica',
        'O legítimo interesse só pode ser usado por órgãos públicos',
        'Falta registrar o chatbot na ANPD antes de poder usar essa hipótese',
        'Relato de saúde é sensível, e o artigo 11 não traz essa hipótese',
      ],
      correctIndex: 3,
      explanation: 'Dados de saúde seguem a lista do artigo 11, que não inclui legítimo interesse. O interesse pode ser real e ainda assim não servir. A hipótese não é exclusiva do setor público, e a lei não pede registro prévio do sistema na ANPD.',
    },
    extraChecks: [
      {
        question: 'Uma loja quer começar a usar câmeras com reconhecimento facial em 40 unidades. Quando o RIPD ajuda mais?',
        options: [
          'Antes da compra, para que ainda seja possível mudar ou desistir',
          'Depois de um ano de uso, quando já houver dados suficientes para medir',
          'Só quando a ANPD enviar um pedido formal para a empresa',
          'No dia da inauguração, junto com a nota para a imprensa',
        ],
        correctIndex: 0,
        explanation: 'O relatório serve para mudar o projeto, e isso é barato antes da compra. Há larga escala, vigilância e biometria. Esperar o pedido da agência ou o fim do primeiro ano deixa as pessoas expostas sem análise.',
      },
      {
        question: 'Alguém escreve por um e-mail desconhecido: "sou cliente, mandem todos os meus dados". Qual é o melhor caminho?',
        options: [
          'Enviar tudo na hora, porque o acesso é um direito do titular',
          'Ignorar a mensagem, porque ela não veio do e-mail cadastrado',
          'Confirmar a identidade por um meio já conhecido e então responder',
          'Pedir cópia de todos os documentos e uma foto da pessoa com cada um',
        ],
        correctIndex: 2,
        explanation: 'Enviar sem conferir pode entregar os dados a um golpista. Ignorar descumpre um direito e o prazo. Pedir documentos demais cria um novo tratamento desnecessário. Use um canal já cadastrado e guarde a resposta.',
      },
      {
        question: 'Um cliente pede a eliminação de tudo. A empresa precisa manter notas fiscais por obrigação legal. O que fazer?',
        options: [
          'Apagar tudo, porque o pedido do titular vence qualquer outra lei',
          'Apagar o que não é obrigatório, manter as notas e explicar o motivo',
          'Manter o cadastro inteiro, porque uma parte dele é obrigatória',
          'Pedir que o cliente espere até o fim do prazo fiscal para responder',
        ],
        correctIndex: 1,
        explanation: 'A obrigação legal cobre as notas, e só elas. O restante perde a razão de existir. Apagar tudo descumpre outra lei, guardar tudo usa a exceção como desculpa, e a resposta ao titular não espera o prazo fiscal.',
      },
      {
        question: 'O teto da multa simples é de R$ 50 milhões, mas um caso passou de R$ 150 milhões. Qual é a explicação?',
        options: [
          'O teto vale por infração, e o caso reuniu cinco delas',
          'O teto só vale para empresas que têm sede fora do Brasil',
          'A agência pode ignorar o teto quando o caso é famoso',
          'O teto foi retirado da lei quando a ANPD virou agência',
        ],
        correctIndex: 0,
        explanation: 'O artigo 52 fala em R$ 50 milhões por infração, e o processo somou cinco. A sede da empresa e a fama do caso não mudam o limite. A lei que criou a agência não retirou o teto.',
      },
    ],
    sources: [
      { title: 'Planalto — Lei 13.709/2018 (LGPD), texto compilado', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709compilado.htm' },
      { title: 'ANPD — Relatório de Impacto à Proteção de Dados Pessoais (RIPD)', url: 'https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/relatorio-de-impacto-a-protecao-de-dados-pessoais-ripd' },
      { title: 'Agência Gov — ANPD multa TikTok em R$ 153,7 milhões', url: 'https://agenciagov.ebc.com.br/noticias/202608/anpd-multa-tiktok-em-r-153-7-milhoes-por-falhas-na-protecao-de-dados-de-criancas-e-adolescentes' },
      { title: 'ANPD — Transferência internacional de dados', url: 'https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados' },
      { title: 'Planalto — Lei 15.211/2025 (ECA Digital)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm' },
    ],
  },
  {
    id: 'l-34-05',
    title: 'Setor Financeiro e Outras Regras: Descubra o que Vale para Você',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Entenda o que o Banco Central exige depois dos desvios de 2025, o que NIS2 e DORA pedem e como traduzir uma regra em controle e prova.',
    objectives: [
      'Descobrir quais regras alcançam uma empresa pelo que ela faz, onde atua e quem são seus clientes',
      'Explicar as proteções exigidas para o ambiente Pix e por que cada uma existe',
      'Transformar um artigo em controle, dono, prova e data de revisão',
    ],
    sections: [
      {
        heading: 'Uma senha vendida por cinco mil reais',
        body: [
          'Brasil, madrugada de 30 de junho de 2025. Transferências começam a sair de contas que instituições financeiras mantêm no Banco Central. Alguém percebe às 4h30. O dinheiro continua saindo até as 7h.',
          'O caminho passava pela **C&M Software**, que conecta instituições menores ao sistema de pagamentos. Segundo a polícia, um funcionário vendeu login e senha por R$ 5 mil, e recebeu mais R$ 10 mil para criar um sistema de apoio.',
          'Meses depois, as regras do setor mudaram. Várias exigências novas respondem a perguntas daquela madrugada.',
        ],
      },
      {
        heading: 'Três perguntas para achar a sua regra',
        body: [
          'Nenhuma empresa cumpre "todas as normas". Ela cumpre as que a alcançam. Pergunte: **o que fazemos**? **Onde** estão nossos clientes e escritórios? **Para quem** vendemos? A terceira surpreende muita gente, porque uma regra pode chegar por contrato, trazida por um cliente regulado.',
        ],
        table: {
          headers: ['Regra', 'Quem ela alcança', 'O que mais pesa na segurança'],
          rows: [
            ['CMN 4.893, mudada pela 5.274', 'Bancos e outras autorizadas pelo Banco Central', 'Política, 14 controles, nuvem, teste anual'],
            ['BCB 85, mudada pela 538', 'Instituições de pagamento, corretoras e distribuidoras', 'Exigências equivalentes às da CMN'],
            ['BCB 498', 'Provedores que ligam instituições à rede do BC', 'Credenciamento, governança e saída'],
            ['NIS2 (União Europeia)', '18 setores essenciais ou importantes', 'Gestão de risco, direção e avisos'],
            ['DORA (União Europeia)', 'Setor financeiro e seus fornecedores de TI', 'Testes, terceiros e resiliência'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Confira antes de usar',
          text: 'Verificamos estas normas em 27/12/2026. Regras do setor financeiro mudam várias vezes por ano. Abra o texto consolidado e a data da última alteração. Esta aula não é orientação jurídica.',
        },
      },
      {
        heading: 'O que a CMN 4.893 pede de um banco',
        body: [
          'A Resolução CMN 4.893, de 2021, exige uma **política de segurança cibernética** compatível com o porte e o risco da instituição, um plano de resposta a incidentes, um relatório anual e regras para contratar nuvem. A Resolução 5.274, de dezembro de 2025, endureceu o texto e deu prazo de adaptação até 1º de março de 2026.',
          'A lista mínima passou a ter 14 procedimentos e controles. Entre eles estão autenticação, criptografia, prevenção de vazamento, cópias de segurança, gestão de certificados, proteção de rede, correções e testes de intrusão.',
          'O **teste de intrusão** precisa ser ao menos anual, feito com independência e documentado com plano de correção (artigo 22-A). A aula 18.1 explica como planejar um. O detalhe que ninguém pode esquecer: o plano de correção faz parte da obrigação.',
        ],
      },
      {
        heading: 'O ambiente Pix, exigência por exigência',
        body: [
          'O artigo 3º-A trata da comunicação com a **RSFN**, a rede que liga as instituições ao Banco Central. Ele fala do Pix e do **STR**, o sistema de transferências entre instituições. Cada item fecha uma porta.',
          'Pare no item das chaves privadas. A **chave privada** assina a mensagem que move o dinheiro. Se o prestador guarda a chave da instituição, quem invade o prestador assina no lugar dela. O texto agora proíbe esse acesso.',
        ],
        bullets: [
          '**MFA** no acesso administrativo: a senha vendida, sozinha, não entra.',
          '**Isolamento** físico e lógico: o invasor do e-mail não chega ao Pix.',
          '**Vigilância de credenciais e certificados**: uso fora do padrão vira alerta.',
          '**Integridade antes de assinar**: a mensagem precisa bater com a ordem original.',
          '**Chave privada fora do alcance do prestador**: ele transporta, sem poder assinar.',
        ],
        diagram: {
          title: 'a ordem falsa que não recebe assinatura',
          actors: ['Sistema central', 'Conferência', 'Cofre da chave', 'Prestador', 'Banco Central'],
          steps: [
            { from: 3, to: 1, label: 'Insere ordem falsa', tone: 'attack' },
            { from: 1, to: 0, label: 'Esta ordem existe?' },
            { from: 0, to: 1, label: 'Não existe' },
            { from: 1, to: 1, label: 'Retém e avisa a equipe', tone: 'defense' },
            { from: 1, to: 2, label: 'Envia só ordens conferidas' },
            { from: 2, to: 3, label: 'Mensagem já assinada' },
            { from: 3, to: 4, label: 'Transporta' },
          ],
          caption: 'A instituição confere e assina. O prestador comprometido ainda pode atrasar mensagens, mas não consegue criar uma válida.',
        },
      },
      {
        heading: 'Quem conecta também responde',
        body: [
          'O provedor que liga instituições ao Banco Central tem nome próprio: **PSTI**. A Resolução BCB 498, de setembro de 2025, passou a exigir credenciamento com provas de governança, capacidade financeira, certificação de segurança e plano de saída ordenada.',
          'O Banco Central notou então um desequilíbrio: quem usava um PSTI tinha regras mais duras do que quem se conectava sozinho. A Resolução BCB 538 e a CMN 5.274, ambas de 18 de dezembro de 2025, aproximaram os dois lados.',
          'E contratar não transfere a responsabilidade. A conexão com essa rede é tratada como **serviço relevante** (artigo 22-B), com todas as exigências de contratação da aula 27.3: avaliação prévia, contrato completo, aviso ao Banco Central em até dez dias e alternativa de continuidade.',
        ],
      },
      {
        heading: 'Limite e horário: controles simples que salvam',
        body: [
          'O ataque de 2025 aconteceu de madrugada. Um limite por hora, menor à noite, teria um efeito fácil de entender: em vez de impedir a entrada, ele limita quanto sai antes de alguém acordar. Quando o Banco Central deixou a C&M voltar, a operação ficou restrita a dias úteis, em horário comercial, com limites e monitoramento reforçados.',
          'O segundo controle é uma pessoa com poder de parar. Alguém percebeu às 4h30 e as saídas foram até as 7h. Escreva quem pode desligar a conexão às 4h31, sem pedir licença, e treine isso.',
          'A própria C&M informou que clientes podiam mudar etapas de controle e eliminar níveis de segurança. Todo controle que pode ser desligado precisa de aviso quando isso acontece, para alguém que não seja quem desligou.',
        ],
      },
      {
        heading: 'NIS2 e DORA: quando a Europa chega pelo contrato',
        body: [
          'A **NIS2** é uma diretiva. Cada país da União Europeia a transforma em lei própria, então os detalhes variam. Ela cobre 18 setores e põe a direção no centro: os dirigentes aprovam as medidas, fazem treinamento e podem responder por falhas. Pelo artigo 23, um incidente significativo pede alerta em 24 horas, notificação em 72 horas e relatório final em um mês.',
          'A **DORA** é um regulamento. Vale direto, sem lei nacional, desde 17 de janeiro de 2025, para o setor financeiro. Ela cobre risco de TI, aviso de incidentes, testes e fornecedores, e a aula 18.1 falou do teste avançado que alguns fazem a cada três anos.',
          'Uma empresa brasileira de software pode não ser alcançada diretamente e, mesmo assim, receber do cliente europeu cláusulas de auditoria, localização de dados e saída. Responda com o que você já tem: o perfil, a declaração de aplicabilidade e as provas das aulas anteriores.',
        ],
      },
      {
        heading: 'Do artigo ao controle: uma matriz para todas as regras',
        body: [
          'Ler cinco normas e criar cinco projetos é o caminho mais caro. Muitas pedem a mesma coisa com palavras diferentes. Monte uma **matriz**: cada linha é um controle seu, e as colunas dizem quais artigos ele atende, quem é o dono, qual é a prova e quando revisar.',
          'O teste anual de invasão, por exemplo, atende à regra brasileira e ajuda na resposta ao cliente que segue a ISO 27001. Um controle, uma prova, vários leitores. Quando as exigências diferem, siga a mais rígida ou separe os ambientes.',
          'Reserve uma coluna para o que está mudando. O PL 4.752 de 2025, que cria um marco legal de cibersegurança, ainda tramitava no Senado em 27/12/2026. **Projeto não é lei**. Acompanhe, sem gastar o orçamento com um texto que pode mudar.',
        ],
      },
    ],
    workedExample: {
      title: 'Três conferências antes de assinar',
      intro: 'Uma instituição de pagamento fictícia compara as ordens do sistema central com a fila que espera a assinatura digital. O exemplo mostra a ideia da validação de integridade. Um sistema real tem mais etapas e passa por testes próprios.',
      steps: [
        { text: 'Monte os dois lados: as ordens aprovadas e a fila. Na fila há um destino trocado, uma ordem inventada e uma repetição.', code: `# ordens aprovadas no sistema central da instituição: (valor em centavos, destino)
central = {
    "P1": (15000, "conta-a"),
    "P2": (98050, "conta-b"),
    "P3": (420000, "conta-c"),
}
# mensagens prontas para receber a assinatura digital
fila = [
    ("P1", 15000, "conta-a", "14:02"),
    ("P2", 98050, "conta-x", "14:03"),
    ("P3", 420000, "conta-c", "14:05"),
    ("P9", 90000000, "conta-y", "02:41"),
    ("P1", 15000, "conta-a", "02:42"),
]` },
        { text: 'Confira cada mensagem contra a ordem original. Saem para assinatura só `[\'P1\', \'P3\']`. As outras ficam retidas: `P2 valor ou destino mudou`, `P9 não existe no sistema central` e `P1 repetida`.', code: `def conferir(fila, central):
    vistas, liberadas, retidas = set(), [], []
    for id_, valor, destino, hora in fila:
        if id_ not in central:
            retidas.append((id_, "não existe no sistema central"))
        elif central[id_] != (valor, destino):
            retidas.append((id_, "valor ou destino mudou"))
        elif id_ in vistas:
            retidas.append((id_, "repetida"))
        else:
            vistas.add(id_)
            liberadas.append(id_)
    return liberadas, retidas

liberadas, retidas = conferir(fila, central)
print("assinar:", liberadas)
for r in retidas:
    print("reter:  ", *r)` },
        { text: 'Some a segunda barreira, que não depende da primeira: um limite por hora durante a noite. A saída é `02h: R$ 900150 PARAR E LIGAR`. O limite de R$ 1.000 é inventado para o exemplo.', code: `LIMITE_NOITE = 100000  # centavos por hora, entre 20h e 6h
def noite(hora):
    h = int(hora[:2])
    return h >= 20 or h < 6

por_hora = {}
for _, valor, _, hora in fila:
    if noite(hora):
        por_hora[hora[:2]] = por_hora.get(hora[:2], 0) + valor
for h, total in por_hora.items():
    estado = "PARAR E LIGAR" if total > LIMITE_NOITE else "ok"
    print(f"{h}h: R$ {total // 100} {estado}")` },
      ],
      conclusion: 'A conferência pega a ordem falsa mesmo quando a credencial usada é legítima. O limite cobre o caso em que o próprio sistema central foi enganado. As duas barreiras falham de jeitos diferentes, e por isso valem juntas.',
    },
    commonErrors: [
      { error: 'Achar que contratar um provedor credenciado resolve a obrigação.', consequence: 'A instituição continua responsável e descobre, no ataque, que ninguém dela vigiava a conexão.', detection: 'Pergunte quem, dentro da instituição, recebe o alerta de uma transferência estranha às 3h. Peça o registro do último.' },
      { error: 'Fazer o teste de intrusão anual e guardar o relatório.', consequence: 'A obrigação inclui o plano de correção. O mesmo achado volta no ano seguinte, agora com prova de que era conhecido.', detection: 'Abra o relatório anterior e veja quantos achados têm dono, data e reteste.' },
      { error: 'Ler uma notícia sobre a norma e não o texto.', consequence: 'A equipe implementa um prazo errado ou uma versão já alterada.', detection: 'Na matriz, cada linha precisa do número do artigo e da data em que alguém leu a fonte oficial.' },
    ],
    realWorldCase: {
      title: 'C&M Software: credenciais legítimas, ordens falsas',
      year: '2025',
      target: 'C&M Software e instituições conectadas por ela',
      cveOrRef: 'Investigação da Polícia Civil de São Paulo',
      impact: 'Pelo menos R$ 400 milhões foram desviados, segundo confirmação da EBC. Outras fontes trazem valores maiores. O Banco Central suspendeu a conexão da empresa e depois liberou a volta com horário e limites.',
      attackVector: 'Segundo a polícia, um funcionário foi convencido a vender o acesso. A empresa afirma que o ataque usou credenciais legítimas de um cliente em uma simulação falsa de integração, e que houve ação criminosa contra ela. A investigação seguia em curso nas fontes lidas.',
      lesson: 'Planeje para o dia em que a credencial certa estiver na mão errada. MFA, chave fora do prestador, conferência da ordem, limite noturno e um botão de parar continuam de pé quando a senha cai.',
    },
    quickCheck: {
      question: 'Uma instituição pequena usa um prestador para se conectar ao Pix e quer entregar a ele a chave privada que assina as mensagens, "para simplificar". Qual é a resposta?',
      options: [
        'Pode, desde que o prestador tenha certificação ISO 27001 em vigor',
        'Não pode: a regra veda esse acesso, e quem invadisse o prestador assinaria',
        'Pode, se o contrato tiver uma cláusula de multa por uso indevido da chave',
        'Não pode, porque instituições pequenas não têm acesso a chaves privadas',
      ],
      correctIndex: 1,
      explanation: 'O artigo 3º-A veda o acesso de prestadores às chaves usadas para assinar mensagens. Certificado e multa não impedem uma assinatura falsa no momento do ataque. O porte da instituição não muda a proibição nem o direito a ter a própria chave.',
    },
    extraChecks: [
      {
        question: 'Uma empresa brasileira vende software para um banco alemão e recebe um anexo com exigências da DORA. Qual é a leitura correta?',
        options: [
          'A DORA só vale dentro da Europa, então o anexo pode ser recusado sem leitura',
          'A empresa virou instituição financeira europeia e precisa de licença',
          'O anexo é sinal de golpe, porque leis europeias não chegam ao Brasil',
          'A exigência chega pelo contrato, e vale negociar com provas já prontas',
        ],
        correctIndex: 3,
        explanation: 'O banco regulado precisa cobrar garantias de quem o atende, e faz isso por contrato. Isso não transforma o fornecedor em banco. Recusar sem ler perde o cliente, e tratar como golpe ignora uma prática normal do setor.',
      },
      {
        question: 'Às 2h, a fila recebe uma ordem de R$ 900 mil, enviada com usuário e senha corretos. Ela não aparece no sistema central. O que o controle deve fazer?',
        options: [
          'Reter a ordem, avisar o plantão e não enviar para assinatura',
          'Assinar, porque a credencial usada para enviar é verdadeira',
          'Assinar agora e anotar a diferença para a reunião de segunda-feira',
          'Apagar a ordem da fila e seguir, sem gerar nenhum registro',
        ],
        correctIndex: 0,
        explanation: 'A credencial prova quem entrou, e não que a ordem é real. Assinar e revisar depois deixa o dinheiro sair. Apagar sem registro elimina a pista de um ataque em andamento.',
      },
      {
        question: 'O jurídico avisa que um projeto de lei de cibersegurança está no Senado. O que entra no plano deste ano?',
        options: [
          'Todas as exigências do projeto, com prazo de noventa dias',
          'Nada, nem mesmo o acompanhamento, até a lei ser publicada',
          'Uma linha de acompanhamento, com dono e data para reler o texto',
          'A troca imediata das políticas atuais pelas regras do projeto',
        ],
        correctIndex: 2,
        explanation: 'O projeto pode mudar ou não ser aprovado, então não vira obrigação agora. Ignorar por completo também é ruim, porque você perde tempo de preparo. Acompanhar com dono e data custa pouco.',
      },
      {
        question: 'Três normas pedem gestão de acessos com textos diferentes. Como organizar o trabalho?',
        options: [
          'Criar três projetos separados, um para cada norma, com donos distintos',
          'Cumprir só a norma mais antiga, porque as outras costumam copiá-la',
          'Escolher a menos rígida, para reduzir custo e atrito com as equipes',
          'Manter um controle, ligado aos três artigos, seguindo o mais rígido',
        ],
        correctIndex: 3,
        explanation: 'Um controle bem provado serve a vários leitores, e a exigência mais forte cobre as demais. Projetos paralelos triplicam custo e criam versões diferentes. Escolher uma norma só, ou a mais fraca, deixa obrigação descumprida.',
      },
    ],
    sources: [
      { title: 'Resolução CMN 4.893/2021, texto consolidado com a CMN 5.274/2025 (Legisweb)', url: 'https://www.legisweb.com.br/legislacao/?id=455252' },
      { title: 'Banco Central — Voto 186/2025, que propôs a Resolução BCB 538', url: 'https://normativos.bcb.gov.br/Votos/BCB/2025186/Voto_do_BC_186_2025.pdf' },
      { title: 'Agência Brasil — Funcionário que deu acesso a hackers é preso', url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2025-07/funcionario-que-deu-acesso-hackers-executarem-fraude-e-preso' },
      { title: 'Agência Brasil — Ataque não envolveu extração de dados, diz empresa', url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2025-07/ataque-hacker-nao-envolveu-extracao-de-dados-de-clientes-diz-empresa' },
      { title: 'Comissão Europeia — Perguntas e respostas sobre a Diretiva 2022/2555 (NIS2)', url: 'https://digital-strategy.ec.europa.eu/en/faqs/directive-measures-high-common-level-cybersecurity-across-union-nis2-directive-faqs' },
    ],
  },
  {
    id: 'l-34-06',
    title: 'Governança de IA: Saiba o que Usa, Quem Decide e Quando Desligar',
    durationMin: 40,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Faça o inventário dos usos de IA, classifique pelo efeito nas pessoas, dê um dono a cada um e acompanhe leis que ainda estão mudando.',
    objectives: [
      'Montar um inventário de usos de IA que inclua o que as equipes já usam sem avisar',
      'Classificar cada uso pelo efeito nas pessoas e exigir controles proporcionais',
      'Separar lei em vigor, lei com data futura, projeto e guia voluntário',
    ],
    sections: [
      {
        heading: 'Suas fotos de 2012 na escola da máquina',
        body: [
          'Brasil, junho de 2024. A Meta muda a política de privacidade. Publicações abertas do Facebook e do Instagram poderiam treinar a inteligência artificial da empresa.',
          'Em 2 de julho, a ANPD manda **parar**. A opção de recusar existia, mas ficava difícil de achar. E quem postou uma foto anos antes não imaginava esse uso.',
          'A tecnologia funcionava. O que faltou foi responder, antes, a perguntas de governança: com que direito, com que aviso e com que saída para a pessoa.',
        ],
      },
      {
        heading: 'Governar IA é responder seis perguntas',
        body: [
          'A aula 10.1 apresentou os guias mais conhecidos: NIST AI RMF, ISO/IEC 42001, OWASP e a lei europeia. Aqui você vai **aplicar**. Para cada uso de IA na empresa, seis respostas precisam existir por escrito.',
          'Para que serve? Que dados entram? Quem é afetado? Quem é o dono? Como sabemos que funciona? Como desligamos? Se a equipe não sabe responder à última, o sistema ainda não está pronto.',
          'Note que nenhuma pergunta fala do modelo. O mesmo modelo que resume uma ata, sem risco relevante, pode recusar um candidato a emprego. **O risco está no uso.**',
        ],
      },
      {
        heading: 'O inventário começa pelo que está escondido',
        body: [
          '**Shadow AI** é o uso de ferramentas de IA sem conhecimento da empresa. Quase sempre é gente tentando trabalhar melhor. Se a primeira reação for punir, o uso muda para o celular pessoal e você perde a visão.',
          'Procure em quatro lugares: registros de navegação, extensões do navegador, despesas de cartão e funções de IA que surgiram em programas já contratados. O quarto é o mais esquecido: um fornecedor antigo liga um assistente em uma atualização, e os dados ganham um destino novo.',
          'Depois ofereça um caminho aprovado que seja bom de verdade. Regra clara, ferramenta útil e resposta rápida para pedidos novos reduzem mais o uso escondido do que bloqueio sozinho.',
        ],
      },
      {
        heading: 'Classifique pelo efeito na pessoa',
        body: [
          'Um comitê que analisa tudo com o mesmo rigor vira fila. Uma triagem de quatro faixas deixa passar rápido o que é simples e guarda tempo para o que pode machucar alguém. As faixas abaixo são uma proposta do curso, inspirada na abordagem por risco da lei europeia.',
        ],
        table: {
          headers: ['Faixa', 'Exemplo', 'Exigência mínima'],
          rows: [
            ['Simples', 'Resumir ata interna sem dados pessoais', 'Registro e dono'],
            ['Com cuidado', 'Chatbot que atende clientes', 'Aviso, privacidade e teste de abuso'],
            ['Alto efeito', 'Filtrar currículos ou negar crédito', 'RIPD, revisão humana, teste de viés e direção'],
            ['Proibida aqui', 'Ler emoção de funcionários pela câmera', 'Não usar'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Revisão humana de verdade',
          text: 'Uma pessoa que aprova 300 recomendações por hora só carimba. A revisão precisa de tempo, informação e poder para discordar. Meça quantas vezes a pessoa mudou a decisão da máquina. Se for sempre zero, investigue.',
        },
      },
      {
        heading: 'Um portão antes, um vigia depois',
        body: [
          'O **portão** é a aprovação antes do uso real. Ele pede as seis respostas, os testes e, quando houver dados pessoais de alto risco, o RIPD da aula 27.4. O **vigia** é o acompanhamento depois: qualidade, reclamações, abuso e mudança de versão.',
          'O segundo é o que mais falta. O fornecedor troca o modelo, o público muda, alguém liga o assistente a um novo banco de dados. Defina quais mudanças **reabrem** a avaliação: novo dado, novo público, nova ação permitida ou troca de modelo.',
          'Os testes de segurança estão nos módulos de prompt, agentes e fornecimento de IA. A governança não os repete. Ela pergunta se foram feitos, quando, por quem e o que mudou depois.',
        ],
        diagram: {
          title: 'da ideia ao desligamento',
          actors: ['Área que pediu', 'Triagem', 'Dono do uso', 'Direção'],
          steps: [
            { from: 0, to: 1, label: 'Conta o uso e os dados' },
            { from: 1, to: 0, label: 'Libera o simples no dia', tone: 'defense' },
            { from: 1, to: 3, label: 'Leva os de alto efeito' },
            { from: 3, to: 2, label: 'Aprova com condições', tone: 'defense' },
            { from: 2, to: 2, label: 'Mede e reavalia mudanças' },
            { from: 2, to: 0, label: 'Desliga se sair do limite', tone: 'defense' },
          ],
          caption: 'O dono é uma pessoa da área que usa o sistema. Ela tem autoridade para desligar sem esperar reunião.',
        },
      },
      {
        heading: 'O que já é lei no Brasil, e o que ainda não é',
        body: [
          'Hoje a LGPD já alcança a IA que usa dados pessoais. Hipótese legal, transparência, direitos e segurança valem do mesmo jeito. O artigo 20 permite pedir **revisão** de decisões tomadas só por máquina que afetem os interesses da pessoa, e informações claras sobre os critérios.',
          'O **PL 2.338 de 2023** propõe regras próprias para IA. O Senado aprovou em dezembro de 2024. Na Câmara, a urgência foi aprovada em 16 de dezembro de 2026, e o texto ainda aguardava votação em plenário na nossa verificação de 27/12/2026. **Não é lei**. Se a Câmara mudar o texto, ele volta ao Senado.',
          'Isto não é orientação jurídica. Antes de tomar uma decisão com base nesta seção, abra a página do projeto e veja a última movimentação.',
        ],
      },
      {
        heading: 'A lei europeia mudou de calendário',
        body: [
          'O **AI Act** é o Regulamento 2024/1689. Ele alcança também quem está fora da Europa quando o resultado do sistema é usado lá. As práticas proibidas valem desde fevereiro de 2025, e uma nova, sobre imagens íntimas sem consentimento e abuso infantil, vale desde 2 de dezembro de 2026.',
          'Muita apresentação antiga diz que as regras de alto risco começariam em agosto de 2026. Uma mudança publicada em julho de 2026 **adiou** isso: 2 de dezembro de 2027 para usos como recrutamento e crédito, e 2 de agosto de 2028 para IA embutida em produtos regulados.',
          'O guia do NIST também está em movimento. A versão final continua a **1.0**, de 2023. Em 9 de dezembro de 2026, o NIST publicou um rascunho da 2.0 com novo nome, SI Risk Management Framework (SI vem de "superinteligência", em inglês), aberto a comentários até 8 de fevereiro de 2027. Ele é voluntário. Cite a versão que você usou.',
        ],
      },
      {
        heading: 'Fim do percurso, começo do trabalho',
        body: [
          'Você chegou ao último módulo. Se quiser trabalhar na área, junte três peças que mostram raciocínio: um perfil do CSF, um relatório de teste e um RIPD, todos de empresas **fictícias**. Os laboratórios do curso já geraram versões iniciais.',
          'A aula 10.2 mostra os papéis e a 00.1 ajuda a montar o portfólio. Este curso não dá certificação e não garante vaga. Ele deixa um hábito: perguntar pela prova, escrever a decisão e voltar para conferir. Escolha uma área, pratique toda semana e releia as normas que mudam.',
        ],
      },
    ],
    workedExample: {
      title: 'Do registro do proxy ao dono do sistema',
      intro: 'Uma empresa fictícia procura IA fora do inventário, classifica quatro usos e confere se cada um tem dono e botão de desligar. Os domínios usam a terminação `.example`, reservada para exemplos.',
      steps: [
        { text: 'Some o tráfego por ferramenta não aprovada, mostrando **áreas** e não nomes. A primeira linha é `resumo-pdf.example: 9800 KB, áreas [\'rh\']`. O volume do RH chama atenção: podem ser currículos. O tamanho não prova o conteúdo, então a próxima etapa é conversar.', code: `from collections import defaultdict
# saída do proxy: área, domínio, KB enviados
log = """vendas chat.ia-livre.example 820
vendas chat.ia-livre.example 1340
rh resumo-pdf.example 5100
juridico assistente.empresa.example 220
ti chat.ia-livre.example 45
rh resumo-pdf.example 4700"""
IA_CONHECIDA = {"chat.ia-livre.example", "resumo-pdf.example", "assistente.empresa.example"}
APROVADAS = {"assistente.empresa.example"}

uso = defaultdict(lambda: [0, set()])
for linha in log.splitlines():
    area, dominio, kb = linha.split()
    if dominio in IA_CONHECIDA - APROVADAS:
        uso[dominio][0] += int(kb)
        uso[dominio][1].add(area)
for dominio, (kb, areas) in sorted(uso.items(), key=lambda x: -x[1][0]):
    print(f"{dominio}: {kb} KB, áreas {sorted(areas)}")` },
        { text: 'Passe os usos pela triagem. O filtro de currículos recebe `avaliação completa, revisão humana e aprovação da diretoria`. A leitura de emoção recebe `não usar`. O resumo de ata segue com registro simples.', code: `def triagem(uso):
    if uso["proibido"]:
        return "não usar"
    if uso["decide_sobre_pessoa"]:
        return "avaliação completa, revisão humana e aprovação da diretoria"
    if uso["dado_pessoal"] or uso["fala_com_publico"]:
        return "avaliação de privacidade, aviso ao usuário e dono"
    return "registro simples e dono"

usos = {
    "Resumo de ata interna":     dict(proibido=0, decide_sobre_pessoa=0, dado_pessoal=0, fala_com_publico=0),
    "Chatbot de atendimento":    dict(proibido=0, decide_sobre_pessoa=0, dado_pessoal=1, fala_com_publico=1),
    "Filtro de currículos":      dict(proibido=0, decide_sobre_pessoa=1, dado_pessoal=1, fala_com_publico=0),
    "Emoção da equipe na câmera": dict(proibido=1, decide_sobre_pessoa=1, dado_pessoal=1, fala_com_publico=0),
}
for nome, u in usos.items():
    print(f"{nome}: {triagem(u)}")` },
        { text: 'Confira o inventário. O chatbot está `em dia`. O filtro de currículos mostra `[\'dono\', \'desligar\', \'revisão vencida\']`: ninguém responde por ele, e ninguém sabe pará-lo.', code: `inventario = [
    {"nome": "Chatbot de atendimento", "dono": "Atendimento", "revisar_ate": "2027-03-01", "desligar": "botão no painel"},
    {"nome": "Filtro de currículos",   "dono": "",            "revisar_ate": "2026-10-01", "desligar": ""},
]
for i in inventario:
    falta = [c for c in ("dono", "desligar") if not i[c]]
    if i["revisar_ate"] < "2027-01-15":
        falta.append("revisão vencida")
    print(i["nome"], "->", falta or "em dia")` },
      ],
      conclusion: 'O sistema de maior efeito era o menos cuidado. Essa é a descoberta que vai para a direção, com uma proposta: pausar o filtro até ter dono, revisão humana e avaliação.',
    },
    commonErrors: [
      { error: 'Publicar uma política que só diz "é proibido usar IA".', consequence: 'O uso continua, agora no celular pessoal e sem registro.', detection: 'Compare a política com o tráfego do último mês. Se houver acesso, a proibição não funciona.' },
      { error: 'Aprovar o sistema uma vez e esquecer.', consequence: 'O modelo, os dados e o público mudam, e a avaliação descreve algo que não existe mais.', detection: 'Compare a versão do modelo em produção com a que está no documento de aprovação.' },
      { error: 'Copiar prazos de uma apresentação antiga sobre leis de IA.', consequence: 'A empresa corre por uma data adiada ou perde uma proibição que já vale.', detection: 'Procure a fonte oficial e a data de verificação ao lado de cada prazo. Sem as duas, confira de novo.' },
    ],
    realWorldCase: {
      title: 'Meta e ANPD: a IA para, corrige e volta com condições',
      year: '2024',
      target: 'Meta, dona do Facebook e do Instagram',
      cveOrRef: 'Medida preventiva da ANPD, 2 de julho de 2024',
      impact: 'A ANPD suspendeu o uso de dados pessoais para treinar IA generativa no Brasil, onde o Facebook tinha cerca de 102 milhões de usuários ativos. Em 30 de agosto, a suspensão foi retirada sob condições: aviso individual, link fácil para recusar e, naquele momento, nenhum dado de menores de 18 anos.',
      attackVector: 'Não houve ataque. A análise preliminar apontou hipótese legal inadequada, informação pouco clara, obstáculos para recusar e falta de proteção para crianças e adolescentes.',
      lesson: 'As correções exigidas eram conhecidas: avisar bem, facilitar a recusa e tirar os dados de crianças. Coloque essas três no portão de aprovação. Resolver antes custa um projeto. Resolver depois custa dois meses parado e uma manchete.',
    },
    quickCheck: {
      question: 'Duas áreas usam o mesmo modelo de IA. Uma resume atas públicas. A outra elimina candidatos a emprego. Como classificar?',
      options: [
        'As duas iguais, porque o modelo e o fornecedor são os mesmos',
        'As duas como proibidas, até sair uma lei brasileira sobre IA',
        'A segunda com mais rigor, porque afeta diretamente pessoas',
        'A primeira com mais rigor, porque processa textos mais longos',
      ],
      correctIndex: 2,
      explanation: 'O risco nasce do uso e do efeito sobre alguém. Fornecedor igual não torna os usos iguais, e o tamanho do texto não mede dano. A LGPD já vale hoje, então a falta de uma lei própria não obriga a proibir tudo.',
    },
    extraChecks: [
      {
        question: 'O registro mostra que o RH envia muitos arquivos a um site de resumo por IA não aprovado. Qual é o melhor primeiro passo?',
        options: [
          'Conversar com a área, entender o uso e oferecer uma opção segura',
          'Divulgar os nomes das pessoas envolvidas para que o caso sirva de exemplo',
          'Concluir que houve vazamento de currículos e avisar a imprensa',
          'Ignorar, porque resumir arquivos é uma tarefa simples e comum',
        ],
        correctIndex: 0,
        explanation: 'O volume levanta uma suspeita, e a conversa mostra o que foi enviado. Expor pessoas empurra o uso para o escondido. Afirmar vazamento sem fato é precipitado, e ignorar deixa dados pessoais saindo sem controle.',
      },
      {
        question: 'Um colega diz: "o PL 2.338 já foi aprovado, então vale desde 2024". O que está errado?',
        options: [
          'O projeto foi rejeitado no Senado e saiu de tramitação naquele ano',
          'O Senado aprovou, mas faltava a Câmara votar na data da verificação',
          'O projeto só trata de robôs industriais e não alcança programas',
          'O texto vale desde 2024, mas apenas para os órgãos do governo',
        ],
        correctIndex: 1,
        explanation: 'A aprovação em uma casa não cria lei. Em 27/12/2026, o texto esperava o plenário da Câmara, com urgência aprovada. Ele não foi rejeitado, não se limita a robôs e não vale para ninguém enquanto for projeto.',
      },
      {
        question: 'Uma pessoa revisa 2.000 recusas de crédito por dia feitas pela IA e nunca discorda. O que isso sugere?',
        options: [
          'O modelo é perfeito, e a revisão humana pode ser dispensada',
          'A pessoa é muito experiente e deveria revisar o dobro de casos por dia',
          'O artigo 20 da LGPD já foi atendido, e nada precisa mudar',
          'A revisão virou carimbo, e faltam tempo e poder para discordar',
        ],
        correctIndex: 3,
        explanation: 'Discordância zero em milhares de casos é sinal de alerta. Pode faltar tempo, informação ou autonomia. Isso não prova que o modelo acerta sempre, e uma revisão que não consegue mudar o resultado protege pouco quem pediu.',
      },
      {
        question: 'O fornecedor do chatbot aprovado troca o modelo e libera acesso ao histórico de compras. O que a governança deve fazer?',
        options: [
          'Nada, porque o sistema já passou pela aprovação no ano passado',
          'Trocar apenas o nome do modelo na planilha e manter a data antiga',
          'Reabrir a avaliação, porque mudaram o modelo e os dados usados',
          'Cancelar o contrato, porque nenhuma mudança de modelo é aceitável',
        ],
        correctIndex: 2,
        explanation: 'Dado novo e modelo novo estão entre as mudanças que invalidam a avaliação anterior. Atualizar só o nome cria um registro falso. Cancelar é desproporcional, já que mudanças são normais e podem ser avaliadas.',
      },
    ],
    sources: [
      { title: 'NIST — Risk Management Framework de IA, página oficial', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { title: 'Comissão Europeia — AI Act, calendário e níveis de risco', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
      { title: 'Câmara dos Deputados — PL 2338/2023, tramitação', url: 'https://www.camara.leg.br/propostas-legislativas/2487262' },
      { title: 'Agência Gov — ANPD determina suspensão do tratamento de dados para IA da Meta', url: 'https://agenciagov.ebc.com.br/noticias/202407/anpd-determina-suspensao-cautelar-do-tratamento-de-dados-pessoais-para-treinamento-da-ia-da-meta' },
      { title: 'Convergência Digital — ANPD: Meta precisa de salvaguardas para treinar IA', url: 'https://convergenciadigital.com.br/governo/anpd-meta-nao-tem-carta-branca-para-treinar-ia-precisa-salvaguardas/' },
    ],
  },
];

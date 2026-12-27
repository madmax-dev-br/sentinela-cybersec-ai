import { CourseModule, Lesson } from '../types/course';
import { governanceLessonsPart2 } from './curriculumGovernancePart2';
import { csfProfileLab } from './governanceLabs';

const lessons: Lesson[] = [
  {
    id: 'l-34-01',
    title: 'Programa de Segurança: Do Retrato de Hoje ao Plano que Cabe no Orçamento',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Use o NIST CSF 2.0 para comparar o estado atual com o desejado, escolha o que vem primeiro e meça se a proteção funciona.',
    objectives: [
      'Montar um perfil atual e um perfil alvo com o NIST CSF 2.0, com prova para cada nota',
      'Transformar lacunas em um plano com dono, custo, prazo e o que ficou para depois',
      'Escrever políticas curtas e escolher métricas que mostrem também o que ficou de fora',
    ],
    sections: [
      {
        heading: 'A página que dizia "seguimos o NIST"',
        body: [
          'Estados Unidos, outubro de 2023. A SEC, que fiscaliza o mercado de ações, processa a SolarWinds e o chefe de segurança dela. Entre as provas está uma página do site da empresa, chamada **Security Statement**.',
          'A página falava em senhas fortes, acesso restrito e uso do NIST Cybersecurity Framework. Segundo a acusação, documentos internos contavam outra história.',
          'O processo terminou em 2025, sem condenação. A pergunta continua boa para qualquer empresa: se alguém comparar o que você **declara** com o que você **faz**, o que vai achar?',
        ],
      },
      {
        heading: 'O que é um programa',
        body: [
          'Comprar ferramentas não cria um programa. Um **programa de segurança** é um conjunto de decisões repetidas: o que proteger, até que ponto, quem responde, quanto gastar e como saber se deu certo. Ele continua funcionando quando a pessoa que o montou sai de férias.',
          'O módulo B5 ensinou a escrever um risco e a escolher uma resposta. O programa é o que vem depois: ele junta dezenas dessas respostas, coloca em ordem e cobra o resultado.',
          'Quatro peças bastam para começar: um retrato da situação, um alvo aprovado pela direção, um plano com dinheiro e dono, e poucas métricas. Este módulo monta uma de cada vez.',
        ],
      },
      {
        heading: 'NIST CSF 2.0: seis perguntas para a empresa inteira',
        body: [
          'O **NIST Cybersecurity Framework**, ou CSF, é um guia gratuito e voluntário. A versão 2.0 saiu em 26 de fevereiro de 2024 e, na nossa verificação de 27/12/2026, é a atual. Ela tem 6 funções, 22 categorias e 106 subcategorias.',
          'O CSF descreve **resultados**, e deixa o "como" para você. A subcategoria sobre fornecedores, por exemplo, pede que eles sejam conhecidos e priorizados por criticidade. Uma planilha pode atender. Um sistema caro também.',
        ],
        table: {
          headers: ['Função', 'Pergunta simples', 'Exemplo de prova'],
          rows: [
            ['Governar (GV)', 'Quem decide e com que regra?', 'Ata que aprova o risco aceito'],
            ['Identificar (ID)', 'O que temos e o que pode dar errado?', 'Inventário conferido no mês'],
            ['Proteger (PR)', 'O que impede ou limita o dano?', 'Relatório de MFA por conta'],
            ['Detectar (DE)', 'Como percebemos?', 'Alerta de teste e hora do aviso'],
            ['Responder (RS)', 'O que fazemos na hora?', 'Registro de um exercício'],
            ['Recuperar (RC)', 'Como voltamos a operar?', 'Restauração feita e cronometrada'],
          ],
        },
      },
      {
        heading: 'Perfil atual, perfil alvo e a distância entre eles',
        body: [
          'Um **perfil** é uma lista dos resultados do CSF com a situação da sua empresa em cada um. O **perfil atual** mostra hoje. O **perfil alvo** mostra onde a direção quer chegar. A distância entre os dois é a **lacuna**, e o plano nasce dela.',
          'O NIST sugere cinco passos: definir o escopo, reunir informação, criar os perfis, analisar as lacunas e executar o plano, atualizando os perfis. O escopo vem primeiro por um motivo prático. "A empresa toda" costuma travar. "O sistema de pedidos e quem mexe nele" termina em duas semanas.',
          'O CSF também traz quatro **níveis** (tiers), de Parcial a Adaptável, que descrevem o rigor da gestão de risco. Eles não são notas de escola. Uma padaria não precisa chegar ao nível 4, e o próprio alvo pode ser diferente em cada função.',
        ],
        diagram: {
          title: 'do retrato ao plano aprovado',
          actors: ['Segurança', 'Áreas do negócio', 'Direção'],
          steps: [
            { from: 0, to: 1, label: 'Pede prova do que existe' },
            { from: 1, to: 0, label: 'Mostra registros e falhas' },
            { from: 0, to: 2, label: 'Leva lacunas e custos' },
            { from: 2, to: 0, label: 'Define alvo e verba', tone: 'defense' },
            { from: 0, to: 1, label: 'Combina dono e prazo', tone: 'defense' },
            { from: 0, to: 2, label: 'Mostra o que ficou de fora' },
          ],
          caption: 'A direção decide o alvo e assina o que não será feito agora. A equipe técnica informa, sem aceitar o risco no lugar dela.',
        },
      },
      {
        heading: 'Nota sem prova é opinião',
        body: [
          'Pergunte "vocês fazem backup?" e a resposta será sim. Peça a data da última restauração e a conversa muda. Por isso cada nota do perfil atual precisa de uma **evidência**: um registro que outra pessoa consegue conferir.',
          'Uma escala simples resolve. **0**: não existe. **1**: depende de alguém lembrar. **2**: existe e está escrito. **3**: funciona e há registro recente. **4**: é medido e corrigido. Se faltou prova, a nota cai para 1, mesmo que todos jurem que funciona.',
          'Essa escala é nossa, para estudo. O CSF não traz notas de 0 a 4, então diga isso no relatório para ninguém achar que o número veio do NIST.',
        ],
        callout: {
          type: 'warning',
          title: 'Cuidado com o que sai no site',
          text: 'Antes de publicar "seguimos o padrão X", peça ao jurídico e à segurança a lista de provas. Escreva o que é verdade hoje, com escopo e data. A frase de marketing pode virar documento de processo ou motivo de rescisão.',
        },
      },
      {
        heading: 'CIS Controls: o que fazer na segunda-feira',
        body: [
          'O CSF diz aonde chegar. Os **CIS Controls** dizem por onde começar. São 18 controles, divididos em ações chamadas **salvaguardas**. A versão 8.1, de junho de 2024, era a mais recente em 27/12/2026 e se alinhou ao CSF 2.0.',
          'As salvaguardas vêm em três grupos de implementação. O primeiro, **IG1**, reúne 56 ações que o CIS chama de higiene essencial, pensadas para quem tem pouca gente e pouco dinheiro: inventário, contas, atualizações, cópias de segurança, treinamento.',
          'Um uso que funciona bem: o CSF organiza a conversa com a direção, e o IG1 vira a lista de tarefas da equipe técnica. Você não precisa escolher um lado.',
        ],
      },
      {
        heading: 'Política curta, norma clara, exceção com data',
        body: [
          'A **política** diz o que a empresa decidiu e quem responde. Ela cabe em duas páginas e é aprovada pela direção. A **norma** traz a regra medível: "todo acesso remoto usa MFA". O **procedimento** ensina o passo a passo e muda sempre que a ferramenta muda.',
          'Misturar os três cria um documento de 80 páginas que ninguém lê. Um bom teste: escolha uma frase da política e pergunte a quem ela obriga, a partir de quando e como se confere. Sem resposta, a frase é enfeite.',
          'Toda regra terá exceção. A aula B5.2 mostrou o formato: dono, motivo, proteção no lugar e data de fim. Exceção sem data vira a regra verdadeira.',
        ],
      },
      {
        heading: 'Métricas que mudam uma decisão',
        body: [
          '"Bloqueamos 4 milhões de ataques" impressiona e não ajuda a decidir nada. Uma métrica útil tem quatro partes: a pergunta, o **denominador** (sobre quantos?), o alvo e a ação se ficar fora dele.',
          'O denominador é onde os painéis enganam. "85% das contas têm MFA" pode ignorar as contas que nem estão no diretório. Mostre sempre dois números: a cobertura e o que você **não consegue ver**.',
          'Cinco métricas bastam no primeiro ano. Sugestão: MFA sobre todas as contas, falhas graves fora do prazo, cópias restauradas com sucesso, contas de ex-funcionários ainda ativas e exceções vencidas.',
        ],
      },
    ],
    workedExample: {
      title: 'Sessenta mil reais e seis desejos',
      intro: 'A Distribuidora Angico, fictícia, comparou o perfil atual com o alvo e achou seis lacunas. As notas, os custos e os pesos são inventados para o exercício. Salve os trechos no mesmo arquivo e rode com Python 3.',
      steps: [
        { text: 'Calcule uma ordem inicial: o tamanho da lacuna vezes o impacto, dividido pelo custo. A saída começa com `ID.AM  4.0   20 mil` e termina com `PR.AT  0.7   30 mil`. A conta é grosseira e serve só para abrir a conversa.', code: `# (categoria do CSF, ação, nota atual, nota alvo, impacto 1-5, custo em mil R$)
acoes = [
    ("ID.AM", "Inventário de contas e servidores", 1, 3, 4, 20),
    ("PR.AA", "MFA em acesso remoto e admin",      1, 4, 5, 45),
    ("PR.DS", "Backup isolado com teste mensal",   2, 4, 5, 40),
    ("DE.CM", "Monitoramento 24x7 terceirizado",   1, 3, 4, 90),
    ("GV.SC", "Revisão dos 10 fornecedores",       1, 3, 3, 15),
    ("PR.AT", "Portal novo de treinamento",        2, 3, 2, 30),
]

def valor(a):
    _, _, atual, alvo, impacto, custo = a
    return (alvo - atual) * impacto / custo * 10

for a in sorted(acoes, key=valor, reverse=True):
    print(f"{a[0]}  {valor(a):.1f}  {a[5]:>3} mil  {a[1]}")` },
        { text: 'Agora gaste a verba. Com 120 mil, entram quatro ações. Com 60 mil, a conta escolhe `ID.AM` e `GV.SC`, deixa o MFA de fora e ainda sobram 25 mil sem uso. A direção decide que MFA é obrigatório, e a escolha vira `PR.AA` e `GV.SC`, com sobra zero.', code: `def plano(acoes, verba, obrigatorias=()):
    fila = sorted(acoes, key=lambda a: (a[0] not in obrigatorias, -valor(a)))
    feito, resto = [], verba
    for a in fila:
        if a[5] <= resto:
            feito.append(a[0])
            resto -= a[5]
    adiado = [a[0] for a in acoes if a[0] not in feito]
    return feito, adiado, resto

print("120 mil:", plano(acoes, 120))
print(" 60 mil:", plano(acoes, 60))
print(" 60 mil, MFA obrigatório:", plano(acoes, 60, {"PR.AA"}))` },
        { text: 'Por fim, confira a métrica que irá para a direção. O painel mostra `85%`. Somando as contas que estão fora do diretório, o número real é `73%`. As 34 contas esquecidas são justamente as que ninguém protege.', code: `contas = {"no diretório": 212, "com MFA": 180, "fora do diretório": 34}
total = contas["no diretório"] + contas["fora do diretório"]
print(f"Painel: {contas['com MFA'] / contas['no diretório']:.0%}")
print(f"Real:   {contas['com MFA'] / total:.0%}")` },
      ],
      conclusion: 'A fórmula não decidiu. Ela mostrou uma escolha ruim, e uma pessoa corrigiu com um motivo escrito. Entregue à direção também a lista do que foi **adiado**, para que ela aceite esse risco de propósito.',
    },
    commonErrors: [
      { error: 'Dar nota alta com base em entrevista.', consequence: 'O perfil fica bonito, o dinheiro vai para o lugar errado e a falha aparece no incidente.', detection: 'Sorteie cinco notas 3 ou 4 e peça o registro com data. Se duas não aparecerem em um dia, refaça o perfil.' },
      { error: 'Usar o CSF como lista de compras e tentar fechar as 106 subcategorias.', consequence: 'A equipe espalha esforço e nada termina. O básico continua pela metade.', detection: 'Conte as ações abertas por pessoa. Se alguém tem mais de três ao mesmo tempo, o plano não tem prioridade.' },
      { error: 'Mostrar só o que melhorou.', consequence: 'A direção acredita que o risco acabou e corta a verba do que faltava.', detection: 'Leia o último relatório e procure a lista do que foi adiado, com o nome de quem aceitou. Se não existir, falta essa parte.' },
    ],
    realWorldCase: {
      title: 'SEC contra SolarWinds: a declaração no site vira o centro do processo',
      year: '2023 a 2025',
      target: 'SolarWinds e seu chefe de segurança',
      cveOrRef: 'Processo da SEC, tribunal federal de Nova York',
      impact: 'Em julho de 2024, o juiz rejeitou a maior parte das acusações. Manteve só as ligadas à página Security Statement, e a análise se concentrou em controle de acesso e senhas. Em 20 de novembro de 2025, a SEC desistiu do que restava, em definitivo. Não houve julgamento do mérito nem condenação.',
      attackVector: 'A discussão não era sobre como o invasor entrou, assunto do módulo de cadeia de suprimentos. Era sobre a distância alegada entre o que a empresa publicava e o que seus documentos internos registravam.',
      lesson: 'Trate toda declaração pública de segurança como um item do perfil: com escopo, data, dono e prova. Se a prova não existe, mude a frase ou mude a prática.',
    },
    browserLab: csfProfileLab,
    quickCheck: {
      question: 'Uma gerente diz que a empresa "restaura backups sem problema", mas não acha nenhum registro. Que nota ela deve receber na escala da aula?',
      options: [
        'Nota 3, porque a pessoa responsável pela área confirmou que funciona',
        'Nota 1, até que apareça um registro de restauração com data',
        'Nota 0, porque a falta de registro mostra que o backup não existe',
        'Nota 2, porque a resposta foi dada por escrito em uma entrevista',
      ],
      correctIndex: 1,
      explanation: 'Sem prova, a prática depende de alguém lembrar. A palavra do responsável não pode ser conferida por outra pessoa. Também não dá para concluir que o backup não existe, só que ninguém demonstrou. E uma entrevista anotada não é um procedimento escrito.',
    },
    extraChecks: [
      {
        question: 'A direção pergunta: "qual versão do CSF diz qual antivírus comprar?" O que você responde?',
        options: [
          'A versão 2.0, na função Proteger, que traz uma lista de produtos',
          'O CSF recomenda marcas só para quem busca o nível Adaptável',
          'Nenhuma: ele descreve resultados, e a empresa escolhe os meios',
          'A versão 1.1 trazia essa lista, e a versão 2.0 a retirou do texto',
        ],
        correctIndex: 2,
        explanation: 'O CSF lista resultados desejados e deixa a escolha do meio para cada organização. Nenhuma versão indica produto, e os níveis descrevem o rigor da gestão de risco, sem ligação com marcas.',
      },
      {
        question: 'O painel diz "96% dos computadores com antivírus". Qual pergunta vale mais antes de comemorar?',
        options: [
          '96% de quantos, e quantos computadores estão fora dessa contagem?',
          'Qual é o nome do fabricante e em que país ele tem a sede principal?',
          'Quantos ataques o antivírus bloqueou desde o começo do ano passado?',
          'O número pode ser arredondado para 100% no relatório da direção?',
        ],
        correctIndex: 0,
        explanation: 'O denominador revela as máquinas que o painel nem enxerga. O fabricante e o total de bloqueios não dizem nada sobre cobertura, e arredondar esconde justamente a parte sem proteção.',
      },
      {
        question: 'Com 60 mil reais, a conta de prioridade deixa o MFA de fora e sobra dinheiro. Qual é a melhor atitude?',
        options: [
          'Seguir a conta, porque a fórmula evita a opinião das pessoas',
          'Mudar a nota do MFA em segredo até que ele apareça no topo da lista',
          'Dividir os 60 mil em partes iguais entre as seis ações do plano',
          'Tornar o MFA obrigatório, registrar o motivo e refazer a escolha',
        ],
        correctIndex: 3,
        explanation: 'A fórmula abre a conversa, e a decisão humana fica escrita. Seguir o número às cegas deixa a maior porta aberta. Mexer na nota escondido destrói a confiança no método, e dividir por igual não termina nenhuma ação.',
      },
      {
        question: 'O marketing quer publicar "100% aderente ao NIST CSF". O perfil atual tem várias notas 1. O que fazer?',
        options: [
          'Publicar, já que o CSF é voluntário e ninguém pode cobrar a frase',
          'Trocar a frase por algo verdadeiro, com escopo, data e prova',
          'Publicar com a palavra "buscamos" em letra pequena no fim da página',
          'Esperar um incidente e só então revisar o que está no site',
        ],
        correctIndex: 1,
        explanation: 'Um guia voluntário vira promessa quando a empresa declara que o segue, e clientes ou autoridades podem comparar. A letra pequena não corrige um título falso, e revisar depois do incidente é tarde.',
      },
    ],
    sources: [
      { title: 'NIST — The NIST Cybersecurity Framework (CSF) 2.0, CSWP 29', url: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
      { title: 'CIS — The 18 CIS Critical Security Controls', url: 'https://www.cisecurity.org/controls/cis-controls-list' },
      { title: 'CIS — Implementation Group 1', url: 'https://www.cisecurity.org/controls/implementation-groups/ig1' },
      { title: 'Harvard Law School Forum — Court Dismisses Most of SEC’s Claims Against SolarWinds', url: 'https://corpgov.law.harvard.edu/2024/08/03/court-dismisses-most-of-secs-claims-against-solarwinds' },
      { title: 'Harvard Law School Forum — SolarWinds Dismissed', url: 'https://corpgov.law.harvard.edu/2025/12/07/solarwinds-dismissed-what-the-secs-u-turn-signals-for-cyber-enforcement/' },
    ],
  },
  {
    id: 'l-34-02',
    title: 'ISO 27001 e Auditoria: Prove que o Controle Funciona Mesmo',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Entenda escopo, declaração de aplicabilidade e evidência, e use a auditoria para corrigir a causa antes que um invasor a encontre.',
    objectives: [
      'Ler um certificado ISO 27001 e descobrir o que ele cobre e o que deixa de fora',
      'Montar uma declaração de aplicabilidade em que cada controle tem motivo, dono e prova',
      'Tratar uma não conformidade até a causa e conferir se a correção se manteve',
    ],
    sections: [
      {
        heading: 'O alerta chega em dez minutos. A reação, em 58 horas',
        body: [
          'Reino Unido, 22 de março de 2023. Um funcionário da Capita baixa um arquivo malicioso sem perceber. Em **dez minutos** o sistema gera um alerta de prioridade alta.',
          'A meta da empresa era responder em uma hora. O computador só foi isolado depois de **58 horas**. Nesse tempo, o invasor já tinha se espalhado.',
          'Existia ferramenta, existia meta e existia equipe. Faltou alguém conferir se o conjunto **funcionava**. Conferir isso, com método e antes do desastre, é o trabalho da auditoria.',
        ],
      },
      {
        heading: 'O que a ISO 27001 pede',
        body: [
          'A **ISO/IEC 27001** é uma norma internacional para um **sistema de gestão de segurança da informação**, ou SGSI. "Sistema" aqui é um jeito de trabalhar: entender o contexto, avaliar riscos, tratar, medir, auditar e corrigir, em ciclo.',
          'A edição atual é a de **2022**, com uma emenda de fevereiro de 2024 que acrescentou a mudança climática à análise de contexto. Quem tinha o certificado da edição de 2013 precisou migrar até 31 de outubro de 2025. Verificamos isso em 27/12/2026.',
          'O texto da norma é pago. Esta aula usa o catálogo da ISO e materiais públicos de apoio, e não reproduz a norma. Para trabalhar com ela, a empresa precisa comprar um exemplar.',
        ],
        callout: {
          type: 'info',
          title: 'ISO 27001 ou NIST CSF?',
          text: 'O CSF é gratuito, organiza a conversa e não dá certificado. A ISO 27001 tem requisitos que um auditor externo confere. Muita empresa usa o CSF para se organizar e busca a ISO quando um cliente ou contrato exige prova de fora.',
        },
      },
      {
        heading: 'Escopo: a primeira coisa a ler',
        body: [
          'O **escopo** diz quais serviços, lugares, equipes e sistemas entram no SGSI. Ele aparece no certificado. Um fornecedor pode mostrar um selo legítimo que cobre só o centro de dados, enquanto o sistema que você vai contratar é feito por outra equipe, fora da lista.',
          'Ao receber um certificado, leia quatro itens: a **frase do escopo**, a edição da norma, a validade e quem emitiu. Depois procure a emissora no cadastro do organismo de acreditação do país. Um selo sem acreditação pode valer pouco.',
          'Ao definir o seu escopo, evite dois extremos. Pequeno demais, ele deixa fora o que o cliente se importa. Grande demais, o projeto não termina. Comece pelo serviço que guarda os dados dos clientes e pelo que o sustenta.',
        ],
      },
      {
        heading: 'Declaração de aplicabilidade: a lista das escolhas',
        body: [
          'O anexo A da norma traz 93 controles: 37 organizacionais, 8 de pessoas, 14 físicos e 34 tecnológicos. Você não é obrigado a usar todos. Precisa **comparar** a sua lista com o anexo e explicar o que ficou de fora.',
          'Essa explicação é a **declaração de aplicabilidade**, conhecida pela sigla em inglês SoA. Para cada controle, ela registra se é necessário, o motivo, se já funciona e, quando excluído, a justificativa. A escolha nasce da avaliação de riscos, assunto da aula B5.1.',
        ],
        table: {
          headers: ['Controle', 'Situação', 'Justificativa fraca', 'Justificativa boa'],
          rows: [
            ['Desenvolvimento seguro', 'Excluído', 'Não se aplica', 'Não criamos software; compramos pronto'],
            ['Monitoramento físico', 'Excluído', 'Muito caro', 'Sem escritório; equipe remota e nuvem'],
            ['Cópias de segurança', 'Usado', 'Boa prática', 'Risco 7: perda dos pedidos do dia'],
            ['Fornecedores', 'Usado', 'A norma pede', 'Risco 3: suporte externo acessa clientes'],
          ],
        },
      },
      {
        heading: 'Evidência: datada, completa e difícil de enfeitar',
        body: [
          'Auditores olham três coisas: o que está escrito, o que as pessoas dizem e o que os registros mostram. Quando as três batem, o controle existe. Quando só o papel existe, há um problema.',
          'Uma boa evidência sai do próprio sistema, traz data e cobre a **população inteira**. Uma captura de tela de uma conta com MFA prova só aquela conta. Uma exportação com todas as contas, com data e filtro anotados, prova bem mais.',
          'Como ninguém confere tudo, o auditor usa **amostra**. O detalhe que importa: quem escolhe a amostra é ele, a partir da lista completa. Se a área auditada escolhe os exemplos, a prova mostra apenas os melhores dias.',
          'Evidência também vence. Um teste de restauração de dois anos atrás diz pouco sobre hoje. Defina uma validade para cada prova e junte os registros durante o ano, em vez de correr na semana da auditoria.',
        ],
      },
      {
        heading: 'Quem audita quem',
        body: [
          'A **auditoria interna** é feita pela própria empresa, ou por alguém contratado, com uma regra: ninguém audita o próprio trabalho. A **certificação** vem de um organismo externo, em duas etapas. A primeira olha documentos e preparo. A segunda verifica se o sistema funciona na prática.',
          'O ciclo do certificado dura três anos, com auditorias de acompanhamento no meio e uma recertificação no fim. Entre uma visita e outra, a auditoria interna e a reunião de análise da direção mantêm o sistema vivo.',
        ],
        diagram: {
          title: 'uma falha encontrada a tempo',
          actors: ['Auditora interna', 'Dono do controle', 'Direção'],
          steps: [
            { from: 0, to: 1, label: 'Pede a lista completa' },
            { from: 1, to: 0, label: 'Entrega 12 desligamentos' },
            { from: 0, to: 0, label: 'Compara datas: 2 fora do prazo' },
            { from: 0, to: 1, label: 'Registra não conformidade', tone: 'defense' },
            { from: 1, to: 1, label: 'Corrige a conta e a causa', tone: 'defense' },
            { from: 0, to: 2, label: 'Confere depois e relata' },
          ],
          caption: 'A auditora recebe a população inteira, e não exemplos escolhidos. O caso só fecha depois da conferência.',
        },
      },
      {
        heading: 'Não conformidade: conserte a causa',
        body: [
          'Uma **não conformidade** é um requisito não atendido. Uma boa redação tem três partes: a regra, o que foi visto e a prova. Exemplo: "A norma interna pede bloqueio em 24 horas. Dois de 12 desligamentos passaram do prazo. Fonte: lista do RH e registro do diretório."',
          'A **correção** resolve o caso: bloquear as duas contas. A **ação corretiva** trata a causa: o RH avisava por e-mail e a mensagem se perdia, então o aviso passa a ser automático. Quem faz só a primeira volta a achar o mesmo problema no ano seguinte.',
          'Guarde uma última etapa: **verificar a eficácia**. Volte depois de dois meses, pegue uma lista nova e veja se o prazo está sendo cumprido. Fechar o chamado não prova que a causa sumiu.',
        ],
      },
      {
        heading: 'O que o certificado não promete',
        body: [
          'O certificado diz que um sistema de gestão, em um escopo, atendia à norma quando foi auditado. Ele não garante que a empresa nunca será invadida, nem que todo produto dela é seguro.',
          'Ele também não substitui a lei. Uma empresa certificada pode descumprir a LGPD, e a autoridade avalia o caso concreto. Use o certificado como o **começo** da conversa: peça o escopo, a declaração de aplicabilidade e o resumo das não conformidades abertas.',
        ],
      },
    ],
    workedExample: {
      title: 'O auditor de bolso que não aceita "está tudo certo"',
      intro: 'A empresa fictícia Vale Software quer se preparar para a certificação. O programa confere a declaração de aplicabilidade e uma lista de desligamentos. Os prazos de validade são escolhas do exemplo, e a norma não os fixa.',
      steps: [
        { text: 'Cadastre seis controles, com a data da última prova e a validade que a empresa definiu.', code: `from datetime import date
hoje = date(2027, 1, 15)
escopo = {"desenvolvimento", "suporte", "nuvem"}
# controle: (aplicável, justificativa, data da evidência, validade em dias, atividade ligada)
soa = {
    "5.19 Fornecedores":            (True,  "contrato e nuvem",  date(2026, 3, 2),   365, "nuvem"),
    "6.3 Conscientização":          (True,  "toda a equipe",     date(2025, 9, 10),  365, "suporte"),
    "7.4 Monitoramento físico":     (False, "",                  None,               0,   "escritório"),
    "8.8 Vulnerabilidades":         (True,  "servidores",        date(2026, 12, 20), 30,  "nuvem"),
    "8.13 Cópias de segurança":     (True,  "dados de clientes", None,               90,  "nuvem"),
    "8.25 Desenvolvimento seguro":  (False, "não se aplica",     None,               0,   "desenvolvimento"),
}` },
        { text: 'Procure quatro problemas. A saída aponta: `6.3 Conscientização: evidência venceu há 127 dias`, `7.4 Monitoramento físico: excluído sem justificativa`, `8.13 Cópias de segurança: declarado, sem evidência` e `8.25 Desenvolvimento seguro: excluído, mas a atividade está no escopo`. O último é o mais grave, porque a empresa vive de criar software.', code: `for nome, (aplica, motivo, prova, validade, atividade) in soa.items():
    if aplica and prova is None:
        print(f"{nome}: declarado, sem evidência")
    elif aplica and (hoje - prova).days > validade:
        print(f"{nome}: evidência venceu há {(hoje - prova).days - validade} dias")
    elif not aplica and atividade in escopo:
        print(f"{nome}: excluído, mas a atividade está no escopo")
    elif not aplica and not motivo:
        print(f"{nome}: excluído sem justificativa")` },
        { text: 'Agora teste um controle de verdade: bloquear a conta em até 24 horas depois do desligamento. A média é `19.6 h` e parece ótima. A lista completa mostra `10 de 12`: o caso 9 levou 190 horas e o caso 12 continua aberto, por isso nem entrou na média.', code: `# horas entre o desligamento no RH e o bloqueio da conta
horas = [2, 3, 1, 4, 2, 5, 3, 2, 190, 1, 3, None]
fechadas = [h for h in horas if h is not None]
no_prazo = sum(h <= 24 for h in fechadas)
print(f"média {sum(fechadas) / len(fechadas):.1f} h")
print(f"no prazo de 24 h: {no_prazo} de {len(horas)}")
print("fora do prazo:", [i + 1 for i, h in enumerate(horas) if h is None or h > 24])` },
      ],
      conclusion: 'A média escondeu dois casos, e um deles é uma conta ainda ativa. Audite a lista inteira, conte quantos cumpriram o prazo e trate os casos sem data como falha.',
    },
    commonErrors: [
      { error: 'Aceitar o certificado sem ler o escopo.', consequence: 'O serviço contratado fica fora do que foi auditado, e ninguém percebe até o incidente.', detection: 'Copie a frase do escopo e sublinhe o nome do serviço que você usa. Se não conseguir sublinhar nada, pergunte por escrito.' },
      { error: 'Produzir evidência só na semana da auditoria.', consequence: 'O controle aparece por cinco dias no ano. Nos outros, ninguém sabe se funciona.', detection: 'Ordene as evidências por data de criação. Se a maioria nasceu no mesmo mês, a rotina não existe.' },
      { error: 'Fechar a não conformidade depois de consertar um único caso.', consequence: 'A causa continua lá, e o mesmo achado volta em outra área.', detection: 'Compare os dois últimos relatórios. Achado repetido com outra data mostra que faltou ação corretiva.' },
    ],
    realWorldCase: {
      title: 'Capita: a falha apontada três vezes e a multa de 14 milhões de libras',
      year: '2023 a 2025',
      target: 'Capita, empresa britânica de serviços',
      cveOrRef: 'Decisão da ICO, outubro de 2025',
      impact: 'Dados de 6,6 milhões de pessoas foram roubados. O ataque atingiu 325 organizações de previdência atendidas pela empresa. A autoridade britânica de dados, a ICO, aplicou multa de 14 milhões de libras em acordo, com responsabilidade admitida.',
      attackVector: 'Um arquivo malicioso deu a entrada. Sem separação entre contas de administrador, o invasor subiu de privilégio e circulou por vários domínios. Quase um terabyte saiu antes do ransomware. A ICO registrou que a falta de separação tinha sido apontada ao menos três vezes sem correção, e que a central de monitoramento ficou abaixo das metas por meses.',
      lesson: 'Achado repetido é o sinal mais claro de que a melhoria não funciona. Leve à direção toda não conformidade que voltou, com o custo de corrigir e o nome de quem decidiu esperar. E compartilhe o resultado dos testes com todas as áreas, porque ali ele ficava preso em cada unidade.',
    },
    quickCheck: {
      question: 'Um fornecedor mostra um certificado ISO 27001 válido. O escopo diz "operação do centro de dados de Campinas". Você vai contratar o aplicativo feito pela equipe de Recife. O que concluir?',
      options: [
        'O aplicativo está coberto, porque o certificado vale para a empresa',
        'O certificado é falso, porque deveria citar todas as cidades da empresa',
        'O certificado não fala do aplicativo, então é preciso pedir outras provas',
        'O aplicativo é inseguro, porque ficou de fora do escopo da certificação atual',
      ],
      correctIndex: 2,
      explanation: 'O certificado cobre o que está na frase do escopo. Ele pode ser legítimo e não dizer nada sobre Recife. Ficar de fora também não prova que o aplicativo seja ruim. Falta informação, e você pede por escrito.',
    },
    extraChecks: [
      {
        question: 'Uma empresa que cria software exclui "desenvolvimento seguro" da declaração de aplicabilidade, com a frase "não se aplica". O que o auditor deve fazer?',
        options: [
          'Questionar, porque a exclusão contradiz a atividade no escopo',
          'Aceitar, porque a empresa é livre para excluir qualquer controle',
          'Aceitar, desde que a direção tenha assinado a declaração inteira',
          'Exigir os 93 controles, porque nenhum pode ficar de fora da lista',
        ],
        correctIndex: 0,
        explanation: 'Excluir é permitido quando há justificativa coerente com os riscos e a atividade. Assinatura não conserta uma contradição. Ao mesmo tempo, a norma não obriga ninguém a usar os 93 controles.',
      },
      {
        question: 'Para provar o bloqueio de contas, a área auditada oferece "três exemplos bons". Qual é o melhor pedido?',
        options: [
          'Mais dois exemplos bons, para chegar a uma amostra de cinco',
          'Uma declaração assinada dizendo que os outros casos são iguais',
          'A captura de tela da política que manda bloquear em 24 horas',
          'A lista completa de desligamentos, para o auditor escolher',
        ],
        correctIndex: 3,
        explanation: 'A amostra só representa a realidade se sair da população inteira, sorteada por quem audita. Mais exemplos escolhidos repetem o viés, a declaração não é registro e a política prova a regra, sem provar o cumprimento.',
      },
      {
        question: 'Duas contas de ex-funcionários estavam ativas. O gestor bloqueou as duas e pediu para encerrar o achado. O que falta?',
        options: [
          'Nada, porque o problema encontrado na auditoria deixou de existir',
          'Achar por que o aviso falhou, mudar o processo e conferir depois',
          'Punir quem esqueceu, para que os outros prestem mais atenção',
          'Apagar os registros antigos das contas para evitar outro achado',
        ],
        correctIndex: 1,
        explanation: 'Bloquear as contas corrige o caso, e a causa continua viva. Punir uma pessoa não conserta um processo que depende de memória. Apagar registros destrói a prova e cria um problema maior.',
      },
      {
        question: 'O relatório diz: "tempo médio de bloqueio de 19 horas, dentro da meta de 24". Um caso segue sem data de bloqueio. Como ler isso?',
        options: [
          'A meta foi cumprida, porque a média ficou abaixo do limite',
          'O caso sem data pode ser ignorado, por ser apenas um registro',
          'A média esconde o caso aberto; conte quem cumpriu o prazo',
          'A meta de 24 horas é rígida demais e deve subir para 48 horas',
        ],
        correctIndex: 2,
        explanation: 'Um caso sem fim não entra na média e pode ser a conta mais perigosa. O certo é contar os casos dentro do prazo sobre o total. Mudar a meta para caber no resultado apaga o sinal sem resolver nada.',
      },
    ],
    sources: [
      { title: 'ICO — Capita fined £14m for data breach', url: 'https://cy.ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/10/capita-fined-14m-for-data-breach-affecting-over-6m-people/' },
      { title: 'ISO — ISO/IEC 27001:2022/Amd 1:2024, página de catálogo', url: 'https://committee.iso.org/standard/88435.html' },
      { title: 'ISMS.online — ISO 27001:2022, the Statement of Applicability (fonte secundária)', url: 'https://www.isms.online/iso-27001/statement-of-applicability/' },
      { title: 'Wikipedia — ISO/IEC 27001, histórico, transição e certificação (fonte secundária)', url: 'https://en.wikipedia.org/wiki/ISO/IEC_27001' },
    ],
  },
  {
    id: 'l-34-03',
    title: 'Fornecedores: Contrate Sabendo Como Vai Sair',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Separe os fornecedores que podem parar o seu negócio, escreva as garantias no contrato, limite o acesso e teste a saída antes de precisar dela.',
    objectives: [
      'Classificar fornecedores por efeito no negócio, dados e acesso, e ajustar o esforço a cada grupo',
      'Escrever cláusulas que possam ser conferidas, com prazos de aviso, auditoria e devolução dos dados',
      'Achar concentração escondida e calcular se o prazo de saída cobre o tempo de troca',
    ],
    sections: [
      {
        heading: 'O laboratório para, e o hospital para junto',
        body: [
          'Londres, junho de 2024. Um ransomware atinge a **Synnovis**, empresa que faz exames de sangue para grandes hospitais públicos. O alvo era o laboratório. Mesmo assim, milhares de consultas e procedimentos são cancelados.',
          'Os serviços só voltam por completo no outono europeu. A análise dos dados roubados leva dois anos.',
          'Nenhum médico escolheu o antivírus daquele laboratório. Quando você contrata um serviço, contrata também os **riscos** de quem o presta.',
        ],
      },
      {
        heading: 'Nem todo fornecedor merece 200 perguntas',
        body: [
          'Mandar o mesmo questionário gigante para o laboratório e para a empresa do café gasta tempo dos dois lados. O resultado costuma ser uma pilha de "sim" que ninguém lê.',
          'Separe primeiro. Três perguntas bastam: se ele parar, **nós paramos**? Ele vê **dados** que não são públicos? Ele **entra** na nossa rede ou nos nossos sistemas? O CSF 2.0 pede exatamente isto: fornecedores conhecidos e priorizados por criticidade.',
        ],
        table: {
          headers: ['Grupo', 'Quem entra', 'Antes de contratar', 'Durante o contrato'],
          rows: [
            ['Crítico', 'Para o negócio e vê dados ou acessa a rede', 'Provas, visita técnica e plano de saída', 'Revisão anual e teste de contingência'],
            ['Importante', 'Só um dos três efeitos', 'Questionário curto com provas', 'Revisão a cada dois anos'],
            ['Comum', 'Nenhum dos três', 'Cadastro e contrato padrão', 'Revisar se o serviço mudar'],
          ],
        },
      },
      {
        heading: 'Avaliar é pedir prova, e não promessa',
        body: [
          'Troque "vocês usam MFA?" por "mostre a configuração que obriga MFA nas contas que acessam nosso ambiente". A primeira pergunta aceita um sim. A segunda exige um registro.',
          'Para o grupo crítico, peça cinco coisas: certificado **com escopo**, resumo do último teste de invasão, tempo de aviso em incidentes, lista de subcontratados e data do último teste de recuperação. A aula 27.2 mostrou como ler o escopo e a validade das provas.',
          'Resposta ruim não elimina o fornecedor sozinha. Ela vira uma condição: corrigir em 60 dias, reduzir os dados enviados ou aceitar o risco com assinatura da direção. O pior resultado é achar o problema, contratar mesmo assim e não registrar nada.',
        ],
      },
      {
        heading: 'O contrato que ajuda no pior dia',
        body: [
          'Cláusula útil tem número, prazo e jeito de conferir. "Manterá segurança adequada" vira discussão. "Avisará em até 24 horas, por telefone e e-mail, com o que já souber" vira ação. O prazo de 24 horas é um exemplo: escolha o seu a partir das suas próprias obrigações legais.',
          'No setor financeiro brasileiro, parte disso é regra. A Resolução CMN 4.893, no artigo 17, manda o contrato de serviços relevantes de processamento, armazenamento e nuvem prever, entre outros itens, os países e regiões dos dados, a separação dos dados dos clientes, o aviso de subcontratação e o acesso a relatórios de auditoria. Mesmo fora desse setor, a lista serve de modelo.',
        ],
        bullets: [
          '**Aviso**: prazo, canal, conteúdo mínimo e quem atende de madrugada.',
          '**Prova**: direito de receber relatórios e de auditar, com frequência definida.',
          '**Subcontratados**: aviso antes da troca e as mesmas obrigações para eles.',
          '**Dados**: onde ficam, por quanto tempo e como são devolvidos e apagados.',
          '**Saída**: ajuda na transição, formato dos dados e preço já combinado.',
        ],
        callout: {
          type: 'warning',
          title: 'Isto não é orientação jurídica',
          text: 'A aula explica o que as normas pedem e como a área técnica participa. A redação de um contrato e a interpretação de uma lei para o seu caso pedem um profissional do direito.',
        },
      },
      {
        heading: 'Acesso do fornecedor: uma porta com hora e nome',
        body: [
          'O acesso remoto de fornecedores é uma entrada conhecida dos invasores. O módulo B5 contou o caso da Target. As proteções são as mesmas que você daria a um funcionário, com mais limite.',
          'Cada pessoa usa a **própria conta**, com MFA. O acesso chega só ao sistema necessário, abre quando há um chamado e fecha sozinho. A sessão fica registrada. Quando alguém sai da empresa fornecedora, ela avisa, e você confere a lista a cada trimestre.',
          'Chaves e senhas de integração também são acesso. Saiba quais existem, quem guarda cada uma e quanto tempo você leva para trocá-las. No dia do incidente do fornecedor, essa troca é a primeira tarefa.',
        ],
        diagram: {
          title: 'um acesso que abre e fecha',
          actors: ['Técnico do fornecedor', 'Portal de acesso', 'Dono interno', 'Servidor'],
          steps: [
            { from: 0, to: 1, label: 'Entra com conta própria e MFA' },
            { from: 1, to: 2, label: 'Pede aprovação do chamado' },
            { from: 2, to: 1, label: 'Libera por 2 horas', tone: 'defense' },
            { from: 1, to: 3, label: 'Abre só este servidor' },
            { from: 0, to: 3, label: 'Faz o reparo, com registro' },
            { from: 1, to: 1, label: 'Fecha no fim do prazo', tone: 'defense' },
          ],
          caption: 'Se a senha do técnico vazar à noite, o invasor encontra uma porta fechada e um pedido de aprovação sem chamado.',
        },
      },
      {
        heading: 'Concentração: três contratos, um só chão',
        body: [
          'A empresa tem um sistema de folha, um laboratório e uma agenda. Três fornecedores, três contratos. Parece bem distribuído. Mas os três rodam no mesmo provedor de nuvem, na mesma região. Uma falha lá derruba tudo junto.',
          'Esse é o risco de **quarta parte**: o fornecedor do seu fornecedor. Ele só aparece se você perguntar "em quem você se apoia?" e somar as respostas. A regra europeia DORA, para o setor financeiro, pede essa análise no artigo 29: verificar se o prestador é difícil de substituir e se há muitos contratos com o mesmo, ou com empresas ligadas entre si.',
          'Concentrar pode ser uma boa escolha, porque um provedor grande costuma ter mais segurança do que cinco pequenos. O erro é não saber. Decida, escreva e prepare o plano para o dia em que ele parar.',
        ],
      },
      {
        heading: 'A saída se testa antes',
        body: [
          'Todo contrato acaba. Pode ser por preço, falência, fim do produto ou incidente. O **plano de saída** responde: para onde vamos, em que formato os dados saem, quanto tempo leva e o que fazemos à mão enquanto isso.',
          'Dois números precisam conversar: o **aviso** de rescisão e o **tempo de troca**. Se o contrato pode acabar em 30 dias e a migração leva seis meses, há cinco meses descobertos. Negocie um período de transição ou reduza o tempo de troca.',
          'Teste uma vez por ano, em pequena escala. Peça a exportação de verdade, abra o arquivo e veja se outra ferramenta consegue ler. A aula 21.6 mostrou o teste de saída na nuvem. O mesmo vale para a folha de pagamento e a agenda.',
        ],
      },
      {
        heading: 'O fornecedor foi invadido. E agora?',
        body: [
          'Tenha um roteiro de uma página, combinado antes. **Primeira hora**: cortar conexões e contas dele, trocar chaves de integração e abrir um registro com horários. **Primeiro dia**: saber quais dados seus estavam lá e ligar o modo manual. **Depois**: decidir sobre avisos legais, com o jurídico.',
          'O prazo da LGPD para avisar a autoridade e os titulares não espera o fornecedor terminar a investigação. A aula 00.2 traz as regras. No caso Synnovis, reunir os pedaços dos dados roubados levou dois anos. Você precisa decidir com informação parcial.',
          'Só religue depois de receber provas: causa conhecida, acesso do invasor removido, credenciais trocadas. "Já está tudo normal" por telefone não basta.',
        ],
      },
    ],
    workedExample: {
      title: 'Cinco fornecedores, uma nuvem e 150 dias no escuro',
      intro: 'Uma clínica fictícia listou cinco fornecedores. O programa classifica cada um, procura a dependência escondida e compara os prazos de saída.',
      steps: [
        { text: 'Classifique pelas três perguntas. `LabMed` e `Agenda Já` saem como `crítico`. A folha e o suporte saem como `importante`, e o café como `comum`.', code: `# nome: (para o negócio?, vê dado pessoal?, acesso à rede?, dias para trocar, aviso de rescisão, quem está por baixo)
forn = {
    "Folha Clara":  (False, True,  False, 60,  90, "Nuvem Sul"),
    "LabMed":       (True,  True,  True,  180, 30, "Nuvem Sul"),
    "Agenda Já":    (True,  True,  False, 45,  60, "Nuvem Sul"),
    "SuporteNet":   (False, False, True,  30,  30, "próprio"),
    "Café & Cia":   (False, False, False, 5,   30, "próprio"),
}

def nivel(f):
    para, dado, rede, dias, *_ = f
    if para and (dado or rede):
        return "crítico"
    if para or dado or rede:
        return "importante"
    return "comum"

for nome, f in forn.items():
    print(f"{nome:<12} {nivel(f)}")` },
        { text: 'Agora olhe quem está por baixo. A saída é `Nuvem Sul -> [\'Folha Clara\', \'LabMed\', \'Agenda Já\']`. Os dois fornecedores críticos dependem da mesma base, e nenhum contrato da clínica menciona esse nome.', code: `base = {}
for nome, f in forn.items():
    if nivel(f) != "comum":
        base.setdefault(f[5], []).append(nome)
for quem, lista in base.items():
    print(quem, "->", lista)` },
        { text: 'Compare o tempo de troca com o aviso de rescisão. Um resultado aparece: `LabMed: 150 dias sem serviço se o contrato acabar`. A troca leva 180 dias e o aviso é de 30.', code: `for nome, f in forn.items():
    descoberto = f[3] - f[4]
    if descoberto > 0:
        print(f"{nome}: {descoberto} dias sem serviço se o contrato acabar")` },
      ],
      conclusion: 'O contrato da LabMed precisa de um período de transição, e a clínica precisa de um segundo laboratório já cadastrado, com pedido em papel testado. A planilha não mostra isso até alguém somar as colunas.',
    },
    commonErrors: [
      { error: 'Avaliar na contratação e nunca mais.', consequence: 'O fornecedor muda de dono, de nuvem e de equipe. A avaliação antiga descreve uma empresa que não existe mais.', detection: 'Liste os críticos com a data da última revisão. Qualquer um com mais de 12 meses está atrasado.' },
      { error: 'Deixar as cláusulas de segurança só com o jurídico.', consequence: 'O contrato promete coisas que ninguém confere, como uma auditoria que nunca foi pedida.', detection: 'Pegue um contrato crítico e pergunte à área técnica qual cláusula ela usou no último ano. Silêncio é a resposta.' },
      { error: 'Confiar que "os dados são nossos" garante a saída.', consequence: 'Na hora de trocar, a exportação vem incompleta, em formato fechado ou com custo alto.', detection: 'Peça hoje uma exportação de amostra e tente abri-la em outra ferramenta. Anote quanto tempo levou.' },
    ],
    realWorldCase: {
      title: 'Synnovis: um laboratório fora do ar atinge hospitais de Londres',
      year: '2024',
      target: 'Synnovis, prestadora de exames para o sistema público de saúde inglês',
      cveOrRef: 'Ransomware atribuído ao grupo Qilin',
      impact: 'Milhares de consultas e procedimentos foram cancelados. O órgão regional de saúde contou 170 pacientes com algum dano, a maioria leve. Em 2025, o hospital King’s College informou que a longa espera por um exame, causada pelo ataque, foi **um dos fatores** que contribuíram para a morte de um paciente. Em dezembro de 2026, os hospitais concluíram que o risco pelo vazamento dos dados era baixo.',
      attackVector: 'Os criminosos atacaram a empresa que presta o serviço, e copiaram dados de uma unidade de trabalho administrativa. As fontes consultadas não detalham a porta de entrada, então não vamos supor.',
      lesson: 'Inclua o fornecedor no teste de continuidade. Pergunte: "se o laboratório parar por três meses, quais exames fazemos, onde e com que papel?" A resposta precisa existir antes do ataque.',
    },
    quickCheck: {
      question: 'Uma empresa manda o mesmo questionário de 200 perguntas para todos os 80 fornecedores. Quase todos respondem "sim" a tudo. Qual é a melhor mudança?',
      options: [
        'Aumentar para 300 perguntas e exigir a assinatura do presidente',
        'Classificar por efeito, dados e acesso, e pedir provas aos críticos',
        'Dispensar o questionário e confiar na reputação de cada empresa',
        'Repetir o mesmo questionário todo mês até surgirem respostas "não"',
      ],
      correctIndex: 1,
      explanation: 'O esforço deve seguir o risco, e a prova vale mais que o "sim". Mais perguntas ou mais repetições produzem mais respostas automáticas. A reputação ajuda pouco a saber o que acontece com os seus dados.',
    },
    extraChecks: [
      {
        question: 'Três sistemas de fornecedores diferentes rodam na mesma região do mesmo provedor. O que isso muda na sua análise?',
        options: [
          'Nada, porque os contratos são separados e cada um tem sua multa',
          'Os três devem ser cancelados, porque concentração é proibida',
          'O provedor passa a ser responsável por todos os seus contratos',
          'Uma falha pode derrubar os três, e o plano deve prever isso',
        ],
        correctIndex: 3,
        explanation: 'A dependência comum faz falhas parecerem independentes quando não são. Contrato separado não separa a infraestrutura. Concentrar pode ser aceitável, desde que conhecido e planejado, e o provedor não assume seus contratos.',
      },
      {
        question: 'O contrato permite rescisão com 30 dias de aviso. Trocar o sistema leva 180. Qual cláusula resolve melhor?',
        options: [
          'Período de transição com serviço mantido e ajuda na migração',
          'Multa maior para o fornecedor que decidir encerrar o contrato',
          'Promessa de que o fornecedor nunca vai encerrar o serviço',
          'Desconto na mensalidade enquanto o contrato estiver ativo',
        ],
        correctIndex: 0,
        explanation: 'O problema é ficar 150 dias sem serviço, e só a transição cobre esse buraco. Multa traz dinheiro sem devolver a operação. Ninguém consegue prometer para sempre, e desconto não muda o prazo.',
      },
      {
        question: 'Às 3h, o fornecedor avisa por telefone que foi invadido. Ele tem uma conexão aberta com a sua rede. Qual é a primeira ação?',
        options: [
          'Esperar o relatório completo antes de mexer em qualquer conexão',
          'Publicar nas redes que o fornecedor foi o único culpado pelo caso',
          'Cortar a conexão e as contas dele, e anotar horários e decisões',
          'Rescindir o contrato por e-mail e apagar os registros de acesso',
        ],
        correctIndex: 2,
        explanation: 'Cortar limita o alcance, e o registro sustenta as decisões seguintes. Esperar dá tempo ao invasor. Culpar em público sem fatos atrapalha, e apagar registros destrói a prova de que você precisa.',
      },
      {
        question: 'Um fornecedor crítico admite que não testa a recuperação há dois anos. O negócio quer contratar assim mesmo. O que a segurança faz?',
        options: [
          'Aprova em silêncio, porque a decisão final é da área de negócio',
          'Propõe uma condição com prazo e registra quem aceitou o risco',
          'Veta para sempre, porque nenhuma falha pode existir no fornecedor',
          'Altera a avaliação para que a contratação siga sem perguntas',
        ],
        correctIndex: 1,
        explanation: 'A segurança informa e propõe a condição, e a direção decide com o risco escrito. O silêncio esconde o problema. O veto absoluto trava qualquer compra, e mudar a avaliação é falsificar a prova.',
      },
    ],
    sources: [
      { title: 'Guy’s and St Thomas’ NHS — Synnovis cyber-attack update (dez. 2026)', url: 'https://www.guysandstthomas.nhs.uk/news/synnovis-cyber-attack-update' },
      { title: 'The Register — Qilin ransomware attack on NHS supplier', url: 'https://www.theregister.com/2025/06/26/qilin_ransomware_nhs_death/' },
      { title: 'Resolução CMN 4.893/2021, texto consolidado (Legisweb)', url: 'https://www.legisweb.com.br/legislacao/?id=455252' },
      { title: 'NIST — The NIST Cybersecurity Framework (CSF) 2.0, CSWP 29', url: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
      { title: 'EIOPA — Digital Operational Resilience Act (DORA)', url: 'https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en' },
    ],
  },
];

export const governanceModule: CourseModule = {
  id: 'mod-34',
  number: '27',
  title: 'Governança, Privacidade & Regulação',
  subtitle: 'Transforme risco em decisão, prova e responsabilidade: programa, auditoria, fornecedores, LGPD, setor financeiro e IA.',
  category: 'governanca',
  aiFocus: false,
  icon: 'Scale',
  accentColor: 'indigo',
  estimatedHours: 270 / 60,
  tags: ['NIST CSF', 'ISO 27001', 'Fornecedores', 'LGPD', 'RIPD', 'Setor financeiro', 'Governança de IA'],
  lessons: [...lessons, ...governanceLessonsPart2],
};

import { CourseModule, Lesson } from '../types/course';
import { breachTabletopLab } from './incidentLab';
import { incidentLessonsPart2 } from './curriculumIncidentPart2';

const lessons: Lesson[] = [
  {
    id: 'l-22-01',
    title: 'Resposta Segundo o NIST: Do Alerta à Lição, sem Linha Reta',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que mudou no guia do NIST, como as fases clássicas se encaixam nas funções do CSF 2.0 e como decidir se um alerta virou um incidente.',
    objectives: [
      'Separar evento, evento adverso e incidente, e declarar um incidente com critério',
      'Relacionar as fases clássicas com as seis funções do CSF 2.0',
      'Medir uma resposta por tempos que mostram onde ela demorou',
    ],
    sections: [
      {
        heading: 'Vinte e nove dias até alguém dizer a palavra',
        body: [
          'Singapura, 11 de junho de 2018. Administradores de sistemas da rede de hospitais SingHealth notam logins estranhos e tentativas de acesso ao banco de pacientes. Os sinais se repetem nos dias 12, 13 e 26.',
          'No dia 27, o invasor começa a copiar os registros. Em 4 de julho, um administrador percebe as consultas, e a equipe as interrompe. A diretoria de TI só fica sabendo no dia 9. A agência nacional, no dia 10.',
          'Um dos responsáveis admitiu que adiou o aviso: ao reportar, **o relógio começaria a correr**. Quase 1,5 milhão de pessoas tiveram dados levados.',
        ],
      },
      {
        heading: 'Evento, evento adverso, incidente',
        body: [
          'O guia do NIST separa três palavras que, no dia a dia, viram uma só. Usar a palavra certa evita dois erros: acordar a diretoria por um antivírus que funcionou, e tratar uma invasão como chamado de suporte.',
        ],
        table: {
          headers: ['Termo', 'O que é', 'Exemplo', 'O que fazer'],
          rows: [
            ['Evento', 'Qualquer ocorrência observável', 'Um login, uma atualização instalada', 'Registrar'],
            ['Evento adverso', 'Um evento com consequência negativa, de qualquer causa', 'Disco cheio, queda de energia, senha errada 200 vezes', 'Triar e analisar'],
            ['Incidente', 'Ameaça real ou iminente aos dados ou sistemas, ou violação das regras', 'Senha aceita depois das 200 tentativas', 'Declarar e responder'],
          ],
        },
      },
      {
        heading: 'O modelo clássico, em quatro fases',
        body: [
          'Durante mais de uma década, a referência foi a revisão 2 do **SP 800-61**, de 2012. Ela desenhava um ciclo: preparação; detecção e análise; contenção, erradicação e recuperação; e atividade pós-incidente. Você ainda vai encontrar esse desenho em planos, provas e contratos.',
          'As fases continuam úteis para explicar o trabalho. O problema estava na leitura ao pé da letra: primeiro analisar tudo, depois conter, depois recuperar, e só no fim aprender. Um incidente real não respeita a fila. Você contém uma máquina enquanto ainda analisa outra, e descobre no meio da recuperação que faltava uma conta.',
        ],
        bullets: [
          '**Preparação**: o que existe antes do alarme.',
          '**Detecção e análise**: confirmar o que houve e o tamanho.',
          '**Contenção, erradicação e recuperação**: parar, remover e voltar.',
          '**Pós-incidente**: entender a causa e mudar alguma coisa.',
        ],
      },
      {
        heading: 'A revisão 3: seis funções ao mesmo tempo',
        body: [
          'Em abril de 2025, o NIST publicou a **revisão 3**, que substitui a anterior. O documento explica o motivo: os incidentes eram raros e se resolviam em um ou dois dias. Hoje são frequentes, e a recuperação pode levar semanas ou meses. Não dá mais para tratar a resposta como uma atividade separada, de um time separado.',
          'O novo modelo usa as funções do **CSF 2.0**. Três sustentam a preparação, e três formam a resposta em si. A melhoria atravessa todas: uma lição vale assim que aparece, sem esperar o relatório final.',
        ],
        table: {
          headers: ['Função', 'Papel em um incidente', 'Fase clássica mais próxima'],
          rows: [
            ['Governar', 'Define política, autoridade e tolerância a risco', 'Preparação'],
            ['Identificar', 'Conhece ativos, riscos e **melhorias** a fazer', 'Preparação e pós-incidente'],
            ['Proteger', 'Reduz a chance e o tamanho do estrago', 'Preparação'],
            ['Detectar', 'Encontra e analisa sinais', 'Detecção e análise'],
            ['Responder', 'Gerencia, investiga, comunica e contém', 'Contenção e erradicação'],
            ['Recuperar', 'Restaura, verifica e declara o fim', 'Recuperação'],
          ],
        },
        callout: {
          type: 'info',
          title: 'O guia mudou de assunto',
          text: 'A revisão 3 não ensina a coletar um disco nem a isolar uma máquina. O próprio NIST diz que esses detalhes mudam rápido demais para um documento fixo. Ela lista **resultados** a alcançar, com recomendações. O passo a passo fica nos seus procedimentos.',
        },
      },
      {
        heading: 'Triar: quatro perguntas antes do pânico',
        body: [
          'A triagem confirma se algo aconteceu e estima a urgência. Quem está de plantão raramente tem todas as respostas. Precisa das suficientes para decidir se chama mais gente.',
        ],
        bullets: [
          '**É verdade?** Uma segunda fonte confirma o alerta? Um log, uma pessoa, outra ferramenta.',
          '**Está acontecendo agora?** Um invasor ativo muda a pressa e a ordem das ações.',
          '**O que ele alcança?** A máquina de testes isolada e o controlador de domínio não são o mesmo caso.',
          '**Qual é o pior efeito?** Dados que saem, dados que mudam ou serviço que para. Cada um chama pessoas diferentes.',
        ],
      },
      {
        heading: 'Declarar é uma decisão, e alguém precisa tomá-la',
        body: [
          'Declarar um incidente aciona o plano: um líder assume, a comunicação muda de canal, e o relógio de prazos legais começa a ser vigiado. Por medo de exagerar, as equipes adiam. O custo de um alarme desfeito em duas horas é pequeno. O de um dia perdido, não.',
          'Escreva o critério antes. Por exemplo: qualquer uso confirmado de credencial por estranhos, qualquer programa de controle remoto não autorizado e qualquer saída de dados pessoais são incidentes, **mesmo sem saber o tamanho**. O analista de plantão pode declarar sozinho. Encerrar exige duas pessoas.',
        ],
        diagram: {
          title: 'do alerta à declaração, com a análise ainda em curso',
          actors: ['Ferramenta', 'Plantão', 'Líder do incidente', 'Dono do sistema'],
          steps: [
            { from: 0, to: 1, label: 'Alerta: programa suspeito', tone: 'attack' },
            { from: 1, to: 1, label: 'Confirma em uma segunda fonte' },
            { from: 1, to: 2, label: 'Declara o incidente', tone: 'defense' },
            { from: 2, to: 3, label: 'Posso isolar este servidor?' },
            { from: 3, to: 2, label: 'Sim, com página de aviso' },
            { from: 2, to: 1, label: 'Isole e continue a análise', tone: 'defense' },
            { from: 1, to: 2, label: 'Achei uma segunda máquina', tone: 'attack' },
          ],
          caption: 'A última seta volta para o começo. Cada achado reabre a pergunta sobre o tamanho do incidente.',
        },
      },
      {
        heading: 'Gravidade: a escala que cabe em uma frase',
        body: [
          'Sem escala, todo incidente é "crítico", e a palavra perde o valor. Três ou quatro níveis bastam, desde que cada um diga **quem é acordado** e **em quanto tempo**.',
          'Use o efeito no negócio, e não a técnica do invasor. Um programa sofisticado em um computador sem dados pode ser nível 3. Uma planilha de pacientes aberta na internet, sem nenhum invasor, pode ser nível 1. Reavalie a cada nova descoberta e registre por que o nível mudou.',
        ],
        bullets: [
          '**Nível 1**: serviço essencial parado, dados sensíveis expostos ou invasor com poder de administrador. Liderança em 30 minutos.',
          '**Nível 2**: invasão confirmada e limitada. Líder do incidente em uma hora.',
          '**Nível 3**: suspeita forte, sem efeito visível. Plantão resolve no dia.',
        ],
      },
      {
        heading: 'O diário que salva o relatório',
        body: [
          'O NIST pede que as ações da investigação sejam registradas, com integridade e origem preservadas. Na prática, isso é um diário. Uma linha por fato ou ação: hora em UTC, quem, o que fez, o que viu.',
          'Separe **fato** de **hipótese**. "O serviço parou às 03:14" é um fato. "O invasor parou o serviço" é uma hipótese até existir prova. No calor da hora, uma hipótese repetida três vezes vira verdade, e o time inteiro passa a investigar na direção errada.',
          'Registre também o que foi decidido **não** fazer, e por quê. Meses depois, essa linha explica por que o sistema ficou no ar por mais duas horas.',
        ],
      },
      {
        heading: 'Aprender enquanto ainda dói',
        body: [
          'A reunião de lições costuma acontecer semanas depois, quando metade das pessoas já esqueceu. A revisão 3 recomenda compartilhar o aprendizado assim que ele aparece. Se o plantão descobriu que ninguém sabia a quem avisar sobre os logins estranhos, corrija hoje.',
          'Na reunião final, procure a causa no sistema, e não na pessoa. "O analista não viu" é o começo da pergunta. Por que não viu? Havia um painel? Quantos alertas chegaram naquele dia? Quem cobria a folga? Cada resposta deve virar uma tarefa com dono e data. Uma lição sem tarefa é só uma história.',
        ],
      },
    ],
    workedExample: {
      title: 'onde foi que demorou?',
      intro: 'Vamos medir uma resposta com as datas do relatório público sobre o caso da abertura. As datas são reais; os nomes dos marcos foram escolhidos para o exemplo.',
      steps: [
        {
          text: 'Anote cada marco com a data e a função do CSF a que ele pertence.',
          code: `from datetime import date

MARCOS = [
    (date(2018, 6, 11), "primeiros sinais",       "Detectar"),
    (date(2018, 6, 27), "cópia começa",           "-"),
    (date(2018, 7, 4),  "consultas bloqueadas",   "Responder"),
    (date(2018, 7, 9),  "diretoria de TI avisada", "Responder"),
    (date(2018, 7, 10), "agência nacional avisada", "Responder"),
    (date(2018, 7, 19), "nova ação maliciosa",    "-"),
]
dia = {nome: d for d, nome, _ in MARCOS}`,
        },
        {
          text: 'Calcule os intervalos. O tempo entre "alguém viu" e "quem decide soube" é o mais revelador, e quase ninguém o mede.',
          code: `def dias(a, b):
    return (dia[b] - dia[a]).days

print("Do sinal ao início da cópia:", dias("primeiros sinais", "cópia começa"), "dias")
print("Cópia em andamento:         ", dias("cópia começa", "consultas bloqueadas"), "dias")
print("Do bloqueio à diretoria:    ", dias("consultas bloqueadas", "diretoria de TI avisada"), "dias")
print("Do sinal à agência nacional:", dias("primeiros sinais", "agência nacional avisada"), "dias")`,
        },
        {
          text: 'Veja o que aconteceu entre o primeiro sinal e a chegada da notícia a quem podia mobilizar a empresa.',
          code: `inicio, fim = dia["primeiros sinais"], dia["diretoria de TI avisada"]
print("Antes de a diretoria saber:", ", ".join(n for d, n, _ in MARCOS if inicio < d < fim))
# Do sinal ao início da cópia: 16 dias
# Cópia em andamento:          7 dias
# Do bloqueio à diretoria:     5 dias
# Do sinal à agência nacional: 29 dias
# Antes de a diretoria saber: cópia começa, consultas bloqueadas`,
        },
        { text: 'Havia 16 dias entre o primeiro sinal e o início da cópia. As pessoas viram. Faltou um caminho claro para transformar "isso está estranho" em um incidente declarado. Comprar outra ferramenta de detecção não mudaria esse número.' },
      ],
      conclusion: 'O último marco também ensina. O bloqueio de 4 de julho parou as consultas ao banco, mas houve nova ação maliciosa no dia 19, e a rede foi separada da internet no dia 20. Conter o que se conhece não basta; é preciso procurar o que falta, assunto da aula 15.3.',
    },
    commonErrors: [
      {
        error: 'Esperar ter certeza do tamanho para declarar o incidente',
        consequence: 'O plano só começa quando o invasor já terminou, e prazos legais correm sem ninguém notar.',
        detection: 'Pegue os três últimos incidentes e meça o tempo entre a confirmação e a declaração. Se passou de uma hora, o critério está vago.',
      },
      {
        error: 'Medir só a ferramenta, e não quem lê o alerta',
        consequence: 'O painel mostra detecção em minutos, enquanto os avisos ficam dias sem dono.',
        detection: 'Gere um alerta de teste em um sábado à noite, com autorização, e anote a hora em que uma pessoa o abriu.',
      },
      {
        error: 'Copiar o ciclo de 2012 no plano e citar a versão atual',
        consequence: 'O documento diz seguir a revisão 3, mas ninguém tem papel definido em governança, melhoria ou comunicação.',
        detection: 'Procure no plano as palavras "lição" e "melhoria". Se só aparecem no último capítulo, ele ainda é o modelo antigo.',
      },
    ],
    realWorldCase: {
      title: 'SingHealth: o incidente que demorou a ser declarado',
      year: '2018',
      target: 'SingHealth, rede pública de hospitais de Singapura, e a IHiS, que cuidava da TI',
      cveOrRef: 'Relatório público da Comissão de Inquérito, janeiro de 2019',
      impact: 'Dados pessoais de quase 1,5 milhão de pacientes foram copiados. Cerca de 159 mil também tiveram expostos os remédios receitados em ambulatório, inclusive o primeiro-ministro.',
      attackVector: 'O invasor já estava na rede havia meses. Usou contas comprometidas e servidores de acesso remoto para tentar entrar no banco, até obter uma credencial válida em 26 de junho.',
      lesson: 'A comissão concluiu que os responsáveis tinham uma ideia errada do que era um incidente e de quando avisar. Havia medo da pressão e de um alarme falso. Escreva o critério, treine quem está na ponta e deixe claro que um alarme desfeito não gera punição.',
    },
    quickCheck: {
      question: 'Às 2h, o plantão confirma que um estranho entrou na conta de um funcionário. Ainda não sabe o que foi acessado. O que fazer?',
      options: [
        'Declarar o incidente agora e investigar o alcance em seguida.',
        'Abrir um chamado comum e reavaliar quando o suporte chegar.',
        'Levantar tudo o que foi acessado e então decidir se declara.',
        'Trocar a senha, avisar o funcionário e encerrar o alerta.',
      ],
      correctIndex: 0,
      explanation: 'O uso por estranhos está confirmado, e isso já é um incidente. O tamanho se descobre durante a resposta. Esperar o levantamento ou a manhã dá tempo ao invasor, e trocar a senha sem investigar ignora sessões abertas e outras contas.',
    },
    extraChecks: [
      {
        question: 'Uma auditoria pergunta por que seu plano, baseado na revisão 3 do NIST, não descreve como copiar um disco. Qual resposta está correta?',
        options: [
          'A cópia de disco deixou de ser recomendada na versão de 2025 do guia.',
          'A revisão 3 trata disso em um anexo que só vale para órgãos federais.',
          'O guia define resultados; o passo a passo fica nos procedimentos internos.',
          'A cópia pertence à função Proteger, que não faz parte da resposta.',
        ],
        correctIndex: 2,
        explanation: 'O NIST tirou os detalhes técnicos do guia porque eles mudam rápido e variam muito. A coleta de evidência continua esperada, e seu método deve estar nos seus procedimentos. Não existe o anexo citado, nem o abandono da técnica.',
      },
      {
        question: 'No meio da recuperação, a equipe acha mais uma conta usada pelo invasor. Como o modelo atual vê essa volta à análise?',
        options: [
          'Como falha de método, porque a análise deveria estar encerrada.',
          'Como parte normal, porque as funções ocorrem ao mesmo tempo.',
          'Como um novo incidente, com outro líder e outro número.',
          'Como tarefa de lições aprendidas, para depois da recuperação.',
        ],
        correctIndex: 1,
        explanation: 'Detectar, responder e recuperar se alimentam o tempo todo. A conta nova pertence ao mesmo incidente e precisa ser tratada já. Deixá-la para o fim entregaria a rede de volta com a porta aberta.',
      },
      {
        question: 'Uma planilha com dados de saúde ficou pública por engano. Não há sinal de invasor. Que gravidade faz mais sentido?',
        options: [
          'Baixa, porque nenhuma técnica de ataque foi usada contra a empresa.',
          'Baixa, até alguém provar que a planilha foi baixada por um estranho.',
          'Média, porque o serviço continuou no ar durante todo o período.',
          'Alta, porque a gravidade segue o efeito possível sobre as pessoas.',
        ],
        correctIndex: 3,
        explanation: 'A escala mede consequência, e dados sensíveis expostos podem causar dano sério. A falta de invasor ou de queda não reduz esse efeito. A ausência de prova de download também não prova que ninguém baixou.',
      },
      {
        question: 'A reunião de lições concluiu: "o analista precisa ter mais atenção". O que falta?',
        options: [
          'Uma advertência formal, para que o erro não se repita na equipe.',
          'A causa no processo e uma tarefa com responsável e prazo.',
          'Uma ferramenta nova, que dispense a leitura feita por pessoas.',
          'Um relatório mais longo, com todas as telas do incidente.',
        ],
        correctIndex: 1,
        explanation: 'Atenção não se instala. A pergunta útil é por que o sistema permitiu a falha: excesso de alertas, falta de cobertura, painel ausente. Punir esconde os próximos erros, e ferramenta ou papel a mais não corrigem um processo sem dono.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-61r3: resposta a incidentes (abril de 2025)', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
      { title: 'NIST: Cybersecurity Framework 2.0', url: 'https://www.nist.gov/cyberframework' },
      { title: 'Relatório público da Comissão de Inquérito sobre a SingHealth', url: 'https://file.go.gov.sg/singhealthcoi.pdf' },
    ],
  },
  {
    id: 'l-22-02',
    title: 'Preparação: O Plano que Funciona sem E-mail',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Quem decide, quem fala, por qual canal e com quais contatos, tudo combinado antes de a rede cair.',
    objectives: [
      'Definir papéis e autoridade para as decisões que não podem esperar',
      'Montar um canal alternativo que não dependa do ambiente atacado',
      'Planejar comunicação e obrigações legais, e testar tudo em um exercício',
    ],
    sections: [
      {
        heading: 'Um aviso escrito à mão',
        body: [
          'Madrugada de 19 de março de 2019. A Norsk Hydro, fabricante de alumínio com 35 mil funcionários em 40 países, descobre que seus computadores estão sendo cifrados. A rede é desligada. O e-mail vai junto.',
          'Como avisar os escritórios antes que as pessoas liguem as máquinas? Executivos escreveram cartazes **à mão**, fotografaram e mandaram por mensagem de texto. Gráficas locais imprimiram.',
          'Logo o aviso estava nas portas e nos elevadores: não conecte nada à rede. A resposta começou em um papel, porque o plano não podia depender do que tinha caído.',
        ],
      },
      {
        heading: 'O plano cabe em poucas páginas',
        body: [
          'Um plano de resposta com 80 páginas não é lido às 3h da manhã. Separe três documentos. A **política** diz quem tem autoridade e o que é um incidente. O **plano** diz como a organização se move. Os **roteiros**, ou playbooks, dizem o passo a passo de cada situação comum.',
          'Comece por quatro roteiros: conta invadida, programa malicioso em uma máquina, vazamento de dados e serviço essencial parado. Eles cobrem boa parte do que vai acontecer. O NIST lembra ainda de um que quase todos esquecem: como **reconstruir o sistema de login**, já que tudo depende dele.',
        ],
        bullets: [
          'O que é um incidente, com exemplos da sua empresa.',
          'Quem lidera, quem substitui e quem pode desligar o quê.',
          'Como a equipe se fala quando o canal normal não é confiável.',
          'Contatos externos, com número de contrato e telefone de plantão.',
          'Prazos legais e quem os acompanha.',
          'Data do último teste e o que mudou depois dele.',
        ],
      },
      {
        heading: 'Papéis: uma pessoa por decisão',
        body: [
          'Em um incidente, o melhor técnico quase sempre vira líder por acidente. Aí ninguém lidera, porque ele está analisando logs. Separe os papéis, mesmo que a mesma pessoa acumule dois em uma empresa pequena.',
        ],
        table: {
          headers: ['Papel', 'Decide ou faz', 'Não deve'],
          rows: [
            ['Líder do incidente', 'Prioridades, ritmo, quem faz o quê', 'Investigar com as próprias mãos'],
            ['Técnico responsável', 'Análise, contenção, coleta de evidência', 'Falar com a imprensa'],
            ['Registro', 'Diário com hora, fato, decisão e autor', 'Interpretar enquanto anota'],
            ['Comunicação', 'Mensagens internas, clientes e imprensa', 'Prometer prazo sem consultar o líder'],
            ['Jurídico e encarregado de dados', 'Obrigações, prazos, contratos, sigilo', 'Entrar só no final'],
            ['Dono do negócio', 'O que pode parar, por quanto tempo', 'Escolher a técnica'],
          ],
        },
      },
      {
        heading: 'Autoridade assinada antes',
        body: [
          'A pergunta mais cara de um incidente é "posso desligar?". Se a resposta depende de achar um diretor em um voo, o invasor ganha horas. Escreva limites: o plantão pode isolar qualquer estação e bloquear qualquer conta comum; o líder pode isolar servidores; tirar do ar o sistema principal exige o dono do negócio **ou o substituto**, com resposta em 15 minutos. Sem resposta, vale o que o plano disser.',
          'Defina também quem autoriza gastos. Contratar uma equipe externa de madrugada envolve dinheiro, contrato e acesso. A agência da aula anterior perdeu tempo porque o plano não previa como dar acesso às suas ferramentas a quem veio ajudar.',
        ],
        callout: {
          type: 'tip',
          title: 'O contrato antes do incêndio',
          text: 'Negocie com uma empresa de resposta a incidentes enquanto está tudo calmo. Defina tempo de atendimento, preço, confidencialidade e contas de acesso, que ficam criadas e **desativadas**. Se existe seguro cibernético, verifique se ele exige um fornecedor específico e aviso em certo prazo.',
        },
      },
      {
        heading: 'Um canal que o invasor não lê',
        body: [
          'Se o invasor controla o e-mail, ele lê a investigação sobre ele mesmo. Se o login único caiu, o chat corporativo caiu também. O canal alternativo, chamado de **fora de banda**, precisa de outra identidade, outro fornecedor e outro aparelho, se possível.',
          'Pode ser simples: um grupo em um aplicativo com cifra de ponta a ponta, uma ponte telefônica contratada e uma lista de telefones **impressa**. Combine uma palavra de verificação, para que um estranho não entre na conversa fingindo ser o diretor. E faça o plano existir em papel ou em um local que não dependa da rede.',
        ],
        diagram: {
          title: 'a primeira hora, com o e-mail sob suspeita',
          actors: ['Plantão', 'Líder', 'Jurídico', 'Comunicação', 'Equipe externa'],
          steps: [
            { from: 0, to: 1, label: 'Telefona: incidente nível 1' },
            { from: 1, to: 1, label: 'Abre o canal alternativo', tone: 'defense' },
            { from: 1, to: 2, label: 'Há dados pessoais? Quais prazos?' },
            { from: 1, to: 4, label: 'Aciona o contrato' },
            { from: 4, to: 0, label: 'Pede preservação dos logs' },
            { from: 1, to: 3, label: 'Fatos confirmados, sem hipóteses' },
            { from: 3, to: 1, label: 'Rascunho para aprovação' },
          ],
          caption: 'Tudo passa pelo líder. Se cada pessoa falar com quem quiser, três versões da história circulam antes do almoço.',
        },
      },
      {
        heading: 'Comunicar: pouco, certo e com hora marcada',
        body: [
          'O silêncio é preenchido por boatos. A mensagem apressada vira manchete errada. Entre os dois, existe um formato que funciona: o que sabemos, o que ainda não sabemos, o que estamos fazendo, o que você deve fazer e **quando falaremos de novo**.',
          'A Hydro escolheu a transparência. Fez transmissões diárias pela internet, com perguntas do público, deu entrevistas diárias em Oslo e recebeu jornalistas. Isso não exige revelar detalhes que ajudem o invasor. Exige não inventar e não esconder.',
          'Avise os funcionários antes do público, ou ao mesmo tempo. Eles vão receber as perguntas dos clientes. E prepare modelos com lacunas: escrever a primeira nota do zero, sob pressão, é receita para prometer o que não se sabe.',
        ],
      },
      {
        heading: 'Jurídico: prazos que começam sem avisar',
        body: [
          'No Brasil, o ponto de partida é a **LGPD**. Quando um incidente com dados pessoais pode causar risco ou dano relevante às pessoas, o controlador comunica a **ANPD** e os **titulares**. A Resolução CD/ANPD nº 15, de 2024, fixa três dias úteis, contados de quando o controlador soube que dados pessoais foram afetados. Você vai aplicar essa regra no laboratório da próxima aula.',
          'A mesma norma exige guardar o registro de **todo** incidente com dados pessoais por pelo menos cinco anos, inclusive dos que não foram comunicados, com o motivo. Se você decidiu não avisar, precisa conseguir explicar.',
          'Setores regulados têm regras próprias. Bancos e outras instituições financeiras, por exemplo, devem comunicar ao Banco Central, sem demora, os incidentes relevantes que configurem crise. Contratos com clientes também podem trazer prazos de 24 ou 48 horas. Monte uma tabela com cada obrigação, o gatilho e o dono.',
        ],
      },
      {
        heading: 'O que deixar pronto',
        body: [
          'A preparação técnica define o que você vai conseguir provar. Durante a crise, não dá para ligar um log retroativo.',
        ],
        bullets: [
          '**Registros**: centralizados, fora do alcance de quem administra os servidores, com prazo de guarda definido. A aula 15.6 mostra quanto cada nuvem guarda sozinha.',
          '**Relógios**: sincronizados. Sem isso, a linha do tempo mente.',
          '**Inventário**: o que existe, onde está e quem é o dono.',
          '**Kit de coleta**: ferramentas testadas, discos vazios, formulário de custódia.',
          '**Contas de emergência**: poucas, vigiadas e fora do login único.',
          '**Cópias de segurança**: existência e teste. O módulo seguinte trata delas em detalhe.',
        ],
      },
      {
        heading: 'Exercício de mesa: errar barato',
        body: [
          'Um **exercício de mesa** reúne as pessoas em uma sala por uma ou duas horas. Um facilitador conta uma história em etapas, e cada um diz o que faria. Ninguém toca em sistemas. A CISA oferece pacotes prontos, com cenários e roteiro, que você pode adaptar.',
          'O bom exercício é desconfortável. Tire o líder da sala na segunda etapa e veja se o substituto sabe que é substituto. Avise que o e-mail caiu. Peça que alguém realmente **telefone** para o fornecedor. No fim, escolha três correções, com dono e data. Repita a cada semestre e depois de mudanças grandes.',
        ],
      },
    ],
    workedExample: {
      title: 'o plano sobrevive à queda do e-mail?',
      intro: 'Uma lista de contatos parece completa até a rede cair. Este programa simula quedas e mostra quais papéis ficam mudos. A lista é fictícia e tem defeitos comuns.',
      steps: [
        {
          text: 'Para cada papel, liste as pessoas e os canais. Depois, diga do que cada canal depende.',
          code: `PLANO = {
    "Líder":       [("Rui", ["email", "chat", "celular"]), ("Nara", ["email", "celular"])],
    "Técnico":     [("Téo", ["chat", "ramal"])],
    "Jurídico":    [("Lia", ["email"]), ("Escritório externo", ["email_externo", "telefone_fixo"])],
    "Comunicação": [("Ivo", ["email", "chat"]), ("Bia", ["chat"])],
    "Fornecedor":  [("Plantão contratado", ["portal"])],
}
DEPENDE = {
    "email": {"login_unico", "internet"}, "chat": {"login_unico", "internet"},
    "portal": {"login_unico", "internet"}, "ramal": {"rede_interna"},
    "email_externo": {"internet"}, "celular": set(), "telefone_fixo": set(),
}`,
        },
        {
          text: 'Um canal funciona se nada de que ele depende caiu. Um papel responde se alguma pessoa tem um canal vivo.',
          code: `def alcance(queda):
    for papel, pessoas in PLANO.items():
        vivos = [f"{p} ({c})" for p, canais in pessoas for c in canais if not DEPENDE[c] & queda]
        yield papel, vivos

for nome, queda in [("login único fora", {"login_unico"}),
                    ("rede desligada", {"login_unico", "internet", "rede_interna"})]:
    print(f"== {nome}")
    for papel, vivos in alcance(queda):
        print(f"  {papel:12} {'; '.join(vivos) or 'NINGUÉM'}")`,
        },
        {
          text: 'Procure também quem não tem substituto.',
          code: `print("Sem substituto:", [p for p, pessoas in PLANO.items() if len(pessoas) < 2])
# == login único fora
#   Líder        Rui (celular); Nara (celular)
#   Técnico      Téo (ramal)
#   Jurídico     Escritório externo (email_externo); Escritório externo (telefone_fixo)
#   Comunicação  NINGUÉM
#   Fornecedor   NINGUÉM
# == rede desligada
#   Líder        Rui (celular); Nara (celular)
#   Técnico      NINGUÉM
#   Jurídico     Escritório externo (telefone_fixo)
#   Comunicação  NINGUÉM
#   Fornecedor   NINGUÉM
# Sem substituto: ['Técnico', 'Fornecedor']`,
        },
        { text: 'O caso do fornecedor é o mais comum: o contrato existe, mas o plantão só é acionado por um portal, com o login da empresa que acabou de cair.' },
      ],
      conclusion: 'A correção custa pouco: um celular pessoal autorizado por papel, um substituto e um telefone de plantão no contrato. Imprima a lista e confira os números a cada três meses. Telefone também muda.',
    },
    commonErrors: [
      {
        error: 'Guardar o plano só na rede da empresa',
        consequence: 'Ele fica cifrado ou inacessível junto com o resto, exatamente no dia em que seria usado.',
        detection: 'Peça a três pessoas que abram o plano em cinco minutos, sem usar a rede nem a conta corporativa.',
      },
      {
        error: 'Discutir a investigação no canal que pode estar invadido',
        consequence: 'O invasor acompanha os planos e age antes, ou apaga rastros.',
        detection: 'No exercício, anuncie que o e-mail foi comprometido. Observe se alguém continua mandando mensagens por ele.',
      },
      {
        error: 'Chamar o jurídico quando o relatório está pronto',
        consequence: 'O prazo de comunicação já venceu, ou alguém afirmou por escrito o que não sabia.',
        detection: 'Veja no diário do último incidente a que horas o jurídico ou o encarregado de dados entrou. Compare com a hora da confirmação.',
      },
    ],
    realWorldCase: {
      title: 'Norsk Hydro: responder às claras',
      year: '2019',
      target: 'Norsk Hydro, fabricante norueguesa de alumínio e energia',
      impact: 'O ataque atingiu a empresa inteira. A área de perfis de alumínio sofreu mais, e outras produziram perto do normal com procedimentos manuais e muito trabalho extra. A empresa estimou o custo em cerca de 800 milhões de coroas norueguesas.',
      attackVector: 'Um funcionário abriu um anexo infectado, vindo de um cliente de confiança, cerca de três meses antes. O invasor obteve credenciais de administrador e distribuiu o ransomware LockerGoga a partir dos controladores de domínio da própria empresa.',
      lesson: 'A Hydro não pagou, reconstruiu as máquinas a partir de cópias e falou com o público todos os dias. Papel, telefone e funcionários aposentados, que conheciam os processos antigos, mantiveram parte da produção.',
    },
    quickCheck: {
      question: 'O invasor tem acesso de administrador ao e-mail e ao chat da empresa. Onde a equipe deve coordenar a resposta?',
      options: [
        'No chat, em um grupo privado visível só para a equipe técnica.',
        'No e-mail, com assunto neutro e anexos protegidos por senha.',
        'Em um canal externo combinado antes, com outra identidade.',
        'Em um novo grupo do chat, criado por um administrador limpo.',
      ],
      correctIndex: 2,
      explanation: 'Um administrador do sistema pode ler grupos privados, novos ou antigos, e também as mensagens com assunto disfarçado. O canal alternativo só protege se não depender das contas e do serviço comprometidos.',
    },
    extraChecks: [
      {
        question: 'Na sua empresa, a pessoa que mais entende de servidores lidera todos os incidentes e também os investiga. Qual é o risco principal?',
        options: [
          'Faltar uma visão do todo, porque quem investiga não coordena.',
          'Faltar conhecimento técnico na coordenação com a diretoria.',
          'Sobrar gente na sala, porque os papéis ficam duplicados.',
          'Perder a evidência, porque líderes não podem tocar em logs.',
        ],
        correctIndex: 0,
        explanation: 'Liderar é acompanhar prioridades, pessoas e prazos. Quem está mergulhado em um log perde isso de vista. Conhecimento técnico não falta nesse caso, e nenhuma regra proíbe o líder de olhar registros; o problema é a atenção dividida.',
      },
      {
        question: 'Uma jornalista pergunta se dados de clientes vazaram. A investigação ainda não sabe. Qual resposta é a melhor?',
        options: [
          '"Não há nenhuma evidência de vazamento, e os clientes podem ficar tranquilos."',
          '"A empresa não comenta assuntos internos e não dará outras informações."',
          '"Provavelmente sim, mas os dados são básicos e não oferecem nenhum risco."',
          '"Confirmamos o incidente, ainda apuramos os dados e falaremos de novo às 18h."',
        ],
        correctIndex: 3,
        explanation: 'Ela diz o que se sabe, admite o que falta e marca hora. Tranquilizar sem saber pode virar uma mentira pública. O silêncio total abre espaço para boatos, e chutar "provavelmente" mistura hipótese com fato.',
      },
      {
        question: 'A equipe avaliou um incidente com dados pessoais e concluiu que não há risco relevante. O que a regra da ANPD ainda exige?',
        options: [
          'Nada, porque só os incidentes comunicados precisam de registro.',
          'Guardar o registro, com o motivo de não comunicar, por cinco anos.',
          'Avisar os titulares, mesmo quando a ANPD não precisa ser avisada.',
          'Pedir à ANPD uma autorização por escrito para não comunicar.',
        ],
        correctIndex: 1,
        explanation: 'O controlador mantém o registro por no mínimo cinco anos, inclusive dos incidentes não comunicados, com a justificativa. O dever de avisar vale para a ANPD e os titulares quando há risco ou dano relevante. Não existe pedido de dispensa.',
      },
      {
        question: 'No exercício de mesa, tudo correu bem: ninguém teve dúvida e terminou em 30 minutos. O que isso sugere?',
        options: [
          'O plano está maduro, e o próximo teste pode esperar dois anos.',
          'O grupo já conhece o assunto, e basta enviar o plano por e-mail.',
          'O cenário foi fácil; falta tirar pessoas, canais e certezas.',
          'O exercício deveria ser trocado por um teste de invasão completo.',
        ],
        correctIndex: 2,
        explanation: 'Um exercício existe para achar falhas. Se nenhuma apareceu, aumente a dificuldade: líder ausente, e-mail fora, fornecedor que não atende. Um teste de invasão mede outra coisa, e espaçar os testes apenas adia a descoberta.',
      },
    ],
    sources: [
      { title: 'Resolução CMN nº 4.893/2021, com as mudanças de 2025', url: 'https://www.legisweb.com.br/legislacao/?id=455252' },
      { title: 'Resolução CD/ANPD nº 15/2024 (Diário Oficial)', url: 'https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024' },
      { title: 'CISA: pacotes de exercícios de mesa', url: 'https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages' },
      { title: 'Hydro: o ataque de 2019', url: 'https://www.hydro.com/en/global/media/on-the-agenda/cyber-attack/' },
      { title: 'Microsoft: como a Hydro respondeu com transparência', url: 'https://news.microsoft.com/source/features/digital-transformation/hackers-hit-norsk-hydro-ransomware-company-responded-transparency/' },
    ],
  },
  {
    id: 'l-22-03',
    title: 'Contenção e Recuperação: Fechar Todas as Portas de Uma Vez',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Descobrir o alcance antes de agir, isolar sem destruir evidência, revogar tudo o que foi exposto e só voltar quando houver prova de que está limpo.',
    objectives: [
      'Escolher entre isolar, observar e desligar, e justificar a escolha',
      'Montar a lista completa do que revogar e em que ordem',
      'Definir critérios de retorno que alguém possa verificar',
    ],
    sections: [
      {
        heading: 'Desbloquearam a conta',
        body: [
          'Madrugada de 26 de outubro de 2023. O monitoramento da British Library bloqueia uma atividade suspeita, e o gerente de segurança é avisado. Ele estende o bloqueio, faz uma varredura e não acha nada. Às 7h, passa o caso adiante.',
          'A equipe analisa os logs, não vê nada claramente malicioso, **troca a senha e desbloqueia a conta**.',
          'Dois dias depois, no sábado, 440 GB saem da rede de madrugada, e os servidores são cifrados ou destruídos. A biblioteca publicou um relatório contando tudo. Nele, recomenda uma revisão profunda até diante do menor sinal de invasão.',
        ],
      },
      {
        heading: 'Primeiro o alcance, depois o golpe',
        body: [
          'Quando você bloqueia uma conta, o invasor percebe. Se ele tem outras três, passa a usá-las com mais cuidado, ou acelera o estrago. Por isso, sempre que der tempo, descubra **quantas portas existem** antes de fechar a primeira.',
          'O método é uma bola de neve. Parta do que tem certeza: uma conta, um IP, um arquivo. Procure tudo o que tocou nele. Cada achado vira um novo ponto de partida. Pare quando uma rodada inteira não trouxer nada novo.',
          'Há um limite. Se dados estão saindo ou arquivos estão sendo cifrados agora, contenha já o que você vê e continue procurando. Informação incompleta é melhor do que uma rede destruída.',
        ],
      },
      {
        heading: 'Isolar, observar ou desligar',
        body: [
          'Desligar parece seguro e costuma ser a pior primeira opção: apaga a memória, que guarda processos, conexões e, às vezes, chaves. **Isolar** corta a rede e mantém a máquina ligada. É o padrão.',
        ],
        table: {
          headers: ['Ação', 'Quando usar', 'O que se perde'],
          rows: [
            ['Isolar pela rede ou pelo EDR', 'Quase sempre', 'O invasor nota; o serviço para'],
            ['Limitar o tráfego', 'Serviço essencial, com invasor lento', 'Parte do risco continua'],
            ['Observar por pouco tempo', 'Alcance desconhecido, sem dano em curso, com aprovação da liderança', 'O risco é seu enquanto dura'],
            ['Suspender a máquina virtual', 'Ambiente virtual, com captura da memória', 'O serviço para'],
            ['Desligar da tomada', 'Destruição em curso e nenhum outro meio', 'Toda a memória'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Isolar também pode ser um gatilho',
          text: 'Alguns programas testam a conexão e destroem dados quando a perdem. A RFC 3227 já alertava para isso em 2002. Se a máquina guarda evidência importante, capture a memória antes de cortar a rede, desde que a espera não custe mais do que a evidência vale.',
        },
      },
      {
        heading: 'Revogar: a senha é só o começo',
        body: [
          'Trocar a senha fecha a entrada principal. Quem já está dentro pode ter outras chaves. Faça a lista completa e execute em bloco, de preferência na mesma hora.',
        ],
        bullets: [
          '**Sessões e tokens** abertos, que podem continuar válidos depois da troca de senha.',
          '**Fatores de MFA** registrados durante a invasão.',
          '**Chaves SSH, chaves de API e senhas de serviço** que estavam na máquina atingida.',
          '**Tarefas agendadas, serviços e contas novas**, criados para o invasor voltar.',
          '**Aplicativos autorizados e regras de encaminhamento** no e-mail, tema da aula 15.6.',
          '**Contas do domínio**: se um controlador caiu, todas as senhas estão em risco, inclusive a conta `krbtgt`, que assina os tíquetes e exige duas trocas.',
        ],
      },
      {
        heading: 'A ordem de um corte coordenado',
        body: [
          'Marque uma hora, distribua as tarefas e execute junto. A diferença entre dez portas fechadas em dez minutos e em dez dias é o que o invasor faz no intervalo.',
        ],
        diagram: {
          title: 'fechar tudo na mesma janela',
          actors: ['Líder', 'Identidade', 'Rede', 'Servidores', 'Invasor'],
          steps: [
            { from: 0, to: 3, label: 'Capturem memória e logs' },
            { from: 0, to: 1, label: '14:00: revoguem contas e sessões', tone: 'defense' },
            { from: 0, to: 2, label: '14:00: bloqueiem destinos conhecidos', tone: 'defense' },
            { from: 0, to: 3, label: '14:00: isolem as quatro máquinas', tone: 'defense' },
            { from: 4, to: 1, label: 'Tenta a conta reserva', tone: 'attack' },
            { from: 1, to: 4, label: 'Negado e registrado', tone: 'defense' },
            { from: 1, to: 0, label: 'Tentativa nova: origem desconhecida' },
          ],
          caption: 'A tentativa depois do corte é valiosa. Ela mostra se faltou uma porta e entrega um endereço novo para investigar.',
        },
      },
      {
        heading: 'Limpar ou reconstruir',
        body: [
          'Apagar o arquivo malicioso e seguir em frente é tentador. O problema é provar que era só aquele. Quem teve poder de administrador pode ter mudado qualquer coisa, inclusive as ferramentas que você usa para olhar.',
          'A regra prática: máquina com acesso de administrador comprometido é **reconstruída**, a partir de uma imagem confiável, com a falha de entrada já corrigida. Guarde a cópia do disco antiga como evidência. Os dados voltam de uma cópia de segurança anterior à invasão, verificada antes. Restaurar uma cópia feita durante a invasão traz o invasor de volta.',
          'A British Library descobriu mais um obstáculo. Os dados existiam, mas não havia infraestrutura onde colocá-los, e alguns programas antigos não funcionavam no ambiente novo e seguro. Sistema legado é difícil de proteger e ainda mais difícil de restaurar.',
        ],
      },
      {
        heading: 'Voltar com prova',
        body: [
          'O NIST recomenda verificar os ativos restaurados, corrigir a causa **antes** de voltar à produção e declarar o fim com base em critérios. Transforme isso em uma lista que alguém assina, sistema por sistema.',
        ],
        table: {
          headers: ['Critério', 'Como provar', 'Quem assina'],
          rows: [
            ['A entrada foi fechada', 'Teste da falha original, agora sem sucesso', 'Técnico'],
            ['Nada do invasor restou', 'Busca pelos indicadores em todas as máquinas', 'Técnico'],
            ['Credenciais novas', 'Data de troca posterior ao corte, em todas', 'Identidade'],
            ['Dados íntegros', 'Conferência de totais e amostras com a área', 'Dono do sistema'],
            ['Vigilância reforçada', 'Alertas testados para as técnicas usadas', 'Monitoramento'],
          ],
        },
      },
      {
        heading: 'As primeiras semanas de volta',
        body: [
          'Religue por ordem de necessidade: identidade e rede primeiro, depois o que sustenta o negócio, e o resto em ondas. Se algo estranho aparecer, você saberá em qual onda.',
          'Mantenha vigilância extra por pelo menos algumas semanas. Invasores expulsos voltam, muitas vezes com uma credencial que ninguém lembrou de trocar. Crie alertas para cada indicador do caso e para o uso de contas **antigas**: uma tentativa com a senha revogada é um ótimo aviso.',
          'Só então encerre. O encerramento tem data, critérios cumpridos e um relatório que qualquer diretor consiga ler: o que houve, o que foi afetado, o que fizemos e o que vai mudar.',
        ],
      },
      {
        heading: 'Enquanto isso, o relógio legal corre',
        body: [
          'Se há dados pessoais, a comunicação não espera o fim da contenção. O prazo de três dias úteis da ANPD começa quando o controlador sabe que os dados foram afetados. A norma prevê uma primeira comunicação com o que se sabe, complementada em até 20 dias úteis, com justificativa. Para agentes de pequeno porte, os prazos dobram.',
          'O aviso ao titular tem o mesmo prazo inicial, linguagem simples e contato direto sempre que possível. Diga que dados foram, o que pode acontecer e o que a pessoa pode fazer. No laboratório desta aula, você toma essas decisões com o relógio andando.',
        ],
      },
    ],
    workedExample: {
      title: 'a bola de neve do alcance',
      intro: 'Uma conta invadida foi descoberta. Este programa parte dela e segue as ligações entre contas, IPs e máquinas, até não achar mais nada. Os registros são fictícios.',
      steps: [
        {
          text: 'Cada registro liga uma conta, um IP de origem e uma máquina.',
          code: `LOGINS = [
    ("carlos",   "203.0.113.20", "srv-term"),
    ("carlos",   "10.0.5.14",    "pc-carlos"),
    ("svc-bkp",  "203.0.113.20", "srv-term"),
    ("svc-bkp",  "10.0.1.9",     "srv-arquivos"),
    ("marta",    "10.0.5.22",    "pc-marta"),
    ("suporte2", "198.51.100.9", "srv-arquivos"),
    ("svc-bkp",  "198.51.100.9", "srv-backup"),
    ("joana",    "10.0.5.31",    "srv-arquivos"),
]
CONHECIDOS = {"10.0.5.14", "10.0.5.22", "10.0.5.31", "10.0.1.9"}  # endereços da empresa`,
        },
        {
          text: 'Expanda: IP externo leva a contas, e conta leva a novos IPs externos. Endereços internos conhecidos não puxam ninguém, senão a empresa inteira entraria na lista.',
          code: `def alcance(conta_inicial):
    contas, ips, rodada = {conta_inicial}, set(), 0
    while True:
        rodada += 1
        novos_ips = {ip for c, ip, _ in LOGINS if c in contas and ip not in CONHECIDOS} - ips
        ips |= novos_ips
        novas = {c for c, ip, _ in LOGINS if ip in ips} - contas
        contas |= novas
        print(f"rodada {rodada}: +{sorted(novos_ips)} +{sorted(novas)}")
        if not novos_ips and not novas:
            return contas, ips

contas, ips = alcance("carlos")`,
        },
        {
          text: 'Com o alcance fechado, liste as máquinas a preservar e isolar.',
          code: `maquinas = {m for c, ip, m in LOGINS if c in contas}
print("Contas a revogar: ", sorted(contas))
print("Máquinas a tratar:", sorted(maquinas))
# rodada 1: +['203.0.113.20'] +['svc-bkp']
# rodada 2: +['198.51.100.9'] +['suporte2']
# rodada 3: +[] +[]
# Contas a revogar:  ['carlos', 'suporte2', 'svc-bkp']
# Máquinas a tratar: ['pc-carlos', 'srv-arquivos', 'srv-backup', 'srv-term']`,
        },
        { text: 'Quem bloqueasse só `carlos` deixaria duas contas nas mãos do invasor, uma delas com acesso às cópias de segurança. `marta` e `joana` ficaram fora: usaram endereços próprios, sem ligação com os externos.' },
      ],
      conclusion: 'O resultado é um piso, e não um teto. Ele só enxerga o que os logs registraram. Confira `joana` mesmo assim, porque ela usou uma máquina atingida, e procure persistência nas quatro máquinas antes do corte.',
    },
    commonErrors: [
      {
        error: 'Trocar a senha, não ver nada estranho e encerrar',
        consequence: 'O invasor mantém outra conta, uma sessão ou uma tarefa agendada, e volta quando quiser.',
        detection: 'Para cada conta redefinida no último ano, procure sessões e fatores criados antes da troca e ainda ativos depois.',
      },
      {
        error: 'Formatar a máquina antes de copiar disco e memória',
        consequence: 'A causa nunca é descoberta, e a mesma falha é usada de novo.',
        detection: 'Verifique se o roteiro de máquina infectada tem o passo "preservar" antes de "reinstalar", com nome e local da cópia.',
      },
      {
        error: 'Restaurar uma cópia feita depois da entrada do invasor',
        consequence: 'O acesso dele volta junto com os dados.',
        detection: 'Compare a data da cópia com o primeiro sinal de invasão na linha do tempo. Em uma restauração isolada, procure os indicadores do caso.',
      },
    ],
    browserLab: breachTabletopLab,
    realWorldCase: {
      title: 'British Library: o relatório que virou aula',
      year: '2023',
      target: 'British Library, a biblioteca nacional do Reino Unido',
      cveOrRef: 'Relatório de lições, 8 de março de 2024',
      impact: 'Cerca de 600 GB copiados, com dados de usuários e funcionários. Servidores foram cifrados ou destruídos. O catálogo só voltou a ser pesquisável em 15 de janeiro de 2024, e outros serviços demoraram mais.',
      attackVector: 'A causa exata não pôde ser provada, em parte porque os servidores foram destruídos. O primeiro acesso detectado foi em um servidor de acesso remoto sem MFA, usado por parceiros e administradores. O grupo Rhysida assumiu o ataque.',
      lesson: 'O sinal inicial foi visto, contido e liberado cedo demais. A biblioteca recomenda análise profunda até para sinais pequenos, MFA em todo acesso exposto, rede segmentada e capacidade real de reconstruir.',
    },
    quickCheck: {
      question: 'Um servidor mostra sinais de controle remoto, mas nada está sendo destruído. Qual é a melhor primeira ação sobre ele?',
      options: [
        'Reiniciar o servidor, para encerrar o programa suspeito.',
        'Desligar da tomada, para impedir qualquer outra alteração.',
        'Passar o antivírus e apagar o que ele encontrar no disco.',
        'Capturar a memória e isolar da rede, mantendo-o ligado.',
      ],
      correctIndex: 3,
      explanation: 'A memória guarda processos, conexões e comandos que somem ao reiniciar ou desligar. Limpar com o antivírus altera a evidência e não prova que era só aquilo. Sem destruição em curso, dá tempo de preservar e isolar.',
    },
    extraChecks: [
      {
        question: 'Você achou uma conta invadida, e os logs sugerem que há outras. Não há dano em curso. O que fazer?',
        options: [
          'Mapear as outras rapidamente e revogar todas na mesma janela.',
          'Bloquear só a primeira e esperar que o invasor desista sozinho.',
          'Bloquear uma conta por dia, para medir a reação do invasor.',
          'Observar por algumas semanas, até conhecer a identidade dele.',
        ],
        correctIndex: 0,
        explanation: 'O corte parcial avisa o invasor e deixa caminhos abertos. Agir em conta-gotas dá tempo a ele. Observar por semanas troca um ganho incerto por um risco enorme. Mapear por pouco tempo, com aprovação, e cortar junto é o equilíbrio.',
      },
      {
        question: 'Um servidor em que o invasor teve poder de administrador precisa voltar. A equipe removeu o programa dele. O que falta?',
        options: [
          'Trocar o nome e o IP do servidor, para dificultar a localização.',
          'Rodar uma segunda ferramenta, para confirmar que está limpo.',
          'Reconstruir de uma imagem confiável, com a falha corrigida.',
          'Observar por 24 horas e devolver se nada estranho aparecer.',
        ],
        correctIndex: 2,
        explanation: 'Com esse poder, qualquer parte do sistema pode ter sido alterada, inclusive o que as ferramentas consultam. Um dia calmo não prova limpeza, e trocar o endereço não remove nada. Reconstruir elimina a dúvida e a causa.',
      },
      {
        question: 'Três dias após a volta, alguém tenta entrar com a senha antiga de uma conta revogada, a partir de um IP novo. Como tratar?',
        options: [
          'Ignorar, porque a tentativa falhou e a senha não vale mais.',
          'Investigar o IP: o invasor voltou e revelou um endereço.',
          'Reabrir a conta com monitoramento, para atraí-lo de novo.',
          'Restaurar todos os sistemas de novo, por precaução.',
        ],
        correctIndex: 1,
        explanation: 'A falha é boa notícia e também uma pista. O IP pode aparecer em outros registros com outra conta. Reabrir a conta cria um risco sem controle, e restaurar tudo sem indício de sucesso é um custo sem motivo.',
      },
      {
        question: 'A contenção ainda está em curso, e a empresa confirmou ontem que dados de saúde de clientes foram copiados. E a ANPD?',
        options: [
          'Esperar o relatório final, para enviar uma única comunicação completa.',
          'Comunicar no prazo com o que se sabe e complementar depois.',
          'Comunicar só se algum cliente reclamar do uso dos seus dados.',
          'Avisar primeiro os clientes e a ANPD só depois da recuperação.',
        ],
        correctIndex: 1,
        explanation: 'O prazo de três dias úteis corre desde que se soube que dados foram afetados, e a norma aceita complemento em até 20 dias úteis. Dado de saúde é sensível, e o dever não depende de reclamação. Os dois avisos têm o mesmo prazo inicial.',
      },
    ],
    sources: [
      { title: 'British Library: relatório do incidente (PDF)', url: 'https://www.bl.uk/home/british-library-cyber-incident-review-8-march-2024.pdf' },
      { title: 'NIST SP 800-61r3: contenção, erradicação e recuperação', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
      { title: 'ANPD: comunicação de incidente de segurança', url: 'https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis' },
      { title: 'Resolução CD/ANPD nº 15/2024 (Diário Oficial)', url: 'https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024' },
      { title: 'RFC 3227: coleta e guarda de evidências', url: 'https://www.rfc-editor.org/rfc/rfc3227' },
    ],
  },
  ...incidentLessonsPart2,
];

export const incidentModule: CourseModule = {
  id: 'mod-22',
  number: '15',
  title: 'Resposta a Incidentes & Forense',
  subtitle: 'Do alerta ao relatório: decidir sob pressão, conter, preservar a evidência e reconstruir o que aconteceu em disco, memória e nuvem.',
  category: 'soc-defesa',
  aiFocus: false,
  icon: 'Siren',
  accentColor: 'teal',
  estimatedHours: 280 / 60,
  tags: ['NIST SP 800-61r3', 'CSF 2.0', 'Contenção', 'Linha do Tempo', 'Sleuth Kit', 'Volatility 3', 'ANPD'],
  lessons,
};

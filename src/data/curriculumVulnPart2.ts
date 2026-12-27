import { Lesson } from '../types/course';
import { vulnPriorityLab } from './vulnLab';

export const vulnLessonsPart2: Lesson[] = [
  {
    id: 'l-20-03',
    title: 'Priorização: Quais Dez Corrigir Hoje',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que CVSS, EPSS, KEV e SSVC respondem, o que nenhum deles sabe sobre a sua empresa e como transformar tudo em uma decisão com prazo.',
    objectives: [
      'Explicar a pergunta que CVSS, EPSS, KEV e SSVC respondem, sem misturá-las',
      'Combinar exploração, exposição e valor do ativo em uma regra que outra pessoa consiga repetir',
      'Defender uma lista de correções, inclusive o que ficou para depois',
    ],
    sections: [
      {
        heading: 'O catálogo deixou de bastar',
        body: [
          '10 de junho de 2026. A CISA revoga a BOD 22-01, regra de 2021 que obrigava as agências federais civis a corrigir tudo o que entrasse na lista de falhas exploradas, no prazo indicado.',
          'A nova diretiva, a **BOD 26-04**, pergunta quatro coisas: o ativo está exposto? A falha está na lista? O ataque pode ser automatizado? O invasor ganha controle total?',
          'As respostas levam a prazos diferentes: três dias, em um extremo; a próxima grande atualização do sistema, no outro. A pergunta deixou de ser "é grave?" e virou "é urgente **aqui**?".',
        ],
      },
      {
        heading: 'Não dá para corrigir tudo',
        body: [
          'Em 27 de dezembro de 2026, o EPSS dava nota a 434.798 falhas publicadas. Nenhuma empresa tem todas, mas uma rede média tem milhares de achados abertos. A equipe corrige uma parte por mês, e chegam outros no lugar.',
          'A maior parte das falhas nunca é usada em ataques. Segundo o FIRST, que mantém o EPSS, entre 1,5% e 3% das publicadas mostram atividade de exploração em um período de 30 dias. O trabalho é achar essa minoria **dentro do que você tem**. A aula B5.1 mostra como estimar um risco em dinheiro. Aqui, a meta é mais modesta e mais frequente: ordenar uma fila toda semana.',
        ],
      },
      {
        heading: 'CVSS 4.0: qual seria o estrago',
        body: [
          'O **CVSS** dá uma nota de 0 a 10 para a gravidade. A versão atual é a 4.0, e muitos registros ainda trazem a 3.1. As notas das duas não são equivalentes, então anote a versão. A 4.0 também obriga a dizer **o que entrou na conta**, com letras depois do nome.',
        ],
        table: {
          headers: ['Nome', 'O que considera', 'Quem preenche'],
          rows: [
            ['CVSS-B', 'Só a falha em si, no pior caso razoável', 'O fabricante ou uma base pública'],
            ['CVSS-BT', 'Mais a maturidade do ataque: existe código? Há uso real?', 'Você, com fontes de ameaça'],
            ['CVSS-BE', 'Mais o seu ambiente: proteções e importância do ativo', 'Você'],
            ['CVSS-BTE', 'As três coisas', 'Você'],
          ],
        },
        callout: {
          type: 'info',
          title: 'De 8,5 para zero, com a mesma falha',
          text: 'Um exemplo oficial do FIRST trata de uma falha no núcleo do Linux. A nota base é 8,5. Onde a proteção indicada foi aplicada e bloqueia todo o ataque, a nota CVSS-BTE é 0,0. A nota que aparece nas notícias é quase sempre a base, que não conhece o seu ambiente.',
        },
      },
      {
        heading: 'EPSS: qual é a chance de alguém usar',
        body: [
          'O **EPSS** estima a probabilidade de observar exploração de um CVE nos próximos 30 dias. É recalculado todo dia e gratuito. A versão 5 do modelo entrou no ar em 15 de junho de 2026. Se você guarda histórico, um salto nessa data pode ser troca de modelo, e não uma ameaça nova.',
          'A escala engana. A mediana é cerca de 0,7%. Em 27 de dezembro, só 4,1% das falhas tinham 0,10 ou mais, e 1% tinha 0,50 ou mais. Quem usa "acima de 50%" como corte deixa quase tudo de fora. Olhe também o **percentil**, que diz a posição da falha entre todas.',
          'Três limites importam. O modelo fala da população, e não da sua rede. Falhas publicadas hoje têm poucos sinais. E ele só cobre o que tem CVE: senha de fábrica não tem EPSS.',
        ],
      },
      {
        heading: 'KEV: já foi usada de verdade',
        body: [
          'O **KEV** é a lista da CISA de falhas com exploração confirmada. Em 23 de dezembro de 2026, tinha 1.867 entradas, 383 delas incluídas neste ano. Para entrar, a falha precisa de um CVE, evidência confiável de ataque, uma ação de correção clara e relevância para o governo americano.',
          'Presença na lista é um sinal forte. Ausência é um sinal fraco. O regreSSHion, da aula anterior, tinha EPSS de 0,995 em 27 de dezembro e não estava no KEV. O contrário também existe: 317 falhas do KEV tinham EPSS abaixo de 0,05, porque uma exploração antiga ou rara não garante atividade no próximo mês.',
          'Quando os dois discordam, evidência recente de ataque vence a estimativa.',
        ],
      },
      {
        heading: 'SSVC: uma decisão no lugar de uma nota',
        body: [
          'O **SSVC**, criado pela Carnegie Mellon com a CISA, abandona a nota. Ele é uma árvore de perguntas que termina em uma ação. Na versão da CISA, são quatro saídas: **acompanhar**, **acompanhar de perto**, **dar atenção** e **agir**. As duas primeiras seguem o prazo normal, a terceira anda mais rápido, e a última é para já.',
          'A vantagem é a conversa. "É 7,8" encerra a discussão. "Está exposto, há ataque e o invasor ganha controle total" permite que alguém diga "não está mais exposto, fechei ontem". A CISA publica três dessas respostas para os CVEs que analisa: situação da exploração, se é automatizável e o impacto técnico. O que falta, como a exposição e a importância do ativo, só você conhece.',
        ],
      },
      {
        heading: 'Os prazos da BOD 26-04',
        body: [
          'A tabela oficial tem 16 linhas, uma para cada combinação. Aqui estão as mais instrutivas. Os prazos são dias corridos e valem para as agências civis americanas. Para você, são uma referência pronta para adaptar.',
        ],
        table: {
          headers: ['Exposto', 'No KEV', 'Automatizável', 'Controle', 'Prazo'],
          rows: [
            ['Sim', 'Sim', 'Sim', 'Total', '3 dias e busca por invasão'],
            ['Sim', 'Não', 'Sim', 'Total', '3 dias'],
            ['Sim', 'Sim', 'Não', 'Parcial', '14 dias'],
            ['Não', 'Sim', 'Não', 'Total', '14 dias'],
            ['Sim', 'Não', 'Não', 'Parcial', '60 dias'],
            ['Não', 'Não', 'Não', 'Total', 'Na próxima grande atualização'],
          ],
        },
        bullets: [
          'A segunda linha cobra três dias **sem** a falha estar no KEV. Esperar a confirmação seria tarde.',
          'A última tem controle total e pode esperar. Sem caminho e sem ataque, a gravidade sozinha não cria pressa.',
          'O prazo muda com os fatos. Tirar o sistema da internet alonga o prazo. Entrar no KEV encurta.',
        ],
      },
      {
        heading: 'O que só você sabe',
        body: [
          'Dados públicos chegam iguais a todos. A diferença vem de três respostas internas, que dependem do inventário da primeira aula. **Alcance**: quem consegue chegar? **Valor**: o que se perde, e o que há atrás? O servidor pequeno que guarda credenciais vale mais do que parece. **Proteção**: algo já impede o ataque, e isso foi testado?',
        ],
        diagram: {
          title: 'de 400 achados a uma lista curta',
          actors: ['Achados', 'Dados públicos', 'Inventário', 'Fila'],
          steps: [
            { from: 0, to: 0, label: '400 achados, já validados' },
            { from: 0, to: 1, label: 'Há ataque? É provável?' },
            { from: 1, to: 2, label: '35 com sinal de exploração', tone: 'attack' },
            { from: 2, to: 2, label: 'Exposto? O que há atrás?' },
            { from: 2, to: 3, label: '6 para hoje, 14 na semana', tone: 'defense' },
            { from: 0, to: 3, label: '365 no ciclo normal' },
            { from: 2, to: 3, label: '15 no ciclo, com vigilância' },
          ],
          caption: 'Números ilustrativos. O ciclo normal não é uma lixeira: ele tem data. E a fila é refeita quando um dado muda.',
        },
      },
      {
        heading: 'Contas que parecem certas',
        body: [
          'Multiplicar CVSS por EPSS é tentador e não significa nada. A probabilidade é uma medida; a nota é uma ordem, sem unidade. O próprio FIRST desaconselha a conta. Use uma para separar grupos e a outra para ordenar dentro deles.',
          'Probabilidades pequenas somam. Em 100 falhas com 5% cada, o esperado são cinco exploradas em 30 dias. "Só 5%" repetido cem vezes não é tranquilidade.',
          'E não ordene por quantidade. Uma atualização que fecha 40 achados médios em todas as máquinas pode valer mais do que perseguir um único crítico em um sistema isolado.',
        ],
      },
      {
        heading: 'Defender a lista em cinco minutos',
        body: [
          'A diretoria não precisa saber o que é um vetor. Leve uma página: o que será corrigido hoje e por quê, o que vai parar e por quanto tempo, o que ficou para depois e quem aceitou. A última parte é a mais importante. Uma lista que só mostra o que entrou esconde a decisão mais arriscada.',
          'Escreva cada item em uma frase com o fato, o caminho e a perda: "O portal de VPN tem uma falha em uso por criminosos, atende a internet e dá acesso à rede das lojas. Precisamos de 20 minutos de parada hoje às 22h". Guarde também a data dos dados. Quando alguém perguntar, daqui a três meses, por que aquilo esperou, a resposta estará lá.',
        ],
      },
    ],
    workedExample: {
      title: 'a tabela da BOD 26-04 em código',
      intro: 'Vamos escrever a regra oficial, conferir as 16 combinações e aplicá-la a uma fila fictícia. Depois comparamos com a ordem de quem olha só o CVSS.',
      steps: [
        {
          text: 'Transforme a tabela em perguntas. A ordem importa: os casos mais urgentes vêm primeiro.',
          code: `def prazo(exposto, kev, automatico, total):
    if kev and total and (exposto or automatico):
        return 3, "3 dias + busca por invasão"
    if exposto and automatico and (kev or total):
        return 3, "3 dias"
    if kev or (exposto and (automatico or total)):
        return 14, "14 dias"
    if exposto or automatico:
        return 60, "60 dias"
    return 999, "próxima atualização"`,
        },
        {
          text: 'Confira contra a tabela publicada, linha a linha. Resumir uma regra sem testar todas as combinações é a forma mais comum de errá-la.',
          code: `from itertools import product
oficial = [3, 3, 3, 14, 3, 14, 14, 60, 3, 14, 14, 14, 60, 60, 999, 999]
combinacoes = list(product([True, False], repeat=4))
assert [prazo(*c)[0] for c in combinacoes] == oficial
triagem = [i + 1 for i, c in enumerate(combinacoes) if "invasão" in prazo(*c)[1]]
print("linhas com busca por invasão:", triagem)`,
        },
        {
          text: 'Aplique à fila. O prazo decide o grupo, e o EPSS desempata dentro dele.',
          code: `fila = [  # nome, CVSS-B, EPSS, exposto, KEV, automatizável, controle total
    ("relatorios", 9.8, 0.004, False, False, False, True),
    ("vpn",        8.8, 0.91,  True,  True,  True,  True),
    ("loja",       8.7, 0.22,  True,  False, True,  False),
    ("wiki",       6.9, 0.38,  False, True,  False, False),
    ("arquivos",   7.5, 0.64,  True,  False, True,  True),
]
por_nota = [f[0] for f in sorted(fila, key=lambda f: -f[1])]
por_regra = sorted(fila, key=lambda f: (prazo(*f[3:])[0], -f[2]))
print("só CVSS:", " > ".join(por_nota))
for nome, nota, epss, *resto in por_regra:
    print(f"{nome:<11} {prazo(*resto)[1]:<27} CVSS {nota}  EPSS {epss:.3f}")`,
        },
        { text: 'A saída mostra as linhas 1, 3 e 9 com busca por invasão. Pela nota, a ordem seria `relatorios > vpn > loja > arquivos > wiki`. Pela regra, `vpn` e `arquivos` ficam com três dias, `wiki` e `loja` com 14, e `relatorios`, a maior nota da lista, espera a próxima atualização.' },
      ],
      conclusion: 'A regra não substitui o julgamento. Ela não sabe que a wiki guarda senhas nem que a loja responde por quase metade da receita. Por isso, muitas empresas acrescentam uma pergunta sobre o valor do ativo, que só pode **encurtar** o prazo. Você vai fazer isso no laboratório.',
    },
    commonErrors: [
      {
        error: 'Corrigir em ordem de CVSS',
        consequence: 'A equipe gasta a semana em falhas graves e inalcançáveis, e a falha 6,9 em uso por criminosos fica para depois.',
        detection: 'Pegue as dez últimas correções urgentes. Quantas tinham exploração confirmada ou estavam expostas?',
      },
      {
        error: 'Tratar a ausência no KEV como sinal verde',
        consequence: 'Falhas com ataque provável, ou recém-publicadas, esperam uma confirmação que chega depois da invasão.',
        detection: 'Liste os achados expostos com EPSS acima de 0,5 que não estão no KEV. Veja há quantos dias estão abertos.',
      },
      {
        error: 'Decidir uma vez e nunca refazer a conta',
        consequence: 'A falha que era improvável em março entra em uma campanha em maio e continua marcada como baixa.',
        detection: 'Escolha cinco achados antigos e compare os dados da época com os de hoje. Verifique se a ferramenta avisou da mudança.',
      },
    ],
    realWorldCase: {
      title: 'MOVEit: explorada antes de ter número',
      year: '2023',
      target: 'Organizações que usavam o MOVEit Transfer, um servidor de troca de arquivos',
      cveOrRef: 'CVE-2023-34362, CISA AA23-158A',
      impact: 'O grupo CL0P roubou dados dos bancos de vários servidores expostos na internet. A CISA e o FBI registram que o mesmo grupo já tinha atacado outros dois produtos de transferência de arquivos da mesma forma.',
      attackVector: 'A partir de 27 de maio de 2023, o grupo usou uma injeção de SQL até então desconhecida para instalar um programa de acesso nos servidores e copiar arquivos. A falha entrou no KEV em 2 de junho, seis dias depois do início.',
      lesson: 'Nos primeiros dias, não havia nota nem lista para consultar. O que dava para saber antes era o tipo de ativo: exposto, cheio de dados de terceiros e de um tipo já visado. Esse grupo merece plano de desligamento pronto e pouca informação guardada.',
    },
    quickCheck: {
      question: 'Duas falhas: A tem CVSS-B 9,8, EPSS 0,003 e está em um servidor interno isolado. B tem CVSS-B 7,2, está no KEV e fica no portal da internet. Qual vem primeiro?',
      options: [
        'A, porque a nota crítica indica o maior estrago possível para a empresa.',
        'As duas juntas, porque ambas passam de 7 e a política as trata como altas.',
        'B, porque há ataque confirmado e qualquer pessoa consegue chegar até ela.',
        'Nenhuma, até que o EPSS de B seja consultado e confirme a exploração.',
      ],
      correctIndex: 2,
      explanation: 'Exploração confirmada e exposição tornam B urgente. A nota de A descreve o pior caso, mas falta caminho e falta interesse. O KEV já registra ataque real, então o EPSS não precisa confirmar nada.',
    },
    extraChecks: [
      {
        question: 'Uma falha tem EPSS 0,04 e percentil 0,90. Como explicar isso à equipe?',
        options: [
          'A chance em 30 dias é de 4%, maior que a de cerca de 90% das falhas.',
          'A chance em 30 dias é de 90%, e a nota 0,04 mede só a gravidade.',
          'A falha é segura, porque 4% está muito abaixo do corte de 50%.',
          'A falha atinge 4% das empresas e 90% das versões do produto.',
        ],
        correctIndex: 0,
        explanation: 'O primeiro número é a probabilidade; o segundo é a posição entre todas as falhas. Como a maioria tem chance muito baixa, 4% já fica perto do topo. O EPSS não mede gravidade nem a proporção de empresas atingidas.',
      },
      {
        question: 'Uma colega propõe ordenar a fila por CVSS × EPSS. Qual é a melhor resposta?',
        options: [
          'Boa ideia, porque o resultado representa a perda esperada em cada falha.',
          'Boa ideia, desde que as duas escalas sejam convertidas para porcentagem.',
          'Melhor somar as duas, porque a soma preserva a importância de cada uma.',
          'Melhor usar cada uma em separado, porque o produto não tem significado.',
        ],
        correctIndex: 3,
        explanation: 'O CVSS ordena gravidade e não tem unidade; o EPSS é uma probabilidade. Multiplicar, somar ou converter não cria uma medida de perda. Separe grupos com uma regra e desempate com um dos valores.',
      },
      {
        question: 'Um sistema exposto tem uma falha automatizável que dá controle total. Ela não está no KEV. O que a lógica da BOD 26-04 indica?',
        options: [
          'Sessenta dias, porque sem registro no KEV não existe ataque confirmado.',
          'Três dias, porque o caminho está aberto e o ataque pode ser em massa.',
          'Catorze dias, porque esse é o prazo padrão para qualquer sistema exposto.',
          'Nenhum prazo, porque a diretiva só trata de falhas que estão no KEV.',
        ],
        correctIndex: 1,
        explanation: 'As outras três respostas já são as piores possíveis, e a tabela dá três dias sem esperar confirmação. A diretiva cobre todas as falhas com CVE, dentro ou fora do KEV, e o prazo de sistemas expostos varia de 3 a 60 dias.',
      },
      {
        question: 'Um achado tinha prazo de 14 dias. No quinto dia, a equipe tirou o sistema da internet, e um teste externo confirmou. O que fazer com o achado?',
        options: [
          'Fechar como corrigido, já que ninguém de fora consegue mais chegar.',
          'Manter os 14 dias, porque um prazo definido não pode ser alterado.',
          'Recalcular o prazo com a nova exposição e manter o achado aberto.',
          'Marcar como falso positivo, porque a falha deixou de ser alcançável.',
        ],
        correctIndex: 2,
        explanation: 'A exposição mudou, e o prazo pode mudar com ela. A falha continua no programa e volta a ser urgente se alguém republicar o sistema. Fechar ou chamar de falso apagaria essa lembrança.',
      },
    ],
    browserLab: vulnPriorityLab,
    sources: [
      { title: 'CISA BOD 26-04: atualizações de segurança com base em risco', url: 'https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk' },
      { title: 'FIRST: especificação do CVSS 4.0', url: 'https://www.first.org/cvss/v4.0/specification-document' },
      { title: 'FIRST: como usar o EPSS', url: 'https://www.first.org/epss/using-epss' },
      { title: 'CISA: catálogo KEV', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
      { title: 'CISA e FBI: CL0P e a falha do MOVEit (AA23-158A)', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a' },
    ],
  },
  {
    id: 'l-20-04',
    title: 'Correção: Do Aviso à Prova de que Funcionou',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Corrigir em ondas, segurar o risco enquanto a correção não vem, registrar exceções que vencem e medir o que ficou aberto, e não só o que foi fechado.',
    objectives: [
      'Planejar uma correção em ondas, com teste, volta e critério de parada',
      'Escrever uma mitigação temporária e uma exceção que tenham dono e validade',
      'Calcular métricas de correção que não escondem os achados abertos',
    ],
    sections: [
      {
        heading: 'Corrigido, e ainda assim invadido',
        body: [
          '10 de outubro de 2023. A Citrix publica a correção de uma falha nos equipamentos NetScaler, a **Citrix Bleed**. A exploração já ocorria desde o fim de agosto.',
          'A falha vazava pedaços da memória, inclusive sessões de usuários já autenticados. Com uma sessão roubada, o invasor entra sem senha e sem MFA. Instalar a correção fecha o vazamento, mas as sessões copiadas continuam valendo.',
          'Por isso, o fabricante recomendou também **encerrar todas as sessões**. A correção termina quando o invasor perde o que levou.',
        ],
      },
      {
        heading: 'Quatro respostas possíveis',
        body: [
          'Instalar a atualização é a resposta mais comum, e não a única. O guia SP 800-40r4, do NIST, organiza as opções da mesma forma que a gestão de riscos. O guia também propõe tratar a correção como **manutenção preventiva**: um custo normal de usar tecnologia, com data marcada, em vez de uma interrupção a cada vez negociada.',
        ],
        table: {
          headers: ['Resposta', 'Na prática', 'Quando faz sentido'],
          rows: [
            ['Mitigar', 'Atualizar, desligar a função vulnerável ou isolar', 'Quase sempre; atualizar é a forma completa'],
            ['Evitar', 'Desinstalar ou aposentar o sistema', 'O sistema não serve mais a ninguém'],
            ['Transferir', 'Passar a um serviço em que o fornecedor corrige', 'A equipe não consegue manter o ritmo'],
            ['Aceitar', 'Seguir como está, com registro', 'O custo supera o risco, e alguém assina'],
          ],
        },
      },
      {
        heading: 'Quatro planos prontos',
        body: [
          'O mesmo guia pede que cada grupo de ativos tenha um plano para quatro situações, escrito antes de precisar.',
        ],
        bullets: [
          '**Rotina**: atualizações do ciclo normal. Se este plano falha, os outros ficam mais difíceis, porque a correção urgente costuma exigir as anteriores.',
          '**Correção de emergência**: a falha é grave ou está em uso. Quem aprova às 22h? Qual teste mínimo é aceitável?',
          '**Mitigação de emergência**: o risco existe, e a correção não. Quem pode desligar o portal? Como os usuários trabalham sem ele?',
          '**Ativos que não podem ser corrigidos**: sem suporte ou impossíveis de parar. Pedem isolamento permanente e revisão periódica.',
        ],
      },
      {
        heading: 'Em ondas, com direito a voltar',
        body: [
          'Atualizar tudo de uma vez troca um risco por outro. Atualizar um por um demora demais. A saída são as **ondas**: um grupo pequeno e variado primeiro, depois grupos maiores. Cada onda tem um tempo de observação e um critério de parada definido antes, como "mais de 2% das máquinas com erro".',
          'Garanta a volta. Tire uma cópia ou imagem do estado anterior e teste a restauração pelo menos uma vez. Sem isso, a equipe hesita justamente quando precisa correr. Em emergências, encurte o tempo entre as ondas, e não elimine a primeira.',
        ],
        diagram: {
          title: 'uma correção em ondas',
          actors: ['Equipe', 'Onda 1: 5%', 'Onda 2: 35%', 'Onda 3: o resto'],
          steps: [
            { from: 0, to: 1, label: 'Atualiza máquinas variadas' },
            { from: 1, to: 0, label: 'Duas falharam ao iniciar', tone: 'attack' },
            { from: 0, to: 1, label: 'Volta, ajusta e repete', tone: 'defense' },
            { from: 0, to: 2, label: 'Atualiza após 4 h sem erro' },
            { from: 0, to: 3, label: 'Atualiza no dia seguinte' },
            { from: 3, to: 0, label: 'Nova varredura: sem a falha', tone: 'defense' },
          ],
          caption: 'Ponha na primeira onda máquinas da própria equipe e pelo menos uma de cada tipo. Uma onda só com máquinas idênticas não prova quase nada.',
        },
      },
      {
        heading: 'Quando a correção não chega',
        body: [
          'A **mitigação temporária** corta o caminho do ataque enquanto o conserto não vem. As opções, da mais forte para a mais fraca: tirar da internet, limitar quem alcança, desligar a função vulnerável, filtrar pedidos suspeitos e aumentar a vigilância.',
          'Filtros em um firewall de aplicação ajudam, mas quem ataca muda a forma do pedido. Na Citrix Bleed, o fabricante avisou que não havia alternativa além de atualizar e que o filtro do próprio produto não resolvia. Leia o aviso até o fim.',
          'Toda mitigação precisa de quatro anotações: o que foi feito, como foi testado, quem desfaz e quando. A regra de firewall "provisória" de 2022, que ninguém sabe se pode remover, começou sem elas.',
        ],
      },
      {
        heading: 'Uma exceção que vence',
        body: [
          'Às vezes não dá para cumprir o prazo. Peça uma **exceção** em vez de deixar o achado envelhecer em silêncio. Ela cabe em meia página.',
        ],
        bullets: [
          '**O quê e onde**: a falha e os ativos exatos, e não "servidores antigos".',
          '**Por quê**: o motivo verificável, como "o fornecedor homologa a versão em março".',
          '**O que segura enquanto isso**: a mitigação e o teste que a comprova.',
          '**Quem aceita**: a pessoa que responde pela perda. Como visto na aula B5.1, a equipe técnica recomenda, e o dono do negócio assina.',
          '**Até quando**: uma data. No vencimento, a exceção cai sozinha e o achado volta a contar como atrasado.',
          '**O que a derruba antes**: entrada no KEV, código de ataque público ou mudança na exposição.',
        ],
      },
      {
        heading: 'Conferir, e procurar quem já entrou',
        body: [
          'A tarefa fechada no sistema de chamados é uma declaração. A prova é outra: uma nova varredura, com autenticação, que não encontra mais a falha, e um processo iniciado depois da atualização. Confira também a cobertura. Se eram 40 servidores e 38 responderam, os outros dois são a sua próxima tarefa.',
          'Se a falha já era explorada antes da correção, a pergunta muda para "alguém entrou?". A atualização não remove o invasor, a conta que ele criou nem a chave que copiou. A BOD 26-04 reconhece isso: nos casos mais graves, exige uma busca por sinais de invasão junto com a correção.',
        ],
        callout: {
          type: 'warning',
          title: 'Guarde as provas antes de atualizar',
          text: 'Atualizar e reiniciar apaga a memória e pode apagar registros. Nos sistemas expostos a uma falha em uso, copie os logs e, se possível, a memória e o disco antes. Depois corrija, encerre as sessões e troque as chaves e senhas que o sistema guardava.',
        },
      },
      {
        heading: 'Métricas que ajudam a decidir',
        body: [
          '"Corrigimos 92% das falhas" parece ótimo e não diz nada. Quais ficaram? Se os 8% são os portais da internet, o número esconde um desastre. O NIST critica esse tipo de porcentagem e sugere cruzar a importância do ativo com a da falha.',
          'Há uma armadilha mais sutil. O **tempo médio de correção** só conta o que foi corrigido. O achado que está aberto há 200 dias não entra na média, e quanto mais tempo ele fica, mais ela mente. Mostre sempre, ao lado, os abertos: quantos passaram do prazo e a idade do mais velho.',
          'Três números bastam para começar: porcentagem **corrigida no prazo** nos ativos expostos, quantidade de **atrasados** e quantidade de **exceções vencidas**. Cuidado também com o incentivo. Uma equipe cobrada só pela quantidade fecha primeiro o que é fácil.',
        ],
      },
      {
        heading: 'O que passou a ser obrigação do fabricante',
        body: [
          'Na União Europeia, o **Cyber Resilience Act** mudou o lado de quem vende. Desde 11 de setembro de 2026, fabricantes de produtos com componentes digitais precisam comunicar às autoridades as falhas **ativamente exploradas** nos seus produtos: um alerta em até 24 horas depois de saber, uma notificação completa em até 72 horas e um relatório final em até 14 dias depois que houver uma medida corretiva.',
          'As demais obrigações principais, como cuidar das falhas durante o período de suporte, valem a partir de 11 de dezembro de 2027. Um fabricante brasileiro que vende na Europa também entra na regra.',
          'Mesmo fora da Europa, use isso nas suas compras. Pergunte ao fornecedor por quanto tempo haverá correções, como ele avisa os clientes e em quanto tempo. E assine os avisos de segurança dos produtos que estão no seu inventário, com um endereço de equipe, para que não dependam de uma pessoa de férias.',
        ],
      },
    ],
    workedExample: {
      title: 'a média que melhora enquanto o risco piora',
      intro: 'Vamos calcular as métricas de uma fila fictícia de dois jeitos. O primeiro usa só os achados fechados. O segundo olha também os abertos, os prazos e as exceções.',
      steps: [
        {
          text: 'Registre cada achado com abertura, fechamento, prazo em dias, exposição e validade da exceção, se houver.',
          code: `from datetime import date
from statistics import mean

HOJE = date(2026, 12, 27)
D = date.fromisoformat
achados = [  # ativo, aberto, fechado, prazo, exposto, exceção até
    ("estacoes",  D("2026-12-01"), D("2026-12-06"), 30, False, None),
    ("impressao", D("2026-12-03"), D("2026-12-10"), 60, False, None),
    ("intranet",  D("2026-11-20"), D("2026-11-29"), 30, False, None),
    ("loja",      D("2026-12-10"), D("2026-12-12"), 3,  True,  None),
    ("vpn",       D("2026-12-08"), None,            3,  True,  None),
    ("arquivos",  D("2026-06-10"), None,            14, True,  D("2026-09-30")),
    ("balanca",   D("2026-10-05"), None,            60, False, D("2027-06-30")),
    ("folha",     D("2026-12-20"), None,            14, False, None),
]`,
        },
        {
          text: 'Classifique cada um. A exceção só protege enquanto está válida. Depois do vencimento, o achado volta a ser um atraso.',
          code: `def situacao(a):
    _, aberto, fechado, prazo, _, excecao = a
    idade = ((fechado or HOJE) - aberto).days
    if fechado:
        return "no prazo" if idade <= prazo else "fora do prazo"
    if excecao and excecao >= HOJE:
        return "exceção válida"
    return "aberto" if idade <= prazo else "atrasado"`,
        },
        {
          text: 'Compare o relatório que agrada com o que informa.',
          code: `fechados = [(a[2] - a[1]).days for a in achados if a[2]]
print(f"tempo médio de correção: {mean(fechados):.1f} dias, 100% no prazo")

vencidos = [a for a in achados if situacao(a) == "atrasado"]
devidos = [a for a in achados if a[4] and situacao(a) in ("no prazo", "fora do prazo", "atrasado")]
certos = sum(situacao(a) == "no prazo" for a in devidos)
print(f"expostos no prazo: {certos} de {len(devidos)}")
for a in sorted(vencidos, key=lambda a: a[1]):
    nota = " (exceção vencida)" if a[5] else ""
    print(f"atrasado: {a[0]}, aberto há {(HOJE - a[1]).days} dias, prazo de {a[3]}{nota}")
assert situacao(achados[6]) == "exceção válida"`,
        },
        { text: 'O primeiro relatório diz `tempo médio de correção: 5.8 dias, 100% no prazo`. O segundo diz `expostos no prazo: 1 de 3` e mostra `arquivos`, aberto há 200 dias com a exceção vencida, e `vpn`, aberto há 19 dias com prazo de 3.' },
      ],
      conclusion: 'Os dois relatórios usam os mesmos dados. O primeiro mede o esforço no que era fácil. O segundo mostra onde a empresa pode ser invadida. Em uma apresentação, comece pelos atrasados expostos.',
    },
    commonErrors: [
      {
        error: 'Encerrar o chamado quando a atualização é instalada',
        consequence: 'O serviço não foi reiniciado, duas máquinas estavam desligadas, e a falha continua aberta com o rótulo de resolvida.',
        detection: 'Escolha cinco chamados fechados no mês e rode uma varredura autenticada só nesses ativos.',
      },
      {
        error: 'Conceder exceção sem data de validade',
        consequence: 'A lista de exceções vira um depósito, e ninguém sabe mais quais motivos ainda existem.',
        detection: 'Conte as exceções abertas, as que têm vencimento e as que já venceram. Ligue para quem assinou a mais antiga.',
      },
      {
        error: 'Corrigir uma falha já explorada sem procurar sinais de invasão',
        consequence: 'A porta é fechada com o invasor dentro, e a equipe comemora.',
        detection: 'Veja nas últimas correções de emergência se há registro da busca: que logs foram lidos, de que período e por quem.',
      },
    ],
    realWorldCase: {
      title: 'ToolShell: corrigir, trocar as chaves e procurar o invasor',
      year: '2025',
      target: 'Servidores SharePoint instalados nas próprias organizações',
      cveOrRef: 'CVE-2025-49704, CVE-2025-49706 e CVE-2025-53770',
      impact: 'Invasores executaram código em servidores expostos, leram arquivos e configurações e, em alguns casos, cifraram dados com o ransomware Warlock. A CISA pôs a CVE-2025-53770 no KEV em 20 de julho, com prazo de um dia para as agências federais.',
      attackVector: 'Duas falhas combinadas davam acesso sem login. A Microsoft publicou atualizações em 8 de julho e identificou depois formas de contorná-las, que receberam novos CVEs. Os invasores também copiavam as chaves criptográficas do servidor, úteis mesmo depois da atualização.',
      lesson: 'A orientação foi além de atualizar: trocar as chaves, aplicar a correção, trocar de novo, reiniciar o serviço e procurar arquivos plantados. Quem parou na atualização pode ter deixado uma cópia da chave com o invasor.',
    },
    quickCheck: {
      question: 'Um portal de acesso remoto tinha uma falha que vazava sessões e já era explorada havia semanas. A equipe instalou a correção. O que falta?',
      options: [
        'Nada, porque a falha foi eliminada e o vazamento não pode continuar.',
        'Baixar a prioridade do portal e esperar pela próxima varredura mensal.',
        'Pedir que os usuários escolham senhas mais longas na próxima semana.',
        'Encerrar todas as sessões e procurar sinais de acessos indevidos.',
      ],
      correctIndex: 3,
      explanation: 'As sessões roubadas continuam valendo até serem encerradas, e semanas de exploração tornam a invasão uma hipótese real. Uma senha nova não derruba uma sessão aberta, e a varredura mensal só verifica a falha.',
    },
    extraChecks: [
      {
        question: 'A correção de uma falha em uso saiu há uma hora. São 300 servidores iguais, na internet. Qual plano equilibra melhor os riscos?',
        options: [
          'Atualizar 15 servidores, observar por uma hora e seguir em ondas curtas.',
          'Atualizar os 300 ao mesmo tempo, já que cada minuto de espera conta.',
          'Testar por duas semanas em laboratório e atualizar na janela do mês.',
          'Atualizar só os servidores em que a varredura mostrar uma tentativa.',
        ],
        correctIndex: 0,
        explanation: 'A primeira onda pega um defeito grave com pouco estrago, e a observação curta respeita a urgência. Tudo de uma vez pode derrubar o serviço inteiro. Duas semanas dão tempo ao atacante, e esperar uma tentativa é esperar a invasão.',
      },
      {
        question: 'Qual destes pedidos de exceção está pronto para ser assinado?',
        options: [
          'Os servidores antigos ficam sem correção até que a equipe tenha mais gente.',
          'O servidor de notas espera a versão de março, isolado, com revisão em 15/03.',
          'O portal da loja não será atualizado, pois a atualização poderia causar erros.',
          'O sistema de estoque fica como está, com o risco aceito pelo analista de plantão.',
        ],
        correctIndex: 1,
        explanation: 'Ele diz qual ativo, por quê, o que protege enquanto isso e quando será revisto. Os outros têm alvo vago, um medo sem motivo verificável ou a assinatura de quem não responde pela perda. Nenhum deles tem data.',
      },
      {
        question: 'O tempo médio de correção caiu de 20 para 8 dias, e o número de achados atrasados dobrou. O que provavelmente aconteceu?',
        options: [
          'A equipe corrigiu melhor em todas as frentes, e os atrasados são ruído.',
          'A ferramenta errou, porque os dois números sempre andam na mesma direção.',
          'A equipe fechou os achados fáceis, e os difíceis ficaram fora da média.',
          'A empresa reduziu os prazos, e isso diminuiu o tempo médio de correção.',
        ],
        correctIndex: 2,
        explanation: 'A média só conta o que foi fechado. Fechar muitos itens simples a derruba, enquanto os complicados envelhecem sem aparecer nela. Prazos menores podem aumentar os atrasados, mas não aceleram a correção sozinhos.',
      },
      {
        question: 'Um fabricante vende câmeras na União Europeia e descobre, em dezembro de 2026, que uma falha delas está sendo explorada. O que o Cyber Resilience Act exige?',
        options: [
          'Publicar a correção em 24 horas ou retirar as câmeras do mercado.',
          'Esperar até dezembro de 2027, quando a lei começa a ter efeito.',
          'Avisar apenas os clientes, já que as autoridades só tratam de incidentes.',
          'Enviar um alerta às autoridades em 24 horas e detalhar em 72 horas.',
        ],
        correctIndex: 3,
        explanation: 'A obrigação de comunicar falhas ativamente exploradas vale desde 11 de setembro de 2026. As outras obrigações principais começam em dezembro de 2027. O prazo de 24 horas é para o alerta, e não para o conserto.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-40r4: planejamento da gestão de correções', url: 'https://csrc.nist.gov/pubs/sp/800/40/r4/final' },
      { title: 'NetScaler: orientação sobre a CVE-2023-4966', url: 'https://www.netscaler.com/blog/news/cve-2023-4966-critical-security-update-now-available-for-netscaler-adc-and-netscaler-gateway/' },
      { title: 'CISA: exploração do SharePoint (ToolShell)', url: 'https://www.cisa.gov/news-events/alerts/2025/07/20/update-microsoft-releases-guidance-exploitation-sharepoint-vulnerabilities' },
      { title: 'CISA: guia de implementação da BOD 26-04', url: 'https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk' },
      { title: 'Comissão Europeia: notificações do Cyber Resilience Act', url: 'https://digital-strategy.ec.europa.eu/en/policies/cra-reporting' },
    ],
  },
];

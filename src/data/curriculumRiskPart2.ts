import { Lesson } from '../types/course';
import { paymentThreatModelLab, trustBoundaryLab } from './riskLabs';

export const riskLessonsPart2: Lesson[] = [
  {
    id: 'l-17-03',
    title: 'Modelagem de Ameaças: Desenhar, Cruzar, Priorizar',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Transformar um desenho simples em uma lista curta de ameaças com dono, usando fluxos, fronteiras de confiança e STRIDE.',
    objectives: [
      'Desenhar um diagrama de fluxo de dados que outra pessoa consiga ler',
      'Marcar fronteiras de confiança e dizer que controle cada travessia pede',
      'Reduzir dezenas de ameaças a poucas prioridades justificadas',
    ],
    sections: [
      {
        heading: 'A empresa de refrigeração',
        body: [
          'Fim de 2013. Criminosos copiam cerca de 40 milhões de cartões das lojas da Target. O primeiro acesso não veio de um caixa nem do site. Veio da credencial de um **fornecedor de refrigeração**.',
          'O fornecedor usava um sistema externo para cobranças e contratos. Era a parte mais afastada da rede. De algum modo, os invasores foram dali até os caixas.',
          'Um desenho de uma página, com o fornecedor de um lado e os caixas do outro, traria a pergunta: o que existe entre os dois?',
        ],
      },
      {
        heading: 'Quatro perguntas, uma folha',
        body: [
          'A modelagem de ameaças responde a quatro perguntas: em que estamos trabalhando, o que pode dar errado, o que vamos fazer e se fizemos um bom trabalho. A aula 01.2 apresentou as letras do STRIDE. Aqui você vai usá-las sobre um desenho e chegar a uma decisão.',
          'Reserve noventa minutos e chame quem escreve o código, quem opera e quem conhece o negócio. O Manifesto da Modelagem de Ameaças alerta contra o "herói": a pessoa que faz tudo sozinha. Quem opera o sistema sabe da tarefa noturna que não está em documento nenhum.',
        ],
      },
      {
        heading: 'O desenho: cinco símbolos',
        body: [
          'O **diagrama de fluxo de dados**, ou DFD, mostra por onde a informação anda. Ele não mostra classes nem a ordem do código. Papel e caneta servem. O OWASP Threat Dragon é uma ferramenta gratuita para quando o desenho precisar ser guardado e revisto.',
        ],
        table: {
          headers: ['Elemento', 'Símbolo comum', 'Exemplo na clínica'],
          rows: [
            ['Entidade externa', 'Retângulo', 'Paciente, laboratório parceiro'],
            ['Processo', 'Círculo', 'Site, serviço de agenda'],
            ['Depósito de dados', 'Duas linhas paralelas', 'Banco de prontuários, fila, arquivo de log'],
            ['Fluxo de dados', 'Seta com nome', '"Resultado do exame"'],
            ['Fronteira de confiança', 'Linha tracejada', 'Entre a internet e o site'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Dê nome ao dado, e não ao protocolo',
          text: 'Uma seta chamada "HTTPS" não gera perguntas. Uma seta chamada "resultado do exame com CPF" gera várias: quem pode ler, quem pode trocar, quem confere a origem.',
        },
      },
      {
        heading: 'Onde passa a fronteira',
        body: [
          'Uma **fronteira de confiança** existe onde muda quem controla, ou quanto se confia. O teste tem três perguntas: outra pessoa ou empresa administra o lado de lá? O nível de privilégio muda? Quem envia poderia mentir, com vantagem?',
          'Um "sim" basta. Por isso, fronteira e firewall são coisas diferentes. Dois serviços na mesma rede podem ter uma fronteira entre si, se um deles roda código de clientes. E dois servidores em prédios diferentes podem não ter, se fazem parte do mesmo serviço, com o mesmo dono e o mesmo acesso.',
          'As fronteiras esquecidas costumam ser as de **dentro para dentro**: o painel do suporte que lê a base inteira, a tarefa agendada com senha de administrador, o relatório que vai por e-mail.',
        ],
        diagram: {
          title: 'um resultado de exame entra na clínica',
          actors: ['Laboratório', 'Serviço de exames', 'Banco', 'Site', 'Paciente'],
          steps: [
            { from: 0, to: 1, label: 'Resultado: fronteira de empresa', tone: 'attack' },
            { from: 1, to: 1, label: 'Confere assinatura e formato', tone: 'defense' },
            { from: 1, to: 2, label: 'Grava: fronteira de privilégio' },
            { from: 4, to: 3, label: 'Pede o exame 802: internet', tone: 'attack' },
            { from: 3, to: 3, label: 'O exame é deste paciente?', tone: 'defense' },
            { from: 3, to: 2, label: 'Lê só o registro pedido' },
            { from: 3, to: 4, label: 'Entrega o resultado' },
          ],
          caption: 'Cada travessia pede um controle do lado que recebe. Quem envia não pode ser responsável por provar que é confiável.',
        },
      },
      {
        heading: 'STRIDE por elemento',
        body: [
          'Aplicar as seis letras a tudo gera uma lista enorme e cansada. Um atalho conhecido é olhar só o que costuma fazer sentido para cada símbolo. É um ponto de partida: se uma ameaça fora da tabela parecer real, anote-a.',
        ],
        table: {
          headers: ['Elemento', 'Letras que mais rendem', 'Pergunta de partida'],
          rows: [
            ['Entidade externa', 'S, R', 'E se não for quem diz? E se negar depois?'],
            ['Processo', 'As seis', 'O que ele pode fazer que não deveria?'],
            ['Depósito', 'T, I, D (e R, se for log)', 'Quem altera, quem lê, quem enche?'],
            ['Fluxo', 'T, I, D', 'E se alguém ler, trocar ou interromper no caminho?'],
          ],
        },
      },
      {
        heading: 'Escrever a ameaça para alguém consertar',
        body: [
          '"Spoofing no serviço de exames" não ajuda ninguém. Use a frase de risco da primeira aula, em tamanho menor: "Alguém que conhece o endereço envia um resultado falso em nome do laboratório, e o médico decide com base nele".',
          'Dela saem a correção (exigir assinatura), o teste (mandar um resultado sem assinatura e esperar a recusa) e o dono (quem cuida do serviço). Uma ameaça sem teste possível está vaga demais. Reescreva.',
          'Para cada uma, há quatro respostas: reduzir, eliminar, transferir ou aceitar. **Eliminar** é a mais esquecida e a mais barata. O campo de CPF que ninguém usa pode sair do formulário, e com ele vão embora todas as ameaças ao campo.',
        ],
      },
      {
        heading: 'Priorizar sem pontuar até cansar',
        body: [
          'Uma sessão boa termina com vinte ou trinta ameaças. Ninguém vai tratar trinta. Passe cada uma por três filtros, nesta ordem:',
        ],
        bullets: [
          '**A perda passa do limite?** Compare com o apetite definido pela direção. Se o pior caso é um incômodo, vai para o fim da fila.',
          '**Quantos obstáculos existem hoje?** Conte só os que já foram testados. Uma perda grande com zero obstáculos está no topo.',
          '**Quantas ameaças a mesma correção resolve?** Assinar os avisos do laboratório resolve falsificação e adulteração. Entre dois empates, vence a correção que resolve mais.',
        ],
        callout: {
          type: 'info',
          title: 'Defenda também o que ficou de fora',
          text: 'Uma lista de cinco prioridades é convincente quando você explica a sexta. "Não tratamos a queda do site agora porque a clínica atende por telefone por um dia" mostra que houve escolha, e não esquecimento.',
        },
      },
      {
        heading: 'Um ensaio curto, do início ao fim',
        body: [
          'A clínica vai lançar o envio de exames pelo site. A equipe desenha cinco elementos e marca três fronteiras. Em quarenta minutos, surgem dezoito ameaças. Seis são repetidas. Quatro somem quando alguém percebe que o CPF não precisa ir no nome do arquivo.',
          'Sobram oito. Três passam do limite de perda: resultado falso, paciente vendo exame alheio e funcionário baixando a base inteira. As duas primeiras não têm obstáculo nenhum e entram antes do lançamento. A terceira ganha registro e alerta nesta versão, e restrição na próxima. As outras cinco ficam anotadas, com o motivo da espera.',
          'O resultado cabe em uma página. É ela que será aberta daqui a seis meses, quando alguém pedir para "só acrescentar" um aplicativo.',
        ],
      },
      {
        heading: 'Quando refazer',
        body: [
          'O modelo envelhece junto com o sistema. Volte a ele quando surgir uma seta nova que cruza uma fronteira, quando um dado sensível mudar de lugar, quando um fornecedor entrar ou depois de um incidente. Uma pergunta na revisão de código resolve boa parte: "esta mudança cria um fluxo ou uma fronteira?".',
          'E responda à quarta pergunta, a que todos pulam: **fizemos um bom trabalho?** Compare o desenho com o tráfego real. Se o firewall mostra uma conexão que não está no papel, o modelo está errado, ou a conexão está.',
        ],
      },
    ],
    workedExample: {
      title: 'um DFD que aponta o que falta',
      intro: 'Um desenho também pode ser uma lista em Python, guardada junto do código. Este programa encontra os fluxos que cruzam fronteiras e mostra que controles faltam. O sistema é a clínica fictícia.',
      steps: [
        {
          text: 'Descreva a zona de cada elemento e os fluxos, com os controles que **já existem e foram testados**.',
          code: `ZONA = {"paciente": "internet", "site": "aplicação", "exames": "aplicação",
        "banco": "dados", "laboratório": "parceiro", "recepção": "escritório"}

FLUXOS = [  # origem, destino, dado, controles testados
    ("paciente",    "site",   "login e pedido",    {"tls", "autenticação", "validação"}),
    ("site",        "exames", "pedido de exame",   {"tls"}),
    ("exames",      "banco",  "resultado",         {"tls", "autenticação", "validação"}),
    ("laboratório", "exames", "resultado",         {"tls"}),
    ("recepção",    "banco",  "consulta manual",   {"autenticação"}),
]`,
        },
        {
          text: 'Diga o que toda travessia exige e que ameaça aparece quando o controle falta.',
          code: `FALTA = {"tls": "leitura e troca no caminho (I, T)",
         "autenticação": "origem falsa (S)",
         "validação": "conteúdo adulterado (T)",
         "registro": "ninguém prova o que houve (R)"}`,
        },
        {
          text: 'Percorra os fluxos e ordene pelo número de lacunas.',
          code: `achados = []
for origem, destino, dado, tem in FLUXOS:
    if ZONA[origem] != ZONA[destino]:
        achados.append((sorted(FALTA.keys() - tem), f"{origem} -> {destino}: {dado}"))

for lacunas, fluxo in sorted(achados, key=lambda a: -len(a[0])):
    print(fluxo)
    for c in lacunas:
        print(f"   sem {c}: {FALTA[c]}")`,
        },
        {
          text: 'A saída põe no topo os dois fluxos que ninguém costuma discutir.',
          code: `# laboratório -> exames: resultado
#    sem autenticação: origem falsa (S)
#    sem registro: ninguém prova o que houve (R)
#    sem validação: conteúdo adulterado (T)
# recepção -> banco: consulta manual
#    sem registro: ninguém prova o que houve (R)
#    sem tls: leitura e troca no caminho (I, T)
#    sem validação: conteúdo adulterado (T)
# paciente -> site: login e pedido
#    sem registro: ninguém prova o que houve (R)
# exames -> banco: resultado
#    sem registro: ninguém prova o que houve (R)`,
        },
        { text: 'O fluxo do site para o serviço de exames não aparece, porque os dois estão na mesma zona. Discorde do programa se for o caso: se o site for invadido, você quer que ele peça qualquer exame? Mude a zona e rode de novo.' },
      ],
      conclusion: 'A contagem de lacunas é um começo, e não a prioridade final. O programa não sabe que um resultado falso pode machucar alguém. Ele garante que nenhum fluxo seja esquecido, e as pessoas decidem o que importa.',
    },
    commonErrors: [
      {
        error: 'Desenhar o sistema como deveria ser',
        consequence: 'As ameaças reais moram na integração improvisada que ficou fora do papel.',
        detection: 'Compare as setas com as conexões vistas no firewall ou nos logs de uma semana. Cada conexão sem seta é uma pergunta.',
      },
      {
        error: 'Uma única caixa chamada "sistema interno"',
        consequence: 'As fronteiras de dentro somem, e com elas o caminho do fornecedor até os dados mais valiosos.',
        detection: 'Aponte para a caixa e pergunte se tudo ali tem o mesmo dono, o mesmo acesso e o mesmo dado. Se não, divida.',
      },
      {
        error: 'Terminar com uma lista sem donos',
        consequence: 'O documento é elogiado e arquivado. Nada muda no produto.',
        detection: 'Trinta dias depois, escolha três ameaças e procure a tarefa, o responsável e o teste de cada uma.',
      },
    ],
    browserLab: trustBoundaryLab,
    realWorldCase: {
      title: 'Target: do fornecedor ao caixa',
      year: '2013',
      target: 'Rede de lojas Target, nos Estados Unidos',
      cveOrRef: 'Audiência 113-531 do Senado dos EUA, com relatório da equipe técnica',
      impact: 'Dados de cerca de 40 milhões de cartões e informações pessoais de até 70 milhões de clientes foram roubados. Os dois grupos se sobrepõem em pelo menos 12 milhões.',
      attackVector: 'A empresa disse que os invasores começaram com a credencial de um fornecedor na parte mais externa da rede. O relatório, baseado em fontes públicas, aponta isolamento insuficiente e alertas de segurança que ficaram sem resposta. O executivo ouvido afirmou que havia segmentação e que ainda não sabia como eles chegaram aos caixas.',
      lesson: 'Modele o acesso de cada fornecedor como uma travessia de fronteira e pergunte o que ele alcança depois de entrar. Uma auditoria aprovada dois meses antes não respondeu a essa pergunta.',
    },
    quickCheck: {
      question: 'Dois serviços da mesma equipe rodam na mesma rede. Um deles executa scripts enviados por clientes. Existe fronteira de confiança entre eles?',
      options: [
        'Não, porque os dois pertencem à mesma equipe e à mesma rede interna.',
        'Não, porque uma fronteira só existe onde há um firewall instalado.',
        'Sim, porque um deles roda código que alguém de fora controla.',
        'Sim, porque sempre há fronteira entre dois serviços diferentes.',
      ],
      correctIndex: 2,
      explanation: 'A fronteira aparece onde a confiança muda. O serviço de scripts pode agir em favor de um cliente mal-intencionado. O firewall é um controle possível, e serviços diferentes com o mesmo grau de confiança podem ficar do mesmo lado.',
    },
    extraChecks: [
      {
        question: 'Qual destas ameaças está escrita de um jeito que a equipe consegue tratar?',
        options: [
          'Um paciente troca o número do exame na URL e lê o resultado de outra pessoa.',
          'O serviço de exames está sujeito a spoofing, tampering e elevação de privilégio.',
          'O site pode sofrer ataques de hackers que tentem acessar dados sem autorização.',
          'A segurança do módulo de exames precisa ser reforçada antes do lançamento.',
        ],
        correctIndex: 0,
        explanation: 'Ela tem autor, caminho e perda, e o teste sai pronto: pedir um exame alheio e esperar a recusa. As demais citam categorias ou intenções, sem dizer o que verificar.',
      },
      {
        question: 'A sessão gerou 28 ameaças, e há tempo para tratar cinco. Qual critério usar primeiro?',
        options: [
          'As que a equipe sabe corrigir mais depressa, para mostrar resultado.',
          'As que aparecem mais vezes na lista, independentemente da perda.',
          'As que receberam mais votos de quem participou da reunião.',
          'As que passam do limite de perda e hoje não têm obstáculo testado.',
        ],
        correctIndex: 3,
        explanation: 'Perda alta com caminho livre vem antes. Rapidez, repetição e votos podem ajudar em um empate, mas sozinhos levam a equipe a tratar o que é fácil ou familiar.',
      },
      {
        question: 'O formulário pede o CPF, que nenhum processo usa. Há seis ameaças ligadas a esse campo. Qual é a melhor resposta?',
        options: [
          'Cifrar o campo no banco e limitar quem consegue consultá-lo.',
          'Retirar o campo do formulário e apagar o que já foi coletado.',
          'Aceitar o risco, já que o CPF circula em muitos vazamentos.',
          'Transferir o risco, com um seguro contra vazamento de dados.',
        ],
        correctIndex: 1,
        explanation: 'Eliminar o dado elimina as seis ameaças de uma vez. Cifrar custa mais e deixa parte delas. Um dado sem uso não justifica risco aceito nem apólice.',
      },
      {
        question: 'O firewall mostra o banco de dados enviando arquivos a um servidor de relatórios que não está no diagrama. O que fazer?',
        options: [
          'Bloquear a conexão na hora, porque o diagrama aprovado é a referência.',
          'Ignorar, porque as duas máquinas estão dentro da rede da empresa.',
          'Descobrir o dono e o dado, e então incluir o fluxo ou desligá-lo.',
          'Refazer do zero a modelagem, já que o documento perdeu a validade.',
        ],
        correctIndex: 2,
        explanation: 'A diferença entre papel e realidade é um achado. Pode ser um relatório legítimo ou um vazamento. Bloquear às cegas pode parar um processo, e um fluxo novo pede uma atualização, sem recomeçar tudo.',
      },
    ],
    sources: [
      { title: 'Manifesto da Modelagem de Ameaças', url: 'https://www.threatmodelingmanifesto.org/' },
      { title: 'OWASP: guia rápido de modelagem de ameaças', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html' },
      { title: 'OWASP Threat Dragon', url: 'https://owasp.org/www-project-threat-dragon/' },
      { title: 'Microsoft: categorias do STRIDE', url: 'https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats' },
      { title: 'Senado dos EUA: audiência e relatório sobre a Target', url: 'https://www.govinfo.gov/content/pkg/CHRG-113shrg92594/html/CHRG-113shrg92594.htm' },
    ],
  },
  {
    id: 'l-17-04',
    title: 'ATT&CK e D3FEND: Mapas para Escolher Onde Defender',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Descrever um ataque como um caminho, achar as etapas em que ele pode ser interrompido e evitar a armadilha de pintar a matriz inteira.',
    objectives: [
      'Traduzir o relato de um incidente em táticas e técnicas do ATT&CK',
      'Usar o D3FEND para listar defesas e questionar se elas servem ao caso',
      'Escolher poucos controles que interrompam vários caminhos de ataque',
    ],
    sections: [
      {
        heading: 'Meio segundo a mais',
        body: [
          'Março de 2024. O engenheiro Andres Freund nota algo pequeno: conexões **SSH** gastam processador demais. Uma tentativa de login que levava 0,3 segundo passa a levar 0,8.',
          'Ele investiga por conta própria. O atraso vem da `liblzma`, uma biblioteca de compactação do pacote **XZ Utils**. Dentro dela, há uma porta dos fundos, colocada pelo próprio mantenedor.',
          'O código tinha chegado a versões de teste de grandes distribuições Linux. Em 29 de março, o alerta se torna público. Faltou pouco para chegar aos servidores do mundo todo.',
        ],
      },
      {
        heading: 'Por que ter um mapa',
        body: [
          'O módulo 01 citou esse caso e apresentou o MITRE ATT&CK. Agora vamos usá-lo como ferramenta. Um relato de incidente é uma história, e histórias são difíceis de comparar. O **ATT&CK** oferece um vocabulário: a **tática** é o objetivo de uma etapa, e a **técnica** é o modo de alcançá-lo.',
          'Com o mesmo vocabulário, você compara dois ataques, pergunta a um fornecedor o que ele detecta e descobre que três incidentes diferentes passaram pela mesma etapa. É ali que uma defesa rende mais.',
        ],
      },
      {
        heading: 'Cadeia, matriz e grafo',
        body: [
          'Há três mapas conhecidos, cada um bom para uma pergunta.',
        ],
        table: {
          headers: ['Mapa', 'O que mostra', 'Bom para', 'Limite'],
          rows: [
            ['Cyber Kill Chain', 'Sete etapas em ordem, do reconhecimento ao objetivo', 'Explicar a ideia de interromper cedo', 'Ataques reais pulam e repetem etapas'],
            ['ATT&CK', 'Táticas e técnicas observadas em ataques reais', 'Descrever, comparar, planejar detecção', 'Só contém o que já foi observado e publicado'],
            ['D3FEND', 'Técnicas de defesa ligadas às de ataque', 'Listar opções de controle', 'A ligação indica relação, e não eficácia no seu caso'],
          ],
        },
        callout: {
          type: 'info',
          title: 'O mapa muda',
          text: 'Em abril de 2026, a versão 19 do ATT&CK dividiu a tática "Defense Evasion" em duas: **Stealth**, para se esconder, e **Defense Impairment**, para sabotar as defesas. A versão atual é a 20, com 15 táticas na matriz corporativa. Anote sempre a versão usada. Relatórios antigos citam nomes que já não existem.',
        },
      },
      {
        heading: 'O caso XZ, etapa por etapa',
        body: [
          'A linha do tempo montada por Russ Cox começa em outubro de 2021. Alguém que se apresenta como "Jia Tan" envia uma correção inofensiva. Outras vêm depois, boas de verdade. Em 2022, contas sem histórico reclamam da demora e pressionam o mantenedor, que cuidava do projeto sem receber e já admitia ter pouca capacidade, a dividir a tarefa.',
          'No fim de 2022, Jia Tan já grava direto no repositório. Em março de 2023, publica a primeira versão. Em fevereiro de 2024, a 5.6.0 sai com a porta dos fundos.',
        ],
        diagram: {
          title: 'dois anos de confiança, um pacote',
          actors: ['Contas falsas', 'Mantenedor', 'Jia Tan', 'Pacote 5.6.0', 'Distribuições'],
          steps: [
            { from: 2, to: 1, label: 'Correções úteis, por meses' },
            { from: 0, to: 1, label: 'Pressão por mais gente', tone: 'attack' },
            { from: 1, to: 2, label: 'Acesso ao repositório' },
            { from: 2, to: 3, label: 'Código escondido em "testes"', tone: 'attack' },
            { from: 2, to: 3, label: 'Script extra só no pacote', tone: 'attack' },
            { from: 2, to: 4, label: 'Pede a atualização', tone: 'attack' },
            { from: 4, to: 4, label: 'Lentidão notada e investigada', tone: 'defense' },
          ],
          caption: 'Parte do código malicioso estava no repositório, disfarçada de arquivo de teste. O script que a ativava existia só no pacote publicado.',
        },
      },
      {
        heading: 'Traduzir o relato para o mapa',
        body: [
          'O mapeamento abaixo é nosso, para estudo. Faça sempre nesta ordem: escreva o fato, pergunte qual era o objetivo e só então procure a técnica. Quem começa pela matriz acaba forçando o fato a caber.',
        ],
        table: {
          headers: ['Fato', 'Tática', 'Técnica'],
          rows: [
            ['Personagem com histórico construído aos poucos', 'Resource Development', 'T1585, criar contas'],
            ['Versão oficial publicada com código malicioso', 'Initial Access', 'T1195.002, comprometer a cadeia de software'],
            ['Código escondido em arquivos de teste', 'Stealth', 'T1027, arquivos ofuscados'],
            ['Erro sutil que desligava a checagem de um isolamento do Linux', 'Defense Impairment', 'Anote a tática e o fato, mesmo sem técnica exata'],
          ],
        },
      },
      {
        heading: 'D3FEND: sugestões que precisam de juízo',
        body: [
          'O **D3FEND**, também do MITRE e financiado pela agência americana NSA, organiza defesas em sete táticas: modelar, fortalecer, detectar, isolar, enganar, expulsar e restaurar. Você informa uma técnica do ATT&CK e recebe as defesas relacionadas.',
          'Para a T1195.002, a versão 1.6 sugere, entre outras, **inventário de software**, **atualização de software** e **restauração de software**. Agora pense no XZ. O inventário responde "temos a 5.6.0 em algum lugar?" em minutos. A restauração descreve o que se fez: voltar à versão anterior. Mas a atualização foi justamente **o que trouxe** a porta dos fundos.',
          'O mapa não errou. Atualizar resolve muitos casos de cadeia de software. Ele só não conhece o seu cenário. Use a lista para não esquecer opções e depois teste cada uma contra a história.',
        ],
      },
      {
        heading: 'O que teria mudado o final',
        body: [
          'Nenhuma ferramenta isolada pegaria um mantenedor paciente. Mas várias etapas poderiam custar mais caro a ele.',
        ],
        bullets: [
          '**Construir a partir do repositório**, e não do pacote pronto: o script extra nunca entraria. O Arch Linux mudou para isso no dia 28 de março.',
          '**Comparar o pacote com o repositório** e pedir explicação para cada arquivo a mais. Há diferenças legítimas, e por isso alguém precisa olhar.',
          '**Reduzir dependências**: o SSH original nem usa a `liblzma`. Ela vinha de carona em uma adaptação feita por algumas distribuições.',
          '**Adotar versões com atraso** em servidores, exceto correções urgentes. As versões de teste foram onde o problema apareceu.',
          '**Investigar o estranho**: um aviso de memória e meio segundo a mais. Dê tempo às pessoas para puxar esse fio.',
          '**Cuidar de quem mantém** o que você usa. Um voluntário sozinho é um risco de concentração.',
        ],
      },
      {
        heading: 'A armadilha da matriz verde',
        body: [
          'É tentador pintar a matriz: verde para cada técnica com algum alerta. A meta vira "cobrir 80%". O problema é que uma técnica tem dezenas de variações, e um alerta para uma delas pinta a casa inteira.',
          'Prefira começar por três ou quatro **caminhos** plausíveis para a sua empresa, tirados do modelo de ameaças. Para cada etapa, escreva um de quatro estados: impede, detecta, só registra ou nada. E marque a data do último teste. Dez etapas testadas valem mais do que duzentas casas pintadas.',
        ],
      },
      {
        heading: 'Juntar tudo em uma decisão',
        body: [
          'As quatro aulas formam uma sequência. O **desenho** mostra os fluxos e as fronteiras. As **ameaças** viram frases. O **ATT&CK** ajuda a detalhar o caminho, e o **D3FEND**, a listar defesas. O **risco** decide o que vem primeiro e o que é aceito. O **Zero Trust** orienta como cada acesso será verificado.',
          'No laboratório, você fará isso para um aplicativo de pagamentos e precisará defender cinco prioridades. Procure a opção que muda o caminho do ataque, e desconfie da que apenas soa segura.',
        ],
      },
    ],
    workedExample: {
      title: 'o menor conjunto que corta todos os caminhos',
      intro: 'Três caminhos de ataque, seis controles com custo em semanas de trabalho. Qual combinação barata atrapalha todos? O programa testa todas. As ligações entre controle e técnica são simplificadas para o exercício.',
      steps: [
        {
          text: 'Descreva os caminhos com técnicas do ATT&CK: relação de confiança (T1199), acesso remoto externo (T1133), contas válidas (T1078), serviços remotos (T1021), cifra de dados (T1486) e saída pelo canal de comando (T1041).',
          code: `from itertools import combinations

CAMINHOS = {
    "fornecedor invadido": ["T1199", "T1078", "T1021", "T1486"],
    "acesso remoto sem MFA": ["T1133", "T1078", "T1021", "T1486"],
    "biblioteca adulterada": ["T1195.002", "T1021", "T1041"],
}
CONTROLES = {  # semanas de trabalho, técnicas que dificulta ou revela
    "MFA resistente a phishing":   (3, {"T1133", "T1078"}),
    "rede dividida em zonas":      (6, {"T1021"}),
    "saída bloqueada":             (2, {"T1041"}),
    "acesso limitado do parceiro": (2, {"T1199"}),
    "inventário de componentes":   (4, {"T1195.002"}),
    "alerta de cifra em massa":    (3, {"T1486"}),
}`,
        },
        {
          text: 'Conte quantas etapas de cada caminho a escolha atinge e procure a combinação mais barata que alcance um mínimo.',
          code: `def etapas(escolha, caminho):
    cobertas = set().union(*(CONTROLES[c][1] for c in escolha))
    return sum(t in cobertas for t in caminho)

def melhor(minimo):
    opcoes = [e for n in range(1, len(CONTROLES) + 1) for e in combinations(CONTROLES, n)
              if all(etapas(e, c) >= minimo for c in CAMINHOS.values())]
    return min(opcoes, key=lambda e: sum(CONTROLES[c][0] for c in e))`,
        },
        {
          text: 'Peça uma etapa por caminho e, depois, duas. Duas dão margem para um controle falhar.',
          code: `for minimo in (1, 2):
    e = melhor(minimo)
    print(f"{minimo} por caminho, {sum(CONTROLES[c][0] for c in e)} semanas: {', '.join(e)}")
# 1 por caminho, 5 semanas: MFA resistente a phishing, saída bloqueada
# 2 por caminho, 11 semanas: MFA resistente a phishing, rede dividida em zonas, saída bloqueada`,
        },
        { text: 'A divisão da rede é o controle mais caro e só entra na segunda rodada, porque atinge a etapa comum aos três caminhos. O alerta de cifra em massa ficou de fora: ele age no fim, quando o dano já começou.' },
      ],
      conclusion: 'O resultado muda se um custo mudar ou se um caminho entrar. Isso é bom: a discussão sai do gosto pessoal e vai para as premissas. Antes de aprovar, pergunte qual desses controles já foi testado contra a técnica que promete atingir.',
    },
    commonErrors: [
      {
        error: 'Tratar a matriz como lista de tarefas',
        consequence: 'A equipe espalha esforço por centenas de técnicas e continua sem cobrir o caminho mais provável até os dados.',
        detection: 'Escolha um caminho completo do seu modelo de ameaças e siga etapa por etapa. Conte quantas têm um controle testado este ano.',
      },
      {
        error: 'Marcar como coberta uma técnica que só tem log',
        consequence: 'O registro existe, ninguém olha, e a diretoria acredita que haveria um alerta.',
        detection: 'Execute um teste autorizado e inofensivo da técnica. Meça em quanto tempo uma pessoa é avisada.',
      },
      {
        error: 'Confiar no pacote porque veio do projeto oficial',
        consequence: 'No XZ, o canal era o oficial, e quem publicava era o mantenedor. O conteúdo era malicioso.',
        detection: 'Para uma dependência crítica, compare a lista de arquivos do pacote com a do repositório na mesma versão e investigue as diferenças.',
      },
    ],
    browserLab: paymentThreatModelLab,
    realWorldCase: {
      title: 'XZ Utils: a porta dos fundos do mantenedor',
      year: '2021 a 2024',
      target: 'Distribuições Linux que ligam o serviço SSH à liblzma',
      cveOrRef: 'CVE-2024-3094',
      impact: 'As versões 5.6.0 e 5.6.1 permitiriam ao atacante executar comandos em servidores sem fazer login. Chegaram sobretudo a versões de teste, como Debian instável e Fedora 40 beta, e foram retiradas depois do alerta.',
      attackVector: 'Uma identidade falsa contribuiu por mais de dois anos, ganhou o papel de mantenedora com ajuda de contas que pressionavam o responsável e publicou pacotes com um script ausente do repositório. Em seguida, pediu às distribuições que atualizassem.',
      lesson: 'O ataque mirou uma pessoa antes do código. Ele foi descoberto por alguém que não aceitou uma lentidão sem explicação. Defesas em várias etapas, inventário e tempo para investigar fazem diferença quando a confiança é o alvo.',
    },
    quickCheck: {
      question: 'Um relatório de 2023 cita a tática "Defense Evasion", e sua equipe não a encontra no site do ATT&CK. O que explica isso?',
      options: [
        'O relatório inventou um nome, e o mapeamento inteiro deve ser descartado.',
        'A tática foi dividida em duas em 2026; confira a versão usada no relatório.',
        'A tática foi movida para o D3FEND, que reúne tudo o que envolve defesa.',
        'O nome só existe na matriz de celulares, que fica em outra página do site.',
      ],
      correctIndex: 1,
      explanation: 'A versão 19 separou esconder-se de sabotar defesas. O mapeamento antigo continua útil, desde que lido com a versão certa. O D3FEND cataloga defesas, e não objetivos do atacante.',
    },
    extraChecks: [
      {
        question: 'Qual medida teria impedido que o script de ativação do XZ entrasse em uma distribuição?',
        options: [
          'Conferir a assinatura digital do pacote publicado pelo projeto.',
          'Atualizar a biblioteca assim que cada versão nova fosse lançada.',
          'Exigir uma senha mais longa dos usuários do serviço de SSH.',
          'Gerar o pacote a partir do repositório, sem o arquivo publicado.',
        ],
        correctIndex: 3,
        explanation: 'O script existia só no pacote. Quem publicava era o próprio mantenedor, e uma assinatura dele passaria na conferência. Atualizar depressa traria o problema, e a porta dos fundos dispensava a senha.',
      },
      {
        question: 'O D3FEND lista "atualização de software" para uma técnica do seu cenário. Como usar essa informação?',
        options: [
          'Como uma opção a testar contra a história do ataque que preocupa você.',
          'Como prova de que atualizar basta para bloquear a técnica citada.',
          'Como exigência a cumprir, já que o catálogo é publicado pelo MITRE.',
          'Como um erro do catálogo, porque atualizações também trazem riscos.',
        ],
        correctIndex: 0,
        explanation: 'A ligação mostra que existe relação, e o contexto decide. No XZ, a atualização trouxe o problema; em muitos outros casos, ela é a cura. O catálogo não define obrigação nem garante resultado.',
      },
      {
        question: 'Um fornecedor afirma que o produto "cobre 90% do ATT&CK". Qual pergunta ajuda mais?',
        options: [
          'Quando o produto vai chegar a 100% das técnicas da matriz atual?',
          'Quantos clientes do mesmo setor já compraram esta versão do produto?',
          'Neste caminho de quatro etapas, o que ele impede e o que só registra?',
          'O produto também cobre a matriz de celulares e a de sistemas industriais?',
        ],
        correctIndex: 2,
        explanation: 'O percentual conta casas pintadas, e uma variação detectada pinta a casa toda. Um caminho concreto mostra o que acontece em cada etapa. Ampliar matrizes ou somar clientes não responde a isso.',
      },
      {
        question: 'Três caminhos de ataque diferentes passam por "serviços remotos" para se espalhar. O que isso sugere?',
        options: [
          'Que os três ataques foram feitos pelo mesmo grupo de invasores.',
          'Que um controle nessa etapa atrapalha os três ao mesmo tempo.',
          'Que as demais etapas podem ser ignoradas daqui para a frente.',
          'Que os serviços remotos devem ser desligados em toda a empresa.',
        ],
        correctIndex: 1,
        explanation: 'A etapa comum é onde uma defesa rende mais. Técnicas são compartilhadas por muitos grupos e não provam autoria. Uma etapa só ainda pode falhar, e desligar tudo impediria a administração.',
      },
    ],
    sources: [
      { title: 'Andres Freund: o alerta na lista oss-security', url: 'https://www.openwall.com/lists/oss-security/2024/03/29/4' },
      { title: 'Russ Cox: linha do tempo do ataque ao XZ', url: 'https://research.swtch.com/xz-timeline' },
      { title: 'MITRE ATT&CK: táticas da matriz corporativa', url: 'https://attack.mitre.org/tactics/enterprise/' },
      { title: 'MITRE D3FEND', url: 'https://d3fend.mitre.org/' },
      { title: 'Agência Brasil: prazos e limites do MED no Pix', url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/nova-regra-do-pix-amplia-prazo-para-contestar-golpe' },
    ],
  },
];

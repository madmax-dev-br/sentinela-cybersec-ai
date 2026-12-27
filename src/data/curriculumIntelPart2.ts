import { Lesson } from '../types/course';

export const intelLessonsPart2: Lesson[] = [
  {
    id: 'l-24-03',
    title: 'Indicadores e Comportamento: O Que Envelhece Rápido',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Receber um pacote de indicadores, descartar o que atrapalha, dar prazo ao que fica e usar o comportamento para pegar o que ainda não está em nenhuma lista.',
    objectives: [
      'Avaliar um indicador por precisão, fragilidade e contexto',
      'Ler um indicador em STIX 2.1 e explicar o papel do TAXII e do MISP',
      'Definir a validade de cada indicador e justificar os descartes',
    ],
    sections: [
      {
        heading: 'Três mil pistas, quase ninguém usando direito',
        body: [
          'Fevereiro de 2013. A Mandiant publica um relatório sobre o grupo que chama de APT1 e o liga a uma unidade do exército chinês. Junto, libera **mais de 3 mil indicadores**: domínios, hashes, certificados.',
          'Dias depois, o analista David Bianco observa como as empresas os aplicam e conclui que quase ninguém faz isso com eficácia. Todos os indicadores eram tratados como iguais.',
          'Do incômodo nasce a **Pirâmide da Dor**: uma forma de perguntar quanto custa ao adversário perder cada tipo de pista.',
        ],
      },
      {
        heading: 'O que é um indicador, e o que ele não é',
        body: [
          'Um **indicador de comprometimento**, ou IOC, é algo observável que sugere atividade maliciosa: um endereço, um domínio, o hash de um arquivo. Ele aponta para um lugar. Não conta a história nem prova a invasão sozinho.',
          'A RFC 9424, que trata do assunto, ajuda a avaliar cada um. **Precisão**: quando ele aparece, com que frequência é mesmo o ataque? **Fragilidade**: com que facilidade o adversário o troca? Um hash é muito preciso e muito frágil. Um comportamento é resistente, mas pode se confundir com a rotina.',
        ],
      },
      {
        heading: 'A pirâmide, degrau por degrau',
        body: [
          'A aula de detecção como código usou essa ideia para escolher o que uma regra deve procurar. Aqui, ela serve para decidir **quanto tempo e quanto esforço** cada pista merece.',
        ],
        table: {
          headers: ['Degrau', 'Custo para o adversário', 'Como usar'],
          rows: [
            ['Hash de arquivo', 'Quase nenhum: muda um byte', 'Busca no passado e bloqueio imediato'],
            ['Endereço IP', 'Baixo: aluga outro servidor', 'Bloqueio curto, com data para sair'],
            ['Domínio', 'Baixo a médio: registra outro', 'Bloqueio e busca nos logs de DNS'],
            ['Rastros na rede e na máquina', 'Médio: precisa mexer no programa', 'Regra de detecção com teste'],
            ['Ferramenta', 'Alto: comprar, criar ou aprender outra', 'Regra e caça periódica'],
            ['Comportamento (TTP)', 'Muito alto: mudar o jeito de trabalhar', 'Detecção duradoura e mudança de controle'],
          ],
        },
        callout: {
          type: 'info',
          title: 'A base também serve',
          text: 'Um hash visto hoje em três máquinas responde na hora "quem foi atingido?". O erro é esperar que ele ainda sirva no próximo semestre. Use os degraus de baixo para o incidente de agora e os de cima para o próximo.',
        },
      },
      {
        heading: 'Cinco motivos para jogar um indicador fora',
        body: [
          'Um pacote recebido costuma misturar contribuições de várias pessoas e a saída automática de máquinas de análise. Importar tudo gera alertas falsos, e a equipe aprende a ignorá-los.',
        ],
        bullets: [
          '**Vencido**: o servidor foi devolvido e hoje atende outra empresa.',
          '**Revogado**: a própria fonte voltou atrás. No STIX, isso aparece como `revoked`.',
          '**Compartilhado**: o endereço hospeda centenas de sites, ou a faixa inteira pertence a um provedor de nuvem.',
          '**Legítimo**: o programa malicioso consultou a hora, testou a internet ou usou uma ferramenta do sistema, e a máquina de análise anotou tudo.',
          '**Interno**: um endereço como `192.168.0.10` veio da rede de outra pessoa. Na sua, ele é outra coisa.',
        ],
        callout: {
          type: 'warning',
          title: 'O serviço é bom, o arquivo é ruim',
          text: 'Criminosos guardam arquivos em serviços conhecidos. Bloquear o domínio inteiro para a empresa. O endereço completo do arquivo costuma ser a pista útil.',
        },
      },
      {
        heading: 'STIX: uma frase que a máquina entende',
        body: [
          'Um relatório em PDF obriga alguém a copiar pistas à mão. O **STIX 2.1**, padrão da OASIS publicado em 2021, descreve as mesmas coisas em JSON: indicador, campanha, malware, técnica, e as **relações** entre eles. "Este indicador aponta para esta campanha" vira um objeto.',
          'Em cada indicador, leia primeiro estes campos. O laboratório mostra exemplos de todos.',
        ],
        table: {
          headers: ['Campo', 'O que diz', 'Pergunta que você faz'],
          rows: [
            ['`pattern`', 'O que procurar', 'É específico ou amplo demais?'],
            ['`valid_from`, `valid_until`', 'Período de validade. O fim é opcional', 'Sem fim, quem decide a data sou eu?'],
            ['`confidence`', 'De 0 a 100. A ausência significa não informado', 'Em que a fonte se baseou?'],
            ['`revoked`', 'A fonte retirou o objeto', 'Minha plataforma respeita isso?'],
            ['`sighting`', 'Objeto à parte: alguém viu o indicador, e quando', 'O último avistamento é recente?'],
          ],
        },
      },
      {
        heading: 'TAXII e MISP: quem carrega e quem organiza',
        body: [
          'O STIX é a carta. O **TAXII 2.1** é o correio: um protocolo sobre HTTPS para publicar e buscar coleções de objetos. O **MISP** é uma plataforma livre para guardar, relacionar e trocar essas informações, com formato próprio e exportação para STIX.',
          'O CERT.br incentiva o uso do MISP entre as equipes brasileiras e publica guias de instalação e conexão. Dois recursos dele interessam aqui: as **listas de aviso**, que marcam valores conhecidos por gerar falso positivo, e os **modelos de decaimento**, que reduzem a nota do indicador com o tempo.',
        ],
        diagram: {
          title: 'do aviso do setor ao alerta',
          actors: ['CSIRT do setor', 'Servidor TAXII', 'Sua plataforma', 'Analista', 'SIEM'],
          steps: [
            { from: 0, to: 1, label: 'Publica o pacote STIX' },
            { from: 2, to: 1, label: 'Busca o que é novo' },
            { from: 1, to: 2, label: '14 indicadores' },
            { from: 2, to: 3, label: 'Suspeitos de falso positivo' },
            { from: 3, to: 2, label: 'Mantém, descarta, dá prazo', tone: 'defense' },
            { from: 2, to: 4, label: 'Só os aprovados, com data', tone: 'defense' },
            { from: 4, to: 0, label: 'Avistamento confirmado' },
          ],
          caption: 'O filtro humano fica entre a chegada e a detecção. A volta do avistamento ajuda todos a saber o que continua ativo.',
        },
      },
      {
        heading: 'Validade: uma decisão, e não um palpite',
        body: [
          'Todo indicador em produção precisa de uma data para sair. Conte a partir do **último avistamento**, e não da data em que o arquivo chegou. Um relatório de hoje pode citar um servidor abandonado há um ano.',
          'Não existe um prazo universal. Comece com limites por tipo, curtos para endereços e longos para hashes, e ajuste com os seus dados. Se um indicador volta a ser visto, o prazo recomeça. Se a fonte deu um prazo menor, respeite.',
          'Ao vencer, ele sai do alerta e fica no arquivo. Uma busca no passado, durante um incidente, ainda pode precisar dele.',
        ],
      },
      {
        heading: 'Comportamento: a parte do relatório que quase ninguém copia',
        body: [
          'O anexo com domínios é fácil de importar. O parágrafo que descreve o ataque vale mais: "o script cria uma tarefa agendada que executa uma cópia dele, guardada no perfil do usuário". Isso continua verdade quando os domínios mudam.',
          'Leia o texto procurando **verbos**: quem inicia o quê, de qual pasta, falando com quem. Depois, separe o que é constante do que variou entre as vítimas. O nome da tarefa variou? Então ele não entra na regra.',
          'Por fim, ligue o comportamento ao ATT&CK, para falar a mesma língua de outras equipes. A versão 20 saiu em outubro de 2026. Anote a versão usada, porque técnicas mudam de nome e de lugar. A aula de ATT&CK e D3FEND mostra como passar da técnica à defesa.',
        ],
      },
      {
        heading: 'Testar antes de ligar',
        body: [
          'Antes de ativar, rode a lista contra os últimos dias de registros. Conte os acertos e, principalmente, os **falsos positivos**. Um indicador que aparece em todas as estações quase sempre é parte da rotina.',
          'Faça a mesma conta com a regra de comportamento. Se ela pegar o inventário da TI, não a descarte: acrescente a condição que separa os dois casos. Guarde o resultado junto da decisão. Daqui a três meses, alguém vai perguntar por que aquele domínio está bloqueado.',
        ],
      },
    ],
    workedExample: {
      title: 'a nota que cai com o tempo',
      intro: 'Vamos calcular a nota de um indicador com a fórmula polinomial usada pelo MISP. A nota começa em um valor base e chega a zero no fim da vida. Os parâmetros são exemplos para estudo, e não recomendações.',
      steps: [
        { text: 'Defina a vida de cada tipo e a velocidade de queda. Com velocidade maior que 1, a nota cai mais no começo. Com menor que 1, ela resiste e cai no fim.', code: `from datetime import date

HOJE = date(2026, 12, 20)
CORTE = 30
# tipo: (vida em dias, velocidade de queda)
MODELO = {"ip": (30, 2.0), "dominio": (90, 1.0), "hash": (365, 0.5)}

def nota(base, tipo, visto, hoje=HOJE):
    vida, queda = MODELO[tipo]
    t = (hoje - visto).days
    if t < 0:
        return base
    return max(0, base * (1 - (t / vida) ** (1 / queda)))` },
        { text: 'Aplique a cinco indicadores fictícios, com a data do último avistamento de cada um.', code: `lista = [
    ("203.0.113.8", "ip", 80, date(2026, 12, 18)),
    ("203.0.113.9", "ip", 80, date(2026, 11, 28)),
    ("nota-falsa.example", "dominio", 80, date(2026, 11, 28)),
    ("portal-velho.example", "dominio", 90, date(2026, 6, 1)),
    ("3f1c...a9", "hash", 90, date(2026, 11, 28)),
]
for valor, tipo, base, visto in lista:
    n = nota(base, tipo, visto)
    print(f"{valor:<22}{tipo:<9}{(HOJE - visto).days:>4} dias  nota {n:5.1f}  {'usar' if n >= CORTE else 'retirar'}")` },
        { text: 'Os dois itens vistos há 22 dias tiveram destinos diferentes: o domínio `nota-falsa.example` ficou com nota 60,4, e o endereço `203.0.113.9`, com a mesma nota inicial, caiu para 11,5 e sai da lista. O hash quase não perdeu valor (89,7). O domínio visto em junho já zerou.' },
        { text: 'Agora suponha que alguém viu o segundo endereço de novo ontem. O avistamento recomeça a contagem.', code: `print("visto de novo ontem:", round(nota(80, "ip", date(2026, 12, 19)), 1))` },
        { text: 'A nota sobe de 11,5 para 65,4, e o endereço volta a ser usado. É por isso que devolver avistamentos à comunidade tem valor: eles mantêm vivo o que ainda funciona e deixam morrer o resto.' },
      ],
      conclusion: 'A fórmula ordena e avisa a hora de rever. Ela não sabe que um endereço é compartilhado nem que um domínio é legítimo. Primeiro vem a limpeza; depois, a validade. Uma nota alta em um indicador ruim só o mantém ligado por mais tempo.',
    },
    commonErrors: [
      {
        error: 'Importar o pacote inteiro direto para o bloqueio',
        consequence: 'Um serviço legítimo para de funcionar, a equipe perde a confiança na fonte e passa a ignorar os avisos bons.',
        detection: 'Rode a lista contra uma semana de registros antes de ativar. Investigue primeiro todo indicador que aparecer em mais de 10% das máquinas.',
      },
      {
        error: 'Deixar indicadores sem data de saída',
        consequence: 'A lista só cresce, e endereços que mudaram de dono geram alertas contra clientes e fornecedores.',
        detection: 'Conte quantos indicadores ativos têm mais de um ano e nenhum avistamento recente. Peça a data de expiração de cada um.',
      },
      {
        error: 'Escrever a regra com o nome que apareceu no relatório',
        consequence: 'O adversário troca o nome da tarefa ou do arquivo e volta a ficar invisível.',
        detection: 'Mude o nome no evento de teste e rode a regra de novo. Se ela deixar de alertar, está presa ao detalhe errado.',
      },
    ],
    lab: {
      id: '17B',
      title: 'O pacote que chegou por e-mail',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/inteligencia',
      safety: 'a campanha, os domínios, os endereços e os hashes são fictícios. O container roda sem rede e não contém nenhum programa malicioso.',
      goal: 'A Cooperativa Ipê importou 14 indicadores sem revisar, e o monitoramento encheu de alertas. Você vai decidir o que fica, dar validade a cada um e escrever uma regra de comportamento. O verificador mede acertos e falsos positivos em dez dias de eventos.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/inteligencia
docker compose up --build -d`,
        },
        { text: 'Veja a situação inicial, com tudo importado: 911 falsos positivos em 40 máquinas.', code: 'docker exec sentinela-inteligencia python3 /lab/verificar.py' },
        { text: 'Leia `entrada/relatorio.md` e `entrada/politica.md`. Sublinhe no relatório o que variou entre as vítimas e o que se repetiu.' },
        { text: 'Consulte os indicadores, um a um. A ficha junta a fonte, as datas, o contexto e o que apareceu nos registros.', code: 'docker exec sentinela-inteligencia python3 /lab/consultar.py IND-01' },
        { text: 'Edite `trabalho/decisao.csv`: `detectar` com validade, ou `descartar` com motivo. Calcule cada data pela política da casa e rode o verificador.' },
        { text: 'Estude as tarefas agendadas nos eventos. Compare as legítimas com a descrita no relatório.', code: 'docker exec sentinela-inteligencia python3 /lab/consultar.py --evento schtasks' },
        { text: 'Ajuste `trabalho/comportamento.json` até a regra encontrar os ataques sem alertar para a rotina.' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'os dois arquivos aprovados pelo verificador e um parágrafo que explique por que uma das máquinas só apareceu pela regra de comportamento.',
    },
    realWorldCase: {
      title: 'APT1: o relatório que entregou as pistas',
      year: '2013',
      target: 'Pelo menos 141 organizações de 20 setores, segundo a Mandiant',
      cveOrRef: 'Relatório APT1, Mandiant, fevereiro de 2013',
      impact: 'A Mandiant observou acesso às redes das vítimas por 356 dias, em média. O caso mais longo durou quatro anos e dez meses. Centenas de terabytes foram levados.',
      attackVector: 'O grupo voltava à mesma vítima ao longo de meses ou anos, com um método estável, para roubar propriedade intelectual. A Mandiant confirmou mais de 2.500 nomes de domínio ligados a ele.',
      lesson: 'O relatório trouxe pistas de todos os degraus: hashes e domínios, fáceis de trocar, e também ferramentas e métodos. Quem copiou só a lista ficou com a parte que envelhece. O método estável era a pista mais durável.',
    },
    quickCheck: {
      question: 'Um pacote traz o IP de uma hospedagem que atende 400 sites, um deles usado no golpe. Como tratar?',
      options: [
        'Bloquear o IP por um ano, porque a fonte informou essa validade no pacote recebido.',
        'Descartar o IP e procurar algo mais específico, como o domínio ou a URL do golpe.',
        'Bloquear o IP e criar uma exceção para cada site legítimo que alguém reclamar.',
        'Manter só o alerta, sem prazo, até que o provedor remova o site malicioso.',
      ],
      correctIndex: 1,
      explanation: 'O endereço não separa o golpe dos outros 399 sites. A validade informada pela fonte não corrige a falta de precisão. Exceções por reclamação transferem o custo para os usuários, e um alerta permanente vira ruído.',
    },
    extraChecks: [
      {
        question: 'Um indicador STIX tem `valid_from` de fevereiro de 2025 e nenhum `valid_until`. O que isso significa?',
        options: [
          'Que ele venceu um ano depois, prazo que o padrão aplica quando falta o campo.',
          'Que o pacote está com defeito e deve ser devolvido inteiro para a fonte.',
          'Que a fonte garante que o indicador continua ativo e deve ser bloqueado.',
          'Que a fonte não fixou um fim, e você decide a partir do último avistamento.',
        ],
        correctIndex: 3,
        explanation: 'O campo é opcional, e a ausência apenas deixa o fim em aberto. O padrão não aplica prazo automático e não considera isso um erro. A falta de data também não é garantia de que a pista ainda serve.',
      },
      {
        question: 'O relatório diz que o nome da tarefa agendada mudou em cada vítima, mas ela sempre executava um script do perfil do usuário. Em que basear a regra?',
        options: [
          'Na criação de tarefa que aponta para um script no perfil do usuário.',
          'Na lista com todos os nomes de tarefa citados no relatório recebido.',
          'Na criação de qualquer tarefa agendada, para não perder nenhum caso.',
          'No hash do agendador de tarefas, que aparece em todas as vítimas.',
        ],
        correctIndex: 0,
        explanation: 'A parte constante é o comportamento. Os nomes já mostraram que mudam. Alertar para toda tarefa soterra a equipe, porque programas comuns criam tarefas. O agendador é parte do sistema e tem o mesmo hash em toda parte.',
      },
      {
        question: 'Ao testar uma lista, um domínio aparece em todas as 300 estações, todos os dias. Qual é a hipótese mais provável?',
        options: [
          'Todas as estações estão comprometidas, e a rede precisa ser desligada agora.',
          'O registro de DNS está com defeito e repete a mesma linha para todos.',
          'É um serviço da rotina, como atualização ou hora, anotado por engano.',
          'O domínio é novo, e por isso os navegadores o consultam repetidamente.',
        ],
        correctIndex: 2,
        explanation: 'Presença uniforme e constante é típica de serviço legítimo, e máquinas de análise costumam anotar esse tráfego. Vale confirmar antes de descartar. Desligar a rede sem outro sinal causaria um dano certo por uma hipótese fraca.',
      },
      {
        question: 'O grupo trocou todos os domínios, e a lista parou de alertar. A regra de comportamento continua pegando. O que a Pirâmide da Dor diz sobre isso?',
        options: [
          'Que listas de domínios são inúteis e devem ser removidas da operação.',
          'Que domínio custa pouco para trocar, e o método de trabalho custa muito.',
          'Que a regra tem falso positivo, já que a lista não confirma o que ela vê.',
          'Que o grupo é outro, porque a infraestrutura não é mais a mesma de antes.',
        ],
        correctIndex: 1,
        explanation: 'A pirâmide compara o custo da troca para o adversário. As listas ainda respondem rápido durante um incidente. A falta de confirmação na lista era esperada depois da troca, e infraestrutura nova não indica outro autor.',
      },
    ],
    sources: [
      { title: 'David Bianco: a Pirâmide da Dor', url: 'https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html' },
      { title: 'RFC 9424: indicadores de comprometimento', url: 'https://www.rfc-editor.org/rfc/rfc9424' },
      { title: 'OASIS: especificação STIX 2.1', url: 'https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html' },
      { title: 'CERT.br: MISP e compartilhamento', url: 'https://cert.br/misp/' },
      { title: 'Mandiant: apresentação do relatório APT1', url: 'https://cloud.google.com/blog/topics/threat-intelligence/mandiant-exposes-apt1-chinas-cyber-espionage-units/' },
    ],
  },
  {
    id: 'l-24-04',
    title: 'Relatório Que Gera Ação: Confiança, Viés e Recomendação',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Escrever uma avaliação honesta sobre o que você sabe, o que supõe e o que não sabe, sem cair na primeira explicação, e terminar com uma ação que tem dono.',
    objectives: [
      'Separar fato, suposição e avaliação em um texto curto',
      'Expressar probabilidade e confiança sem misturar as duas',
      'Comparar hipóteses rivais e reconhecer uma pista plantada',
    ],
    sections: [
      {
        heading: 'A assinatura estava lá. Era falsa',
        body: [
          'Fevereiro de 2018, abertura dos Jogos de Inverno na Coreia do Sul. Um programa destrutivo derruba o Wi-Fi, os monitores e o site em que se imprimiam ingressos.',
          'Analistas acham código parecido com o do grupo Lazarus, associado à Coreia do Norte. Uma marca de compilação é **idêntica**. Caso encerrado?',
          'A Kaspersky desconfia: parecia bom demais. A marca descrevia um programa feito com ferramentas de outra época. Tinha sido copiada para enganar. Em 2020, o governo britânico atribuiu o ataque à inteligência militar russa, a GRU, disfarçada de hackers norte-coreanos e chineses.',
        ],
      },
      {
        heading: 'A conclusão vai na primeira linha',
        body: [
          'Quem decide lê o começo. Se ele não trouxer a conclusão, o resto não será lido. Um relatório útil cabe em uma página e responde, nesta ordem: o que está acontecendo, por que importa para nós, qual é a nossa certeza e o que fazer.',
        ],
        bullets: [
          '**Título com a mensagem**: "Golpe da nota fiscal deve chegar a nós em dezembro", e não "Relatório 47".',
          '**Avaliação principal**: uma ou duas frases, com probabilidade.',
          '**Base**: os fatos que a sustentam, com fonte e data.',
          '**O que não sabemos**: as lacunas que podem mudar a conclusão.',
          '**Recomendação**: ação, dono, prazo e o custo de não agir.',
          '**Anexo técnico**: indicadores e regras, para quem vai aplicar.',
        ],
      },
      {
        heading: 'Fato, suposição, avaliação',
        body: [
          'Misturar os três é o defeito mais comum. O leitor precisa saber o que foi visto e o que foi deduzido.',
          '**Fato**: "Quatro cooperativas relataram o golpe entre 24/11 e 14/12". **Suposição**: "Consideramos que os relatos são independentes". **Avaliação**: "É provável que o grupo escolha vítimas pelo emissor de notas".',
          'A suposição merece destaque, porque sustenta a conclusão em silêncio. Se os quatro relatos vieram do mesmo fornecedor, a avaliação muda. Escreva-a e diga o que aconteceria se estivesse errada.',
        ],
      },
      {
        heading: 'Provável quanto?',
        body: [
          '"Pode acontecer" serve para qualquer coisa. Escalas de palavras resolvem isso, desde que você informe qual usa. A diretiva americana **ICD 203**, escrita para as agências de inteligência, define sete faixas. O FIRST recomenda cinco, no modelo da OTAN. As faixas não coincidem, então não misture.',
        ],
        table: {
          headers: ['ICD 203 (tradução nossa)', 'Faixa ICD', 'FIRST/OTAN (tradução nossa)', 'Faixa FIRST'],
          rows: [
            ['Quase nenhuma chance', '1–5%', 'Muito improvável', 'menos de 10%'],
            ['Muito improvável', '5–20%', 'Improvável', '10–40%'],
            ['Improvável', '20–45%', 'Chances iguais', '40–60%'],
            ['Chances quase iguais', '45–55%', 'Provável', '60–90%'],
            ['Provável', '55–80%', 'Muito provável', 'mais de 90%'],
            ['Muito provável', '80–95%', '—', '—'],
            ['Quase certo', '95–99%', '—', '—'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Probabilidade e confiança são coisas diferentes',
          text: 'A probabilidade fala do **evento**. A confiança (alta, moderada, baixa) fala da **qualidade da sua base**. Use frases separadas: "É provável que a campanha continue em janeiro. Nossa confiança é baixa, porque temos uma única fonte."',
        },
      },
      {
        heading: 'Avaliar a fonte e a informação, em separado',
        body: [
          'Uma fonte excelente pode repassar um boato. Uma fonte ruim pode acertar. O **código do Almirantado** dá duas notas: uma letra para a fonte, de A a F, e um número para a informação, de 1 a 6.',
        ],
        table: {
          headers: ['Nota', 'O que avalia', 'Exemplo'],
          rows: [
            ['A a E', 'Confiabilidade da fonte, da melhor à pior, pelo histórico', 'B: costuma acertar'],
            ['F', 'Fonte sem histórico para julgar', 'Um perfil criado ontem'],
            ['1 a 5', 'Crédito da informação, da confirmada à improvável', '1: outras fontes independentes confirmam'],
            ['6', 'Informação que não dá para julgar', 'Uma alegação sem nenhum dado'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Dez sites, uma fonte',
          text: 'Dez notícias que citam o mesmo relatório contam como **uma** fonte. Antes de marcar "confirmado", siga cada texto até a origem.',
        },
      },
      {
        heading: 'Os atalhos da cabeça',
        body: [
          'Viés não é falta de caráter. É o jeito de o cérebro economizar esforço, e atinge gente experiente. Você não o elimina por força de vontade. Você cria um passo que o expõe.',
        ],
        bullets: [
          '**Confirmação**: procurar só o que apoia a ideia. Passo: escreva o que provaria que você está errado e procure isso.',
          '**Ancoragem**: ficar preso à primeira explicação. Passo: liste três hipóteses antes de analisar a primeira.',
          '**Disponibilidade**: culpar o grupo que está nas notícias. Passo: pergunte que evidência existiria se a notícia não tivesse saído.',
          '**Espelho**: supor que o adversário pensa como você. Passo: descreva o objetivo dele com as informações que **ele** tem.',
          '**Pressão do grupo**: ninguém discorda na reunião. Passo: peça a uma pessoa, em rodízio, que ataque a conclusão.',
        ],
      },
      {
        heading: 'Hipóteses em disputa',
        body: [
          'A **análise de hipóteses concorrentes** é uma técnica da comunidade de inteligência. Você monta uma tabela com as hipóteses nas colunas e as evidências nas linhas. Em cada célula, marca se combina, contradiz ou não ajuda.',
          'O segredo está em olhar para as **contradições**. Quase toda evidência combina com várias hipóteses, e somar o que combina favorece a sua preferida. Vence a hipótese com menos contradições, por enquanto. Uma evidência que combina com todas não separa nada, por mais impressionante que pareça.',
          'Inclua sempre a hipótese do **engano**: e se alguém quis que eu visse isto? Código, idioma, fuso e nomes de arquivo estão sob controle de quem ataca.',
        ],
      },
      {
        heading: 'Você precisa saber quem foi?',
        body: [
          'Atribuir um ataque a um grupo ou a um país é difícil e raramente muda a resposta técnica. Conter, trocar senhas e corrigir a falha dá no mesmo trabalho. Para a maioria das empresas, a pergunta útil é "**como** agem e o que querem?".',
          'A autoria importa quando altera a decisão: sanções que proíbem um pagamento, risco para funcionários em outro país, cláusulas de seguro. Nesses casos, envolva o jurídico e as autoridades. No texto, prefira "atividade compatível com" e evite "foi o grupo X".',
          'Nunca aponte uma **pessoa** com base em apelido ou perfil. Isso é trabalho da polícia, com ordem judicial.',
        ],
      },
      {
        heading: 'Quem pode receber, no Brasil e fora',
        body: [
          'O protocolo **TLP 2.0**, do FIRST, marca até onde a informação pode ir. As marcas ficam em inglês em qualquer idioma. Ele depende de confiança: não é um contrato nem uma classificação legal.',
          'No Brasil, o **CERT.br** recebe notificações, segue o TLP e apoia a troca por MISP. No governo federal, o Decreto 10.748/2021 criou a Rede Federal de Gestão de Incidentes Cibernéticos. Ela é obrigatória para órgãos, autarquias e fundações, e voluntária para as estatais. Um dos objetivos é compartilhar alertas de ameaças e vulnerabilidades. O **CTIR Gov** é a equipe de resposta do governo.',
          'Empresas com operação nos Estados Unidos acompanham outra lei: a **CISA 2015**, que protege juridicamente quem compartilha dados de ameaças. Ela tem o mesmo nome curto da agência CISA, mas são coisas distintas. Perdeu a validade em 30 de setembro de 2025 e voltou por prorrogações curtas. A mais recente, de dezembro de 2026, vai até **19 de março de 2027**. Confira a situação antes de depender dela.',
          'Em qualquer caso, retire do pacote os dados pessoais e os nomes de vítimas que não ajudam na defesa.',
        ],
        table: {
          headers: ['Marca', 'Pode circular'],
          rows: [
            ['`TLP:RED`', 'Só entre as pessoas que receberam'],
            ['`TLP:AMBER+STRICT`', 'Dentro da organização, para quem precisa saber'],
            ['`TLP:AMBER`', 'Na organização e entre os clientes dela, para quem precisa saber'],
            ['`TLP:GREEN`', 'Na comunidade, sem canais públicos'],
            ['`TLP:CLEAR`', 'Sem limite de divulgação'],
          ],
        },
        diagram: {
          title: 'um relatório, três saídas',
          actors: ['Analista', 'Revisor', 'Diretoria', 'SOC', 'Grupo do setor'],
          steps: [
            { from: 0, to: 1, label: 'Rascunho com hipóteses' },
            { from: 1, to: 0, label: 'E se a pista foi plantada?', tone: 'defense' },
            { from: 0, to: 2, label: 'Uma página: decisão e prazo' },
            { from: 0, to: 3, label: 'Regra e indicadores com validade' },
            { from: 0, to: 4, label: 'TLP:GREEN, sem dados de vítimas' },
            { from: 2, to: 0, label: 'Aprovado, com dono' },
          ],
          caption: 'O revisor entra antes da entrega, com a tarefa de discordar. Cada leitor recebe só a parte que consegue usar.',
        },
      },
      {
        heading: 'A recomendação que alguém executa',
        body: [
          '"Reforçar a segurança" não pode ser cumprido nem cobrado. Compare: "O financeiro confirma por telefone toda mudança de conta de fornecedor, a partir de segunda-feira. Responsável: gerência de contas a pagar. Custo: cerca de dez minutos por mudança. Sem isso, um boleto falso passa pelo processo atual".',
          'Ofereça mais de uma opção quando houver troca envolvida, e diga qual você escolheria. Marque uma data de revisão. Se a previsão não se confirmar, escreva isso também. Uma equipe que registra os próprios erros ganha crédito para o próximo aviso.',
        ],
      },
    ],
    workedExample: {
      title: 'três hipóteses e uma pista plantada',
      intro: 'O caso é fictício e lembra o da abertura. Há três explicações: o grupo A, o grupo B ou alguém que finge ser o grupo A. Cada evidência recebe um peso e uma leitura por hipótese: C combina, I contradiz, N não ajuda.',
      steps: [
        { text: 'Monte a tabela e some só as contradições.', code: `HIPOTESES = ["grupo A", "grupo B", "bandeira falsa"]
# evidência: (peso, leitura para cada hipótese): C combina, I contradiz, N não ajuda
evidencias = {
    "trecho de código igual ao do grupo A": (1, "CIC"),
    "marca de compilação idêntica à do grupo A": (2, "CIC"),
    "marca não combina com o próprio programa": (3, "IIC"),
    "senhas da vítima embutidas no programa": (2, "CCC"),
    "alvo sem retorno financeiro": (1, "INC"),
}

def contradicoes(evs):
    placar = dict.fromkeys(HIPOTESES, 0)
    for peso, leitura in evs.values():
        for hipotese, letra in zip(HIPOTESES, leitura):
            placar[hipotese] += peso * (letra == "I")
    return placar

print("todas:", contradicoes(evidencias))` },
        { text: 'O resultado é `{\'grupo A\': 4, \'grupo B\': 6, \'bandeira falsa\': 0}`. Agora procure as evidências que não ajudam a escolher.', code: `for nome, (_, leitura) in evidencias.items():
    if len(set(leitura)) == 1:
        print("não separa nada:", nome)` },
        { text: 'As senhas embutidas provam que o atacante conhecia a vítima, mas combinam com as três hipóteses. São importantes para a defesa e inúteis para a autoria. Por fim, retire uma evidência por vez e veja se a conclusão se sustenta.', code: `for nome in evidencias:
    resto = {k: v for k, v in evidencias.items() if k != nome}
    placar = contradicoes(resto)
    menor = min(placar.values())
    lideres = [h for h, v in placar.items() if v == menor]
    print(f"sem '{nome}': {placar} -> {', '.join(lideres)}")
primeiras = dict(list(evidencias.items())[:2])
print("só as duas primeiras:", contradicoes(primeiras))` },
        { text: 'Com as duas primeiras evidências, o grupo A e a bandeira falsa **empatam** em zero. Quem parasse ali e não tivesse escrito a terceira hipótese publicaria "foi o grupo A". Sem a marca que não combina com o programa, a diferença cai de 4 para 1: a conclusão depende muito dela, e ela merece uma segunda verificação.' },
      ],
      conclusion: 'Cuidado com o zero da bandeira falsa. Uma hipótese de engano explica quase tudo e, por isso, é difícil de contradizer. Ela só ganha força com uma prova própria, como a marca incoerente. E ela não diz quem foi. Uma redação honesta: "É provável que as semelhanças com o grupo A tenham sido plantadas. Não sabemos quem é o autor. Nossa confiança é moderada".',
    },
    commonErrors: [
      {
        error: 'Escrever "confirmado" quando várias notícias repetem a mesma fonte',
        consequence: 'Um boato ganha aparência de fato, e a empresa decide com base em uma única observação.',
        detection: 'Pegue uma afirmação do último relatório e siga as citações até a origem. Conte quantas observações independentes sobram.',
      },
      {
        error: 'Apontar o autor pelas primeiras semelhanças técnicas',
        consequence: 'A resposta mira o adversário errado, e a empresa pode acusar alguém em público sem base.',
        detection: 'Procure no texto a hipótese de pista plantada. Se ela não aparece nem para ser descartada, a análise parou cedo.',
      },
      {
        error: 'Terminar o relatório sem dono nem prazo',
        consequence: 'Todos concordam com a conclusão, e nada muda até o incidente.',
        detection: 'Abra os três últimos relatórios e procure um nome de área e uma data em cada recomendação. Depois, confira se foi feito.',
      },
    ],
    realWorldCase: {
      title: 'Olympic Destroyer: a prova que apontava para o lado errado',
      year: '2018',
      target: 'Jogos Olímpicos de Inverno de PyeongChang, na Coreia do Sul',
      cveOrRef: 'Análise da Kaspersky (2018) e declaração do Reino Unido (2020)',
      impact: 'Monitores, Wi-Fi e o site oficial pararam perto da abertura, e visitantes não conseguiram imprimir ingressos. Empresas ligadas ao evento também foram alvo.',
      attackVector: 'Um programa que roubava senhas, se espalhava sozinho e destruía dados. Seus autores copiaram para dentro dele uma marca de compilação de um programa do grupo Lazarus. Uma outra amostra, feita às pressas, saiu sem a falsificação.',
      lesson: 'A Kaspersky notou a semelhança em 13 de fevereiro e segurou a atribuição até testar a pista contra o próprio programa. Uma evidência forte demais pede verificação, e "ainda não sabemos" é uma resposta profissional.',
    },
    quickCheck: {
      question: 'Qual frase comunica melhor a incerteza?',
      options: [
        'Temos alta confiança de que é provável que o grupo volte a atacar em janeiro.',
        'O grupo pode voltar a atacar em janeiro, e a empresa deve ficar atenta a isso.',
        'É provável que o grupo volte em janeiro. A confiança é baixa: há só uma fonte.',
        'O grupo voltará a atacar em janeiro, conforme relatos publicados por especialistas.',
      ],
      correctIndex: 2,
      explanation: 'Probabilidade e confiança aparecem em frases separadas, com o motivo. Juntar as duas na mesma frase confunde o leitor. "Pode voltar" cabe em qualquer situação, e "voltará" promete uma certeza que ninguém tem.',
    },
    extraChecks: [
      {
        question: 'Oito sites publicaram que uma empresa foi invadida. Todos citam a mesma postagem em um fórum. Como avaliar a informação?',
        options: [
          'Como confirmada, porque oito veículos publicaram a mesma notícia no mesmo dia.',
          'Como uma única fonte, sem histórico conhecido, ainda sem confirmação.',
          'Como falsa, porque postagens em fóruns de criminosos nunca são confiáveis.',
          'Como provável, já que ao menos parte dos oito sites deve ter verificado.',
        ],
        correctIndex: 1,
        explanation: 'A repetição não cria observações novas. O que existe é uma alegação de origem desconhecida. Descartá-la como falsa também é um salto: ela pode ser verdadeira. Supor que alguém verificou é confiar em um trabalho que ninguém mostrou.',
      },
      {
        question: 'Você recebeu um relatório `TLP:AMBER+STRICT`. Um cliente seu pode ser alvo da mesma campanha. O que fazer?',
        options: [
          'Pedir à fonte autorização para avisar o cliente, ou uma versão menos restrita.',
          'Encaminhar o relatório ao cliente, porque a proteção dele vem em primeiro lugar.',
          'Mandar só os indicadores ao cliente, já que a marca protege apenas o texto.',
          'Trocar a marca para TLP:GREEN e enviar, porque o risco ao cliente mudou.',
        ],
        correctIndex: 0,
        explanation: 'Essa marca limita a circulação à sua organização, e só a fonte pode mudar isso. Os indicadores fazem parte da informação marcada. Quebrar o acordo, mesmo com boa intenção, faz a fonte parar de compartilhar.',
      },
      {
        question: 'Em uma análise de hipóteses, uma evidência combina com as quatro explicações. O que ela indica sobre a autoria?',
        options: [
          'Que as quatro hipóteses são verdadeiras em parte e devem ser unidas.',
          'Que a evidência foi plantada, porque pistas verdadeiras são específicas.',
          'Que a hipótese preferida ganhou mais um ponto a favor na comparação.',
          'Que ela não ajuda a escolher, embora ainda possa ser útil para a defesa.',
        ],
        correctIndex: 3,
        explanation: 'O valor de uma evidência, aqui, é separar hipóteses. A que combina com todas não separa. Dar o ponto à preferida é o viés de confirmação em ação. E ser genérica não prova que alguém a plantou.',
      },
      {
        question: 'Qual recomendação tem mais chance de ser cumprida?',
        options: [
          'Recomendamos que toda a empresa aumente a atenção com e-mails de cobrança.',
          'Recomendamos avaliar, no futuro, soluções modernas contra fraudes de pagamento.',
          'Contas a pagar liga para o fornecedor antes de mudar a conta, já na segunda.',
          'Recomendamos bloquear todos os e-mails externos que tragam boletos em anexo.',
        ],
        correctIndex: 2,
        explanation: 'Há uma ação, uma área responsável e uma data. Pedir atenção não muda processo nenhum, e avaliar no futuro não tem dono. Bloquear todos os boletos para o trabalho do financeiro, que vai contornar a regra.',
      },
    ],
    sources: [
      { title: 'Kaspersky: a marca de compilação falsificada', url: 'https://securelist.com/the-devils-in-the-rich-header/84348/' },
      { title: 'Governo do Reino Unido: declaração sobre os ataques aos Jogos', url: 'https://www.gov.uk/government/news/uk-exposes-series-of-russian-cyber-attacks-against-olympic-and-paralympic-games' },
      { title: 'FIRST: comunicar incerteza em relatórios', url: 'https://www.first.org/global/sigs/cti/curriculum/cti-reporting/' },
      { title: 'FIRST: TLP 2.0', url: 'https://www.first.org/tlp/' },
      { title: 'CIA: técnicas estruturadas de análise (PDF)', url: 'https://www.cia.gov/resources/csi/static/Tradecraft-Primer-apr09.pdf' },
    ],
  },
];

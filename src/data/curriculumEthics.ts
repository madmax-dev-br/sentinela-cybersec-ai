import { CourseModule, Lesson } from '../types/course';
import { authorizationLab, scopeLab } from './ethicsLabs';

const lessons: Lesson[] = [
  {
    id: 'l-12-01',
    title: 'O Campo e as Carreiras: Quem Faz o Quê',
    durationMin: 40,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'O que cada área de segurança faz em um dia comum, como elas trabalham juntas em um incidente e como escolher por onde começar.',
    objectives: [
      'Descrever o trabalho diário das principais áreas de segurança e o que cada uma entrega',
      'Acompanhar um incidente real e dizer qual área age em cada momento',
      'Escolher uma primeira trilha com base em evidência, e não em título de vaga',
    ],
    sections: [
      {
        heading: 'Meio segundo a mais',
        body: [
          'Março de 2024. Andres Freund, que trabalha com o banco de dados PostgreSQL, faz testes de desempenho e nota algo pequeno: o login por SSH em uma máquina de teste passou de 0,3 para 0,8 segundo.',
          'Ele poderia ter ignorado. Investigou, e encontrou uma porta dos fundos na biblioteca de compressão `xz`, a caminho das versões estáveis de várias distribuições Linux.',
          'Freund não era analista de segurança. Era alguém que conhecia bem o comportamento normal do sistema e não aceitou uma explicação pela metade. Essa é a habilidade em comum a todas as carreiras desta aula. O resto se aprende.',
        ],
      },
      {
        heading: 'Muito além do hacker de capuz',
        body: [
          'A imagem popular mostra uma pessoa sozinha invadindo sistemas. Na prática, testar invasões é uma parte pequena do campo. A maioria das pessoas constrói, observa, responde, organiza ou explica.',
          'O NICE Framework, mantido pelo NIST, descreve esse trabalho em cinco categorias. Ele é útil para comparar vagas, porque os títulos variam muito de empresa para empresa e as tarefas, não.',
        ],
        table: {
          headers: ['Categoria', 'Pergunta que responde', 'Exemplos de função', 'O que entrega'],
          rows: [
            ['Governança', 'O que precisamos proteger, e por quê?', 'Gestão de risco, conformidade, privacidade', 'Política, análise de risco, evidência de auditoria'],
            ['Projeto e desenvolvimento', 'Como construir algo seguro?', 'Segurança de aplicações, arquitetura', 'Revisão de projeto, correção no código'],
            ['Implantação e operação', 'Como manter funcionando com segurança?', 'Administração de sistemas, nuvem, identidade', 'Configuração, correções aplicadas, acesso controlado'],
            ['Proteção e defesa', 'O que está acontecendo agora?', 'Análise em SOC, resposta a incidentes, gestão de vulnerabilidades', 'Alerta investigado, incidente contido'],
            ['Investigação', 'O que aconteceu, e como provar?', 'Perícia digital, investigação de crimes', 'Laudo, linha do tempo, cadeia de custódia'],
          ],
        },
        callout: {
          type: 'info',
          title: 'E o pentest?',
          text: 'Pentest e red team aparecem no mercado como área própria, a **ofensiva**. No NICE, tarefas desse tipo ficam distribuídas, principalmente em análise de vulnerabilidades. O produto do trabalho não é a invasão: é um relatório que alguém consegue usar para corrigir.',
        },
      },
      {
        heading: 'Um dia comum',
        body: [
          'Descrições de vaga falam em "proteger a empresa". Estas são as horas reais do trabalho, que ajudam mais na escolha.',
        ],
        bullets: [
          '**Análise em SOC**: fila de alertas, a maioria falsa. O trabalho é decidir rápido, registrar bem e melhorar a regra que gerou ruído. Costuma ter turnos.',
          '**Segurança de aplicações**: reuniões de projeto, leitura de código, conversa com desenvolvedores. Metade é técnica; a outra metade é convencer alguém a mudar um prazo.',
          '**Pentest**: preparação e escopo, alguns dias de teste e muita escrita. Quem não gosta de escrever relatório sofre nesta área.',
          '**Nuvem e identidade**: automação, revisão de permissões, mudanças planejadas. Um erro seu para a empresa, por isso o cuidado com testes e retorno.',
          '**Governança e privacidade**: entrevistas, documentos, prazos legais. Traduz a exigência da lei em algo que a equipe técnica consegue executar.',
          '**Segurança de IA**: área nova que mistura as anteriores. Exige base de aplicações e de dados antes do assunto "modelo".',
        ],
      },
      {
        heading: 'Um incidente, cinco áreas',
        body: [
          'Áreas parecem separadas no organograma e se encontram no pior dia do ano. Veja um caso comum: uma credencial vazada usada em um sistema de vendas.',
        ],
        diagram: {
          title: 'quem age quando a credencial vaza',
          actors: ['SOC', 'Resposta', 'Identidade', 'Aplicações', 'Governança'],
          steps: [
            { from: 0, to: 1, label: 'Login de país incomum' },
            { from: 1, to: 2, label: 'Bloquear conta e sessões', tone: 'defense' },
            { from: 1, to: 3, label: 'O que esta conta acessou?' },
            { from: 3, to: 1, label: '1.200 cadastros consultados', tone: 'attack' },
            { from: 1, to: 4, label: 'Há dados pessoais' },
            { from: 4, to: 1, label: 'Prazo legal de comunicação começou', tone: 'defense' },
            { from: 3, to: 0, label: 'Novo registro para detectar antes', tone: 'defense' },
          ],
          caption: 'Ninguém resolve sozinho. O passo 6 depende de alguém conhecer a lei, e o passo 7 é o que evita a repetição.',
        },
      },
      {
        heading: 'Vermelho, azul e roxo',
        body: [
          'Você vai ouvir essas cores em toda conversa sobre o campo. Elas descrevem papéis, e não pessoas melhores ou piores.',
          'A equipe **vermelha** simula um adversário, com autorização, para descobrir o que passaria. A **azul** defende: monitora, detecta e responde. O trabalho **roxo** junta as duas na mesma sala: a vermelha executa uma técnica combinada, a azul verifica se viu, e a regra de detecção é ajustada na hora.',
          'Um exemplo de sessão roxa: a equipe vermelha cria uma tarefa agendada em uma máquina de teste. A azul procura o registro e não encontra, porque aquele evento não era coletado. Em uma hora, a coleta é ligada e a regra, testada. Sem a conversa, isso seria uma linha no relatório, lida três meses depois.',
          'Para quem está começando, essa troca é uma ótima escola. Aprender uma técnica de ataque junto com o rastro que ela deixa rende o dobro, e é assim que os laboratórios deste curso foram pensados.',
        ],
      },
      {
        heading: 'A base que serve para tudo',
        body: [
          'Escolher cedo demais é um erro comum. Quatro assuntos aparecem em todas as trilhas, e quem os pula volta para estudá-los depois, com pressa.',
        ],
        bullets: [
          '**Redes**: o que acontece entre digitar um endereço e ver a página.',
          '**Sistemas**: processos, permissões, registros e serviços em Linux e Windows.',
          '**Programação**: o suficiente para ler código alheio e automatizar uma tarefa repetitiva.',
          '**Comunicação**: escrever um achado que uma pessoa não técnica entenda e consiga priorizar.',
        ],
        callout: {
          type: 'tip',
          title: 'Portfólio vale mais que lista de cursos',
          text: 'Um laboratório documentado, uma regra de detecção com teste ou um relatório bem escrito mostram o que você sabe fazer. Certificações ajudam a passar por filtros de recrutamento, e valem mais quando há prática por trás.',
        },
      },
      {
        heading: 'Um plano para os primeiros 90 dias',
        body: [
          'Planos longos falham no segundo mês. Este cabe em cinco horas por semana e termina com algo para mostrar.',
        ],
        table: {
          headers: ['Período', 'O que fazer', 'Prova de que terminou'],
          rows: [
            ['Dias 1 a 30', 'Montar um laboratório isolado com duas máquinas virtuais e estudar o tráfego entre elas', 'Um desenho da rede e a explicação de uma captura, feita por você'],
            ['Dias 31 a 60', 'Escolher uma tarefa repetitiva, como ler registros de login, e automatizá-la', 'Um programa curto, com teste e instruções de uso'],
            ['Dias 61 a 90', 'Investigar um caso público e escrever o que teria detectado o ataque antes', 'Uma página que alguém de fora da área consiga entender'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Peça uma leitura',
          text: 'Mostre a página final a alguém que não trabalha com tecnologia e peça que explique de volta. O que a pessoa entender errado mostra o que reescrever. É o mesmo exercício que você fará com cada relatório da carreira.',
        },
      },
      {
        heading: 'Três entradas realistas',
        body: [
          '**Vindo do suporte ou da infraestrutura**: você já conhece usuários, sistemas e pressão. Identidade, nuvem e SOC são passos curtos. Comece pela tarefa de segurança que já existe no seu trabalho, como revisar acessos ou aplicar correções.',
          '**Vindo do desenvolvimento**: segurança de aplicações é o caminho natural. Conserte uma falha real no seu sistema, escreva o teste que a impede de voltar e apresente isso à equipe.',
          '**Vindo de outra profissão**: direito, auditoria, comunicação e ensino têm lugar em governança, privacidade e conscientização. A parte técnica necessária é menor do que parece, mas não é zero.',
          'Em qualquer uma delas, há um pré-requisito que não é técnico e que as próximas três aulas tratam: saber **o que você pode fazer, com autorização de quem**. É o que separa a profissão do crime, e as ferramentas são as mesmas.',
        ],
      },
    ],
    workedExample: {
      title: 'ler uma vaga além do título',
      intro: 'Uma empresa anuncia "Hacker ético júnior". Vamos descobrir qual é o trabalho de verdade antes de se candidatar.',
      steps: [
        {
          text: 'Copie as tarefas, não o título.',
          code: `Vaga: Hacker ético júnior
- acompanhar alertas do SIEM em escala 12x36
- abrir chamados para correção de vulnerabilidades
- apoiar a equipe nas auditorias anuais
- desejável: noções de pentest`,
        },
        { text: 'Classifique cada tarefa. A primeira é análise em SOC, a segunda é gestão de vulnerabilidades, a terceira é governança. Pentest aparece só como desejável.' },
        { text: 'Conclua: é uma vaga de **SOC**, com turno. Pode ser uma ótima entrada, mas quem busca pentest vai se frustrar em um mês.' },
        { text: 'Prepare a evidência certa: em vez de uma lista de ferramentas de invasão, leve uma investigação de alerta escrita em uma página, com o que você viu, o que descartou e o que recomendaria.' },
      ],
      conclusion: 'Três das quatro linhas descreviam defesa. Faça esse exercício com cinco vagas da sua cidade: as tarefas que se repetem são o seu plano de estudo.',
    },
    commonErrors: [
      {
        error: 'Estudar ferramentas antes de fundamentos',
        consequence: 'A pessoa executa o comando, mas não sabe dizer se o resultado é verdadeiro ou o que ele significa para o negócio.',
        detection: 'Explique o resultado da última ferramenta que usou sem citar o nome dela. Se travar, falta a base.',
      },
      {
        error: 'Praticar em sistemas de terceiros para "ganhar experiência"',
        consequence: 'Além do risco de processo, destrói a confiança de que a carreira depende.',
        detection: 'Para cada alvo do seu histórico, aponte quem autorizou. Se não houver resposta, pare.',
      },
      {
        error: 'Tratar segurança como a área que diz não',
        consequence: 'As equipes deixam de avisar sobre projetos, e a segurança só descobre o sistema quando ele já está no ar.',
        detection: 'Conte quantos projetos chegaram à revisão antes do lançamento e quantos chegaram depois.',
      },
    ],
    realWorldCase: {
      title: 'A porta dos fundos no xz',
      year: '2024',
      target: 'Distribuições Linux que usavam a biblioteca liblzma',
      cveOrRef: 'CVE-2024-3094',
      impact: 'As versões 5.6.0 e 5.6.1 traziam código malicioso que comprometia o servidor SSH em certos sistemas. A descoberta veio antes de a maior parte das distribuições estáveis adotá-las.',
      attackVector: 'Parte do código estava apenas nos pacotes publicados, e não no repositório que as pessoas revisavam. O sintoma foi um login mais lento e com mais uso de processador, notado por quem fazia testes de desempenho.',
      lesson: 'Conhecer o comportamento normal é uma habilidade de segurança, em qualquer cargo. Uma lentidão sem explicação merece uma investigação.',
    },
    quickCheck: {
      question: 'Uma vaga pede: "revisar projetos com as equipes, ler código e acompanhar a correção de falhas". Qual área ela descreve?',
      options: [
        'Análise em SOC, porque envolve acompanhar falhas até o encerramento.',
        'Perícia digital, porque exige leitura de código e registro de evidências.',
        'Segurança de aplicações, porque atua no projeto e no código do sistema.',
        'Governança, porque depende de reuniões e de acordo com outras equipes.',
      ],
      correctIndex: 2,
      explanation: 'As tarefas definem a área. Projeto, código e correção junto aos desenvolvedores são o dia a dia de segurança de aplicações, seja qual for o título da vaga.',
    },
    extraChecks: [
      {
        question: 'O que a descoberta da porta dos fundos no xz mostra sobre a profissão?',
        options: [
          'Que só especialistas em criptografia conseguem achar ataques à cadeia de software.',
          'Que conhecer o comportamento normal permite notar um desvio pequeno e importante.',
          'Que revisar o repositório de código basta para detectar qualquer pacote alterado.',
          'Que testes de desempenho devem substituir as ferramentas de análise de segurança.',
        ],
        correctIndex: 1,
        explanation: 'O sinal foi meio segundo a mais no login. A revisão do repositório não bastaria, porque parte do código estava só nos pacotes publicados.',
      },
      {
        question: 'Em um pentest profissional, qual é o principal produto entregue ao cliente?',
        options: [
          'Um relatório que explica as falhas, o impacto e como corrigi-las.',
          'O acesso de administrador obtido, para comprovar que a rede é frágil.',
          'Uma cópia dos dados alcançados, para o cliente avaliar o prejuízo.',
          'A lista completa de ferramentas usadas, com a versão de cada uma.',
        ],
        correctIndex: 0,
        explanation: 'O cliente paga para corrigir. O acesso é evidência de um achado, e copiar dados além do necessário cria um novo risco.',
      },
      {
        question: 'No incidente do diagrama, por que a área de governança precisa ser acionada logo?',
        options: [
          'Porque ela é quem bloqueia contas e encerra as sessões no diretório.',
          'Porque ela decide se o alerta do SOC era verdadeiro ou um engano.',
          'Porque ela corrige o código que permitiu consultar os cadastros.',
          'Porque dados pessoais expostos podem abrir um prazo legal de aviso.',
        ],
        correctIndex: 3,
        explanation: 'O prazo de comunicação corre enquanto a equipe técnica investiga. Acionar a governança no fim pode significar perdê-lo.',
      },
      {
        question: 'Quem trabalha com suporte quer migrar para segurança. Qual primeiro passo gera melhor evidência?',
        options: [
          'Assumir e documentar uma revisão de acessos no sistema que já administra.',
          'Testar por conta própria a rede da empresa e mostrar o que conseguiu abrir.',
          'Reunir vários certificados de curso antes de falar com a equipe da área.',
          'Mudar o título do perfil para analista e esperar os contatos de seleção.',
        ],
        correctIndex: 0,
        explanation: 'É trabalho real, autorizado e verificável. Testar a rede por conta própria, mesmo com boa intenção, é agir sem autorização.',
      },
    ],
    sources: [
      { title: 'NICE Framework: categorias e funções de trabalho', url: 'https://niccs.cisa.gov/tools/nice-framework' },
      { title: 'NIST: central do NICE Framework', url: 'https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center' },
      { title: 'Andres Freund: aviso original sobre o xz', url: 'https://www.openwall.com/lists/oss-security/2024/03/29/4' },
    ],
  },
  {
    id: 'l-12-02',
    title: 'O Que a Lei Brasileira Pune',
    durationMin: 40,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Os artigos que todo profissional de segurança precisa conhecer, o que mudou em 2021 e em 2026 e por que "não tinha senha" não serve de defesa.',
    objectives: [
      'Explicar o crime de invasão de dispositivo e o papel da autorização nele',
      'Diferenciar invasão, interceptação, fraude eletrônica e furto por meio eletrônico',
      'Listar os prazos de guarda de registros e de comunicação de incidentes que afetam o seu trabalho',
    ],
    sections: [
      {
        heading: 'O computador não tinha senha',
        body: [
          'Um homem instala um programa espião no computador da ex-namorada. À distância, passa a ler mensagens, e-mails e redes sociais. Processado, ele se defende: a máquina não tinha senha, e ela já tinha permitido que ele a usasse.',
          'Em 2019, o Tribunal de Justiça do Distrito Federal manteve a condenação. Permissão para **usar** um computador não é permissão para instalar um programa espião nele. São autorizações diferentes.',
          'Esse raciocínio vale para você. "Estava aberto", "a senha era a padrão" e "eu só queria avisar" descrevem a facilidade ou a intenção. Nenhuma delas responde à pergunta que importa: **quem autorizou?**',
        ],
        callout: {
          type: 'warning',
          title: 'Sobre esta aula',
          text: 'Este é um material educativo, baseado no texto das leis em dezembro de 2026. Leis mudam e casos concretos têm detalhes. Diante de uma situação real, consulte um advogado.',
        },
      },
      {
        heading: 'Invasão de dispositivo: o artigo 154-A',
        body: [
          'É o artigo central do Código Penal para quem trabalha com segurança. Ele foi criado em 2012 pela Lei 12.737, conhecida como Lei Carolina Dieckmann, e mudado em 2021 pela Lei 14.155.',
          'Pune quem invade dispositivo de uso alheio, conectado ou não à internet, com o fim de obter, adulterar ou destruir dados **sem autorização** do usuário, ou de instalar vulnerabilidades para obter vantagem ilícita. A pena é de reclusão de 1 a 4 anos, e multa.',
          'A mudança de 2021 é a que mais importa. O texto original exigia a **violação indevida de mecanismo de segurança**. Essa expressão saiu do artigo. Hoje a lei não pergunta se havia senha; pergunta se havia autorização.',
        ],
        table: {
          headers: ['Situação', 'Efeito no artigo 154-A'],
          rows: [
            ['Invasão simples', 'Reclusão de 1 a 4 anos, e multa'],
            ['Causa prejuízo econômico', 'Aumento de um terço a dois terços'],
            ['Obtém comunicações privadas, segredos comerciais ou controle remoto', 'Reclusão de 2 a 5 anos, e multa'],
            ['Além disso, divulga ou vende os dados', 'Aumento de um a dois terços sobre a pena anterior'],
            ['Produz ou distribui programa **com o intuito** de permitir a invasão', 'Mesma pena da invasão simples'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Ferramentas de segurança são ilegais?',
          text: 'O parágrafo sobre programas exige a **intenção** de permitir a invasão. Uma ferramenta de teste tem uso legítimo. O que documenta a sua intenção é o contexto: contrato, laboratório próprio, finalidade registrada.',
        },
      },
      {
        heading: 'Outros crimes no caminho',
        body: [
          'Um mesmo ataque costuma reunir vários crimes. Conhecer os limites ajuda a entender o que um teste mal planejado pode tocar.',
          'A Lei 15.397, de 2026, alterou várias dessas penas. Textos e cursos anteriores a ela trazem números antigos, inclusive em materiais de concurso.',
        ],
        table: {
          headers: ['Crime', 'O que é', 'Pena hoje', 'Como aparece'],
          rows: [
            ['Fraude eletrônica (art. 171, § 2º-A)', 'Enganar a vítima por rede social, telefone, e-mail falso ou meio parecido', 'Reclusão de 4 a 8 anos, e multa', 'Phishing, falso suporte, golpe do aplicativo'],
            ['Furto por meio eletrônico (art. 155, § 4º-B)', 'Subtrair mediante fraude, usando dispositivo ou programa malicioso', 'Reclusão de 4 a 10 anos, e multa', 'Malware bancário que faz transferências'],
            ['Interceptação (Lei 9.296, art. 10)', 'Interceptar comunicação telefônica ou de dados sem ordem judicial', 'Reclusão de 2 a 4 anos, e multa', 'Capturar o tráfego de outras pessoas em uma rede'],
            ['Interrupção de serviço (art. 266, § 1º)', 'Interromper serviço telemático ou de informação de utilidade pública', 'Reclusão de 2 a 4 anos, e multa', 'Ataque de negação de serviço contra um portal público'],
          ],
        },
      },
      {
        heading: 'Quem guarda os registros, e por quanto tempo',
        body: [
          'O Marco Civil da Internet define o que provedores precisam guardar. Isso importa dos dois lados: para quem mantém um sistema e para quem precisa investigar um acesso.',
        ],
        diagram: {
          title: 'do acesso à identificação',
          actors: ['Autor', 'Provedor de conexão', 'Aplicação', 'Autoridade', 'Justiça'],
          steps: [
            { from: 0, to: 1, label: 'Conecta e recebe um IP' },
            { from: 0, to: 2, label: 'Acessa a conta da vítima', tone: 'attack' },
            { from: 2, to: 2, label: 'Guarda o acesso por 6 meses', tone: 'defense' },
            { from: 1, to: 1, label: 'Guarda a conexão por 1 ano', tone: 'defense' },
            { from: 3, to: 4, label: 'Pede os registros' },
            { from: 4, to: 2, label: 'Ordem: quais IPs acessaram?' },
            { from: 4, to: 1, label: 'Ordem: quem usava este IP?' },
          ],
          caption: 'Os registros são sigilosos e, em regra, entregues por ordem judicial. Se a aplicação não registra a hora com precisão, a corrente se quebra.',
        },
        bullets: [
          '**Provedor de conexão**: registros por **1 ano** (art. 13).',
          '**Aplicação com fins econômicos**: registros de acesso por **6 meses** (art. 15).',
          '**Conteúdo de comunicações privadas**: só com ordem judicial (art. 10).',
        ],
      },
      {
        heading: 'Quem decide levar o caso adiante',
        body: [
          'Na invasão de dispositivo, a regra é que o processo depende da **representação** da vítima: ela precisa dizer que quer a investigação. É o que está no artigo 154-B. A exceção são os crimes contra a administração pública e contra empresas concessionárias de serviços públicos, em que essa manifestação não é necessária.',
          'Na prática, isso derruba uma ideia perigosa: a de que "ninguém vai reclamar". Testar por conta própria um portal de prefeitura ou o sistema de uma concessionária de energia não depende da boa vontade do dono para virar um caso.',
          'O lugar do servidor também conta. Na fraude eletrônica e no furto por meio eletrônico, usar um servidor mantido fora do país **aumenta** a pena de um a dois terços. Alugar uma máquina no exterior não tira ninguém do alcance da lei brasileira.',
        ],
      },
      {
        heading: 'Se a vítima for você ou a sua empresa',
        body: [
          'O impulso é formatar a máquina e trocar tudo. Isso resolve o incômodo e apaga a prova. Uma ordem melhor:',
        ],
        bullets: [
          '**Contenha sem destruir**: isole da rede e troque credenciais por outro equipamento. Não reinstale ainda.',
          '**Preserve**: copie registros antes que o prazo de guarda vença, com data, hora e fuso. Uma captura de tela ajuda, mas o registro original vale mais.',
          '**Anote a sequência**: quem viu, quando e o que fez depois. Uma folha escrita na hora vale mais do que a memória de um mês depois.',
          '**Procure a polícia e um advogado**: os registros nos provedores têm prazo, e o pedido à Justiça leva tempo.',
          '**Não revide**: entrar no servidor do atacante é outra invasão. Muitas vezes, a máquina é de outra vítima.',
        ],
      },
      {
        heading: 'LGPD: quando a falha expõe pessoas',
        body: [
          'Se um incidente pode causar risco ou dano relevante aos titulares, o controlador precisa comunicar a ANPD e as próprias pessoas. A Resolução nº 15 de 2024 fixou o prazo em **três dias úteis**, contados de quando o controlador soube que dados pessoais foram afetados.',
          'Isso muda o trabalho técnico. Quem investiga precisa responder cedo: quais dados, de quantas pessoas, com qual proteção. Uma comunicação incompleta pode ser complementada depois, em até vinte dias úteis; o silêncio, não.',
          'Também muda o pentest. Encontrar uma tabela de clientes durante um teste é tratar dados pessoais. Colete o mínimo que prova a falha, mascare e apague. Dez registros não provam mais do que um.',
        ],
      },
      {
        heading: 'Boa intenção ajuda, mas não autoriza',
        body: [
          'Em 2022, o Departamento de Justiça dos Estados Unidos orientou seus procuradores a **não processar** pesquisa de segurança feita de boa-fé. A definição tem três partes: finalidade de testar ou corrigir, cuidado para não causar dano e uso da informação para melhorar a segurança. O mesmo texto diz que achar falhas para extorquir o dono não é boa-fé.',
          'Essa é uma política de lá, voltada à lei de lá. Os artigos brasileiros que lemos **não trazem uma exceção escrita para pesquisadores**. Não conte com a política americana para um teste feito no Brasil.',
          'O que protege você aqui é a autorização, prévia e por escrito. Ela pode vir de um contrato, de uma ordem de serviço do seu empregador ou das regras de um programa público. As duas próximas aulas tratam disso.',
        ],
      },
    ],
    workedExample: {
      title: 'analisar um caso com quatro perguntas',
      intro: 'Um estudante percebe que o portal da faculdade mostra o boletim pelo número na URL. Ele troca o número, vê a nota de um colega e escreve um programa que baixa 300 boletins "para provar a gravidade". Depois avisa a TI.',
      steps: [
        { text: '**De quem é o sistema?** Da faculdade. Ser aluno permite usar o portal, e não testar a segurança dele.' },
        { text: '**Havia autorização para esta ação?** Não. O portal permitia ver o próprio boletim. A partir do primeiro boletim alheio, ele saiu do que lhe foi concedido.' },
        { text: '**O que foi obtido?** Dados pessoais de 300 pessoas. A faculdade agora precisa avaliar uma comunicação de incidente, e o autor está no centro dela.' },
        { text: '**O que teria bastado?** Perceber o número na URL e avisar, sem trocar. Se já tivesse visto um boletim alheio por acidente, parar ali, não guardar cópia e relatar exatamente o que fez.' },
      ],
      conclusion: 'A falha é da faculdade; a coleta é do estudante. Uma coisa não anula a outra. De 0 a 300 registros, a gravidade da falha é a mesma. A do comportamento, não.',
    },
    commonErrors: [
      {
        error: 'Achar que "sem senha" significa "liberado"',
        consequence: 'O texto atual do artigo 154-A não exige que uma proteção tenha sido quebrada.',
        detection: 'Antes de abrir um sistema, complete a frase: "posso fazer isto porque ___ autorizou". Facilidade técnica não completa a frase.',
      },
      {
        error: 'Citar penas de material antigo',
        consequence: 'Contratos, treinamentos e relatórios saem errados. Em 2026, várias penas mudaram.',
        detection: 'Confira a versão compilada no site do Planalto. Ela mostra, em cada trecho, a lei que deu a redação.',
      },
      {
        error: 'Capturar o tráfego de uma rede compartilhada para estudar',
        consequence: 'A captura inclui comunicações de outras pessoas, o que é assunto da lei de interceptação.',
        detection: 'Verifique se a sua captura tem endereços que não são seus. Para estudar, use uma rede isolada ou arquivos de exemplo.',
      },
    ],
    realWorldCase: {
      title: 'Programa espião no computador da ex-namorada',
      year: '2019',
      target: 'Uma pessoa, no Distrito Federal',
      cveOrRef: 'TJDFT, acórdão 1202678',
      impact: 'O réu monitorou à distância mensagens, e-mails e redes sociais. A condenação por invasão qualificada (art. 154-A, § 3º) foi mantida, com redução da pena.',
      attackVector: 'Ele instalou programas que registravam as teclas e davam acesso a quase toda a informação privada. A defesa alegou que a máquina não tinha senha e que havia permissão de uso.',
      lesson: 'O tribunal entendeu que instalar um programa espião é incompatível com uma autorização tácita para usar o computador. Autorização vale para o que foi autorizado.',
    },
    quickCheck: {
      question: 'O que a Lei 14.155, de 2021, mudou no crime de invasão de dispositivo?',
      options: [
        'Retirou do texto a exigência de violar um mecanismo de segurança.',
        'Passou a punir somente invasões feitas a partir de outro país.',
        'Criou uma exceção para quem avisa o dono depois do acesso.',
        'Limitou o crime a dispositivos que estejam ligados à internet.',
      ],
      correctIndex: 0,
      explanation: 'A redação de 2012 falava em violação indevida de mecanismo de segurança; a atual, não. O artigo vale para dispositivo conectado ou não e não traz exceção para quem avisa.',
    },
    extraChecks: [
      {
        question: 'Uma aplicação comercial guarda registros de acesso por 30 dias. Qual é o problema?',
        options: [
          'Nenhum, porque a guarda só é obrigatória quando há um processo aberto.',
          'O prazo é longo demais, e a LGPD manda apagar os registros em uma semana.',
          'O Marco Civil exige 6 meses de registros de acesso para esse tipo de aplicação.',
          'O Marco Civil exige que o conteúdo das mensagens também seja guardado por 1 ano.',
        ],
        correctIndex: 2,
        explanation: 'O artigo 15 fixa 6 meses para aplicações com fins econômicos. O prazo de 1 ano é dos registros de conexão, e nenhum dos dois trata do conteúdo.',
      },
      {
        question: 'Um golpista convence a vítima, por mensagem, a informar o código do banco. Qual crime descreve melhor o ato?',
        options: [
          'Invasão de dispositivo, porque o celular da vítima foi usado no golpe.',
          'Fraude eletrônica, porque a vítima foi enganada e forneceu a informação.',
          'Interceptação de dados, porque o código passou pela rede da operadora.',
          'Interrupção de serviço, porque a vítima perdeu o acesso à conta dela.',
        ],
        correctIndex: 1,
        explanation: 'O artigo 171, § 2º-A, trata da fraude com informações fornecidas pela vítima induzida a erro por redes sociais, telefone, e-mail ou meio parecido.',
      },
      {
        question: 'Na terça-feira, a empresa confirma que dados pessoais vazaram, com risco relevante para as pessoas. O que fazer com a ANPD?',
        options: [
          'Aguardar o fim da investigação e enviar um relatório único e completo.',
          'Avisar somente se algum cliente reclamar ou se o caso sair na imprensa.',
          'Avisar em até trinta dias corridos, contados da correção da falha.',
          'Comunicar em até três dias úteis e complementar o que faltar depois.',
        ],
        correctIndex: 3,
        explanation: 'O prazo conta do conhecimento de que dados pessoais foram afetados. A regulamentação permite complementar a comunicação em até vinte dias úteis.',
      },
      {
        question: 'Por que a política americana de 2022 sobre pesquisa de boa-fé não protege um teste feito no Brasil sem autorização?',
        options: [
          'Porque ela orienta procuradores dos EUA e não altera a lei brasileira.',
          'Porque ela só vale para falhas encontradas em sistemas do governo.',
          'Porque ela exige que o pesquisador tenha diploma na área técnica.',
          'Porque ela foi escrita para casos de extorsão e não de pesquisa.',
        ],
        correctIndex: 0,
        explanation: 'É uma orientação interna sobre a aplicação de uma lei dos Estados Unidos. No Brasil, o que sustenta o teste é a autorização do responsável pelo sistema.',
      },
    ],
    sources: [
      { title: 'Código Penal compilado (arts. 154-A, 155, 171 e 266)', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' },
      { title: 'Lei 12.737/2012', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm' },
      { title: 'Lei 14.155/2021', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14155.htm' },
      { title: 'Lei 15.397/2026', url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15397.htm' },
      { title: 'Lei 9.296/1996 (interceptação)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9296.htm' },
      { title: 'Marco Civil da Internet', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm' },
      { title: 'ANPD: Resolução nº 15/2024, comunicação de incidentes', url: 'https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024' },
      { title: 'TJDFT: instalação de programa espião (2019)', url: 'https://www.tjdft.jus.br/consultas/jurisprudencia/informativos/2019/informativo-de-jurisprudencia-n-401/instalacao-de-programa-espiao-em-computador-2013-monitoracao-remota-de-dados-privados-2013-invasao-de-dispositivo-informatico-qualificada' },
      { title: 'Departamento de Justiça dos EUA: política de 2022', url: 'https://www.justice.gov/archives/opa/pr/department-justice-announces-new-policy-charging-cases-under-computer-fraud-and-abuse-act' },
    ],
  },
  {
    id: 'l-12-03',
    title: 'Autorização e Escopo: O Documento Que Protege Todo Mundo',
    durationMin: 40,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Quem pode autorizar um teste, o que precisa estar escrito e como evitar que um trabalho legítimo termine em prisão, processo ou sistema fora do ar.',
    objectives: [
      'Verificar se quem autoriza tem poder sobre cada alvo do teste',
      'Escrever alvos, limites, janela, contatos e regras de dados sem deixar brechas',
      'Impedir por código que uma ferramenta saia do escopo combinado',
    ],
    sections: [
      {
        heading: 'Presos com a autorização no bolso',
        body: [
          'Iowa, Estados Unidos, 2019. Dois consultores da Coalfire entram de madrugada em um tribunal para testar a segurança física. A polícia chega. Eles mostram a carta de autorização e explicam o trabalho.',
          'Os dois foram presos e acusados. O contrato era com o Poder Judiciário do estado, mas o prédio era do **condado**, e o xerife não reconheceu o direito do estado de autorizar aquela entrada.',
          'As acusações caíram em 2020. O acordo na Justiça, de 600 mil dólares, só veio em janeiro de 2026. A autorização existia. O problema foi outro: **quem assinou podia autorizar aquele alvo?**',
        ],
      },
      {
        heading: 'Quem pode dizer sim',
        body: [
          'Autorização só vale quando vem de quem tem poder sobre o alvo. Parece óbvio até você listar quem está envolvido em um site comum: a empresa dona da marca, a agência que o desenvolveu, o provedor de nuvem, o serviço de pagamento e o de e-mail.',
          'O guia PTES resume bem: o cliente **não fala pelos seus fornecedores**. A permissão dele cobre o que é dele. Para o resto, é preciso verificar as regras do fornecedor ou obter permissão separada.',
        ],
        table: {
          headers: ['Alvo', 'Quem autoriza', 'Pergunta a fazer'],
          rows: [
            ['Servidor próprio da empresa', 'Diretoria ou responsável com poder de assinar', 'Esta pessoa pode assumir compromissos pela empresa?'],
            ['Sistema em nuvem', 'Cliente, dentro da política do provedor', 'O que a política do provedor proíbe ou exige avisar?'],
            ['Software como serviço', 'O fornecedor do serviço', 'Há programa de testes ou autorização por escrito?'],
            ['Prédio alugado', 'Empresa **e** administração do prédio', 'Quem responde pela portaria e pelo alarme?'],
            ['Celular pessoal de funcionário', 'O próprio funcionário', 'Precisamos mesmo dele? Em geral, deixe de fora'],
          ],
        },
      },
      {
        heading: 'O que precisa estar escrito',
        body: [
          'Dois documentos costumam andar juntos. O **contrato** trata de preço, prazo, sigilo e responsabilidade. As **regras de engajamento** dizem como o teste acontece. Um bom conjunto responde a oito perguntas.',
        ],
        bullets: [
          '**Quem autoriza**: nome, cargo, assinatura e o poder de assinar pelo alvo.',
          '**O que será testado**: domínios, endereços, aplicativos e contas de teste, um por um.',
          '**O que fica de fora**: terceiros, sistemas frágeis e o que não pode parar.',
          '**Quais técnicas**: o que é permitido, o que exige aviso antes e o que é proibido.',
          '**Quando**: datas, horários e fuso.',
          '**Quem chamar**: contato de emergência dos dois lados, com telefone, e uma palavra para parar tudo.',
          '**O que fazer com dados**: coleta mínima, guarda cifrada e data para apagar.',
          '**Como termina**: relatório, limpeza do que foi instalado e prazo para novo teste.',
        ],
        callout: {
          type: 'warning',
          title: 'Sem assinatura, sem teste',
          text: 'Nem "só uma olhada rápida". O reconhecimento ativo, como uma varredura de portas, já é parte do teste. Combine o início por escrito e espere o documento assinado.',
        },
      },
      {
        heading: 'As perguntas da reunião de escopo',
        body: [
          'Um bom escopo nasce de uma conversa de uma hora, antes de qualquer proposta. Leve estas perguntas e anote as respostas com as palavras do cliente.',
        ],
        table: {
          headers: ['Pergunta', 'Por que ela importa'],
          rows: [
            ['O que mais preocupa vocês?', 'Define o objetivo. "Alguém alterar um preço" leva a um teste diferente de "vazar cadastros"'],
            ['O que não pode parar, e quando?', 'Revela fechamento de mês, campanhas e sistemas antigos que caem com uma varredura'],
            ['Quem hospeda e quem mantém cada sistema?', 'Mostra os terceiros que precisam autorizar ou ficar de fora'],
            ['Quem deve saber do teste?', 'Se o SOC não souber, o teste mede a reação dele, mas alguém acima precisa saber'],
            ['Há ambiente de homologação igual ao real?', 'Permite testar o que seria arriscado demais em produção'],
            ['Quem vai corrigir o que encontrarmos?', 'Sem um responsável, o relatório vira arquivo'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Confira os endereços você mesmo',
          text: 'Clientes erram faixas de IP, e servidores mudam de dono. Antes do início, consulte a quem pertence cada endereço da lista. Um dígito trocado coloca a sua varredura na rede de um desconhecido.',
        },
      },
      {
        heading: 'O dia do teste',
        body: [
          'O documento serve para ser usado durante o trabalho, e não só guardado. Veja como ele conduz um dia em que algo sai do previsto.',
        ],
        diagram: {
          title: 'um teste que encontra uma invasão real',
          actors: ['Equipe de teste', 'Contato do cliente', 'SOC do cliente', 'Alvo'],
          steps: [
            { from: 0, to: 1, label: 'Início da janela, IPs de origem' },
            { from: 0, to: 3, label: 'Testes combinados' },
            { from: 2, to: 1, label: 'Alerta: é a equipe de teste?' },
            { from: 1, to: 2, label: 'Confirmado pelos IPs', tone: 'defense' },
            { from: 3, to: 0, label: 'Arquivo malicioso que não é nosso', tone: 'attack' },
            { from: 0, to: 1, label: 'Paramos. Há sinal de outro invasor', tone: 'defense' },
            { from: 1, to: 2, label: 'Abre um incidente de verdade', tone: 'defense' },
          ],
          caption: 'O passo 6 só funciona se as regras disserem o que fazer nesse caso. Continuar testando apagaria os vestígios do invasor.',
        },
      },
      {
        heading: 'Limites que evitam desastre',
        body: [
          'Alguns limites aparecem em quase todo escopo sério. Cada um deles existe porque algo já deu errado em algum lugar.',
        ],
        bullets: [
          '**Negação de serviço**: proibida, a menos que seja o objetivo, com ambiente e horário próprios.',
          '**Dados reais**: provar o acesso com um registro mascarado, sem copiar a base.',
          '**Engenharia social**: pretextos aprovados antes. Nada de doença na família, demissão ou bônus falso.',
          '**Persistência**: tudo o que for instalado é listado e removido no fim.',
          '**Novos alvos**: descobriu outro sistema? Pare, escreva e espere o aditivo. Achar não é estar autorizado.',
        ],
      },
      {
        heading: 'O diário que responde por você',
        body: [
          'Três semanas depois, o cliente pergunta: "Vocês derrubaram nosso servidor na quarta-feira?". Quem tem um diário responde em cinco minutos. Quem não tem começa uma discussão.',
          'Registre cada ação com hora e fuso, endereço de origem, alvo, comando e resultado. Anote também as pausas e os telefonemas. Se instalou algo, escreva onde está, no momento em que instalou: essa lista é a base da limpeza no final.',
          'Uma linha suficiente: `2027-01-12 23:14 -03 | 198.51.100.7 → 203.0.113.4 | varredura de portas, 100 por segundo | sem impacto`. O diário protege o cliente, que consegue separar o teste de um ataque, e protege você, que consegue provar o que não fez.',
        ],
      },
      {
        heading: 'Funcionário também precisa de autorização',
        body: [
          'Trabalhar na empresa não autoriza a testá-la. O analista que varre a rede "para ajudar" pode derrubar um equipamento antigo, disparar um incidente e ficar sem explicação formal para o que fez.',
          'O remédio é leve: uma ordem de serviço ou política que diga quem faz testes internos, em quais sistemas e com qual aviso. Equipes de segurança costumam ter uma autorização permanente, com limites, renovada todo ano. Peça a sua por escrito, mesmo que o chefe diga que não precisa. Se ele mudar de empresa, a conversa vai embora com ele, e o documento fica.',
        ],
      },
    ],
    workedExample: {
      title: 'uma trava de escopo em código',
      intro: 'Erros de digitação acontecem às duas da manhã. Este programa fica na frente das suas ferramentas e recusa qualquer alvo que não esteja no escopo assinado.',
      steps: [
        {
          text: 'Escreva o escopo como dados. As exclusões vencem as inclusões, e a janela tem início e fim com fuso.',
          code: `import ipaddress
from datetime import datetime, timezone

ESCOPO = {
    "redes": ["203.0.113.0/28"],
    "dominios": ["loja.exemplo.com.br"],
    "excluidos": ["203.0.113.5", "pagamentos.loja.exemplo.com.br"],
    "inicio": "2027-01-11T22:00:00-03:00",
    "fim": "2027-01-15T06:00:00-03:00",
}`,
        },
        {
          text: 'Negue por padrão. A função só devolve `True` quando uma regra permite. Subdomínios não entram sozinhos: ou estão na lista, ou estão fora.',
          code: `def permitido(alvo, agora=None):
    agora = agora or datetime.now(timezone.utc)
    inicio, fim = (datetime.fromisoformat(ESCOPO[k]) for k in ("inicio", "fim"))
    if not inicio <= agora <= fim or alvo in ESCOPO["excluidos"]:
        return False
    if alvo in ESCOPO["dominios"]:
        return True
    try:
        ip = ipaddress.ip_address(alvo)
    except ValueError:
        return False
    return any(ip in ipaddress.ip_network(r) for r in ESCOPO["redes"])`,
        },
        {
          text: 'Teste as recusas, que são o motivo de o programa existir.',
          code: `dentro = datetime.fromisoformat("2027-01-12T23:00:00-03:00")
depois = datetime.fromisoformat("2027-01-15T06:01:00-03:00")

assert permitido("203.0.113.4", dentro)
assert permitido("loja.exemplo.com.br", dentro)
assert not permitido("203.0.113.5", dentro)                     # excluído
assert not permitido("203.0.113.16", dentro)                    # fora da rede
assert not permitido("pagamentos.loja.exemplo.com.br", dentro)  # terceiro
assert not permitido("203.0.113.4", depois)                     # fora da janela
print("trava funcionando")`,
        },
      ],
      conclusion: 'Junte os três blocos em um arquivo e execute: a saída é `trava funcionando`. Observe o endereço `.16`: a rede `/28` vai de `.0` a `.15`, e um dígito a mais já seria o servidor de outra pessoa.',
    },
    commonErrors: [
      {
        error: 'Escopo com "todos os sistemas da empresa"',
        consequence: 'Inclui o que a empresa não controla e deixa a equipe sem critério quando descobre algo novo.',
        detection: 'Entregue o escopo a alguém de fora e peça a lista exata de alvos. Se a pessoa precisar adivinhar, reescreva.',
      },
      {
        error: 'Contato de emergência que não atende',
        consequence: 'O sistema cai às 3h, e ninguém com poder de decisão é encontrado.',
        detection: 'Ligue para os números de emergência antes do início, no mesmo horário do teste.',
      },
      {
        error: 'Autorização por mensagem de aplicativo',
        consequence: 'Falta o cargo, o alvo e o limite. Em uma disputa, cada lado lê a conversa de um jeito.',
        detection: 'Confira se o documento assinado cita alvo, data e responsável. Se algum faltar, não comece.',
      },
    ],
    browserLab: scopeLab,
    realWorldCase: {
      title: 'Consultores presos em um tribunal',
      year: '2019–2026',
      target: 'Dois consultores da Coalfire em Dallas County, Iowa',
      cveOrRef: 'Acordo de US$ 600 mil',
      impact: 'Os dois foram presos e acusados. As acusações foram retiradas em 2020, e o processo que moveram terminou em acordo em janeiro de 2026. O condado não admitiu culpa.',
      attackVector: 'O Poder Judiciário de Iowa contratou testes que permitiam técnicas como abrir fechaduras. O prédio, porém, era administrado pelo condado, que não participou da autorização.',
      lesson: 'Verifique quem controla cada alvo e avise quem pode reagir ao teste. Combinar o teste com o condado poderia ter evitado mais de seis anos de disputa.',
    },
    quickCheck: {
      question: 'O cliente contrata um teste do site dele. O pagamento é processado em uma página de outra empresa. O que fazer com essa página?',
      options: [
        'Testar, porque o contrato cobre tudo o que aparece no fluxo de compra.',
        'Deixar fora até haver permissão da empresa que presta o serviço.',
        'Testar só com varredura leve, que não chega a configurar um ataque.',
        'Testar e avisar a outra empresa se alguma falha séria for encontrada.',
      ],
      correctIndex: 1,
      explanation: 'O cliente não pode autorizar em nome do fornecedor. Procure a política de testes ou o programa dele, ou obtenha permissão separada.',
    },
    extraChecks: [
      {
        question: 'Durante um teste, você descobre um servidor da empresa que não está no escopo e parece muito vulnerável. Qual é a conduta correta?',
        options: [
          'Explorar rapidamente, já que o dono é o mesmo cliente do contrato.',
          'Ignorar e não citar no relatório, porque não faz parte do trabalho.',
          'Registrar, avisar o contato e esperar a inclusão por escrito.',
          'Fazer apenas a prova de conceito e anexar o resultado como bônus.',
        ],
        correctIndex: 2,
        explanation: 'O cliente quer saber, e você ainda não pode testar. Avisar resolve as duas coisas. O aditivo por escrito amplia a autorização.',
      },
      {
        question: 'Qual cláusula protege melhor os dados pessoais em um pentest?',
        options: [
          'Provar o acesso com um registro mascarado e apagar tudo na data definida.',
          'Copiar a base completa para que o cliente avalie o tamanho da exposição.',
          'Guardar as evidências por tempo indeterminado, em um servidor da equipe.',
          'Enviar as amostras por e-mail ao cliente assim que forem encontradas.',
        ],
        correctIndex: 0,
        explanation: 'Um registro prova a falha tão bem quanto todos. Copiar a base ou guardá-la sem prazo cria um segundo vazamento possível.',
      },
      {
        question: 'O que o caso dos consultores presos em Iowa ensina sobre autorização?',
        options: [
          'Que testes de segurança física devem ser feitos apenas em horário comercial.',
          'Que um contrato assinado dispensa a equipe de levar documentos no dia.',
          'Que a polícia precisa aprovar previamente qualquer teste de invasão.',
          'Que é preciso confirmar se quem assina tem poder sobre aquele alvo.',
        ],
        correctIndex: 3,
        explanation: 'O estado contratou, mas o prédio era do condado. A autorização existia e veio de quem não tinha o controle reconhecido sobre o local.',
      },
      {
        question: 'No meio do teste, você encontra um programa malicioso que sua equipe não instalou. O que fazer primeiro?',
        options: [
          'Remover o programa, para proteger o cliente enquanto o teste continua.',
          'Seguir o plano e descrever o achado no relatório final da semana.',
          'Executar o programa em um servidor do cliente para ver o que ele faz.',
          'Parar, preservar o que encontrou e acionar o contato de emergência.',
        ],
        correctIndex: 3,
        explanation: 'Pode haver um invasor real. Remover, executar ou continuar testando altera evidências de que a resposta ao incidente vai precisar.',
      },
    ],
    sources: [
      { title: 'PTES: acordos antes do teste', url: 'https://pentest-standard.readthedocs.io/en/latest/preengagement_interactions.html' },
      { title: 'NIST SP 800-115: guia de testes de segurança', url: 'https://csrc.nist.gov/pubs/sp/800/115/final' },
      { title: 'KCCI: acordo no caso dos consultores da Coalfire', url: 'https://www.kcci.com/article/coalfire-contractors-settle-dallas-county-lawsuit/70179636' },
    ],
  },
  {
    id: 'l-12-04',
    title: 'Divulgação Responsável: Avisar Sem Virar Réu',
    durationMin: 40,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como relatar uma falha para que ela seja corrigida, o que esperar de um programa de recompensas e como a empresa deve receber quem avisa.',
    objectives: [
      'Escrever um relato de falha que o responsável consiga reproduzir e corrigir',
      'Ler a política de um programa e saber o que ela autoriza e o que não autoriza',
      'Publicar um `security.txt` válido e montar um canal que responda',
    ],
    sections: [
      {
        heading: 'Cem mil dólares e um contrato de silêncio',
        body: [
          'Novembro de 2016. Dois invasores escrevem à Uber: copiaram dados de 57 milhões de usuários e querem dinheiro. A empresa paga 100 mil dólares em bitcoin, e eles assinam um termo que diz, falsamente, que nenhum dado foi levado.',
          'O chefe de segurança tinha prestado depoimento a um órgão federal **dez dias antes** de saber da invasão. Não contou nada, e chamou o pagamento de programa de recompensas.',
          'Em 2022, um júri o condenou por obstrução e por ocultar um crime. Recompensar quem avisa é saudável. Usar a recompensa para **esconder** um vazamento é outra coisa.',
        ],
      },
      {
        heading: 'Relato, recompensa ou extorsão',
        body: [
          'As três situações começam iguais: alguém de fora sabe de uma falha e escreve para a empresa. O que muda é a condição que vem junto.',
        ],
        table: {
          headers: ['Situação', 'Como começa', 'O que a define'],
          rows: [
            ['Relato de boa-fé', '"Encontrei isto, assim se reproduz"', 'Informação entregue sem condição'],
            ['Programa de recompensa', 'A empresa publicou regras antes', 'Autorização, escopo e valores conhecidos'],
            ['Extorsão', '"Pague ou eu publico"', 'Ameaça ligada ao pagamento'],
          ],
        },
        callout: {
          type: 'danger',
          title: 'Cuidado com a frase',
          text: 'Perguntar se existe um programa de recompensas é normal. Escrever "só conto os detalhes depois do pagamento" transforma um relato em ameaça, mesmo que você não tenha pensado assim. Entregue a informação primeiro.',
        },
      },
      {
        heading: 'Achou uma falha: o que fazer',
        body: [
          'Suponha que você tenha esbarrado em uma falha usando um serviço normalmente. O caminho seguro é curto.',
        ],
        bullets: [
          '**Pare** no primeiro sinal. Não teste variações, não amplie o acesso, não baixe dados.',
          '**Anote** data, hora, endereço, o que você fez e o que viu, com dados pessoais cobertos.',
          '**Procure o canal**: `/.well-known/security.txt`, página de segurança ou programa público.',
          '**Escreva** um relato claro e entregue tudo o que é necessário para corrigir.',
          '**Combine um prazo** de correção e de publicação, e registre as respostas.',
          '**Sem resposta?** Procure um coordenador, como o CERT.br, que atua como contato nacional de último recurso para incidentes, ou o CERT/CC.',
        ],
        diagram: {
          title: 'divulgação coordenada',
          actors: ['Quem encontrou', 'Empresa', 'Coordenador', 'Público'],
          steps: [
            { from: 0, to: 1, label: 'Relato completo (dia 0)' },
            { from: 1, to: 0, label: 'Recebemos, número do caso', tone: 'defense' },
            { from: 1, to: 0, label: 'Confirmado, correção em 40 dias', tone: 'defense' },
            { from: 0, to: 2, label: 'Se não houver resposta: pede ajuda' },
            { from: 2, to: 1, label: 'Contato e prazo' },
            { from: 1, to: 3, label: 'Correção publicada', tone: 'defense' },
            { from: 0, to: 3, label: 'Detalhes técnicos, com crédito' },
          ],
          caption: 'A ordem dos dois últimos passos é o objetivo de tudo: primeiro a correção chega às pessoas, depois os detalhes.',
        },
      },
      {
        heading: 'Anatomia de um relato que funciona',
        body: [
          'Quem recebe o seu texto não conhece você, tem outros vinte na fila e precisa decidir rápido se é sério. Facilite. Um relato bom cabe em uma tela e tem seis partes:',
        ],
        bullets: [
          '**Título com o efeito**: "Cliente consegue ver notas fiscais de outros clientes", e não "Falha crítica urgente!!!".',
          '**Onde**: endereço, versão do aplicativo, data e hora com fuso.',
          '**Como reproduzir**: passos numerados, a partir de uma conta comum, usando dados seus.',
          '**O que acontece e o que deveria acontecer**: duas frases.',
          '**Até onde você foi**: o que acessou, o que não acessou e que já apagou. É a parte que mais gera confiança.',
          '**Como falar com você** e o prazo que propõe para a próxima conversa.',
        ],
        callout: {
          type: 'tip',
          title: 'Gravidade sem exagero',
          text: 'Descreva quem é afetado e o que o atacante precisa ter. "Qualquer cliente logado vê a nota de outro, trocando um número" convence mais do que uma pontuação máxima sem explicação. Se não sabe o alcance, escreva que não sabe.',
        },
      },
      {
        heading: 'Quando a resposta é ruim',
        body: [
          'Às vezes, o retorno é "isso não é uma falha". Releia seu texto como se fosse a outra pessoa. Quase sempre falta um passo ou o efeito não ficou claro. Reescreva uma vez, com um exemplo mais simples, e pergunte qual parte não foi reproduzida.',
          'Às vezes, é uma ameaça de processo. Não responda no calor do momento, não acesse mais nada, guarde todas as mensagens e procure um advogado antes de escrever de novo. Um coordenador pode assumir a conversa técnica.',
          'E às vezes a falha é corrigida em silêncio, sem agradecimento. É frustrante e acontece. O objetivo era proteger as pessoas que usam o sistema, e isso foi alcançado. Registre a data e siga em frente.',
        ],
      },
      {
        heading: 'Quanto tempo esperar',
        body: [
          'Não existe um prazo único. Prazo curto demais deixa usuários expostos sem correção; prazo infinito tira da empresa o motivo para corrigir. Estas são referências públicas:',
        ],
        table: {
          headers: ['Quem', 'Prazo publicado', 'Observação'],
          rows: [
            ['CERT/CC', '45 dias', 'Pode variar em caso de exploração ativa ou ameaça incomum'],
            ['Google Project Zero', '90 dias', 'Planeja reduzir para 60 em fevereiro de 2027 e para 30 em janeiro de 2028'],
            ['Google Project Zero, falha já explorada', '7 dias', 'O risco de esperar é maior do que o de publicar'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Política deles, não sua permissão',
          text: 'Esses prazos são de equipes que pesquisam em produtos próprios ou instalados por elas. Eles não autorizam testar o servidor de ninguém. E, no Brasil, publicar detalhes de um acesso que não foi autorizado pode piorar a sua situação.',
        },
      },
      {
        heading: 'O que um programa autoriza',
        body: [
          'Um bom programa publica o escopo, as técnicas proibidas e uma cláusula de **porto seguro**, em que a empresa se compromete a não processar quem segue as regras. O modelo da HackerOne, por exemplo, considera a pesquisa de boa-fé uma atividade autorizada.',
          'Leia também o que a cláusula **não** faz. O mesmo modelo avisa que a empresa não pode autorizar testes em infraestrutura de terceiros. É a lição da aula anterior: cada um só autoriza o que é seu.',
          'Quando houver dúvida, pergunte antes, pelo canal do programa, e guarde a resposta. Uma pergunta custa um dia. Um teste fora do escopo pode custar a recompensa, a conta e a proteção.',
        ],
      },
      {
        heading: 'Do outro lado: receber bem quem avisa',
        body: [
          'Toda empresa com um site recebe relatos, mesmo sem programa. A diferença é se eles chegam a alguém que sabe o que fazer ou param na caixa do atendimento.',
          'O padrão `security.txt` (RFC 9116) resolve a primeira parte. É um arquivo de texto em `/.well-known/security.txt` com dois campos obrigatórios: `Contact` e `Expires`. O próprio padrão alerta: publicar o arquivo **não é permissão para testar**. Diga isso na política.',
          'A segunda parte é gente e processo: confirmar o recebimento em até dois dias úteis, dar um número de caso, dizer quando haverá notícia e cumprir. Se dados pessoais foram expostos, o relato pode iniciar a contagem dos três dias úteis da ANPD. Pagar uma recompensa não suspende essa obrigação.',
        ],
      },
    ],
    workedExample: {
      title: 'publicar e conferir um security.txt',
      intro: 'Vamos criar o arquivo e um verificador que você pode colocar no pipeline. O erro mais comum é esquecer a data de validade, e o arquivo vencido passa a não ser confiável.',
      steps: [
        {
          text: 'Escreva o arquivo. A política e o idioma são opcionais, mas poupam tempo de todos.',
          code: `Contact: mailto:seguranca@exemplo.com.br
Expires: 2027-06-30T23:59:00Z
Preferred-Languages: pt, en
Policy: https://exemplo.com.br/politica-de-divulgacao
Canonical: https://exemplo.com.br/.well-known/security.txt`,
        },
        {
          text: 'Escreva o verificador. Ele confere os campos obrigatórios, a repetição de `Expires` e o prazo, que o padrão recomenda ser menor que um ano.',
          code: `from datetime import datetime, timedelta, timezone

def problemas(texto, agora):
    campos = [l.split(":", 1) for l in texto.splitlines() if ":" in l and not l.startswith("#")]
    valores = lambda nome: [v.strip() for k, v in campos if k.strip().lower() == nome]
    erros = []
    if not valores("contact"):
        erros.append("falta Contact")
    if len(valores("expires")) != 1:
        return erros + ["Expires deve aparecer uma vez"]
    fim = datetime.fromisoformat(valores("expires")[0].replace("Z", "+00:00"))
    if fim <= agora:
        erros.append("arquivo vencido")
    elif fim > agora + timedelta(days=365):
        erros.append("validade maior que um ano")
    return erros`,
        },
        {
          text: 'Teste com um arquivo bom, um vencido e um incompleto.',
          code: `hoje = datetime(2026, 12, 27, tzinfo=timezone.utc)
bom = "Contact: mailto:seguranca@exemplo.com.br\\nExpires: 2027-06-30T23:59:00Z"

assert problemas(bom, hoje) == []
assert problemas(bom.replace("2027", "2025"), hoje) == ["arquivo vencido"]
assert problemas(bom.replace("2027", "2029"), hoje) == ["validade maior que um ano"]
assert problemas("Expires: 2027-06-30T23:59:00Z", hoje) == ["falta Contact"]
print("security.txt conferido")`,
        },
      ],
      conclusion: 'Junte os dois blocos de código em um arquivo e execute: a saída é `security.txt conferido`. Agende a verificação toda semana e crie um lembrete 30 dias antes do vencimento.',
    },
    commonErrors: [
      {
        error: 'Relato sem passos para reproduzir',
        consequence: 'A equipe não confirma a falha, fecha o caso, e quem relatou conclui que foi ignorado.',
        detection: 'Peça a um colega que reproduza só com o texto. Se ele fizer uma pergunta, a resposta está faltando no relato.',
      },
      {
        error: 'Ameaçar processar quem avisa',
        consequence: 'O próximo pesquisador fica calado ou publica direto, e a empresa descobre a falha pelo ataque.',
        detection: 'Simule um relato externo e acompanhe por onde ele passa e qual resposta sai.',
      },
      {
        error: 'Recompensar para não comunicar um vazamento',
        consequence: 'A obrigação legal continua, agora com um registro de que a empresa sabia e escondeu.',
        detection: 'Exija que todo pagamento de recompensa passe pela pergunta: houve acesso a dados pessoais? Quem do jurídico avaliou?',
      },
    ],
    browserLab: authorizationLab,
    realWorldCase: {
      title: 'Uber: a recompensa usada para esconder',
      year: '2016–2025',
      target: 'Dados de cerca de 57 milhões de usuários da Uber',
      cveOrRef: 'Estados Unidos v. Sullivan',
      impact: 'A invasão só foi divulgada em novembro de 2017. O ex-chefe de segurança foi condenado em 2022 e recebeu três anos de liberdade condicional. O tribunal de apelação manteve a condenação em 2025.',
      attackVector: 'A empresa pagou 100 mil dólares aos invasores e exigiu termos de sigilo com a afirmação falsa de que nenhum dado fora copiado. Depois disso, os mesmos invasores atacaram outra empresa.',
      lesson: 'Programa de recompensa tem regras publicadas antes e não substitui a comunicação legal. Pagar pelo silêncio deixou outras vítimas no caminho.',
    },
    quickCheck: {
      question: 'Um site publica um `security.txt` com e-mail de contato e nada mais. O que isso autoriza?',
      options: [
        'Testes leves, desde que o relatório seja enviado ao e-mail indicado.',
        'Qualquer teste, porque o arquivo equivale a um programa público.',
        'Nenhum teste: o arquivo só informa para onde enviar um relato.',
        'Testes automáticos, mas não a exploração manual das falhas.',
      ],
      correctIndex: 2,
      explanation: 'A RFC 9116 trata disso de forma expressa: a presença do arquivo não deve ser lida como permissão. A autorização viria de uma política com escopo.',
    },
    extraChecks: [
      {
        question: 'Qual mensagem transforma um relato de falha em algo próximo de extorsão?',
        options: [
          '"A falha está descrita abaixo. Vocês têm um programa de recompensas?"',
          '"Descrevo a falha abaixo e gostaria de receber crédito na correção."',
          '"Envio os detalhes e pretendo escrever sobre o caso após a correção."',
          '"Achei algo grave. Conto os detalhes ou publico, depende do valor."',
        ],
        correctIndex: 3,
        explanation: 'A ameaça condicionada ao pagamento é o que define a extorsão. Perguntar por recompensa, pedir crédito e combinar uma publicação são práticas comuns.',
      },
      {
        question: 'Você relatou uma falha séria há 30 dias e não teve resposta alguma. Qual é o melhor próximo passo?',
        options: [
          'Publicar os detalhes em rede social, marcando os clientes da empresa.',
          'Procurar um coordenador, como o CERT/CC, com o histórico dos contatos.',
          'Explorar a falha de novo e anexar mais dados, para mostrar a gravidade.',
          'Vender a informação a um terceiro que tenha contato com a empresa.',
        ],
        correctIndex: 1,
        explanation: 'O coordenador tem canais e credibilidade para chegar à pessoa certa e ajuda a combinar o prazo. Novos acessos só aumentam o seu risco.',
      },
      {
        question: 'Um pesquisador relata que conseguiu ver cadastros de clientes. A empresa corrige e paga a recompensa. O que falta?',
        options: [
          'Avaliar se o caso exige comunicar a ANPD e os titulares, dentro do prazo.',
          'Pedir ao pesquisador um termo dizendo que nenhum dado foi acessado.',
          'Retirar o programa do ar, para evitar que outras pessoas façam testes.',
          'Nada, porque o pagamento encerra o caso e o relato foi de boa-fé.',
        ],
        correctIndex: 0,
        explanation: 'A obrigação da LGPD depende do risco aos titulares, e não de quem encontrou a falha. Um termo falso foi justamente parte do problema no caso Uber.',
      },
      {
        question: 'O programa de uma empresa tem porto seguro. Durante o teste, você chega a um servidor de um fornecedor dela. O que vale?',
        options: [
          'O porto seguro cobre o fornecedor, pois o caminho começou no programa.',
          'O porto seguro cobre o fornecedor se a falha for de gravidade alta.',
          'O porto seguro não alcança terceiros: pare e informe pelo programa.',
          'O porto seguro deixa de valer para todo o teste já feito no programa.',
        ],
        correctIndex: 2,
        explanation: 'Cada organização só autoriza o que controla. O modelo da HackerOne diz isso de forma explícita sobre infraestrutura de terceiros.',
      },
    ],
    sources: [
      { title: 'RFC 9116: security.txt', url: 'https://www.rfc-editor.org/rfc/rfc9116.html' },
      { title: 'CERT/CC: guia de divulgação coordenada', url: 'https://certcc.github.io/CERT-Guide-to-CVD/' },
      { title: 'CERT/CC: política de divulgação (45 dias)', url: 'https://certcc.github.io/certcc_disclosure_policy/' },
      { title: 'Google Project Zero: política de divulgação', url: 'https://projectzero.google/vulnerability-disclosure-policy.html' },
      { title: 'HackerOne: modelo de porto seguro', url: 'https://docs.hackerone.com/en/articles/8494525-gold-standard-safe-harbor-statement' },
      { title: 'CERT.br', url: 'https://www.cert.br/' },
      { title: 'Departamento de Justiça dos EUA: condenação no caso Uber', url: 'https://www.justice.gov/usao-ndca/pr/former-chief-security-officer-uber-convicted-federal-charges-covering-data-breach' },
      { title: 'The Record: condenação mantida em 2025', url: 'https://therecord.media/joe-sullivan-former-uber-executive-conviction-upheld' },
    ],
  },
];

/** Vem antes dos demais (número 00) porque o resto do curso ensina técnicas que exigem autorização. */
export const ethicsModule: CourseModule = {
  id: 'mod-12',
  number: '00',
  title: 'Antes de Começar: Ética, Autorização & Lei',
  subtitle: 'O que você pode testar, com autorização de quem e como relatar uma falha, com dois laboratórios no navegador.',
  category: 'fundamentos',
  aiFocus: false,
  icon: 'Scale',
  accentColor: 'emerald',
  estimatedHours: 160 / 60,
  tags: ['Ética', 'Lei', 'Autorização', 'Escopo', 'LGPD', 'Bug bounty', 'Carreira'],
  lessons,
};

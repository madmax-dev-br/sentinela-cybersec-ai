import { CourseModule, Lesson } from '../types/course';
import { riskLessonsPart2 } from './curriculumRiskPart2';

const lessons: Lesson[] = [
  {
    id: 'l-17-01',
    title: 'Risco sem Jargão: Uma Conta que Cabe na Reunião',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Escrever um risco em uma frase, estimá-lo com faixas em vez de cores e decidir o que tratar, o que aceitar e quem assina.',
    objectives: [
      'Escrever um risco que possa ser discutido, medido e tratado',
      'Estimar frequência e perda com faixas e simular milhares de anos em segundos',
      'Comparar controles pelo risco que sobra, e não pela lista de recursos',
    ],
    sections: [
      {
        heading: 'Um portal sem segundo fator',
        body: [
          '12 de fevereiro de 2024. Alguém entra em um portal de acesso remoto da Change Healthcare com uma credencial roubada. O portal não pede **MFA**. Nove dias depois, um ransomware cifra os sistemas.',
          'A empresa processava 15 bilhões de transações de saúde por ano nos Estados Unidos. Farmácias passaram a enviar pedidos à mão, e clínicas tiveram dificuldade para pagar salários.',
          'O portal era uma linha em um inventário. O país inteiro dependia do que havia atrás dele. Medir risco é enxergar essa ligação **antes**.',
        ],
      },
      {
        heading: 'Cinco palavras que as pessoas misturam',
        body: [
          'Em uma reunião, "risco", "ameaça" e "vulnerabilidade" costumam virar sinônimos. A conversa trava, porque cada um fala de uma coisa. Separe os termos com um exemplo só: o sistema de agendamento de uma clínica.',
        ],
        table: {
          headers: ['Termo', 'Pergunta', 'Na clínica'],
          rows: [
            ['Ativo', 'O que tem valor?', 'A agenda e os prontuários'],
            ['Ameaça', 'Quem ou o que pode causar dano?', 'Um grupo de ransomware; também uma enchente'],
            ['Vulnerabilidade', 'Que fraqueza facilita?', 'Acesso remoto só com senha'],
            ['Impacto', 'O que se perde se acontecer?', 'Dias sem atender, dados expostos, multa'],
            ['Risco', 'Com que frequência e quanto?', 'A combinação das quatro linhas acima'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Corrigir uma falha não é o mesmo que reduzir um risco',
          text: 'Uma falha grave em um servidor desligado quase não gera risco. Uma falha mediana no portal que abre a rede inteira gera muito. A nota da falha descreve a falha. O risco depende do que está atrás dela.',
        },
      },
      {
        heading: 'A frase que obriga a pensar',
        body: [
          '"Risco de ransomware" não diz nada que se possa tratar. Use um molde: **alguém** faz **algo**, por **tal caminho**, e isso causa **tal perda**.',
          'Exemplo: "Um grupo criminoso usa a senha vazada de um funcionário no acesso remoto, cifra os servidores e a clínica fica de três a dez dias sem atender". Agora cada pedaço sugere uma pergunta. Quantas contas têm acesso remoto? Qual é a cópia mais recente? Quanto custa um dia parado?',
          'O molde também revela riscos repetidos. Três linhas da planilha com o mesmo caminho e a mesma perda são um risco só. E o contrário: "vazamento de dados" costuma esconder quatro caminhos, com quatro tratamentos.',
        ],
      },
      {
        heading: 'O problema das cores',
        body: [
          'O método mais comum dá notas de 1 a 5 para probabilidade e impacto e pinta uma matriz. O guia do NIST para avaliação de riscos traz tabelas desse tipo, e elas servem para uma primeira triagem. É rápido, e todo mundo entende.',
          'Os limites aparecem na hora de gastar. "Alto" para uma pessoa é "médio" para outra. Dois riscos na mesma casa vermelha podem ter perdas dez vezes diferentes. E não há como responder se vale pagar R$ 60 mil para ir do vermelho ao amarelo.',
          'Uma saída simples é trocar a cor por uma **faixa**. Em vez de "probabilidade alta", diga "entre uma vez a cada cinco anos e uma vez a cada dois". Em vez de "impacto grave", diga "entre R$ 100 mil e R$ 2 milhões". A faixa mostra o tamanho da sua dúvida, e isso é uma informação útil.',
        ],
      },
      {
        heading: 'Como estimar sem inventar',
        body: [
          'A objeção vem sempre: "não temos dados". Quase sempre há mais do que parece, e o objetivo não é acertar o número. É ficar menos errado do que a cor.',
        ],
        bullets: [
          '**Comece pelo absurdo.** A perda pode ser de R$ 1 mil? Não. De R$ 1 bilhão? Não. Aperte os dois lados até sentir dúvida real. Ali está a faixa.',
          '**Use uma faixa de 90%.** Você deve se surpreender só uma vez em cada dez. Se nunca se surpreende, a faixa está larga demais para ajudar.',
          '**Decomponha a perda.** Dias parados vezes receita por dia, mais horas de recuperação, mais advogados e avisos a clientes. Cada parte tem um dono que sabe responder.',
          '**Procure a frequência fora.** Relatórios do setor, seguradoras e o seu próprio histórico de quase acidentes. Anote a fonte ao lado do número.',
          '**Pergunte a três pessoas em separado.** Se as faixas não se tocam, elas imaginaram cenários diferentes. Volte à frase do risco.',
        ],
      },
      {
        heading: 'Simular: cem mil anos em segundos',
        body: [
          'Com as faixas, dá para sortear. O computador finge um ano: sorteia se o incidente ocorreu e quanto custou. Repete cem mil vezes e conta os resultados. O nome é **simulação de Monte Carlo**, e o exemplo desta aula tem menos de trinta linhas.',
          'O ganho está em separar duas respostas. A **média** diz quanto o risco custa ao longo do tempo e serve para comparar com o preço de um controle. A **cauda** mostra o ano ruim, aquele que pode fechar a empresa. Um risco pode ter média pequena e cauda insuportável. A cor única esconde essa diferença.',
          'Um cuidado: a simulação não cria conhecimento. Faixas ruins produzem gráficos bonitos e ruins. Mostre sempre as entradas junto com o resultado.',
        ],
      },
      {
        heading: 'Apetite: a linha decidida antes',
        body: [
          'O **apetite a risco** é quanto a organização aceita perder para fazer o que faz. Quem define é a direção, e não a equipe técnica. Uma boa definição pode ser testada: "aceitamos perder mais de R$ 500 mil em, no máximo, um ano a cada vinte".',
          'Defina a linha **antes** de ver os resultados. Depois, a tentação é mover o limite até o projeto passar. Com a linha pronta, a reunião deixa de discutir medo e passa a discutir qual opção fica abaixo dela.',
        ],
      },
      {
        heading: 'Quatro respostas e o que sobra',
        body: [
          'Todo risco recebe uma resposta. Não responder também é uma escolha: aceitar sem admitir.',
        ],
        table: {
          headers: ['Resposta', 'O que significa', 'Cuidado'],
          rows: [
            ['Reduzir', 'Pôr um controle que diminui a frequência ou a perda', 'Confirme com um teste que ele funciona'],
            ['Evitar', 'Deixar de fazer a atividade', 'Desligar o portal antigo costuma ser o controle mais barato'],
            ['Transferir', 'Seguro ou contrato divide a perda', 'A reputação e a parada continuam sendo suas'],
            ['Aceitar', 'Seguir como está, por decisão', 'Exige nome, data de revisão e motivo'],
          ],
        },
        diagram: {
          title: 'do risco à assinatura',
          actors: ['Equipe técnica', 'Dono do negócio', 'Direção'],
          steps: [
            { from: 2, to: 1, label: 'Define o limite aceitável' },
            { from: 0, to: 1, label: 'Frase do risco e faixas' },
            { from: 1, to: 0, label: 'Corrige as perdas' },
            { from: 0, to: 1, label: 'Opções e risco que sobra', tone: 'defense' },
            { from: 1, to: 1, label: 'Abaixo do limite? Assina' },
            { from: 1, to: 2, label: 'Acima do limite? Escala', tone: 'attack' },
          ],
          caption: 'A equipe técnica informa e recomenda. Quem aceita o risco é quem responde pela perda.',
        },
      },
      {
        heading: 'Risco residual e concentração',
        body: [
          'O que permanece depois do controle é o **risco residual**. Ele nunca é zero, e precisa ser escrito. "Colocamos MFA, risco resolvido" ignora o roubo de sessão, a conta de serviço sem MFA e o fornecedor.',
          'Há um tipo de risco que a planilha linha a linha não mostra: a **concentração**. Dez sistemas dependem do mesmo provedor de identidade. Quarenta clínicas dependem do mesmo processador de pagamentos. Cada linha parece pequena, e todas caem juntas. Pergunte de cada fornecedor: se ele parar por três semanas, o que fazemos no segundo dia?',
          'Por fim, risco muda. Uma empresa comprada traz os portais dela. Reveja o registro em datas fixas e também quando houver aquisição, sistema novo ou incidente em alguém parecido com você.',
        ],
      },
    ],
    workedExample: {
      title: 'comparar dois controles com uma simulação',
      intro: 'A clínica estima o risco da frase acima: entre 0,2 e 0,6 incidentes por ano, com perda entre R$ 100 mil e R$ 2 milhões. O limite aprovado é perder mais de R$ 500 mil em, no máximo, 5% dos anos. Todos os números são fictícios.',
      steps: [
        {
          text: 'Simule um ano. O intervalo entre incidentes é sorteado até o ano acabar. A perda usa uma distribuição em que valores pequenos são comuns e os enormes são raros. O 3,29 é a largura de uma faixa de 90%.',
          code: `import math, random

def ano(freq, perda):
    """Soma as perdas de um ano simulado. freq e perda são faixas (mínimo, máximo)."""
    por_ano = random.uniform(*freq)
    baixo, alto = map(math.log, perda)
    total, t = 0, random.expovariate(por_ano)
    while t < 1:
        total += random.lognormvariate((baixo + alto) / 2, (alto - baixo) / 3.29)
        t += random.expovariate(por_ano)
    return total

def simular(freq, perda, anos=100_000):
    random.seed(17)
    return sorted(ano(freq, perda) for _ in range(anos))`,
        },
        {
          text: 'Resuma com três números: a média, o ano ruim (um em vinte) e a chance de passar do limite.',
          code: `APETITE = 500_000
def resumo(nome, r):
    media = sum(r) / len(r)
    pior = r[int(len(r) * 0.95)]
    acima = sum(x > APETITE for x in r) / len(r)
    print(f"{nome:10} média {media:>9,.0f} | 1 em 20 anos {pior:>9,.0f} | passa do limite {acima:.1%}")`,
        },
        {
          text: 'Compare. O MFA reduz a **frequência**. Uma cópia de segurança isolada e testada reduz a **perda**, porque a clínica volta em horas.',
          code: `resumo("hoje", simular((0.2, 0.6), (100_000, 2_000_000)))
resumo("com MFA", simular((0.05, 0.2), (100_000, 2_000_000)))
resumo("com cópia", simular((0.2, 0.6), (50_000, 400_000)))
# hoje       média   275,299 | 1 em 20 anos 1,455,312 | passa do limite 17.5%
# com MFA    média    87,092 | 1 em 20 anos   580,608 | passa do limite 5.7%
# com cópia  média    69,903 | 1 em 20 anos   350,680 | passa do limite 2.0%`,
        },
        { text: 'As médias dos dois controles são parecidas. O limite separa: só com MFA, a clínica ainda passa dos R$ 500 mil em 5,7% dos anos. Com a cópia, em 2%. O MFA é barato e rápido, então faça já. A cópia é o que leva a clínica para baixo do limite. O próximo passo é simular os dois juntos.' },
      ],
      conclusion: 'A diferença entre 5,7% e 5% é menor do que o erro das estimativas, e ninguém deveria decidir por ela sozinha. O valor do exercício está na conversa: agora dá para perguntar "o que teria de ser verdade para o MFA bastar?" e ir atrás dessa informação.',
    },
    commonErrors: [
      {
        error: 'Registrar vulnerabilidades na planilha de riscos',
        consequence: 'Centenas de linhas técnicas que ninguém da direção consegue priorizar. As perdas que importam somem no meio.',
        detection: 'Leia dez linhas em voz alta. Se não aparecer quem age e o que se perde, são tarefas de correção, e não riscos.',
      },
      {
        error: 'Aceitar um risco sem dono e sem data',
        consequence: 'A exceção "por três meses" completa quatro anos, e ninguém lembra por que existe.',
        detection: 'Filtre os riscos aceitos. Conte quantos têm nome de pessoa, motivo e revisão ainda no futuro.',
      },
      {
        error: 'Descontar um controle que nunca foi testado',
        consequence: 'A conta mostra risco baixo por causa de uma cópia de segurança que não restaura.',
        detection: 'Para cada controle citado, peça a evidência do último teste. Sem ela, refaça a simulação sem o controle e compare.',
      },
    ],
    realWorldCase: {
      title: 'Change Healthcare: um portal, um país',
      year: '2024',
      target: 'Processadora de transações de saúde nos Estados Unidos',
      cveOrRef: 'Depoimento de Andrew Witty à Câmara dos EUA, 1º de maio de 2024',
      impact: 'Os sistemas foram cifrados em 21 de fevereiro e desconectados. Em 1º de maio, os pagamentos estavam em cerca de 86% do normal. O presidente do grupo confirmou o resgate de US$ 22 milhões e estimou que os dados de talvez um terço dos americanos foram atingidos.',
      attackVector: 'Uma credencial comprometida abriu um portal de acesso remoto sem MFA. Os invasores se moveram pela rede e copiaram dados por nove dias antes de cifrar. A empresa tinha sido comprada em 2022 e ainda passava por modernização.',
      lesson: 'Dois riscos se somaram: um controle básico ausente em um sistema herdado e um setor inteiro apoiado em um só fornecedor. Pagar o resgate não deu garantia: o executivo disse que não podia assegurar que não restaram cópias dos dados.',
    },
    quickCheck: {
      question: 'Qual destas frases descreve um risco que a direção consegue avaliar?',
      options: [
        'O servidor de arquivos tem uma falha de nota 9,8, sem correção há três semanas.',
        'Um ex-funcionário usa a conta ainda ativa, copia a base e gera multa e perdas.',
        'O time de tecnologia considera que o risco de ataques está alto neste ano.',
        'A empresa ainda não tem política de senhas nem um inventário de sistemas completo.',
      ],
      correctIndex: 1,
      explanation: 'Ela diz quem age, por qual caminho e o que se perde. A nota 9,8 descreve uma falha, a falta de política descreve uma lacuna, e "risco alto" não aponta cenário nem perda.',
    },
    extraChecks: [
      {
        question: 'Dois controles reduzem a perda média para o mesmo valor. Um deles também corta pela metade a perda do ano ruim. Como decidir?',
        options: [
          'Escolher o de menor preço, porque a perda média dos dois é igual.',
          'Adiar a compra até que as estimativas de perda sejam exatas.',
          'Comparar o ano ruim com o limite que a direção já aprovou.',
          'Contratar os dois, porque controles somados eliminam o risco.',
        ],
        correctIndex: 2,
        explanation: 'A média esconde a cauda. O limite aprovado existe para esse desempate. Estimativas exatas não vão chegar, e somar controles reduz o risco, sem levá-lo a zero.',
      },
      {
        question: 'O gerente de TI quer registrar como "aceito" o risco de manter um portal antigo sem MFA. O que falta?',
        options: [
          'A decisão de quem responde pela perda, com motivo e data de revisão.',
          'Uma varredura que comprove que o portal não tem falhas conhecidas.',
          'Um seguro contra incidentes, sem o qual nenhum risco pode ser aceito.',
          'A nota de probabilidade e a cor do risco na matriz oficial da empresa.',
        ],
        correctIndex: 0,
        explanation: 'Aceitar é uma decisão do dono do negócio, com prazo. A varredura não veria a credencial roubada, o seguro é outra resposta possível, e a cor não autoriza ninguém.',
      },
      {
        question: 'Três especialistas estimam a perda de um incidente: R$ 10 a 30 mil, R$ 50 a 200 mil e R$ 1 a 4 milhões. Qual é o melhor passo?',
        options: [
          'Usar a média das três faixas, que tende a compensar os exageros.',
          'Usar a faixa maior, porque em segurança se trabalha com o pior caso.',
          'Descartar as estimativas e voltar à matriz de cores já conhecida.',
          'Perguntar que cenário cada um imaginou e reescrever a frase do risco.',
        ],
        correctIndex: 3,
        explanation: 'Faixas que não se tocam indicam cenários diferentes. Tirar a média mistura coisas distintas, usar sempre o pior caso distorce as prioridades, e as cores só esconderiam a divergência.',
      },
      {
        question: 'Cinco sistemas críticos têm risco baixo, cada um. Todos usam o mesmo serviço de login. O que a planilha não mostra?',
        options: [
          'Que cinco riscos baixos, somados, sempre equivalem a um risco alto.',
          'Que uma única falha no login pode parar os cinco ao mesmo tempo.',
          'Que o serviço de login deveria ser trocado por cinco diferentes.',
          'Que sistemas críticos não podem receber nota baixa na avaliação.',
        ],
        correctIndex: 1,
        explanation: 'É a concentração: as perdas não são independentes. Cinco logins separados criariam outros problemas. O caminho é registrar o login como um risco próprio e planejar a operação sem ele.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-30 Rev. 1: avaliação de riscos', url: 'https://csrc.nist.gov/pubs/sp/800/30/r1/final' },
      { title: 'NIST SP 800-39: gestão de riscos na organização', url: 'https://csrc.nist.gov/pubs/sp/800/39/final' },
      { title: 'Depoimento de Andrew Witty à Câmara dos EUA (PDF)', url: 'https://docs.house.gov/meetings/IF/IF02/20240501/117242/HHRG-118-IF02-Wstate-WittyS-20240501-U5.pdf' },
      { title: 'Comitê de Energia e Comércio: o que a audiência revelou', url: 'https://energycommerce.house.gov/posts/what-we-learned-change-healthcare-cyber-attack' },
      { title: 'American Hospital Association: impacto nos hospitais', url: 'https://www.aha.org/2024-03-15-aha-survey-change-healthcare-cyberattack-significantly-disrupts-patient-care-hospitals-finances' },
    ],
  },
  {
    id: 'l-17-02',
    title: 'Zero Trust em Etapas: Trocar a Fechadura com a Casa Cheia',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'As peças que decidem cada acesso, por onde começar e como descobrir o que vai quebrar antes de bloquear alguém.',
    objectives: [
      'Apontar, em um acesso real, quem decide, quem aplica e com quais sinais',
      'Escolher o primeiro sistema a migrar com critérios defensáveis',
      'Usar o modo de observação e tratar exceções sem que virem regra',
    ],
    sections: [
      {
        heading: 'A rede nova ao lado da velha',
        body: [
          'O Google queria acabar com a rede interna "privilegiada", em que estar no prédio dava acesso direto aos servidores. O projeto se chamou **BeyondCorp**.',
          'A primeira ideia era fechar a rede antiga aos poucos, um sistema por vez. A equipe descartou o plano, pelo risco de atrapalhar o trabalho. Criou uma rede nova, já com as regras finais, e foi **mudando os computadores** para ela.',
          'Antes de mudar cada um, um simulador respondia: o que esta pessoa usa que deixaria de funcionar? Levou anos. É assim que Zero Trust acontece fora dos slides.',
        ],
      },
      {
        heading: 'O que já vimos e o que falta',
        body: [
          'A aula 01.1 apresentou os princípios: verificar sempre, dar o mínimo e presumir a invasão. Aqui, a pergunta é outra: como sair de uma rede em que "estar dentro" basta e chegar lá sem parar a empresa?',
          'O guia do NIST, o SP 800-207, é honesto sobre isso. Trata Zero Trust como um conjunto de princípios, e não como um produto. Diz que a maioria das organizações vai operar por bom tempo em modo **híbrido**, com partes novas e antigas convivendo. Planejar essa convivência é o trabalho.',
        ],
      },
      {
        heading: 'Quem decide e quem abre a porta',
        body: [
          'A arquitetura do NIST separa duas funções. O **ponto de decisão** avalia o pedido e responde sim ou não. O **ponto de aplicação** fica no caminho e obedece: abre, mantém ou corta a conexão. Pense no segurança da porta, que liga para a central antes de deixar entrar.',
          'A separação tem um motivo prático. A regra fica em um lugar só, e as portas podem ser muitas: o proxy das aplicações web, o servidor de SSH, o banco. Mudou a regra, mudam todas.',
        ],
        diagram: {
          title: 'um acesso ao sistema de notas',
          actors: ['Notebook', 'Ponto de aplicação', 'Ponto de decisão', 'Sinais', 'Notas'],
          steps: [
            { from: 0, to: 1, label: 'Quero abrir o sistema' },
            { from: 1, to: 2, label: 'Quem, com qual aparelho, o quê' },
            { from: 2, to: 3, label: 'MFA? Atualizado? Grupo?' },
            { from: 3, to: 2, label: 'Chave física, 5 dias, financeiro' },
            { from: 2, to: 1, label: 'Permitir por 1 hora', tone: 'defense' },
            { from: 1, to: 4, label: 'Só este sistema', tone: 'defense' },
            { from: 3, to: 2, label: 'Aparelho perdeu a conformidade', tone: 'attack' },
            { from: 2, to: 1, label: 'Encerrar a sessão', tone: 'defense' },
          ],
          caption: 'O acesso é dado por sessão e pode ser retirado no meio dela. O endereço de rede pode ser um sinal, mas nunca basta sozinho.',
        },
      },
      {
        heading: 'Os sinais valem o que vale o inventário',
        body: [
          'A regra "só aparelho atualizado" parece simples. Ela exige saber quais aparelhos existem, de quem são e quando foram corrigidos. A regra "só o financeiro" exige grupos que reflitam a realidade. Se a pessoa mudou de área em março e continua no grupo antigo, o ponto de decisão vai obedecer a um dado errado, com toda a eficiência.',
          'Por isso, o roteiro do NIST começa por três inventários: **pessoas e contas**, **aparelhos e sistemas** e **processos de negócio**. Não espere que fiquem perfeitos. Espere que fiquem bons para o primeiro processo escolhido.',
        ],
      },
      {
        heading: 'Por onde começar',
        body: [
          'O primeiro sistema ensina a equipe. Ele precisa ser útil o bastante para alguém se importar e pequeno o bastante para o erro ser barato. O NIST sugere um processo de baixo risco na estreia e lembra que serviços em nuvem e trabalho remoto costumam ser bons candidatos.',
        ],
        table: {
          headers: ['Candidato', 'A favor', 'Contra', 'Veredito'],
          rows: [
            ['E-mail da empresa', 'Muito atacado', 'Todos usam: um erro para tudo', 'Ligue o MFA já, deixe as regras finas para depois'],
            ['Sistema de compras, na web', 'Um grupo definido, funciona no navegador', 'Pouca visibilidade para a direção', 'Bom primeiro caso'],
            ['Programa antigo de estoque', 'Risco alto', 'Protocolo próprio, sem login moderno', 'Isole agora e migre por último'],
            ['Acesso de fornecedores', 'Reduz um risco grande', 'Depende de outra empresa', 'Bom segundo caso'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Controle básico não espera projeto',
          text: 'Um portal exposto sem MFA não entra em uma fila de dois anos. Corrija hoje o que é urgente com o que você já tem. A arquitetura vem depois.',
        },
      },
      {
        heading: 'Observar antes de bloquear',
        body: [
          'A primeira versão de uma regra quase sempre está errada. O NIST recomenda operar no início em **modo de relatório**: a política nova avalia cada pedido e registra o que faria, enquanto a maior parte dos acessos continua funcionando. Bloqueios óbvios, como a falha no MFA, já podem valer.',
          'No BeyondCorp, o servidor de política rodou primeiro em modo de auditoria, comparando a decisão nova com a antiga. Só entrou em vigor quando as diferenças ficaram poucas. O exemplo desta aula faz essa comparação em miniatura.',
          'Observe por tempo suficiente para incluir um fechamento de mês. O acesso que só acontece no dia 30 é o que vai gerar a ligação furiosa. E defina a data de fim: observar para sempre é só um log caro.',
        ],
      },
      {
        heading: 'O sistema que não coopera',
        body: [
          'Todo lugar tem um programa que fala um protocolo antigo e não sabe o que é MFA. Trocar pode levar anos. Enquanto isso, ponha uma porta na frente dele.',
        ],
        bullets: [
          '**Proxy com autenticação**: a pessoa prova quem é ao proxy, e só ele alcança o sistema.',
          '**Máquina intermediária**: o programa roda em um servidor acessado por sessão remota, com MFA e registro.',
          '**Túnel por aplicação**: libera só as portas daquele programa, para aquele grupo.',
          '**Isolamento**: se nada disso couber, reduza quem o alcança a uma lista curta e vigie cada acesso.',
        ],
      },
      {
        heading: 'Exceção com plano, e não com esperança',
        body: [
          'Exceções são inevitáveis. O Google abriu algumas, com uma condição: só recebia exceção o serviço que tivesse um **plano concreto** para se adequar. Copie a regra. Cada exceção tem dono, motivo, controle compensatório e data. Sem data, ela é a nova política.',
          'Contas de máquina merecem atenção. Um robô não usa chave física, e forçá-lo a parecer uma pessoa leva a senhas em arquivos. Crie uma regra própria: identidade do serviço, credencial de vida curta, origem conhecida e acesso a um único sistema.',
        ],
      },
      {
        heading: 'Os riscos que a mudança cria',
        body: [
          'O ponto de decisão vira a peça mais valiosa da empresa. Quem o controla abre qualquer porta. Se ele cai, ninguém trabalha. O próprio NIST lista esses dois riscos. Proteja a administração dele como a do domínio, registre toda mudança de regra e mantenha um acesso de emergência, guardado, testado e com alerta quando usado.',
          'Há também a dependência do fornecedor. Pergunte como sair, como exportar as regras e o que acontece com os acessos se o serviço ficar fora por um dia.',
        ],
      },
      {
        heading: 'Medir o avanço',
        body: [
          '"Estamos 60% Zero Trust" não significa nada. Prefira medidas que mudem quando a segurança muda: quantos sistemas ainda aceitam só senha, quantos são alcançáveis por qualquer máquina da rede interna, quantas exceções venceram e quanto tempo leva para cortar o acesso de quem saiu.',
          'Em janeiro de 2022, o governo americano fez algo parecido no memorando M-22-09. Em vez de mandar "adotar Zero Trust", listou metas por área, como MFA resistente a phishing e inventário completo de aparelhos, com prazo no fim do ano fiscal de 2024.',
          'Acompanhe também o atrito. No BeyondCorp, os chamados ligados ao projeto caíram de 0,8% para 0,3% do total do suporte. Se os seus sobem, as pessoas vão procurar atalhos.',
        ],
      },
    ],
    workedExample: {
      title: 'descobrir quem ficaria de fora',
      intro: 'Vamos comparar a regra antiga, "está na rede interna", com uma regra nova que usa grupo, MFA e aparelho. Nada é bloqueado. O programa só mostra as diferenças. Pessoas e sistemas são fictícios.',
      steps: [
        {
          text: 'Escreva as duas políticas. A nova devolve a lista de motivos, porque "negado" sem motivo não ajuda ninguém a corrigir.',
          code: `from collections import Counter

ACESSO = {"notas": {"financeiro"}, "wiki": {"financeiro", "vendas", "ti"}}

def antiga(p):
    return p["rede"] == "interna"

def nova(p):
    falhas = []
    if p["mfa"] != "chave": falhas.append("MFA fraco")
    if not p["gerenciado"]: falhas.append("aparelho desconhecido")
    elif p["dias_sem_correcao"] > 30: falhas.append("aparelho desatualizado")
    if p["grupo"] not in ACESSO[p["sistema"]]: falhas.append("grupo sem acesso")
    return falhas`,
        },
        {
          text: 'Use pedidos reais do log. Aqui, seis exemplos.',
          code: `campos = ("pessoa", "grupo", "sistema", "rede", "mfa", "gerenciado", "dias_sem_correcao")
PEDIDOS = [dict(zip(campos, x)) for x in [
    ("ana",    "financeiro", "notas", "interna", "chave", True,  5),
    ("bruno",  "vendas",     "notas", "interna", "chave", True,  3),
    ("carla",  "financeiro", "notas", "externa", "chave", True,  8),
    ("davi",   "vendas",     "wiki",  "interna", "sms",   True,  2),
    ("elisa",  "ti",         "wiki",  "interna", "chave", True,  71),
    ("robo-1", "financeiro", "notas", "interna", "nenhum", False, 0),
]]`,
        },
        {
          text: 'Mostre só o que muda e conte os motivos.',
          code: `motivos = Counter()
for p in PEDIDOS:
    antes, falhas = antiga(p), nova(p)
    if antes and falhas:
        motivos.update(falhas)
        print(f'{p["pessoa"]:7} perderia {p["sistema"]}: {", ".join(falhas)}')
    elif not antes and not falhas:
        print(f'{p["pessoa"]:7} ganharia {p["sistema"]}')
print(motivos.most_common(1))
# bruno   perderia notas: grupo sem acesso
# carla   ganharia notas
# davi    perderia wiki: MFA fraco
# elisa   perderia wiki: aparelho desatualizado
# robo-1  perderia notas: MFA fraco, aparelho desconhecido
# [('MFA fraco', 2)]`,
        },
        { text: 'Cada linha pede uma ação diferente. Bruno, de vendas, abria as notas fiscais: pergunte por quê antes de cortar. Davi precisa de uma chave. Elisa precisa atualizar o notebook. O robô precisa de uma regra para serviços. E Carla, que hoje depende da VPN, passa a trabalhar de casa.' },
      ],
      conclusion: 'Só um dos seis pedidos não muda de situação. Ligar a regra na segunda-feira teria parado quatro. Depois de tratar cada motivo, rode de novo. Quando a lista ficar curta e explicada, ative o bloqueio para esse sistema e comece o próximo.',
    },
    commonErrors: [
      {
        error: 'Comprar o produto antes de ter o inventário',
        consequence: 'A ferramenta entra com a regra "permitir todos os funcionários a tudo", para não atrapalhar, e fica assim.',
        detection: 'Peça a lista de quem deve acessar um sistema específico. Se ninguém consegue produzi-la, a regra ainda não pode ser escrita.',
      },
      {
        error: 'Deixar o caminho antigo aberto depois da migração',
        consequence: 'O sistema ganhou uma porta forte, e a janela continua aberta para qualquer máquina da rede.',
        detection: 'De uma estação comum, tente conectar direto ao endereço do servidor, sem passar pelo ponto de aplicação. Tem de falhar.',
      },
      {
        error: 'Não ter acesso de emergência',
        consequence: 'Uma falha no serviço de identidade tranca do lado de fora justamente quem poderia consertá-la.',
        detection: 'Marque um teste: com o login principal desligado em um ambiente controlado, a equipe consegue entrar e gera um alerta?',
      },
    ],
    realWorldCase: {
      title: 'BeyondCorp: anos de mudança, sem parar',
      year: '2014 a 2017, nos artigos publicados',
      target: 'A rede corporativa do Google',
      cveOrRef: 'Artigo na revista ;login:, verão de 2017',
      impact: 'Depois que as aplicações web passaram para trás do proxy de acesso, mais da metade dos aparelhos foi movida para a rede sem privilégio em um ano. Funcionários remotos deixaram de precisar da VPN para essas aplicações.',
      attackVector: 'Não houve incidente neste caso. O problema era o modelo: quem vencia o perímetro chegava com facilidade à rede privilegiada.',
      lesson: 'O que funcionou foi analisar o tráfego, simular, começar por um piloto perto da equipe, treinar o suporte e só então inverter a lógica: de "migra quem provar que vai funcionar" para "todos migram, salvo exceção". Uma empresa pequena pode copiar a sequência sem copiar a tecnologia.',
    },
    quickCheck: {
      question: 'A nova política mostra, em modo de relatório, que 40 pessoas de vendas perderiam acesso ao sistema de notas. Qual é o próximo passo?',
      options: [
        'Ativar o bloqueio, já que a política nova é mais segura que a antiga.',
        'Liberar vendas de forma permanente, para que ninguém seja afetado.',
        'Voltar à regra por rede interna até que o projeto seja redesenhado.',
        'Descobrir por que vendas usa as notas e então corrigir regra ou uso.',
      ],
      correctIndex: 3,
      explanation: 'O relatório levantou uma pergunta, e a resposta decide. Talvez vendas precise de uma consulta limitada, talvez o acesso seja sobra. Bloquear ou liberar sem saber repete o problema antigo.',
    },
    extraChecks: [
      {
        question: 'Uma empresa instalou um proxy com MFA na frente do sistema de RH. O servidor ainda responde a qualquer máquina da rede interna. O que ela tem?',
        options: [
          'Um desvio: quem está na rede chega ao RH sem passar pela decisão.',
          'Uma arquitetura completa, porque o acesso oficial já exige MFA.',
          'Uma falha de MFA, que deve ser trocado por um método mais forte.',
          'Um problema de inventário, que só se resolve trocando o servidor.',
        ],
        correctIndex: 0,
        explanation: 'O ponto de aplicação só protege se for o único caminho. O método de MFA não importa para quem o contorna. O servidor deve aceitar conexões apenas do proxy.',
      },
      {
        question: 'Qual destes é o melhor primeiro sistema para uma adoção gradual?',
        options: [
          'O e-mail, porque todos usam e o ganho aparece para a empresa inteira.',
          'O controle da fábrica, porque uma invasão ali causaria o maior dano.',
          'O sistema web de compras, usado por um grupo pequeno e conhecido.',
          'O programa antigo de estoque, porque é o que tem mais fraquezas.',
        ],
        correctIndex: 2,
        explanation: 'O primeiro caso serve para aprender com erros baratos. E-mail e fábrica ampliam o estrago de um engano. O programa antigo precisa de isolamento, mas é o mais difícil de adaptar.',
      },
      {
        question: 'Um robô de integração falha na nova política porque não usa MFA. Qual é a melhor saída?',
        options: [
          'Cadastrar uma chave física em nome do robô e deixá-la no servidor.',
          'Criar uma regra para serviços: credencial curta e um só destino.',
          'Dispensar de MFA todas as contas do mesmo grupo a que ele pertence.',
          'Rodar o robô com a conta de um administrador que já tenha MFA.',
        ],
        correctIndex: 1,
        explanation: 'Uma máquina prova identidade de outro modo, e o alcance reduzido limita o dano. Dispensar o grupo abre a porta para pessoas, e usar a conta do administrador entrega ao robô poder demais.',
      },
      {
        question: 'Que medida melhor mostra avanço real em Zero Trust?',
        options: [
          'O valor investido em ferramentas de acesso ao longo do último ano fiscal.',
          'O número de regras escritas na nova plataforma de controle de acesso.',
          'A porcentagem de maturidade informada pelo fornecedor da solução.',
          'A queda no número de sistemas que ainda aceitam apenas uma senha.',
        ],
        correctIndex: 3,
        explanation: 'Ela muda quando a exposição muda, e qualquer pessoa pode conferi-la. Gasto e quantidade de regras medem esforço. A nota do fornecedor depende do critério dele.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-207: arquitetura Zero Trust', url: 'https://csrc.nist.gov/pubs/sp/800/207/final' },
      { title: 'NIST SP 1800-35: exemplos de implementação', url: 'https://csrc.nist.gov/pubs/sp/1800/35/final' },
      { title: 'USENIX ;login:: a migração para o BeyondCorp', url: 'https://www.usenix.org/publications/login/summer2017/peck' },
      { title: 'OMB M-22-09: estratégia federal de Zero Trust (PDF)', url: 'https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/01/M-22-09.pdf' },
    ],
  },
  ...riskLessonsPart2,
];

export const riskModule: CourseModule = {
  id: 'mod-17',
  number: 'B5',
  title: 'Base: Risco, Zero Trust & Modelagem de Ameaças',
  subtitle: 'Desenhar um sistema, achar as ameaças e decidir o que tratar primeiro, com contas simples, mapas de ataque e dois laboratórios no navegador.',
  category: 'fundamentos',
  aiFocus: false,
  icon: 'Shield',
  accentColor: 'emerald',
  estimatedHours: 190 / 60,
  tags: ['Risco', 'Zero Trust', 'STRIDE', 'DFD', 'MITRE ATT&CK', 'D3FEND', 'Cadeia de suprimentos'],
  lessons,
};

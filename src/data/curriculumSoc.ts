import { CourseModule, Lesson } from '../types/course';
import { socLessonsPart2 } from './curriculumSocPart2';

const lessons: Lesson[] = [
  {
    id: 'l-21-01',
    title: 'Como Funciona um SOC: Do Alerta à Decisão',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Quem olha os alertas, como decidir o que merece investigação e quais números mostram se a equipe está enxergando ou só apagando avisos.',
    objectives: [
      'Descrever o caminho de um alerta, da regra ao encerramento, e quem responde por cada etapa',
      'Classificar um alerta sem confundir falso positivo com atividade legítima',
      'Medir a carga e a qualidade dos alertas com números que não se deixam enganar',
    ],
    sections: [
      {
        heading: 'O antivírus avisou. Ninguém investigou',
        body: [
          'Irlanda, 18 de março de 2021. Um computador do serviço público de saúde, o HSE, é infectado por uma planilha recebida por e-mail. No dia 31, o antivírus detecta duas ferramentas de invasão nessa máquina. Detecta, mas não bloqueia.',
          'Em 13 de maio, o fornecedor do antivírus escreve à equipe de segurança sobre ameaças não tratadas. No dia seguinte, um ransomware cifra 80% da infraestrutura do HSE.',
          'Um hospital, o Beaumont, recebeu um alerta parecido, bloqueou o acesso e escapou. A diferença esteve em **alguém decidir**.',
        ],
      },
      {
        heading: 'O que um SOC faz',
        body: [
          'SOC é a sigla em inglês para centro de operações de segurança. É a equipe que procura sinais de ataque, decide quais são reais e aciona a resposta. Pode ser uma sala com trinta pessoas ou duas pessoas e um fornecedor. O que o define é a função, e não os telões.',
          'O trabalho parte de uma premissa: a prevenção vai falhar em algum momento. O SOC existe para que a falha dure minutos ou horas, e não meses.',
        ],
        bullets: [
          '**Monitorar e triar**: olhar cada alerta e decidir se merece investigação.',
          '**Investigar**: descobrir o que aconteceu, em quais máquinas e com quais contas.',
          '**Responder**: conter o problema ou acionar quem pode conter.',
          '**Criar detecções**: escrever, testar e aposentar regras. É o tema da aula 14.3.',
          '**Caçar**: procurar o que nenhuma regra apontou. É o tema da aula 14.5.',
          '**Cuidar da coleta**: garantir que os registros chegam. É o tema da próxima aula.',
        ],
      },
      {
        heading: 'Níveis, e o que cada um decide',
        body: [
          'Muitos SOCs dividem as pessoas em níveis. A divisão ajuda a organizar a fila, mas cria um risco: o nível 1 vira uma linha de montagem que só repassa, e quem conhece o problema nunca vê a regra que o causa. Trate a tabela como uma divisão de **decisões**, e não de importância.',
        ],
        table: {
          headers: ['Papel', 'Decide', 'Precisa ter em mãos', 'Sinal de problema'],
          rows: [
            ['Nível 1, triagem', 'Encerrar, observar ou escalar', 'Contexto da máquina e da conta', 'Encerra tudo em menos de um minuto'],
            ['Nível 2, investigação', 'É um incidente? Qual o alcance?', 'Consulta livre aos registros', 'Recebe casos sem nenhuma anotação'],
            ['Nível 3, especialista', 'O que mais procurar e como', 'Tempo sem fila', 'Passa o dia triando alertas'],
            ['Engenharia de detecção', 'Qual regra entra, muda ou sai', 'O desfecho de cada alerta', 'Não sabe quais regras geram ruído'],
            ['Coordenação', 'Quem é acordado e quando', 'Autoridade para acionar outras áreas', 'Precisa pedir permissão às 3h'],
          ],
        },
      },
      {
        heading: 'A conta do plantão',
        body: [
          'Uma semana tem 168 horas. Uma pessoa trabalha cerca de 40. Só para manter **uma cadeira** ocupada o tempo todo, são necessárias 4,2 pessoas. Com férias, doença e treinamento, o número real passa de cinco. Duas cadeiras pedem mais de dez pessoas.',
          'Poucas empresas têm esse orçamento, e muitas anunciam "monitoramento 24 horas" que, na prática, é uma caixa de e-mail. No HSE, antes do ataque, um terceiro acompanhava o antivírus das 8h às 18h, com sobreaviso fora desse horário. Hoje, o serviço funciona 24 horas.',
          'Há um meio-termo honesto. Equipe própria no horário comercial, um fornecedor à noite e uma lista curta de alertas que **acordam alguém**. A lista precisa ser curta de verdade: cada chamado inútil às 3h reduz a chance de o próximo ser atendido com atenção.',
        ],
      },
      {
        heading: 'O caminho de um alerta',
        body: [
          'O alerta é uma pergunta feita por uma regra. Alguém precisa respondê-la, e a resposta precisa voltar para quem escreveu a regra. Sem essa volta, o mesmo ruído chega todos os dias.',
        ],
        diagram: {
          title: 'da regra à decisão, e de volta',
          actors: ['Regra', 'Fila', 'Triagem', 'Investigação', 'Dono do sistema'],
          steps: [
            { from: 0, to: 1, label: 'Alerta com máquina, conta e motivo' },
            { from: 1, to: 2, label: 'Entregue por risco, e não por hora de chegada' },
            { from: 2, to: 4, label: 'Você reconhece esta atividade?' },
            { from: 4, to: 2, label: 'Não. Ninguém daqui fez isso', tone: 'attack' },
            { from: 2, to: 3, label: 'Escala com o que já foi visto' },
            { from: 3, to: 4, label: 'Isole a máquina agora', tone: 'defense' },
            { from: 3, to: 0, label: 'Desfecho: a regra acertou', tone: 'defense' },
          ],
          caption: 'O passo 7 é o mais esquecido. Sem o desfecho, ninguém sabe quais regras merecem continuar ligadas.',
        },
      },
      {
        heading: 'Triagem em cinco perguntas',
        body: [
          'A triagem não precisa explicar tudo. Ela precisa decidir, em poucos minutos, se vale gastar uma hora. Responda por escrito, sempre na mesma ordem:',
        ],
        bullets: [
          '**O que a regra viu, exatamente?** Leia o evento original, e não só o título. O título é a opinião de quem escreveu a regra.',
          '**A máquina e a conta são importantes?** Um servidor de arquivos e um notebook de visitante pedem pressas diferentes.',
          '**Isso é normal aqui?** Procure o mesmo comportamento nos últimos 30 dias, nessa máquina e nas parecidas.',
          '**O que aconteceu logo antes e logo depois?** Dez minutos para cada lado costumam mudar a conclusão.',
          '**Se for real, qual é o próximo dano?** A resposta define se você continua lendo ou se liga para alguém primeiro.',
        ],
        callout: {
          type: 'warning',
          title: '"Bloqueado" não encerra o caso',
          text: 'Um antivírus que remove uma ferramenta de invasão resolveu o arquivo, e não a presença. Alguém a colocou ali. Outro hospital irlandês perguntou ao fornecedor sobre alertas de Cobalt Strike e ouviu que o risco era baixo, porque o arquivo tinha sido tratado. Pergunte sempre **como ele chegou**.',
        },
      },
      {
        heading: 'Quatro desfechos, e não dois',
        body: [
          'Um estudo de 2022 ouviu profissionais de SOCs sobre alarmes falsos. Eles confirmaram o volume alto, mas apontaram uma distinção que os painéis escondem: a maior parte dos "falsos" era de **alarmes corretos sobre atividade legítima**. A regra viu o que devia ver. Só que era o administrador trabalhando.',
          'A separação importa porque o conserto é diferente. Uma regra que lê errado precisa de correção. Uma regra que vê uma rotina legítima precisa de contexto, ou de uma exceção bem estreita.',
        ],
        table: {
          headers: ['Desfecho', 'O que houve', 'O que fazer com a regra'],
          rows: [
            ['Positivo verdadeiro', 'Atividade maliciosa', 'Manter e registrar o caso como teste'],
            ['Positivo benigno', 'A regra acertou, mas a atividade é autorizada', 'Acrescentar contexto ou exceção estreita'],
            ['Falso positivo', 'A regra descreveu algo que não aconteceu', 'Corrigir a lógica'],
            ['Falso negativo', 'Houve ataque, e nada alertou', 'Escrever a regra que faltou e testar'],
          ],
        },
      },
      {
        heading: 'Fadiga: quando o volume decide por você',
        body: [
          'Suponha 400 alertas por dia e quatro analistas. São 100 para cada um. Em oito horas, sobram menos de cinco minutos por alerta, sem pausa, reunião ou investigação. Ninguém trabalha assim por muito tempo. As pessoas passam a reconhecer o título e a fechar por hábito.',
          'Esse é o ponto perigoso: o alerta verdadeiro chega com o mesmo título dos outros. A saída não é pedir mais atenção. É **reduzir o que chega** até que caiba no tempo existente.',
          'Comece pelas cinco regras que mais geram alertas. É comum que elas respondam pela maior parte da fila. Para cada uma, decida: corrigir, estreitar, agrupar alertas repetidos em um só caso, rebaixar para relatório semanal ou desligar. Desligar uma regra com registro e motivo é uma decisão. Ignorá-la todos os dias também é, só que ninguém a assinou.',
        ],
      },
      {
        heading: 'Métricas que ajudam e métricas que enganam',
        body: [
          'Todo número vira meta, e toda meta muda o comportamento. Se a equipe é cobrada por "alertas fechados", ela vai fechar alertas. Prefira medidas ligadas ao que o atacante consegue fazer enquanto você demora.',
          'Use a **mediana**, e não a média. Um alerta esquecido por três dias distorce a média do mês inteiro e esconde que o resto vai bem, ou o contrário. Olhe também os piores casos, porque é neles que o invasor vive.',
        ],
        table: {
          headers: ['Métrica', 'Pergunta que responde', 'Como ela pode enganar'],
          rows: [
            ['Tempo até detectar', 'Quanto o invasor ficou sem ser visto?', 'Só conta os casos que você descobriu'],
            ['Tempo até alguém olhar', 'A fila anda?', 'Abrir e não ler também conta como olhar'],
            ['Tempo até conter', 'O dano parou em quanto tempo?', 'Melhora sozinho se os casos difíceis não forem escalados'],
            ['Precisão por regra', 'Quantos alertas desta regra eram ataque?', 'Fica perfeita se a regra quase nunca dispara'],
            ['Alertas por analista', 'O volume cabe no turno?', 'Cai se alguém desligar a coleta'],
          ],
        },
      },
      {
        heading: 'Passagem de turno e fornecedor',
        body: [
          'Muita investigação morre às 18h. Uma boa passagem de turno cabe em quatro linhas por caso: o que se sabe, o que se suspeita, o que falta verificar e quem está esperando resposta. "Sem novidades" não é passagem de turno.',
          'Com um fornecedor, o cuidado é o mesmo e precisa estar no contrato. Pergunte quem isola uma máquina às 3h e com qual autorização. Pergunte o que acontece quando ninguém do seu lado atende. E peça para ver alertas encerrados, com a justificativa. Um fornecedor que só encaminha avisos por e-mail não assumiu a decisão: ela continua com você, inclusive de madrugada.',
        ],
      },
    ],
    workedExample: {
      title: 'quais regras merecem continuar ligadas?',
      intro: 'Vamos medir uma semana fictícia de alertas. O objetivo é responder a três perguntas: quanto tempo a equipe gasta, quais regras devolvem esse tempo e quanto a média esconde.',
      steps: [
        {
          text: 'Cada linha resume os alertas de uma regra: quantos eram ataque, quantos eram atividade legítima, quantos eram erro da regra e quantos minutos cada análise tomou.',
          code: `from statistics import mean, median

# regra: (ataque, benigno, erro, minutos por alerta)
semana = {
    "login de outro país":        (1, 180, 19, 6),
    "ferramenta de invasão":      (3, 2, 0, 25),
    "varredura interna":          (0, 70, 0, 9),
    "conta nova no grupo admin":  (1, 5, 0, 12),
    "domínio recém-criado":       (0, 40, 160, 4),
}`,
        },
        {
          text: 'Calcule as horas gastas, a precisão e o custo de cada achado verdadeiro.',
          code: `total = 0
for regra, (ataque, benigno, erro, minutos) in semana.items():
    n = ataque + benigno + erro
    horas = n * minutos / 60
    total += horas
    custo = f"{horas / ataque:.1f} h por achado" if ataque else "nenhum achado"
    print(f"{regra:27} {n:4} alertas {horas:5.1f} h  precisão {ataque / n:5.1%}  {custo}")
print(f"total: {total:.1f} h")`,
        },
        {
          text: 'Compare média e mediana do tempo até alguém olhar. Dois alertas ficaram o fim de semana na fila.',
          code: `espera = [4, 6, 5, 9, 7, 3, 8, 6, 5, 3100, 7, 2900]
print("média:", round(mean(espera)), "min; mediana:", median(espera), "min; pior:", max(espera), "min")`,
        },
        { text: 'A saída mostra 47,1 horas no total. "Login de outro país" consome 20 delas e acha um ataque. "Ferramenta de invasão" gasta 2,1 horas e acha três. "Domínio recém-criado" erra 160 de 200 vezes: a lógica precisa de conserto. "Varredura interna" acertou sempre, mas viu só a rotina: falta uma exceção para o equipamento que faz a varredura.' },
        { text: 'A média de espera é de 505 minutos, e a mediana, de 6,5. As duas são verdadeiras. A mediana diz que a fila anda bem durante a semana. O pior caso, de 3.100 minutos, diz que **ninguém olha no sábado**.' },
      ],
      conclusion: 'Não desligue "login de outro país" só porque a precisão é de 0,5%. Ela achou um ataque. Estreite: conta privilegiada, ou país novo para aquela pessoa. A decisão boa combina precisão, custo e o dano que a regra evita.',
    },
    commonErrors: [
      {
        error: 'Encerrar o alerta porque a ferramenta bloqueou o arquivo',
        consequence: 'O arquivo some, e o invasor continua na máquina, agora sabendo o que é detectado.',
        detection: 'Sorteie dez alertas "bloqueados" do último mês e procure, em cada um, a resposta para "como isso chegou aqui?".',
      },
      {
        error: 'Cobrar a equipe por quantidade de alertas fechados',
        consequence: 'O fechamento rápido vira o objetivo, e os casos difíceis são os que mais sofrem.',
        detection: 'Veja a distribuição do tempo de análise. Um pico abaixo de um minuto mostra encerramento por hábito.',
      },
      {
        error: 'Contratar monitoramento sem definir quem age',
        consequence: 'O aviso chega de madrugada a uma caixa de e-mail e espera até as 9h.',
        detection: 'Combine um teste e gere um alerta crítico às 3h de um dia qualquer. Anote quanto tempo leva até uma pessoa com autoridade atender.',
      },
    ],
    realWorldCase: {
      title: 'HSE: 57 dias de avisos',
      year: '2021',
      target: 'Serviço público de saúde da Irlanda',
      cveOrRef: 'Revisão independente da PwC; relatório do auditor-geral irlandês (2022)',
      impact: 'Os sistemas foram desligados em todo o país. Levou 130 dias, contados da cifragem, para que todos os servidores fossem considerados decifrados. O auditor registrou 51 milhões de euros de gasto do HSE em 2021, sem o custo total.',
      attackVector: 'Uma planilha maliciosa infectou uma estação em 18 de março. O antivírus detectou Cobalt Strike e Mimikatz em 31 de março, sem bloquear. Em maio, os invasores chegaram a servidores e a sete hospitais. A revisão apontou que os sinais vistos não abriram uma investigação.',
      lesson: 'Um alerta sem dono equivale a nenhum alerta. Defina quem decide, em qual prazo e com qual autoridade, e teste isso fora do horário comercial.',
    },
    quickCheck: {
      question: 'O antivírus removeu uma ferramenta de invasão de um servidor, e o alerta aparece como "resolvido". Qual é a melhor decisão na triagem?',
      options: [
        'Encerrar, já que a remoção mostra que a proteção funcionou como devia.',
        'Rebaixar a gravidade e incluir o caso no relatório do fim do mês.',
        'Investigar como o arquivo chegou ali e o que houve antes e depois.',
        'Reinstalar o antivírus, para garantir que ele continue funcionando.',
      ],
      correctIndex: 2,
      explanation: 'A ferramenta não apareceu sozinha. Removê-la não remove o acesso de quem a trouxe. Encerrar ou adiar repete o caso irlandês, e reinstalar o antivírus não responde nada.',
    },
    extraChecks: [
      {
        question: 'Uma regra avisa sempre que alguém usa uma ferramenta de administração remota. Quase todos os alertas são da própria equipe de TI. Como classificar?',
        options: [
          'Positivo benigno: a regra acertou, e a atividade é autorizada.',
          'Falso positivo: a regra errou e a lógica precisa ser refeita.',
          'Falso negativo: a regra não viu os ataques que importavam.',
          'Positivo verdadeiro: todo uso da ferramenta é um incidente.',
        ],
        correctIndex: 0,
        explanation: 'A ferramenta foi mesmo usada, como a regra descreve. O que falta é contexto: quem, de onde e em qual horário. Refazer a lógica sem necessidade pode cegar a regra para o uso malicioso.',
      },
      {
        question: 'Quantas pessoas, no mínimo, uma empresa precisa para manter uma cadeira ocupada 24 horas por dia, sem contar férias?',
        options: [
          'Três, uma para cada turno de oito horas do dia.',
          'Duas, em turnos alternados de doze horas cada uma.',
          'Sete, com uma pessoa diferente para cada um dos dias da semana.',
          'Cinco, porque 168 horas por 40 dão um pouco mais de quatro.',
        ],
        correctIndex: 3,
        explanation: 'São 168 horas por semana, e 168 dividido por 40 dá 4,2. Três pessoas cobrem os turnos só de segunda a sexta. Com férias e ausências, a conta sobe mais.',
      },
      {
        question: 'A média do tempo até alguém olhar um alerta é de oito horas, e a mediana é de seis minutos. O que isso sugere?',
        options: [
          'Que a medição está errada, porque os dois valores deveriam ser próximos.',
          'Que poucos alertas esperam muito, e vale descobrir em que horário eles chegam.',
          'Que a equipe é lenta, e cada alerta demora por volta de oito horas para ser visto.',
          'Que a equipe é rápida, e o valor da média pode ser ignorado sem prejuízo.',
        ],
        correctIndex: 1,
        explanation: 'A mediana descreve o caso típico. A média foi puxada por poucos valores enormes, em geral de noites e fins de semana. Ignorá-los esconde justamente a janela que um invasor usaria.',
      },
      {
        question: 'Uma regra gera 200 alertas por semana e achou um ataque real no período. Qual é o melhor próximo passo?',
        options: [
          'Desligar a regra, porque 199 análises foram perdidas nesta semana.',
          'Manter como está, porque a regra provou que consegue achar ataques.',
          'Estreitar a regra e conferir se ela ainda detecta o ataque já visto.',
          'Pedir que os analistas dediquem menos tempo a cada um dos alertas.',
        ],
        correctIndex: 2,
        explanation: 'O caso real vira teste: a versão nova precisa continuar a detectá-lo com menos ruído. Desligar perde a detecção, manter alimenta a fadiga, e apressar a análise transfere o problema para as pessoas.',
      },
    ],
    sources: [
      { title: 'Auditor-geral da Irlanda: impacto do ataque ao HSE (PDF)', url: 'https://www.audit.gov.ie/en/find-report/publications/2022/12-financial-impact-of-cyber-security-attack.pdf' },
      { title: 'INL: análise dos sinais que antecederam o ataque ao HSE (PDF)', url: 'https://www.osti.gov/servlets/purl/3030058' },
      { title: 'The Register: resumo da revisão da PwC', url: 'https://www.theregister.com/2021/12/10/ireland_health_conti_ransomware_attack_report/' },
      { title: 'USENIX Security 2022: a visão dos analistas sobre alarmes falsos', url: 'https://www.usenix.org/conference/usenixsecurity22/presentation/alahmadi' },
      { title: 'NCSC: como montar um SOC', url: 'https://www.ncsc.gov.uk/collection/building-a-security-operations-centre' },
    ],
  },
  {
    id: 'l-21-02',
    title: 'Coleta e SIEM: O que Guardar, por Quanto Tempo e a que Custo',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Escolher fontes pela pergunta que respondem, deixar todas na mesma língua e descobrir no mesmo dia quando uma delas parou de falar.',
    objectives: [
      'Priorizar fontes de registro pelo ataque que elas permitem ver',
      'Normalizar campos de origens diferentes sem perder o evento original',
      'Calcular volume e retenção e vigiar fontes que ficam em silêncio',
    ],
    sections: [
      {
        heading: 'Os registros que nunca chegaram',
        body: [
          '2 de setembro de 2024, 23h UTC. Um defeito em agentes internos da Microsoft interrompe parte do envio de registros. São dados de login do Entra e alertas do Sentinel, entre outros serviços.',
          'O problema é percebido três dias depois. A solução parcial leva mais duas semanas. Parte do que se perdeu **não pode ser recuperada**.',
          'Nenhum painel ficou vermelho nos clientes. Para uma regra de detecção, a falta de registros e a falta de ataques têm a mesma aparência: silêncio. Esta aula trata de perceber a diferença.',
        ],
      },
      {
        heading: 'O que é um SIEM, sem mistério',
        body: [
          'SIEM é o sistema que recebe registros de muitas fontes, põe tudo no mesmo formato, permite consultar e dispara alertas. Pense em um banco de dados com regras que rodam sozinhas. Splunk, Microsoft Sentinel, Elastic e Wazuh são exemplos.',
          'O produto importa menos do que o caminho até ele. Cada etapa do diagrama pode perder dados, e cada uma precisa de um teste próprio.',
        ],
        diagram: {
          title: 'o caminho de um registro',
          actors: ['Servidor', 'Agente', 'Fila', 'Normalização', 'SIEM'],
          steps: [
            { from: 0, to: 1, label: 'Evento gravado, se a auditoria estiver ligada' },
            { from: 1, to: 2, label: 'Envio cifrado, com hora de origem' },
            { from: 2, to: 2, label: 'Segura os dados se o destino cair', tone: 'defense' },
            { from: 2, to: 3, label: 'Evento original' },
            { from: 3, to: 4, label: 'Campos com nomes comuns' },
            { from: 3, to: 3, label: 'Formato mudou: campo vazio', tone: 'attack' },
            { from: 4, to: 0, label: 'Você ainda está falando?', tone: 'defense' },
          ],
          caption: 'O passo 6 é traiçoeiro: o evento chega, o volume parece normal, mas a regra procura um campo que agora está vazio.',
        },
      },
      {
        heading: 'Escolher pela pergunta',
        body: [
          '"Coletar tudo" parece prudente e costuma terminar em conta alta e consulta lenta. "Coletar o que já vem ligado" deixa buracos no pior lugar. O critério útil é a pergunta que você precisará responder no dia do incidente.',
          'Comece de cima para baixo. As três primeiras linhas cobrem boa parte dos ataques que passam por credenciais roubadas.',
        ],
        table: {
          headers: ['Fonte', 'Pergunta que só ela responde', 'Armadilha comum'],
          rows: [
            ['Identidade: login, MFA, mudança de permissão', 'Quem entrou, de onde e com qual fator?', 'O log detalhado depende da licença'],
            ['Estações e servidores: processos e logons', 'O que rodou e quem mandou?', 'Linha de comando vazia por padrão no Windows'],
            ['Nuvem: ações administrativas', 'Quem criou, mudou ou apagou recursos?', 'Leitura de dados costuma vir desligada'],
            ['DNS e proxy', 'Quem falou com este domínio?', 'DoH contorna o resolvedor interno'],
            ['Firewall e VPN', 'Quanto saiu, para onde e por onde entraram?', 'Só registra bloqueios, e não o que passou'],
            ['E-mail', 'Quem mais recebeu esta mensagem?', 'Retenção curta no plano básico'],
            ['Aplicações próprias', 'O que o usuário fez dentro do sistema?', 'Ninguém pediu isso ao desenvolvedor'],
          ],
        },
      },
      {
        heading: 'Uma equipe de elite, sem dados',
        body: [
          'Em 2025, a CISA e a Guarda Costeira americana contaram o que viram ao procurar invasores em uma organização de infraestrutura crítica. Não acharam nenhum. Mas também não conseguiram procurar tudo o que tinham planejado.',
          'Os registros das estações não iam para o SIEM. A linha de comando não era gravada nos eventos de criação de processo. A retenção era curta demais para olhar o passado. Sem isso, as equipes não puderam verificar o uso indevido de contas de administrador local.',
          'A lição vale para qualquer tamanho de empresa. Quando alguém disser "não há sinais de invasão", pergunte: **com quais registros, de quais máquinas e desde quando?**',
        ],
      },
      {
        heading: 'Normalizar: uma língua só',
        body: [
          'O mesmo fato chega com nomes diferentes. O Windows diz `TargetUserName`, a VPN diz `user`, a nuvem diz `userPrincipalName`. Uma regra que procura só um deles é cega para os outros. **Normalizar** é mapear tudo para nomes comuns.',
          'Você não precisa inventar esses nomes. Dois esquemas abertos são muito usados: o **ECS**, da Elastic, e o **OCSF**, mantido por um grupo de empresas. O Sigma, que você verá na próxima aula, também tem uma lista própria de campos. Escolha um e seja fiel a ele.',
        ],
        table: {
          headers: ['Fato', 'Windows (4624)', 'VPN fictícia', 'Nome comum (ECS)'],
          rows: [
            ['Quem', '`TargetUserName`', '`user`', '`user.name`'],
            ['De onde', '`IpAddress`', '`src`', '`source.ip`'],
            ['Deu certo?', 'Número do evento', '`result=ok`', '`event.outcome`'],
            ['Quando', '`TimeCreated`, em UTC', 'Hora local, sem fuso', '`@timestamp`, em UTC'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Guarde o original',
          text: 'A normalização é uma interpretação, e interpretações têm defeitos. Se você descobrir daqui a três meses que o campo de origem era lido errado, só o evento bruto permite refazer. Guarde-o ao lado dos campos extraídos, nem que seja no armazenamento barato.',
        },
      },
      {
        heading: 'Retenção: quente, fria e por quê',
        body: [
          'Registro **quente** responde em segundos e custa caro. Registro **frio** fica em armazenamento barato e demora para voltar. Você precisa dos dois, porque eles servem a momentos diferentes: o quente alimenta os alertas da semana, e o frio conta como a invasão começou.',
          'Uma referência pública é o memorando M-21-31, de 2021, que fixou para as agências federais americanas 12 meses em armazenamento ativo e mais 18 em frio para a maioria das categorias. Não é uma obrigação sua, mas ajuda a defender o orçamento. Compare com os 57 dias da aula anterior: quem guarda 30 dias já teria perdido a entrada.',
          'No Brasil, lembre-se do prazo legal dos registros de acesso, tratado na aula 00.2, e da LGPD. Registros têm dados pessoais. Defina a finalidade, limite quem consulta e apague no prazo.',
        ],
      },
      {
        heading: 'A conta do volume',
        body: [
          'Quase todo SIEM cobra por volume ou por capacidade. Antes de assinar, faça a conta: eventos por segundo, vezes o tamanho médio, vezes 86.400 segundos. Um firewall com 500 eventos por segundo e 600 bytes por evento gera perto de 26 GB por dia.',
          'Cortar custo sem cortar visão exige olhar o que ocupa espaço. Quatro caminhos, do mais seguro ao mais arriscado:',
        ],
        bullets: [
          '**Remover campos repetidos**: descrições longas e iguais em cada evento somem sem perda.',
          '**Resumir**: mil conexões iguais do mesmo par viram uma linha com contagem e total de bytes.',
          '**Desviar**: o que serve só para investigação vai direto ao armazenamento frio, sem passar pelo SIEM.',
          '**Descartar na origem**: só para o que você já provou que nenhuma regra ou investigação usa. Registre quem decidiu e por quê.',
        ],
      },
      {
        heading: 'Vigiar o silêncio',
        body: [
          'Uma fonte pode parar por certificado vencido, disco cheio, atualização ou por alguém que a desligou de propósito. No ATT&CK, isso faz parte da tática **Defense Impairment**: atrapalhar as defesas para que elas não vejam. Para você, no começo, a causa não importa. O alerta é o mesmo.',
        ],
        bullets: [
          '**Batimento**: um evento de teste, gerado a cada poucos minutos em cada fonte importante, com alerta quando ele não chega.',
          '**Volume esperado**: compare com o mesmo dia e hora das semanas anteriores. Domingo às 4h não se parece com segunda às 10h.',
          '**Campos preenchidos**: acompanhe a porcentagem de eventos com usuário, origem e linha de comando. Uma queda súbita indica mudança de formato.',
          '**Atraso**: compare a hora do evento com a hora de chegada. Seis horas de atraso transformam alerta em arqueologia.',
          '**Inventário**: cruze a lista de máquinas com a lista de quem envia. A diferença são os pontos cegos.',
        ],
      },
      {
        heading: 'O SIEM também é alvo',
        body: [
          'O lugar que reúne todos os registros sabe onde estão os sistemas, quem são os administradores e quais ataques você não detecta. Trate-o como um dos sistemas mais sensíveis da empresa: MFA resistente a phishing, contas separadas das do domínio e registro das consultas feitas.',
          'Quem administra os servidores não deve poder apagar os registros deles. Essa separação protege a empresa e também o administrador, que pode provar o que não fez.',
        ],
      },
    ],
    workedExample: {
      title: 'três formatos, uma pergunta e uma fonte muda',
      intro: 'Vamos ler um login do Windows, um da VPN e um da nuvem, colocar todos no mesmo formato e, depois, achar a fonte que parou de enviar.',
      steps: [
        {
          text: 'Escreva um tradutor por fonte. Cada um devolve os mesmos quatro campos e guarda o original. A VPN grava a hora de Brasília sem dizer o fuso: a correção entra aqui, uma vez só.',
          code: `import json
from datetime import datetime, timedelta, timezone

BRT = timezone(timedelta(hours=-3))
utc = lambda t: t.astimezone(timezone.utc)

def windows(b):
    e = json.loads(b)
    return utc(datetime.fromisoformat(e["TimeCreated"])), e["TargetUserName"], e["IpAddress"], e["EventID"] == 4624

def vpn(b):
    e = dict(p.split("=", 1) for p in b.split(" "))
    return utc(datetime.fromisoformat(e["time"]).replace(tzinfo=BRT)), e["user"], e["src"], e["result"] == "ok"

def nuvem(b):
    e = json.loads(b)
    return utc(datetime.fromisoformat(e["ts"])), e["userPrincipalName"].split("@")[0], e["ip"], e["status"] == 0

def normalizar(fonte, bruto):
    quando, quem, origem, ok = {"windows": windows, "vpn": vpn, "nuvem": nuvem}[fonte](bruto)
    return {"@timestamp": quando, "user.name": quem.lower(), "source.ip": origem,
            "event.outcome": "success" if ok else "failure", "fonte": fonte, "original": bruto}`,
        },
        {
          text: 'Agora a pergunta "por onde a conta dora entrou?" tem uma resposta só, em ordem.',
          code: `brutos = [
    ("nuvem", '{"ts":"2026-12-10T02:11:40+00:00","userPrincipalName":"Dora@horizonte.example","ip":"203.0.113.9","status":0}'),
    ("vpn", "time=2026-12-09T23:02:15 user=dora src=203.0.113.9 result=ok"),
    ("windows", '{"TimeCreated":"2026-12-10T02:06:03+00:00","EventID":4624,"TargetUserName":"DORA","IpAddress":"10.30.4.14"}'),
]
eventos = sorted((normalizar(*b) for b in brutos), key=lambda e: e["@timestamp"])
for e in eventos:
    if e["user.name"] == "dora":
        print(e["@timestamp"].strftime("%d/%m %H:%M:%S"), e["fonte"], e["source.ip"], e["event.outcome"])`,
        },
        {
          text: 'Procure o silêncio. Cada fonte tem o próprio limite, porque o controlador de domínio fala o tempo todo, e o sistema de RH, não.',
          code: `agora = datetime(2026, 12, 10, 12, 0, tzinfo=timezone.utc)
ultimo = {"controlador": agora - timedelta(minutes=2), "vpn": agora - timedelta(hours=9),
          "rh": agora - timedelta(hours=20), "nuvem": agora - timedelta(minutes=11)}
limite = {"controlador": 10, "vpn": 60, "rh": 2880, "nuvem": 30, "firewall": 10}  # minutos
for fonte, maximo in limite.items():
    if fonte not in ultimo:
        print(f"{fonte}: NUNCA enviou")
    elif (parado := (agora - ultimo[fonte]).total_seconds() / 60) > maximo:
        print(f"{fonte}: parada há {parado:.0f} min (limite {maximo})")`,
        },
        { text: 'A linha do tempo sai na ordem VPN às 02:02:15, Windows às 02:06:03 e nuvem às 02:11:40, já em UTC. Sem corrigir o fuso, a VPN pareceria ter acontecido três horas **antes**, na noite anterior. O segundo teste aponta a VPN, parada há 540 minutos, e o firewall, que nunca enviou nada. O RH está há 20 horas calado, dentro do normal dele.' },
      ],
      conclusion: 'O firewall só apareceu porque a lista de limites veio do **inventário**, e não do que já chega ao SIEM. Um painel montado a partir dos dados recebidos nunca mostra quem está faltando.',
    },
    commonErrors: [
      {
        error: 'Ligar a coleta e nunca testar o conteúdo dos campos',
        consequence: 'O evento de processo chega sem a linha de comando, e as regras que dependem dela nunca disparam.',
        detection: 'Rode um comando inofensivo e reconhecível em uma máquina e procure por ele no SIEM. Confira todos os campos, e não só a presença do evento.',
      },
      {
        error: 'Definir a retenção só pelo preço',
        consequence: 'O incidente é descoberto depois que o registro da entrada já foi apagado.',
        detection: 'Escolha um dia de 90 dias atrás e tente responder quem entrou na VPN. Anote quanto tempo levou e o que faltou.',
      },
      {
        error: 'Registrar no firewall apenas o que foi bloqueado',
        consequence: 'O vazamento usa conexões permitidas e não deixa linha nenhuma.',
        detection: 'Pergunte ao SIEM quantos bytes uma estação enviou para fora ontem. Se ele não souber, falta o registro das conexões aceitas.',
      },
    ],
    realWorldCase: {
      title: 'Microsoft: semanas de registros incompletos',
      year: '2024',
      target: 'Clientes do Entra, do Sentinel e de outros serviços de nuvem',
      cveOrRef: 'Aviso da Microsoft aos clientes, outubro de 2024',
      impact: 'Registros de login, atividade e alertas ficaram parcialmente incompletos por mais de duas semanas em setembro. Clientes podem ter perdido a capacidade de detectar ameaças e gerar alertas. Um pesquisador disse conhecer duas empresas afetadas que não foram avisadas.',
      attackVector: 'Não houve ataque. A correção de um problema no serviço de coleta acionou outro defeito, que travou parte dos agentes no envio. A empresa reiniciou agentes como paliativo e depois desfez a mudança.',
      lesson: 'Meça a chegada dos registros do seu lado, inclusive os que vêm de um grande provedor. Se a detecção depende de um dado, a ausência dele precisa gerar um alerta.',
    },
    quickCheck: {
      question: 'O número de alertas caiu pela metade nesta semana, sem nenhuma mudança nas regras. O que verificar primeiro?',
      options: [
        'Se todas as fontes continuam enviando, com o volume e os campos de costume.',
        'Se os atacantes mudaram de alvo, o que explicaria a semana mais tranquila.',
        'Se a equipe ficou mais eficiente e passou a encerrar os casos mais cedo.',
        'Se o limite das regras está baixo demais e precisa ser elevado novamente.',
      ],
      correctIndex: 0,
      explanation: 'A causa mais comum de uma queda súbita é uma fonte muda ou um campo vazio. Supor calmaria ou eficiência sem conferir a coleta é o erro que o caso da Microsoft ilustra.',
    },
    extraChecks: [
      {
        question: 'Uma empresa pequena só consegue integrar três fontes neste trimestre. Qual conjunto responde a mais perguntas de um incidente comum?',
        options: [
          'Impressoras, controle de ponto e o sistema de câmeras do prédio.',
          'Antivírus do servidor de testes, backup e monitor de temperatura.',
          'Firewall só com bloqueios, site institucional e wi-fi de visitantes.',
          'Identidade, estações com linha de comando e ações na nuvem.',
        ],
        correctIndex: 3,
        explanation: 'Quem entrou, o que rodou e o que mudou na nuvem cobrem a maior parte dos ataques com credencial roubada. As outras opções trazem dados marginais ou, no caso do firewall, justamente o que não passou.',
      },
      {
        question: 'Por que manter o evento bruto depois de normalizar?',
        options: [
          'Porque o evento bruto ocupa menos espaço do que os campos extraídos.',
          'Porque a extração pode ter um defeito, e só o original permite refazê-la.',
          'Porque a LGPD exige que todos os registros sejam mantidos sem alteração.',
          'Porque as regras de detecção só funcionam sobre o texto bruto do evento.',
        ],
        correctIndex: 1,
        explanation: 'Normalizar é interpretar. O bruto é a prova e a chance de corrigir. Ele ocupa mais espaço, a lei não faz essa exigência, e a maioria das regras usa os campos já extraídos.',
      },
      {
        question: 'O volume de eventos de processo está normal, mas as regras sobre linha de comando pararam de disparar. Qual controle teria avisado?',
        options: [
          'O alerta de fonte sem nenhum evento nos últimos dez minutos.',
          'O teste de espaço em disco no servidor que hospeda o SIEM.',
          'O acompanhamento da porcentagem de campos preenchidos.',
          'O relatório mensal com o custo por gigabyte de cada fonte.',
        ],
        correctIndex: 2,
        explanation: 'Os eventos chegam, então o batimento e o volume continuam bons. O que mudou foi o conteúdo. Medir quantos eventos têm o campo preenchido revela a troca de formato ou de política.',
      },
      {
        question: 'O orçamento só cobre 30 dias no SIEM. Qual é a melhor saída para investigar invasões antigas?',
        options: [
          'Enviar uma cópia de tudo ao armazenamento frio, por um ano ou mais.',
          'Guardar por um ano só os alertas, porque eles resumem o que importa.',
          'Reduzir as fontes até que um ano inteiro caiba no mesmo orçamento.',
          'Pedir às equipes que mantenham os registros nos próprios servidores.',
        ],
        correctIndex: 0,
        explanation: 'O armazenamento frio é lento, mas preserva a história por um custo baixo. Alertas só guardam o que já foi detectado, cortar fontes cria pontos cegos, e registros locais ficam ao alcance do invasor.',
      },
    ],
    sources: [
      { title: 'Help Net Security: a perda de registros da Microsoft', url: 'https://www.helpnetsecurity.com/2024/10/18/microsoft-lost-cloud-security-logs/' },
      { title: 'Cybersecurity Dive: a confirmação da Microsoft', url: 'https://www.cybersecuritydive.com/news/microsoft-loss-security-log-data/730285/' },
      { title: 'CISA e parceiros: guias de SIEM, SOAR e registros prioritários', url: 'https://www.cisa.gov/resources-tools/resources/guidance-siem-and-soar-implementation' },
      { title: 'CISA AA25-212A: o que uma caça preventiva encontrou', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-212a' },
      { title: 'Elastic Common Schema (ECS)', url: 'https://www.elastic.co/docs/reference/ecs' },
    ],
  },
  {
    id: 'l-21-03',
    title: 'Detecção como Código: Escrever, Testar e Medir uma Regra',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Uma regra é um programa: tem requisito, teste, revisão e manutenção. Aqui você escreve regras Sigma que resistem à troca de um nome de arquivo.',
    objectives: [
      'Descrever um comportamento de ataque em uma regra Sigma legível',
      'Testar a regra contra ataque e rotina e calcular detecção e precisão',
      'Reduzir o ruído com exceções estreitas, sem abrir um esconderijo',
    ],
    sections: [
      {
        heading: 'A regra existia. Estava desligada',
        body: [
          'Em 2024, a CISA descreveu um exercício em que uma equipe própria simulou um ataque a uma organização de infraestrutura crítica. Em certo momento, ela criou contas e as pôs no grupo de administradores do domínio. É um dos sinais mais claros que existem.',
          'Nada aconteceu. Havia um alerta para isso, só que estava **desativado**. Depois de ligado, a equipe repetiu a ação, e a tela da defesa mostrou o aviso.',
          'Ninguém tinha percebido, porque ninguém testava. Regra que não é testada é uma suposição.',
        ],
      },
      {
        heading: 'Por que tratar regra como código',
        body: [
          'Em muitos SOCs, as regras vivem na tela do SIEM. Alguém muda um filtro às pressas na sexta-feira, e na segunda ninguém sabe quem mudou, o que mudou ou por quê. **Detecção como código** leva as regras para um repositório, com as mesmas práticas que você viu no módulo de programação.',
        ],
        bullets: [
          '**Histórico**: cada mudança tem autor, data e motivo. Voltar atrás leva um minuto.',
          '**Revisão**: outra pessoa lê a regra antes de ela entrar em produção. Exceções largas demais costumam cair aqui.',
          '**Teste automático**: a cada mudança, a regra roda contra eventos guardados de ataque e de rotina.',
          '**Implantação**: o que está no repositório é o que está no SIEM. Uma regra desligada à mão aparece como diferença.',
        ],
        diagram: {
          title: 'a vida de uma regra',
          actors: ['Ideia', 'Repositório', 'Testes', 'SIEM', 'Triagem'],
          steps: [
            { from: 0, to: 1, label: 'Regra nova, status experimental' },
            { from: 1, to: 2, label: 'Ataque detectado? Rotina em silêncio?' },
            { from: 2, to: 1, label: 'Falhou: ruído acima do limite', tone: 'attack' },
            { from: 1, to: 3, label: 'Aprovada, entra só como relatório', tone: 'defense' },
            { from: 3, to: 4, label: 'Após duas semanas, vira alerta' },
            { from: 4, to: 1, label: 'Desfechos viram novos testes', tone: 'defense' },
          ],
          caption: 'O período como relatório mostra o ruído real sem acordar ninguém. O prazo é uma escolha: ajuste-o ao volume da sua fonte.',
        },
      },
      {
        heading: 'Anatomia de uma regra Sigma',
        body: [
          'O **Sigma**, que você conheceu na aula 09.2, é um formato aberto em YAML. A regra descreve o que procurar, e um conversor a traduz para a linguagem do seu SIEM. O programa oficial é o `sigma-cli`, com `sigma convert -t splunk regra.yml`, por exemplo.',
        ],
        table: {
          headers: ['Campo', 'Para que serve', 'Erro frequente'],
          rows: [
            ['`title` e `id`', 'Nome curto e identificador único (UUID)', 'Copiar a regra e manter o mesmo `id`'],
            ['`status`', '`experimental`, `test` ou `stable`, entre outros', 'Tudo em `experimental` para sempre'],
            ['`logsource`', 'Que tipo de registro a regra lê', 'Regra para um registro que não é coletado'],
            ['`detection`', 'Seleções e a condição que as une', 'Procurar um nome de arquivo, e não a ação'],
            ['`falsepositives`', 'O que a triagem deve descartar primeiro', '"Desconhecido", depois de um ano em uso'],
            ['`level`', 'De `informational` a `critical`', 'Tudo `high`, até ninguém mais acreditar'],
            ['`tags`', 'Técnica do ATT&CK', 'Marcar a técnica só porque o nome parece'],
          ],
        },
      },
      {
        heading: 'A lógica cabe em quatro ideias',
        body: [
          'Dentro de `detection`, você cria seleções com o nome que quiser e as combina em `condition`. As maiúsculas não fazem diferença, a menos que você peça.',
        ],
        bullets: [
          '**Campos na mesma seleção se somam (E)**: `ParentImage` e `Image` juntos exigem os dois.',
          '**Valores em uma lista são alternativas (OU)**: três programas na lista, basta um.',
          '**Modificadores dizem como comparar**: `|contains`, `|startswith`, `|endswith`, `|re` para expressão regular e `|cidr` para redes. O `|all` transforma a lista em "todos".',
          '**A condição junta tudo**: `selecao and not filtro`, `1 of sel_*`, `all of sel_*`.',
        ],
        callout: {
          type: 'info',
          title: 'Quando um evento não basta',
          text: 'Dez falhas de senha em cinco minutos não cabem em uma regra sobre um evento. Para isso existem as **correlações** do Sigma, que contam eventos por grupo e janela de tempo. O suporte varia: a documentação lista Splunk, Elasticsearch (ES|QL), Loki, OpenSearch e SQL. Confira o seu SIEM antes de depender delas.',
        },
      },
      {
        heading: 'Comportamento resiste, nome não',
        body: [
          'O atacante troca o nome do arquivo de graça. Trocar o domínio custa pouco. Mudar o **jeito de trabalhar** custa caro, porque exige outra ferramenta e outro treino. Essa ideia ficou conhecida como Pirâmide da Dor, de David Bianco. Quanto mais alto você detecta, mais o adversário sofre.',
          'O CISA AA24-326a traz o mesmo recado de outro ângulo: a equipe do exercício passou pelas ferramentas de proteção evitando aquilo que elas já conheciam como ruim.',
        ],
        table: {
          headers: ['A regra procura', 'O atacante escapa', 'Vale para'],
          rows: [
            ['O hash de um arquivo', 'Mudando um byte', 'Busca imediata após um aviso'],
            ['O nome `atualiza.exe`', 'Renomeando', 'Quase nada, sozinha'],
            ['Um domínio ou IP', 'Contratando outro', 'Semanas, com data de validade'],
            ['Tarefa agendada em pasta de usuário', 'Mudando de método', 'Anos, com manutenção'],
            ['Word abrindo um interpretador', 'Mudando de porta de entrada', 'Anos, com manutenção'],
          ],
        },
      },
      {
        heading: 'Medir: quanto pega, quanto incomoda',
        body: [
          'Dois números descrevem uma regra. A **detecção** (em inglês, recall) é a parte dos ataques que ela pega. A **precisão** é a parte dos alertas que eram ataque. Subir uma costuma derrubar a outra.',
          'Cuidado com porcentagens pequenas. Uma regra que erra em 0,1% da rotina parece ótima. Com um milhão de eventos por dia, são mil alertas falsos diários. Se houver um ataque por mês, a precisão será próxima de zero. Sempre multiplique pela base antes de comemorar.',
          'Teste com dois conjuntos separados. No primeiro, você olha e ajusta. O segundo fica guardado e serve só para a prova final. Se a regra vai bem no primeiro e mal no segundo, ela decorou os exemplos.',
        ],
      },
      {
        heading: 'Exceções que não viram esconderijo',
        body: [
          'Toda exceção é um pedaço da rede em que você escolheu não olhar. O atacante que descobre a exceção `ContaFacil` cria uma pasta com esse nome. Por isso, a exceção deve descrever **uma situação**, e não uma palavra.',
        ],
        bullets: [
          'Combine pelo menos dois campos: programa pai **e** linha de comando, conta **e** servidor.',
          'Use caminhos em que um usuário comum não consegue gravar, como `C:\\Program Files`. O nome sozinho não prova nada.',
          'Prefira a igualdade ao `contains`. Um comando legítimo com algo a mais no fim já é outro comando.',
          'Anote dono, motivo e data de revisão. Exceção sem dono fica para sempre.',
          'Escreva um teste em que o atacante **tenta usar** a exceção. A regra precisa alertar.',
        ],
      },
      {
        heading: 'Cobertura no ATT&CK, sem pintar o mapa',
        body: [
          'O **ATT&CK** organiza o que os atacantes fazem em táticas (o objetivo) e técnicas (o meio). Marcar as regras com técnicas mostra lacunas. Mas uma célula pintada de verde significa só que existe **alguma** regra. Uma técnica pode ser executada de dezenas de maneiras.',
          'O mapa também muda. Na versão 19, de abril de 2026, a tática Defense Evasion foi dividida em **Stealth** (esconder-se, que manteve o código TA0005) e **Defense Impairment** (atrapalhar as defesas, TA0112). A versão atual é a 20. Se os seus painéis ainda usam o nome antigo, revise. A especificação de tags do Sigma que consultamos ainda trazia `defense-evasion`, então confira o que o seu conversor aceita.',
          'Cada técnica agora aponta para **estratégias de detecção**, que reúnem **analíticas** por plataforma, com os registros necessários e os pontos que você deve ajustar. A DET0455, sobre PowerShell, sugere olhar pais incomuns, como o Excel e o Word. É um ótimo ponto de partida para uma regra, e não uma regra pronta.',
        ],
      },
    ],
    codeComparison: {
      title: 'a mesma ideia, duas regras',
      language: 'yaml',
      vulnerableLabel: 'Frágil: depende de um nome',
      vulnerableCode: `title: Fatura maliciosa
logsource:
  category: process_creation
  product: windows
detection:
  selecao:
    CommandLine|contains: 'fatura_dez.js'
  condition: selecao
level: high`,
      secureLabel: 'Resistente: descreve a ação',
      secureCode: `title: Leitor de PDF inicia um interpretador
id: 7c1f2a9e-3b0d-4a55-8f1e-2d6b9c4e1a77
status: test
logsource:
  category: process_creation
  product: windows
detection:
  selecao:
    ParentImage|endswith: '\\leitorpdf.exe'
    Image|endswith:
      - '\\cmd.exe'
      - '\\powershell.exe'
      - '\\wscript.exe'
  filtro_impressao:
    ParentImage: 'C:\\Program Files\\LeitorPDF\\leitorpdf.exe'
    CommandLine: 'cmd.exe /c "C:\\Program Files\\LeitorPDF\\imprimir.cmd"'
  condition: selecao and not filtro_impressao
falsepositives:
  - Outros complementos do leitor. Confirme com o dono do sistema.
level: high`,
      explanation: 'A primeira deixa de funcionar assim que o arquivo muda de nome. A segunda continua válida para qualquer documento que abra um interpretador, e a exceção exige o caminho completo e o comando exato.',
    },
    workedExample: {
      title: 'medir uma regra em trinta linhas',
      intro: 'Este avaliador mínimo entende seleções, listas e três modificadores. Ele mostra o que o laboratório faz em escala maior. O cenário é um leitor de PDF que abre programas inesperados.',
      steps: [
        {
          text: 'Compare um evento com uma seleção: campos se somam, valores em lista são alternativas.',
          code: `COMO = {
    "": lambda v, p: v == p,
    "contains": lambda v, p: p in v,
    "endswith": lambda v, p: v.endswith(p),
}

def casa(evento, selecao):
    for chave, padroes in selecao.items():
        campo, _, mod = chave.partition("|")
        valor = evento.get(campo, "").lower()
        lista = padroes if isinstance(padroes, list) else [padroes]
        if not any(COMO[mod](valor, p.lower()) for p in lista):
            return False
    return True

def alerta(evento, regra):
    return casa(evento, regra["selecao"]) and not any(casa(evento, f) for f in regra.get("filtros", []))`,
        },
        {
          text: 'Monte os eventos: dois ataques, a rotina de impressão e um ataque que imita a exceção.',
          code: `LEITOR = "C:/Program Files/LeitorPDF/leitorpdf.exe"
IMPRIME = 'cmd.exe /c "C:/Program Files/LeitorPDF/imprimir.cmd"'
ev = lambda pai, img, linha: {"ParentImage": pai, "Image": img, "CommandLine": linha}
ataques = [
    ev(LEITOR, "C:/Windows/System32/wscript.exe", "wscript.exe C:/Users/ana/Downloads/fatura_dez.js"),
    ev(LEITOR, "C:/Windows/System32/cmd.exe", "cmd.exe /c C:/Users/Public/nota.cmd"),
    ev(LEITOR, "C:/Windows/System32/cmd.exe", "cmd.exe /c C:/Users/Public/LeitorPDF/imprimir.cmd"),
]
rotina = [ev(LEITOR, "C:/Windows/System32/cmd.exe", IMPRIME)] * 40 \\
       + [ev("C:/Windows/explorer.exe", "C:/Windows/System32/cmd.exe", "cmd.exe")] * 960`,
        },
        {
          text: 'Compare quatro versões da mesma regra.',
          code: `acao = {"ParentImage|endswith": "/leitorpdf.exe", "Image|endswith": ["/cmd.exe", "/wscript.exe", "/powershell.exe"]}
regras = {
    "nome do arquivo": {"selecao": {"CommandLine|contains": "fatura_dez.js"}},
    "ação, sem filtro": {"selecao": acao},
    "filtro largo": {"selecao": acao, "filtros": [{"CommandLine|contains": "imprimir.cmd"}]},
    "filtro estreito": {"selecao": acao, "filtros": [{"ParentImage": LEITOR, "CommandLine": IMPRIME}]},
}
for nome, r in regras.items():
    vp = sum(alerta(e, r) for e in ataques)
    fp = sum(alerta(e, r) for e in rotina)
    print(f"{nome:17} detecção {vp}/{len(ataques)}  falsos {fp:3}  precisão {vp / (vp + fp):.0%}")`,
        },
        { text: 'A primeira versão tem precisão de 100% e pega 1 de 3 ataques: silenciosa e quase inútil. A segunda pega os três, com 40 alertas falsos e 7% de precisão. O filtro largo zera o ruído, mas perde o ataque que usa o mesmo nome em outra pasta. O filtro estreito pega 3 de 3, sem nenhum alerta falso.' },
      ],
      conclusion: 'Olhe sempre os dois números juntos. Guarde os três ataques e as 40 impressões como testes do repositório: eles impedem que a próxima "pequena correção" desfaça o trabalho.',
    },
    commonErrors: [
      {
        error: 'Testar a regra só com o ataque que a inspirou',
        consequence: 'Ela detecta aquele arquivo e perde a mesma técnica com outro nome.',
        detection: 'Crie três variações do evento, mudando nome, pasta e programa, sem mudar a ação. A regra deve pegar todas.',
      },
      {
        error: 'Criar exceção com uma palavra só',
        consequence: 'Qualquer pasta ou arquivo com aquele nome fica invisível para a regra.',
        detection: 'Para cada exceção, escreva o evento de um atacante que tenta caber nela. Se a regra calar, estreite.',
      },
      {
        error: 'Supor que a regra em produção é a do repositório',
        consequence: 'Um alerta desligado às pressas continua desligado por meses.',
        detection: 'Exporte as regras ativas do SIEM e compare com o repositório todos os dias. Depois, dispare de verdade uma ação inofensiva por regra crítica.',
      },
    ],
    lab: {
      id: '14B',
      title: 'Três regras, pouco ruído',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/deteccao',
      safety: 'os eventos são textos fictícios, nada malicioso é executado e o container roda sem rede. Só gere eventos de ataque em sistemas seus ou com autorização por escrito.',
      goal: 'Você recebe três rascunhos ruins: um alerta para quase tudo, um só conhece um nome de arquivo e um está vazio. Sua tarefa é escrever regras Sigma que detectem as três técnicas e deixem a rotina da empresa em paz. O laboratório usa um avaliador próprio, que cobre só um subconjunto do Sigma e recusa o que não conhece.',
      steps: [
        {
          text: 'Baixe o repositório, suba o laboratório e rode a primeira avaliação. Ela vai falhar.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/deteccao
docker compose up --build -d
docker exec sentinela-deteccao python3 /lab/avaliar.py`,
        },
        { text: 'Leia no `README.md` o comportamento que cada regra deve descrever.' },
        {
          text: 'Explore os eventos. A lista vai da combinação mais rara para a mais comum, sem dizer o que é ataque.',
          code: `docker exec sentinela-deteccao python3 /lab/buscar.py schtasks
docker exec sentinela-deteccao python3 /lab/buscar.py excel`,
        },
        { text: 'No seu computador, edite os arquivos em `regras/`. Comece pela ação, sem exceções, até detectar todos os ataques do treino.' },
        {
          text: 'Veja o que escapou e o que é ruído em cada regra. O número é o da regra.',
          code: 'docker exec sentinela-deteccao python3 /lab/avaliar.py ver 1',
        },
        { text: 'Acrescente uma exceção por vez. Para cada uma, pergunte: um atacante conseguiria caber aqui? Preencha a ficha, com a técnica do ATT&CK e os falsos positivos que você encontrou.' },
        {
          text: 'Rode a avaliação completa até ter 15 de 15. A linha "prova" usa eventos que você não viu, com outros nomes e pastas.',
          code: 'docker exec sentinela-deteccao python3 /lab/avaliar.py',
        },
        { text: 'Encerre.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'as três regras, o resultado da avaliação e, para cada exceção, uma frase com o dono, o motivo e o que ela deixa de ver.',
    },
    realWorldCase: {
      title: 'CISA: treze provocações, dez sem resposta',
      year: '2022',
      target: 'Organização americana de infraestrutura crítica, em exercício autorizado',
      cveOrRef: 'CISA AA23-059A',
      impact: 'A equipe da CISA manteve acesso e circulou entre unidades sem ser notada. Depois, fez 13 ações barulhentas de propósito, para testar a defesa. Em dez delas, a reação relatada foi "nenhuma".',
      attackVector: 'Entre as ações sem resposta estavam a varredura interna, o envio de 1 GB para fora e a criação de contas de administrador. A CISA descreveu a organização como madura em segurança, com ferramentas instaladas.',
      lesson: 'Possuir a ferramenta não prova que ela detecta. Mantenha uma lista de ações de teste, execute-as com autorização e anote quais geraram alerta e quais geraram reação.',
    },
    quickCheck: {
      question: 'Uma regra detecta 100% dos ataques do seu conjunto de ajuste e 30% dos ataques de um conjunto guardado. O que aconteceu?',
      options: [
        'O conjunto guardado está errado e deve ser trocado por outro mais simples.',
        'A regra se prendeu a detalhes dos exemplos, como nomes de arquivos.',
        'A regra tem precisão baixa e precisa de mais exceções para melhorar.',
        'O nível da regra está baixo e deveria subir de `medium` para `critical`.',
      ],
      correctIndex: 1,
      explanation: 'A diferença entre os conjuntos mostra que ela decorou os exemplos. Exceções só reduzem alertas, e o nível não altera o que a regra enxerga. Trocar a prova por uma mais fácil esconde o defeito.',
    },
    extraChecks: [
      {
        question: 'Uma regra erra em 0,1% dos eventos de rotina. A fonte gera dois milhões de eventos por dia. O que esperar?',
        options: [
          'Cerca de 20 alertas falsos por dia, um volume fácil de triar.',
          'Cerca de 200 alertas falsos por dia, aceitável para uma equipe média.',
          'Nenhum alerta falso, porque 0,1% está abaixo da margem de erro.',
          'Cerca de 2.000 alertas falsos por dia, o que torna a regra inviável.',
        ],
        correctIndex: 3,
        explanation: 'Dois milhões vezes 0,001 são 2.000. A taxa parece mínima, mas a base é enorme. Por isso o ruído deve ser medido em alertas por dia, e não só em porcentagem.',
      },
      {
        question: 'O exportador do financeiro dispara a regra "Excel abre o `cmd.exe`". Qual exceção é a mais segura?',
        options: [
          'Ignorar qualquer evento em que apareça o texto `ContaFacil`.',
          'Ignorar qualquer evento que venha das máquinas do financeiro.',
          'Ignorar o comando exato, com o caminho em `C:\\Program Files`.',
          'Ignorar o `cmd.exe` e manter a regra só para o PowerShell.',
        ],
        correctIndex: 2,
        explanation: 'O comando exato, em pasta protegida, descreve só aquela rotina. O texto solto pode ser imitado, e as outras opções deixam um setor inteiro ou um interpretador inteiro sem vigilância.',
      },
      {
        question: 'O painel de cobertura do ATT&CK mostra a técnica "PowerShell" em verde. O que isso garante?',
        options: [
          'Que existe pelo menos uma regra marcada com essa técnica.',
          'Que os principais usos maliciosos do PowerShell são vistos.',
          'Que a coleta dos registros do PowerShell está funcionando.',
          'Que a regra foi testada contra a versão atual do ATT&CK.',
        ],
        correctIndex: 0,
        explanation: 'A cor nasce da marcação feita por quem escreveu a regra. Ela não diz quantas variações são vistas, se o registro chega ou se alguém testou. Para isso, é preciso executar a técnica e observar.',
      },
      {
        question: 'Qual lição do exercício da CISA de 2024 se aplica a um SOC que já tem centenas de regras?',
        options: [
          'Trocar o SIEM quando um alerta importante não aparecer na tela.',
          'Reescrever todas as regras a cada nova versão do ATT&CK lançada.',
          'Elevar para `critical` todas as regras sobre contas privilegiadas.',
          'Provocar os alertas de tempos em tempos e conferir se eles chegam.',
        ],
        correctIndex: 3,
        explanation: 'O alerta existia e estava desligado. Só a execução da ação revelou isso. Trocar o produto, renomear ou aumentar o nível não acende uma regra desativada.',
      },
    ],
    sources: [
      { title: 'Sigma: como escrever regras', url: 'https://sigmahq.io/docs/basics/rules.html' },
      { title: 'Sigma: modificadores', url: 'https://sigmahq.io/docs/basics/modifiers.html' },
      { title: 'CISA AA24-326A: lições de um exercício de ataque', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-326a' },
      { title: 'CISA AA23-059A: treze ações para testar a defesa', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-059a' },
      { title: 'MITRE ATT&CK: DET0455, uso abusivo do PowerShell', url: 'https://attack.mitre.org/detectionstrategies/DET0455/' },
    ],
  },
  ...socLessonsPart2,
];

export const socModule: CourseModule = {
  id: 'mod-21',
  number: '14',
  title: 'SOC, Detecção & Caça a Ameaças',
  subtitle: 'Escrever uma detecção, testar, medir o ruído e investigar o que ela apontou, com um laboratório em Docker e uma investigação completa no navegador.',
  category: 'soc-defesa',
  aiFocus: false,
  icon: 'Radar',
  accentColor: 'teal',
  estimatedHours: 280 / 60,
  tags: ['SOC', 'SIEM', 'Sigma', 'ATT&CK', 'Zeek', 'Suricata', 'Threat Hunting', 'SOAR'],
  lessons,
};

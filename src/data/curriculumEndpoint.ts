import { CourseModule, Lesson } from '../types/course';
import { endpointLessonsPart2 } from './curriculumEndpointPart2';

const lessons: Lesson[] = [
  {
    id: 'l-19-01',
    title: 'Linha de Base: Decidir o Que é "Configurado Direito"',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Como escolher, adaptar e medir uma configuração segura para muitas máquinas, tratar exceções com prazo e proteger o disco de um aparelho perdido.',
    objectives: [
      'Montar uma linha de base pequena a partir de um guia reconhecido',
      'Diferenciar desvio, exceção aprovada e controle que ninguém mediu',
      'Explicar o que a criptografia de disco protege e o que ela não alcança',
    ],
    sections: [
      {
        heading: 'A caçada que não achou ninguém',
        body: [
          'Julho de 2025. A CISA e a Guarda Costeira dos Estados Unidos publicam o resultado de uma busca por invasores em uma organização de infraestrutura crítica. Não encontraram nenhum.',
          'Encontraram outra coisa. Scripts criavam contas de administrador local com a **mesma senha** em muitas estações, e a senha estava escrita no próprio script. Os registros das estações não iam para o sistema central.',
          'Por falta desses registros, a equipe nem conseguiu procurar tudo o que tinha planejado. A empresa estava aberta e sem meios de saber se alguém já tinha entrado.',
        ],
      },
      {
        heading: 'O que é uma linha de base',
        body: [
          'Todo sistema sai da caixa pronto para funcionar com o maior número possível de clientes. Isso significa portas abertas, recursos antigos ligados e permissões generosas. **Hardening**, ou endurecimento, é retirar o que a sua empresa não usa e apertar o que ela usa.',
          'Feito máquina por máquina, na memória de cada técnico, o resultado varia. A **linha de base** resolve isso: uma lista escrita de configurações que toda máquina de um tipo deve ter, com uma forma de medir cada item. Ela responde a uma pergunta simples: esta máquina está como combinamos?',
          'Você viu a palavra na aula B1.3, como a lista do que é normal em um Windows. Aqui ela descreve o que é **exigido**. As duas se completam. A primeira ajuda a notar um programa novo. A segunda impede que a porta fique aberta para ele.',
        ],
      },
      {
        heading: 'Não comece do zero',
        body: [
          'Você não precisa inventar a lista. Há guias mantidos por quem estuda cada sistema, e os principais são gratuitos para consulta.',
        ],
        table: {
          headers: ['Guia', 'O que cobre', 'Quando usar'],
          rows: [
            ['CIS Benchmarks', 'Mais de 100 guias, de Windows e Linux a nuvem, bancos e navegadores', 'Ponto de partida para quase todo ambiente'],
            ['Linhas de base da Microsoft', 'Windows, Windows Server, Office e Edge, prontas para importar', 'Empresas que administram por GPO ou Intune'],
            ['STIG', 'Regras do Departamento de Defesa dos Estados Unidos', 'Contratos que exigem, ou ambientes de alto risco'],
            ['NIST SP 800-123 e 800-128', 'O processo: planejar, aplicar, controlar mudanças', 'Para escrever a política da empresa'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Nível 1 e nível 2',
          text: 'Os guias do CIS separam os itens em perfis. O nível 1 reduz a exposição e procura não atrapalhar o uso. O nível 2 é para ambientes em que a segurança vem antes, e pode quebrar coisas se aplicado sem cuidado. Comece pelo 1.',
        },
      },
      {
        heading: 'Escolher vinte itens antes de aplicar trezentos',
        body: [
          'Um guia completo tem centenas de recomendações. Aplicar todas em uma noite para a empresa, e a equipe desfaz tudo na manhã seguinte. O caminho que funciona começa pequeno.',
        ],
        bullets: [
          '**Separe por função.** Notebook, servidor web, caixa de loja e estação de desenvolvimento têm necessidades diferentes. Uma lista por função é melhor do que uma lista cheia de "se".',
          '**Escolha o que corta caminhos reais.** Senha de administrador única por máquina, serviços sem uso desligados, correções em dia, registro enviado para fora, disco cifrado. Esses cinco já mudam o resultado de muitos ataques.',
          '**Escreva como medir.** "SSH seguro" não se mede. "O servidor recusa entrada por senha" se mede com um comando.',
          '**Dê um dono a cada item.** Alguém precisa responder quando ele falhar.',
          '**Aumente a lista a cada trimestre.** Vinte itens cumpridos em todas as máquinas valem mais do que trezentos cumpridos em três.',
        ],
      },
      {
        heading: 'Desligar o que ninguém usa',
        body: [
          'Um serviço que não existe não precisa de correção, de senha forte nem de monitoramento. Remover é a forma mais barata de proteger, e a que mais assusta: e se alguém usar?',
          'Trate como uma investigação. Liste o que escuta na rede, com os comandos da aula B2.1. Para cada item, procure conexões nos registros por um ciclo completo do negócio, que inclua um fechamento de mês. Pergunte ao dono. Se ninguém aparecer, desligue sem apagar, espere um período combinado e só depois remova.',
          'Vale para mais do que serviços de rede. Contas de quem saiu, programas que vieram de fábrica, tarefas agendadas de um projeto encerrado, regras de firewall "temporárias": tudo isso é superfície que alguém mantém sem saber.',
        ],
      },
      {
        heading: 'O ciclo: medir, corrigir, medir',
        body: [
          'Uma configuração certa hoje se desfaz sozinha. Um técnico abre uma porta para um teste. Uma atualização religa um serviço. Uma máquina é instalada por uma imagem antiga. Esse afastamento gradual se chama **deriva**, e a única defesa é medir de novo, sempre.',
        ],
        diagram: {
          title: 'um desvio, do achado ao fechamento',
          actors: ['Medidor', 'Máquina', 'Equipe', 'Dono do sistema'],
          steps: [
            { from: 0, to: 1, label: 'Toda noite: como você está?' },
            { from: 1, to: 0, label: 'Porta 2323 aberta' },
            { from: 0, to: 2, label: 'Desvio novo desde ontem' },
            { from: 2, to: 3, label: 'Você precisa disto?' },
            { from: 3, to: 2, label: 'Não. Foi um teste' },
            { from: 2, to: 1, label: 'Corrige pela automação', tone: 'defense' },
            { from: 0, to: 1, label: 'Mede de novo: certo', tone: 'defense' },
          ],
          caption: 'A última medição é a que fecha o caso. Sem ela, você tem apenas a palavra de que alguém corrigiu.',
        },
        callout: {
          type: 'tip',
          title: 'Corrija na origem',
          text: 'Se vinte máquinas têm o mesmo desvio, o defeito está na imagem, na política ou no script que as criou. Consertar as vinte à mão garante que a vigésima primeira nasça errada.',
        },
      },
      {
        heading: 'Três respostas além de "sim"',
        body: [
          'Quando um item não está cumprido, há três situações, e misturá-las estraga qualquer relatório.',
          '**Desvio** é o que está errado e precisa de correção. **Exceção** é o que está errado, com motivo, dono, compensação e data para acabar. Um equipamento antigo que não aceita disco cifrado pode ser exceção até a troca, desde que fique preso em uma sala. Exceção sem data vira regra.',
          '**Não medido** é a mais perigosa, porque costuma aparecer como sucesso. O agente parou, a máquina não respondeu, o comando mudou de formato, e o painel mostra verde por falta de reclamação. Na cena de abertura, a falta de registros foi um dos achados. Conte as máquinas que responderam e compare com o inventário.',
        ],
      },
      {
        heading: 'Criptografia de disco: proteção para a máquina desligada',
        body: [
          'Sem criptografia, quem tira o disco de um notebook e o liga em outro computador lê tudo, sem precisar da senha do usuário. O BitLocker, no Windows, o FileVault, no Mac, e o LUKS, no Linux, resolvem isso: o conteúdo fica ilegível sem a chave.',
          'No Windows, a chave costuma ficar no **TPM**, um componente que só a entrega se a inicialização não tiver sido alterada. É cômodo: a pessoa liga e usa. Para aparelhos com mais risco, dá para exigir também um PIN antes de o sistema iniciar. Instalações novas do Windows 11, a partir da versão 24H2, ativam uma forma simples de criptografia em mais modelos do que antes.',
          'Agora o limite: com a máquina **ligada e desbloqueada**, o disco está aberto. Um programa malicioso lê os arquivos como o dono leria. Criptografia de disco protege contra perda e furto do aparelho. Contra invasão, os outros itens da lista é que trabalham.',
        ],
        callout: {
          type: 'warning',
          title: 'Guarde a chave de recuperação antes de precisar',
          text: 'Uma troca de placa ou uma mudança na inicialização faz o BitLocker pedir a chave de recuperação. Se ela só existia no próprio notebook, os dados acabaram. Confirme que as chaves estão no diretório da empresa e teste uma delas, em um aparelho de verdade, a cada semestre.',
        },
      },
      {
        heading: 'Um piloto que sobrevive à segunda-feira',
        body: [
          'Antes de aplicar em todos, teste em poucos, escolhidos para dar problema cedo: uma pessoa do financeiro, uma do atendimento, uma do desenvolvimento. Quem só testa nas máquinas da própria equipe de TI descobre tarde que o sistema fiscal depende de um recurso antigo.',
          'Combine três coisas antes de começar: como a pessoa avisa que algo quebrou, quem decide na hora e como **voltar atrás** em minutos. Uma mudança com volta fácil é aprovada com menos discussão. Depois de uma semana sem surpresa, avance para um grupo maior.',
        ],
      },
    ],
    workedExample: {
      title: 'um relatório que não esconde o que falta',
      intro: 'Três máquinas fictícias foram medidas contra seis controles. O programa separa o que está certo, o que é desvio, o que tem exceção válida, o que tem exceção vencida e o que ninguém mediu.',
      steps: [
        { text: 'Escreva a linha de base como dados. Cada exceção tem motivo e prazo.', code: `from datetime import date

HOJE = date(2026, 12, 27)
BASE = {
    "disco cifrado": True,
    "senha de administrador única": True,
    "firewall ligado": True,
    "serviços de rede inesperados": 0,
    "dias desde a última correção": 30,   # no máximo
    "registros enviados ao coletor": True,
}
EXCECOES = {
    ("caixa-02", "disco cifrado"): ("troca do equipamento", date(2027, 2, 1)),
    ("srv-notas", "dias desde a última correção"): ("fechamento do ano", date(2026, 12, 10)),
}` },
        { text: 'Registre o que foi medido. Repare que `srv-notas` não tem resposta sobre o envio de registros.', code: `MEDIDO = {
    "est-fin-07": {"disco cifrado": True, "senha de administrador única": True, "firewall ligado": True,
                   "serviços de rede inesperados": 0, "dias desde a última correção": 12,
                   "registros enviados ao coletor": True},
    "caixa-02": {"disco cifrado": False, "senha de administrador única": False, "firewall ligado": True,
                 "serviços de rede inesperados": 1, "dias desde a última correção": 21,
                 "registros enviados ao coletor": True},
    "srv-notas": {"disco cifrado": True, "senha de administrador única": True, "firewall ligado": True,
                  "serviços de rede inesperados": 0, "dias desde a última correção": 74},
}` },
        { text: 'Compare. A primeira pergunta é se houve medição. Só depois vem o certo ou errado.', code: `def avaliar(maquina, controle):
    if controle not in MEDIDO[maquina]:
        return "NÃO MEDIDO"
    valor, limite = MEDIDO[maquina][controle], BASE[controle]
    certo = valor == limite if isinstance(limite, bool) else valor <= limite
    if certo:
        return "ok"
    motivo, prazo = EXCECOES.get((maquina, controle), ("", None))
    if prazo is None:
        return "DESVIO"
    return f"exceção até {prazo:%d/%m/%Y} ({motivo})" if prazo >= HOJE else f"EXCEÇÃO VENCIDA ({motivo})"

for maquina in MEDIDO:
    r = {c: avaliar(maquina, c) for c in BASE}
    print(f"{maquina}: {sum(v == 'ok' for v in r.values())} de {len(BASE)}")
    for controle, v in r.items():
        if v != "ok":
            print(f"   {controle}: {v}")` },
        { text: 'O resultado é 6 de 6 para `est-fin-07` e 3 de 6 para `caixa-02`, com dois desvios e uma exceção válida. `srv-notas` fica com 4 de 6: a exceção venceu em 10 de dezembro, e um controle aparece como `NÃO MEDIDO`.' },
      ],
      conclusion: 'Se o programa tratasse a falta de resposta como sucesso, `srv-notas` pareceria melhor do que está. A ordem do trabalho também mudou: a senha repetida em `caixa-02` abre outras máquinas e vem antes da correção atrasada em uma só.',
    },
    commonErrors: [
      {
        error: 'Aplicar o guia inteiro de uma vez em produção',
        consequence: 'Sistemas antigos param, a direção manda desfazer tudo, e o assunto fica proibido por um ano.',
        detection: 'Pergunte qual foi o último item revertido e por quê. Se ninguém testou antes em um grupo pequeno, o próximo pacote terá o mesmo fim.',
      },
      {
        error: 'Relatar só a porcentagem de conformidade',
        consequence: 'Um painel com 96% pode esconder que os 4% são os servidores expostos, ou que cem máquinas nem responderam.',
        detection: 'Compare o número de máquinas medidas com o inventário e liste os itens que faltam nas dez máquinas mais importantes.',
      },
      {
        error: 'Cifrar o disco sem guardar a chave de recuperação',
        consequence: 'Um conserto comum vira perda definitiva dos dados.',
        detection: 'Sorteie cinco notebooks e tente localizar a chave de cada um no diretório, sem ajuda do usuário.',
      },
    ],
    realWorldCase: {
      title: 'A busca que mostrou a falta de linha de base',
      year: '2025',
      target: 'Uma organização de infraestrutura crítica dos Estados Unidos, não identificada',
      cveOrRef: 'CISA AA25-212A',
      impact: 'Nenhuma invasão foi encontrada, mas a equipe demonstrou, com autorização, que uma senha achada em um script permitia entrar como administrador em outras estações. Parte da busca planejada não pôde ser feita por falta de registros.',
      attackVector: 'Senhas de administrador local iguais e sem validade, gravadas em texto claro em scripts; registros de estações que não chegavam ao sistema central; e uma rede industrial alcançável por contas comuns da rede de escritório.',
      lesson: 'Nenhum desses itens exige tecnologia cara. Exige uma lista do que é obrigatório e uma medição que mostre onde ela não é cumprida.',
    },
    quickCheck: {
      question: 'O painel mostra 98% de conformidade. O inventário tem 500 máquinas, e o painel recebeu dados de 410. O que relatar?',
      options: [
        'Que 98% das máquinas da empresa seguem a linha de base definida.',
        'Que 410 foram medidas e que nada se sabe sobre as outras 90.',
        'Que 90 máquinas estão fora da linha de base e devem ser corrigidas.',
        'Que o painel tem defeito, e que o número só vale após um conserto.',
      ],
      correctIndex: 1,
      explanation: 'A porcentagem vale para quem respondeu. As 90 restantes podem estar certas ou abandonadas, e afirmar qualquer das duas coisas seria inventar. O painel pode estar funcionando bem: são os agentes que não reportam.',
    },
    extraChecks: [
      {
        question: 'Um notebook com disco cifrado foi infectado enquanto a pessoa trabalhava. O que a criptografia de disco impediu?',
        options: [
          'Que o programa lesse os documentos, porque eles estão cifrados.',
          'Que o programa se instalasse, porque o TPM verifica os arquivos.',
          'Que os dados saíssem pela rede, porque seguem cifrados no envio.',
          'Nada: com a sessão aberta, o disco fica acessível a programas.',
        ],
        correctIndex: 3,
        explanation: 'O sistema decifra os arquivos para qualquer programa da sessão, bom ou ruim. O TPM confere a inicialização, e não cada programa. A proteção vale para o aparelho desligado, perdido ou furtado.',
      },
      {
        question: 'Uma máquina de raio X usa um Windows sem suporte e não pode ser atualizada até a troca, em março. Como registrar?',
        options: [
          'Exceção com dono, isolamento na rede e prazo até a troca em março.',
          'Desvio aberto, repetido no relatório até alguém trocar a máquina.',
          'Item retirado da linha de base, já que não se aplica ao hospital.',
          'Conforme, porque o fabricante do equipamento não permite mudança.',
        ],
        correctIndex: 0,
        explanation: 'Há motivo, há compensação e há data. Retirar o item afrouxaria todas as outras máquinas. Marcar como conforme esconde o risco, e deixar um desvio eterno ensina a equipe a ignorar o relatório.',
      },
      {
        question: 'Vinte estações novas têm o mesmo serviço desnecessário ligado. Qual ação resolve melhor?',
        options: [
          'Desligar o serviço nas vinte e conferir de novo no mês seguinte.',
          'Bloquear a porta do serviço no firewall que protege a internet.',
          'Corrigir a imagem de instalação e reaplicá-la nas vinte estações.',
          'Abrir uma exceção coletiva, porque o desvio é igual em todas elas.',
        ],
        correctIndex: 2,
        explanation: 'O defeito nasce na imagem. Corrigir só as vinte faz a próxima leva repetir o problema. O firewall de borda não protege do vizinho de rede, e a repetição não torna o desvio aceitável.',
      },
      {
        question: 'Você vai desligar um serviço antigo que "ninguém usa". Qual sequência é mais segura?',
        options: [
          'Remover o programa e restaurar o backup se alguém reclamar.',
          'Observar conexões por um mês, desligar, esperar e então remover.',
          'Perguntar à equipe de TI e desligar no mesmo dia, se concordarem.',
          'Mudar a porta do serviço e ver quem deixa de conseguir acessar.',
        ],
        correctIndex: 1,
        explanation: 'Observar por um ciclo inteiro revela o uso raro, como o do fechamento. Desligar sem apagar permite voltar em segundos. A equipe de TI pode não conhecer o uso, e mudar a porta quebra o acesso sem avisar ninguém.',
      },
    ],
    sources: [
      { title: 'CISA AA25-212A: o que a busca encontrou', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-212a' },
      { title: 'CIS Benchmarks: perguntas frequentes e perfis', url: 'https://www.cisecurity.org/cis-benchmarks/cis-benchmarks-faq' },
      { title: 'Microsoft: linhas de base de segurança do Windows', url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines' },
      { title: 'NIST SP 800-123: segurança geral de servidores', url: 'https://csrc.nist.gov/pubs/sp/800/123/final' },
      { title: 'Microsoft: BitLocker', url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/' },
    ],
  },
  {
    id: 'l-19-02',
    title: 'Windows Endurecido: Cortar o Caminho do Ataque Comum',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Macros, regras de redução de superfície, proteção do LSASS, controle de aplicações e PowerShell: o que cada controle interrompe e como ligá-lo sem parar a empresa.',
    objectives: [
      'Relacionar cada controle do Windows à etapa do ataque que ele interrompe',
      'Usar o modo de auditoria para decidir o que bloquear',
      'Explicar o que LSA Protection e Credential Guard protegem e onde param',
    ],
    sections: [
      {
        heading: 'Um padrão que mudou o crime',
        body: [
          'Fevereiro de 2022. A Microsoft anuncia que o Office vai bloquear macros em arquivos da internet. Em julho, volta atrás após reclamações e, doze dias depois, retoma o plano.',
          'Os criminosos não esperaram. A Proofpoint mediu uma queda de cerca de **66%** no uso de macros em campanhas entre outubro de 2021 e junho de 2022. Cresceram os anexos com imagens de disco, compactados e atalhos.',
          'Duas lições cabem aqui. Um padrão seguro protege milhões de pessoas que nunca abriram uma tela de configuração. E o atacante muda de caminho, por isso uma barreira só não basta.',
        ],
      },
      {
        heading: 'Cinco etapas, cinco barreiras',
        body: [
          'Um ataque comum a uma estação segue uma ordem: a pessoa abre algo, um programa roda, ele busca credenciais, espalha-se e causa o dano. Você não precisa vencer em todas as etapas. Precisa que cada uma exija esforço e deixe rastro.',
        ],
        table: {
          headers: ['Etapa', 'Controle', 'O que pode quebrar'],
          rows: [
            ['Abrir o anexo', 'Bloqueio de macros da internet', 'Planilhas antigas recebidas de parceiros'],
            ['Rodar um programa', 'App Control for Business ou AppLocker', 'Qualquer programa que ninguém inventariou'],
            ['Abusar do Office e de scripts', 'Regras de redução de superfície (ASR)', 'Suplementos que abrem outros programas'],
            ['Roubar credenciais', 'LSA Protection e Credential Guard', 'Módulos antigos de cartão ou de senha'],
            ['Agir em silêncio', 'Registro de PowerShell e de processos', 'Nada para; o volume de registros cresce'],
          ],
        },
      },
      {
        heading: 'Macros e a marca da web',
        body: [
          'Quando um arquivo chega pelo navegador ou pelo e-mail, o Windows anota a origem em um fluxo escondido, a **marca da web**, que você viu na aula B1.3. O Office lê essa anotação. Se o arquivo veio da internet e tem macro, ela não roda, e o antigo botão "Habilitar conteúdo" dá lugar a um aviso sem atalho.',
          'O bloqueio tem limites. Se a marca se perde no caminho, a proteção some junto. Foi o que tornou atraentes as imagens de disco e alguns compactadores. E locais confiáveis, pastas em que tudo é aceito, anulam a regra: uma pasta de rede inteira marcada como confiável é um convite.',
          'Na empresa, vá além do padrão. Pergunte quem de fato usa macros. Costuma ser um grupo pequeno, em finanças ou engenharia. Bloqueie para todos os outros e, para esse grupo, aceite somente macros assinadas por um certificado da empresa.',
        ],
      },
      {
        heading: 'Regras de redução de superfície',
        body: [
          'As regras ASR do Microsoft Defender proíbem comportamentos que programas honestos raramente têm: o Office iniciar outro programa, um script baixar e executar um arquivo, um processo ler a memória do LSASS. Elas julgam a **ação**, sem depender de conhecer o vírus.',
          'Cada regra aceita quatro modos: desligada, **auditoria**, aviso e bloqueio. No modo de auditoria, ela registra o que teria bloqueado e deixa passar.',
        ],
        bullets: [
          'A Microsoft chama três regras de **proteção padrão** e admite ligá-las sem um teste longo: contra drivers assinados vulneráveis, contra roubo de credenciais do LSASS e contra persistência por eventos do WMI. A última pede cuidado em quem usa o Configuration Manager.',
          'As demais pedem auditoria antes do bloqueio.',
          'Com a LSA Protection ativa, a regra do LSASS deixa de ser necessária, porque as duas fazem trabalho parecido.',
          'Uma exceção deve apontar para um programa específico. Liberar uma pasta em que qualquer um grava equivale a desligar a regra.',
        ],
        callout: {
          type: 'tip',
          title: 'Leia a auditoria como uma investigação',
          text: 'Cada evento tem três destinos: programa legítimo que precisa de exceção, programa legítimo que deveria mudar de comportamento, ou um ataque que você acabou de encontrar. O terceiro caso aparece mais do que se imagina.',
        },
      },
      {
        heading: 'LSASS: o cofre que fica aberto',
        body: [
          'O `lsass.exe` confere senhas e guarda, na memória, o que permite acessar outros sistemas sem digitar a senha de novo. Um invasor com privilégio de administrador tenta copiar essa memória. Se um administrador do domínio entrou naquela estação, o prêmio é a empresa inteira. Você viu o passo seguinte, o Pass the Hash, na aula 11.4.',
          'Dois recursos atacam o problema por lados diferentes. A **LSA Protection** faz o LSASS rodar como processo protegido, e programas comuns, mesmo com administrador, não leem a memória dele. O **Credential Guard** guarda parte dos segredos em uma área isolada pela virtualização, fora do alcance do próprio Windows.',
        ],
        diagram: {
          title: 'uma tentativa de copiar credenciais',
          actors: ['Invasor (admin local)', 'LSASS', 'Área isolada', 'Defesa'],
          steps: [
            { from: 0, to: 1, label: 'Quero ler sua memória', tone: 'attack' },
            { from: 1, to: 0, label: 'Negado: processo protegido', tone: 'defense' },
            { from: 0, to: 1, label: 'Tenta por um driver vulnerável', tone: 'attack' },
            { from: 1, to: 2, label: 'Os segredos do domínio estão aqui' },
            { from: 2, to: 0, label: 'Sem acesso pelo Windows', tone: 'defense' },
            { from: 3, to: 0, label: 'Alerta: acesso ao LSASS', tone: 'defense' },
          ],
          caption: 'Cada camada obriga o invasor a fazer algo mais barulhento. O driver vulnerável do terceiro passo é assunto da aula 12.4.',
        },
        callout: {
          type: 'warning',
          title: 'Ligado por padrão, mas não em toda parte',
          text: 'O Credential Guard vem ativo no Windows 11 22H2 ou mais novo e no Windows Server 2025, em máquinas de domínio que cumprem os requisitos e a licença. A LSA Protection vem ativa em instalações **novas** do Windows 11 22H2 ou mais novo, ligadas a uma empresa. Máquina que foi atualizada de uma versão anterior pode estar sem ela. Meça.',
        },
      },
      {
        heading: 'Onde essa proteção para',
        body: [
          'O Credential Guard não protege contas locais, não impede que um programa registre o que é digitado e não evita que o invasor **use** a sessão aberta. A própria Microsoft recomenda máquinas dedicadas para contas muito valiosas.',
          'Por isso, a medida com maior efeito continua sendo a mais simples: administrador do domínio não entra em estação comum, e cada máquina tem uma senha de administrador local própria, com o Windows LAPS. Credencial que nunca passou pela máquina não pode ser roubada dela.',
          'Tire também o poder de administrador de quem não precisa. Boa parte dos controles desta aula pode ser desfeita por um administrador local. Se todos são administradores, você configurou uma sugestão.',
        ],
      },
      {
        heading: 'Controle de aplicações: só roda o que foi aprovado',
        body: [
          'O antivírus tenta reconhecer o que é ruim. O controle de aplicações inverte a pergunta: o que é permitido? O resto não roda, seja conhecido ou não. É um dos controles mais fortes do Windows e um dos que mais exigem preparo.',
          'O **App Control for Business**, que já se chamou WDAC, vale para a máquina toda e alcança também drivers. O **AppLocker** é mais antigo e permite regras por grupo de usuários. Para uso pessoal e empresas pequenas, o Windows 11 tem o **Smart App Control**, que decide pela assinatura e pela reputação do programa.',
          'Comece em auditoria e por onde é mais fácil: caixas de loja, quiosques, servidores de função única. Ali a lista de programas é curta e quase não muda. Estações de desenvolvimento ficam para o fim. Regras por **fabricante** envelhecem melhor do que regras por hash, que quebram a cada atualização.',
        ],
      },
      {
        heading: 'PowerShell: registrar vale mais do que proibir',
        body: [
          'Remover o PowerShell atrapalha a equipe e não detém quem ataca, que tem outros caminhos. O objetivo é limitar o que ele faz e **ver** o que foi feito.',
        ],
        bullets: [
          '**Política de execução** não é barreira de segurança. A Microsoft diz isso na documentação: ela evita enganos, e qualquer pessoa a contorna digitando o conteúdo do script.',
          '**Modo de linguagem restrita** corta os recursos mais perigosos. Ele entra sozinho quando existe uma política de App Control ou AppLocker. Ligado à mão, sem a política, serve só para experiências.',
          '**Registro de blocos de script** grava no evento 4104 o conteúdo que o PowerShell processou, inclusive depois de decodificado. É uma das melhores fontes que você pode ligar hoje.',
          'Esse registro pode capturar senhas escritas em scripts. Restrinja quem o lê e corrija os scripts.',
        ],
      },
    ],
    workedExample: {
      title: 'da auditoria à decisão de bloquear',
      intro: 'Quatro regras ASR passaram duas semanas em auditoria em uma empresa fictícia. Para cada regra, o programa junta os eventos por par de origem e destino, consulta o parecer da equipe e sugere o próximo passo. Os nomes das regras foram encurtados.',
      steps: [
        { text: 'Reúna os eventos. Cada linha diz a regra, a máquina, quem agiu e sobre o quê.', code: `from collections import defaultdict

# regra | máquina | processo de origem | o que ele tentou iniciar ou abrir
EVENTOS = """
office-filho|est-fin-01|excel.exe|C:\\\\Fiscal\\\\conversor.exe
office-filho|est-fin-02|excel.exe|C:\\\\Fiscal\\\\conversor.exe
office-filho|est-fin-07|excel.exe|C:\\\\Fiscal\\\\conversor.exe
lsass|est-ti-01|agente-inventario.exe|lsass.exe
lsass|est-ti-02|agente-inventario.exe|lsass.exe
anexo-executavel|est-com-04|outlook.exe|C:\\\\Users\\\\bia\\\\Downloads\\\\nota.js
""".strip().splitlines()
REGRAS = ["office-filho", "lsass", "anexo-executavel", "driver-vulneravel"]` },
        { text: 'Registre o que foi apurado e agrupe. O par "origem e alvo" mostra que três eventos são o mesmo assunto.', code: `# O que a equipe confirmou sobre cada par, com o dono do programa ou com a investigação.
PARECER = {
    ("excel.exe", "C:\\\\Fiscal\\\\conversor.exe"): ("legítimo", "conversor fiscal, contrato 118"),
    ("outlook.exe", "C:\\\\Users\\\\bia\\\\Downloads\\\\nota.js"): ("ataque", "anexo falso, chamado 2207"),
}

por_regra = defaultdict(lambda: defaultdict(set))
for linha in EVENTOS:
    regra, maquina, origem, alvo = linha.split("|")
    por_regra[regra][origem, alvo].add(maquina)` },
        { text: 'Decida. Um caso sem resposta segura a regra em auditoria. Um ataque confirmado não segura: ele é o motivo para bloquear.', code: `for regra in REGRAS:
    casos = por_regra[regra]
    pareceres = {PARECER.get(par, ("sem resposta", ""))[0] for par in casos}
    if "sem resposta" in pareceres:
        decisao = "manter em auditoria"
    elif "legítimo" in pareceres:
        decisao = "bloquear, com exceção estreita"
    else:
        decisao = "bloquear"
    print(f"{regra}: {decisao}")
    for (origem, alvo), maquinas in casos.items():
        parecer, nota = PARECER.get((origem, alvo), ("sem resposta", "perguntar ao dono"))
        print(f"   {origem} -> {alvo}, {len(maquinas)} máquina(s): {parecer} ({nota})")` },
        { text: 'A saída sugere bloquear `office-filho` com uma exceção estreita, bloquear `anexo-executavel` e `driver-vulneravel` e manter `lsass` em auditoria, porque ninguém explicou por que o agente de inventário abre o LSASS.' },
      ],
      conclusion: 'Zero eventos em `driver-vulneravel` permite bloquear, mas confirme antes que as máquinas estavam enviando dados. E cobre o fornecedor do agente de inventário: um programa que lista equipamentos não precisa ler credenciais.',
    },
    commonErrors: [
      {
        error: 'Deixar regras em auditoria para sempre',
        consequence: 'O ataque é registrado com perfeição e não é impedido.',
        detection: 'Liste os controles em auditoria e a data em que cada um entrou. Mais de noventa dias sem decisão pede um responsável.',
      },
      {
        error: 'Criar exceção para uma pasta em que o usuário grava',
        consequence: 'O invasor copia o programa dele para lá, e a regra o ignora.',
        detection: 'Para cada exceção, tente criar um arquivo na pasta com uma conta comum. Se conseguir, a exceção está larga demais.',
      },
      {
        error: 'Supor que o padrão do Windows 11 vale para todas as máquinas',
        consequence: 'Equipamentos atualizados de versões antigas ficam sem a proteção do LSASS, e ninguém percebe.',
        detection: 'Consulte o estado real em cada máquina, com o `msinfo32` ou o inventário, e compare com a data de instalação do sistema.',
      },
    ],
    realWorldCase: {
      title: 'O bloqueio de macros e a mudança de rota',
      year: '2022',
      target: 'Usuários do Microsoft Office no mundo todo',
      cveOrRef: 'Microsoft e Proofpoint, 2022',
      impact: 'O uso de macros em campanhas acompanhadas pela Proofpoint caiu cerca de 66% entre outubro de 2021 e junho de 2022. Campanhas com arquivos compactados, imagens de disco e atalhos cresceram quase 175% no mesmo período.',
      attackVector: 'Documentos com macros dependiam de convencer a pessoa a clicar em "Habilitar conteúdo". Com o bloqueio pela marca da web, os grupos passaram a usar formatos que escondiam essa marca ou que não precisavam de macro.',
      lesson: 'Mudar o padrão funciona e tem prazo de validade. Meça o que os atacantes passaram a usar e reveja as barreiras pelo menos uma vez por ano.',
    },
    quickCheck: {
      question: 'Uma regra ASR em auditoria registrou 40 eventos em duas semanas, todos do mesmo programa fiscal. Qual é o próximo passo?',
      options: [
        'Desligar a regra, porque ela atrapalha um programa importante.',
        'Bloquear já, porque a auditoria terminou sem nenhum incidente.',
        'Confirmar o uso com o dono e bloquear com exceção só para ele.',
        'Liberar a pasta de programas do setor fiscal e ativar o bloqueio.',
      ],
      correctIndex: 2,
      explanation: 'Quarenta eventos de uma origem são um assunto só. Confirmado o uso, a exceção estreita mantém a regra para todo o resto. Bloquear sem tratar o caso para o setor fiscal, e liberar a pasta inteira abre espaço para outros programas.',
    },
    extraChecks: [
      {
        question: 'Um invasor virou administrador de uma estação com Credential Guard ativo. O que ele ainda consegue fazer?',
        options: [
          'Usar a sessão aberta e registrar o que a pessoa digitar.',
          'Ler na memória do LSASS as senhas de domínio em texto claro.',
          'Copiar os segredos da área isolada, por ser administrador local.',
          'Nada, porque o recurso encerra a sessão quando detecta invasão.',
        ],
        correctIndex: 0,
        explanation: 'O recurso protege segredos guardados. Ele não impede o uso da sessão nem um registrador de teclas. A área isolada não é lida pelo administrador do Windows, e o recurso não detecta nem encerra nada.',
      },
      {
        question: 'A empresa definiu a política de execução do PowerShell como "Restricted" e considera o risco resolvido. Qual é a falha?',
        options: [
          'A política só vale para contas que são administradoras do domínio.',
          'A política impede os scripts da TI, mas libera os vindos do e-mail.',
          'A política deixa de valer quando o computador é reiniciado à noite.',
          'A política evita enganos, mas é contornada por quem tem intenção.',
        ],
        correctIndex: 3,
        explanation: 'A documentação da Microsoft afirma que ela não é uma fronteira de segurança. O que limita de verdade é o modo de linguagem restrita com uma política de controle de aplicações, somado ao registro do evento 4104.',
      },
      {
        question: 'Onde faz mais sentido começar o controle de aplicações?',
        options: [
          'Nas estações da equipe de desenvolvimento, que mais instala programas.',
          'Nos caixas da loja, que usam poucos programas e quase nunca mudam.',
          'Nos notebooks da diretoria, que guardam os dados mais sensíveis.',
          'Em todas as máquinas juntas, para evitar tratamento desigual.',
        ],
        correctIndex: 1,
        explanation: 'Uma lista curta e estável rende proteção forte com pouco trabalho e ensina a equipe a operar o recurso. Desenvolvimento muda todo dia, e começar por ele ou por todos costuma terminar em desistência.',
      },
      {
        question: 'Por que tirar o administrador local dos usuários reforça todos os outros controles?',
        options: [
          'Porque muitos deles podem ser desligados por quem é administrador.',
          'Porque o Windows só ativa o Defender em contas sem privilégio.',
          'Porque contas comuns não conseguem abrir anexos com macro.',
          'Porque sem administrador o computador deixa de guardar senhas.',
        ],
        correctIndex: 0,
        explanation: 'Quem é administrador altera o Registro, para serviços e cria exceções, e o programa malicioso que roda na conta dele também. Os outros três efeitos não existem: o Defender protege todas as contas, e contas comuns abrem anexos.',
      },
    ],
    sources: [
      { title: 'Microsoft: referência das regras ASR', url: 'https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-reference' },
      { title: 'Microsoft: LSA Protection', url: 'https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/configuring-additional-lsa-protection' },
      { title: 'Microsoft: App Control for Business', url: 'https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol' },
      { title: 'Microsoft: macros da internet bloqueadas por padrão', url: 'https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked' },
      { title: 'Proofpoint: como os atacantes se adaptaram ao fim das macros', url: 'https://www.proofpoint.com/us/blog/threat-insight/how-threat-actors-are-adapting-post-macro-world' },
    ],
  },
  {
    id: 'l-19-03',
    title: 'Linux Endurecido: SSH, Sudo e o Que o Serviço Pode Tocar',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Fechar os atalhos que levam de um serviço a root: acesso remoto, regras de sudo, permissões do caminho inteiro, SELinux, AppArmor e auditoria, com um servidor para medir e corrigir.',
    objectives: [
      'Conferir a configuração efetiva do SSH, e não só o arquivo',
      'Encontrar regras de sudo e permissões que entregam o root',
      'Escolher entre permissões, isolamento do systemd, SELinux e AppArmor para limitar um serviço',
    ],
    sections: [
      {
        heading: 'Do site esquecido a centenas de servidores',
        body: [
          'Novembro de 2024. A CISA conta como uma equipe dela invadiu, com autorização, uma organização de infraestrutura crítica. A entrada foi um programa de acesso remoto que um teste anterior tinha deixado em um servidor web.',
          'A conta do site podia rodar comandos como root, **sem senha**, por uma regra de `sudo` com curinga. Um compartilhamento de arquivos confiava no root de qualquer máquina. Nele havia chaves de SSH sem senha, e duas abriam centenas de servidores.',
          'Nenhuma falha nova foi necessária. Foram três configurações, escritas por alguém com pressa.',
        ],
      },
      {
        heading: 'SSH: a porta da frente',
        body: [
          'Um servidor exposto recebe tentativas de senha o dia inteiro. Aceitar só **chaves** encerra esse assunto. Feche também a entrada direta do root: cada pessoa entra com o próprio nome e sobe de privilégio depois, e o registro mostra quem foi.',
        ],
        bullets: [
          '`PermitRootLogin no`: o padrão do OpenSSH, `prohibit-password`, ainda aceita root com chave.',
          '`PasswordAuthentication no` e `KbdInteractiveAuthentication no`: os dois. O segundo pode pedir senha por outro caminho.',
          '`AllowUsers` ou `AllowGroups`: uma lista de quem entra. Conta nova não ganha acesso remoto por acidente.',
          'Chaves privadas com senha, ou guardadas em uma chave física. Na cena de abertura, bastou copiar o arquivo.',
          'Porta 22 aberta só para a rede de administração, como no laboratório da aula B2.4.',
        ],
        callout: {
          type: 'warning',
          title: 'Não se tranque do lado de fora',
          text: 'Mantenha uma sessão aberta enquanto muda o SSH. Teste a sintaxe com `sshd -t`, recarregue o serviço e entre por uma **segunda** janela. Só feche a primeira quando a segunda funcionar.',
        },
      },
      {
        heading: 'O arquivo diz uma coisa, o serviço faz outra',
        body: [
          'Você abre `/etc/ssh/sshd_config`, lê `PermitRootLogin no` e marca o item como feito. Mas o arquivo pode incluir outros, da pasta `sshd_config.d`, e no OpenSSH vale o **primeiro** valor encontrado. Um arquivo lido antes decide.',
          'O comando `sshd -T` mostra a configuração efetiva, depois de juntar tudo. Mesmo assim, ele lê o disco. O processo que está rodando pode ter começado antes da mudança e seguir com a antiga. A prova final é tentar entrar.',
          'Leve essa ideia para qualquer serviço. Há três verdades possíveis: o que está escrito, o que seria carregado e o que está em execução. Um bom teste mede a terceira.',
        ],
      },
      {
        heading: 'Sudo: conceder uma tarefa sem entregar a máquina',
        body: [
          'O `sudo` permite rodar um comando com o poder de outra conta. O risco está em regras que parecem limitadas e não são. Muitos programas comuns abrem um terminal ou gravam em qualquer lugar. Quem roda um deles como root é root.',
        ],
        table: {
          headers: ['Regra', 'Parece permitir', 'Permite de fato'],
          rows: [
            ['`NOPASSWD: ALL`', 'Automação sem interrupção', 'Tudo, a quem tomar a conta'],
            ['`/usr/bin/vim /etc/app.conf`', 'Editar um arquivo', 'Abrir um terminal de root pelo editor'],
            ['`/usr/bin/tar *`', 'Fazer cópias', 'Executar comandos por opções do `tar`'],
            ['`/opt/tarefas/*`', 'Rodar as tarefas da pasta', 'Rodar o que alguém colocar na pasta'],
            ['`sudoedit /etc/app.conf`', 'Editar um arquivo', 'Editar aquele arquivo, com o editor sem privilégio'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Pergunte ao próprio sudo',
          text: 'Rode `sudo -l -U conta` para ver o que uma conta pode fazer, já com todos os arquivos somados. Edite sempre com `visudo`, que recusa um arquivo com erro. Um erro de sintaxe pode deixar todos sem `sudo`.',
        },
      },
      {
        heading: 'A permissão da pasta vale tanto quanto a do arquivo',
        body: [
          'A aula B1.1 mostrou as permissões de um arquivo. Falta uma peça: para **trocar** um arquivo, basta poder escrever na pasta em que ele está. Quem controla a pasta apaga o original e põe outro com o mesmo nome.',
          'Por isso, todo programa que roda com privilégio precisa ser verificado pelo caminho inteiro, da raiz até ele. O comando `namei -l /caminho/do/arquivo` mostra dono e permissões de cada trecho.',
          'A mesma lógica define como instalar um serviço. O código pertence ao root e o serviço só o lê. A configuração com senhas é lida pelo serviço e por mais ninguém. O serviço grava apenas em dados e registros. Assim, quem explorar uma falha nele não consegue trocar o próprio programa e voltar depois.',
        ],
      },
      {
        heading: 'Quando o root não pode tudo: SELinux e AppArmor',
        body: [
          'As permissões comuns são decididas pelo dono do arquivo, e o root passa por cima delas. O **controle de acesso obrigatório** acrescenta uma segunda pergunta, feita pelo núcleo do sistema: este **programa** deveria tocar neste recurso? A resposta vale também para um processo que roda como root.',
          'O SELinux, comum em Red Hat e Fedora, põe rótulos em processos e arquivos. O AppArmor, comum em Ubuntu e Debian, descreve por caminhos o que cada programa acessa. Os dois têm um modo que só registra, chamado permissivo no SELinux e `complain` no AppArmor.',
        ],
        diagram: {
          title: 'um site invadido tenta ler o que não é dele',
          actors: ['Invasor', 'Serviço web', 'Permissões', 'SELinux ou AppArmor'],
          steps: [
            { from: 0, to: 1, label: 'Explora uma falha', tone: 'attack' },
            { from: 1, to: 2, label: 'Ler chaves de /home' },
            { from: 2, to: 3, label: 'Arquivo mal protegido: permitido' },
            { from: 3, to: 1, label: 'Este programa não lê /home', tone: 'defense' },
            { from: 3, to: 3, label: 'Registra a tentativa', tone: 'defense' },
          ],
          caption: 'As duas verificações precisam concordar. O erro na permissão existiu e não teve efeito.',
        },
        callout: {
          type: 'danger',
          title: 'O conselho mais copiado da internet',
          text: 'Diante de um erro, muitos tutoriais mandam desligar o SELinux. O erro quase sempre é um rótulo errado em uma pasta nova. Leia a recusa no registro, corrija o rótulo ou a regra e mantenha a proteção. Para testar uma hipótese, use o modo permissivo por alguns minutos.',
        },
      },
      {
        heading: 'Cercar um serviço com o systemd',
        body: [
          'Mesmo sem escrever uma política, você limita um serviço com poucas linhas no arquivo dele. É um ótimo retorno para dez minutos de trabalho.',
        ],
        bullets: [
          '`User=pedidos`: o serviço roda com conta própria, e não como root.',
          '`NoNewPrivileges=yes`: nem ele nem os filhos ganham privilégio por `sudo` ou por programas com SUID.',
          '`ProtectSystem=strict` com `ReadWritePaths=/var/lib/pedidos`: o sistema inteiro vira somente leitura, menos a pasta de dados.',
          '`ProtectHome=yes` e `PrivateTmp=yes`: as pastas pessoais somem da vista do serviço, e ele ganha um `/tmp` só dele.',
          '`systemd-analyze security pedidos`: dá uma nota de exposição e lista o que ainda dá para fechar. Use como roteiro, e não como meta.',
        ],
      },
      {
        heading: 'Auditoria: saber quem mexeu na fechadura',
        body: [
          'O `auditd` registra, a partir do núcleo, acessos a arquivos e chamadas do sistema. Vigie pouco e bem: `/etc/passwd`, `/etc/shadow`, `/etc/sudoers.d`, a configuração do SSH, as chaves autorizadas e o uso de `sudo`. Uma regra que vigia tudo enche o disco e ninguém lê.',
          'A linha `-e 2`, no fim das regras, trava a configuração até a próxima reinicialização. Quem invade precisa reiniciar a máquina para calar a auditoria, e uma reinicialização inesperada também gera alerta. Envie os registros para fora, como na aula B1.4.',
          'E mantenha as correções em dia. Uma falha no próprio `sudo`, a CVE-2025-32463, dava root a qualquer usuário local nas versões 1.9.14 a 1.9.17, mesmo sem nenhuma regra para ele. Em setembro de 2025, a CISA a incluiu na lista das exploradas em ataques reais. Regras bem escritas não salvam um programa sem correção.',
        ],
      },
    ],
    workedExample: {
      title: 'trocar um arquivo que você não pode alterar',
      intro: 'O exemplo mostra por que a permissão da pasta importa. Ele roda em Linux ou macOS, em uma pasta temporária, com a sua conta comum. Não use root: ele ignora essas permissões, e o resultado seria outro.',
      steps: [
        { text: 'Crie um script e tire a permissão de escrita dele. A tentativa de alterar falha, e aparece "escrita negada".', code: `cd "$(mktemp -d)"
mkdir -p rotinas
echo 'echo "limpeza de verdade"' > rotinas/limpar.sh
chmod 555 rotinas/limpar.sh
echo 'echo "trocado"' > rotinas/limpar.sh || echo "escrita negada"` },
        { text: 'Agora apague e crie outro com o mesmo nome. Funciona, porque isso altera a **pasta**. A execução imprime "trocado".', code: `rm -f rotinas/limpar.sh
echo 'echo "trocado"' > rotinas/limpar.sh
bash rotinas/limpar.sh` },
        { text: 'Repita com a pasta também fechada. As duas tentativas são negadas, e o script original roda.', code: `echo 'echo "limpeza de verdade"' > rotinas/limpar.sh
chmod 555 rotinas/limpar.sh rotinas
rm -f rotinas/limpar.sh 2>/dev/null || echo "remoção negada"
echo 'echo "trocado"' > rotinas/outro.sh || echo "criação negada"
bash rotinas/limpar.sh` },
        { text: 'Confira o caminho inteiro, como o `namei -l` faz no Linux. Se qualquer pasta da lista aceitar escrita de outra conta, o arquivo está em risco.', code: `caminho="$PWD/rotinas/limpar.sh"
while [ "$caminho" != "/" ]; do
  ls -ld "$caminho" | awk '{print $1, $3, $4, $NF}'
  caminho=$(dirname "$caminho")
done` },
      ],
      conclusion: 'Se um script assim roda como root por uma tarefa agendada, quem controla a pasta controla o root. Ao revisar uma máquina, comece pelo que roda com privilégio e suba pelo caminho.',
    },
    commonErrors: [
      {
        error: 'Conferir o arquivo de configuração e encerrar',
        consequence: 'Outro arquivo tem precedência, ou o serviço não foi recarregado, e a porta continua aberta.',
        detection: 'Compare o arquivo com `sshd -T` e tente entrar do jeito que deveria ser recusado: `ssh -o PubkeyAuthentication=no conta@servidor`.',
      },
      {
        error: 'Bloquear a senha de quem saiu e esquecer a chave',
        consequence: 'O bloqueio de senha não invalida a chave de SSH. A pessoa pode continuar entrando.',
        detection: 'Liste os arquivos `authorized_keys` de todas as contas e ligue cada chave a uma pessoa atual. Chave sem dono sai.',
      },
      {
        error: 'Exportar NFS com `no_root_squash`',
        consequence: 'O root de qualquer máquina autorizada vira root dentro do compartilhamento, lê as chaves e troca programas.',
        detection: 'Procure a opção em `/etc/exports` e no resultado de `exportfs -v`. Pergunte qual sistema antigo a pediu e se ele ainda existe.',
      },
    ],
    lab: {
      id: '12A',
      title: 'Medir, corrigir, medir',
      minutes: 120,
      requirement: 'Docker e cerca de 250 MB em disco',
      path: 'labs/endpoint/linha-de-base',
      safety: 'o servidor é fictício e roda sem rede. As senhas e chaves existem só para o exercício. Em um servidor real, faça as mesmas mudanças com cópia de segurança e uma sessão aberta.',
      goal: 'O servidor de pedidos de uma loja fictícia acumulou anos de atalhos. Você vai medi-lo contra 13 controles, corrigir e medir de novo, sem quebrar nenhuma das 8 coisas que ele precisa fazer.',
      steps: [
        {
          text: 'Baixe o repositório e suba o servidor.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/endpoint/linha-de-base
docker compose up --build -d --wait`,
        },
        { text: 'Meça. O começo é 0 de 13 na linha de base e 8 de 8 no funcionamento.', code: 'docker exec sentinela-endpoint python3 /lab/medir.py' },
        { text: 'Leia no `README.md` quem usa o servidor e para quê. Anote o que cada conta precisa fazer antes de tirar qualquer coisa.' },
        {
          text: 'Investigue por dentro. Compare o que os arquivos dizem com o que está em execução.',
          code: `docker exec -it sentinela-endpoint bash
servico listar
ss -tlne
sshd -T | less
sudo -l -U backup-pedidos`,
        },
        { text: 'Escreva as correções em `correcao/corrigir.sh`, um assunto por vez, aplique e meça após cada um.', code: `docker exec sentinela-endpoint bash /correcao/corrigir.sh
docker exec sentinela-endpoint python3 /lab/medir.py` },
        { text: 'Faça uma experiência: desligue todos os serviços e meça. O medidor não conta como protegido o que ele não conseguiu testar.' },
        { text: 'Recrie o servidor do zero e aplique só o seu script. O resultado deve ser 13 de 13 e 8 de 8, sem nenhum passo manual.', code: 'docker compose up -d --wait --force-recreate' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o script com um comentário por correção, as duas medições, e um parágrafo sobre qual dos 13 itens você corrigiria primeiro em um servidor real, e por quê.',
    },
    realWorldCase: {
      title: 'A equipe da CISA e a regra de sudo com curinga',
      year: '2024',
      target: 'Uma organização de infraestrutura crítica dos Estados Unidos, em teste autorizado',
      cveOrRef: 'CISA AA24-326A',
      impact: 'A equipe chegou a sistemas sensíveis e ao controle do domínio. Em uma semana, estava em vários servidores Linux, com acesso por chaves que abriam centenas de máquinas.',
      attackVector: 'Um programa de acesso esquecido por um teste anterior, uma conta de site com `sudo` sem senha e curinga em caminhos graváveis, um compartilhamento NFS com `no_root_squash` e chaves privadas de SSH sem senha.',
      lesson: 'Cada atalho foi criado para resolver um problema legítimo, como sistemas antigos e automação. Revise-os com data marcada e remova os artefatos de teste ao final do teste.',
    },
    quickCheck: {
      question: 'O `sshd_config` diz `PasswordAuthentication no`, mas o servidor ainda pede senha. Qual é o melhor primeiro passo?',
      options: [
        'Repetir a linha no final do arquivo, para que ela valha por último.',
        'Trocar a porta do SSH, para que as tentativas de senha não cheguem.',
        'Apagar a senha de todas as contas e reiniciar o servidor à noite.',
        'Ver a configuração efetiva com `sshd -T` e procurar outro arquivo.',
      ],
      correctIndex: 3,
      explanation: 'No OpenSSH, vale o primeiro valor encontrado, e um arquivo incluído antes pode decidir. Repetir no final não muda nada. Trocar a porta mantém a senha aceita, e apagar senhas quebra o `sudo` de quem precisa.',
    },
    extraChecks: [
      {
        question: 'Um script pertence ao root, com permissão 755, e roda toda noite como root. A pasta dele tem permissão 777. Qual é o risco?',
        options: [
          'Nenhum: só o root escreve no script, e a pasta apenas o contém.',
          'Qualquer conta apaga o script e põe outro com o mesmo nome.',
          'Qualquer conta lê o script, mas a execução segue protegida.',
          'O agendador recusa o script, porque a pasta está muito aberta.',
        ],
        correctIndex: 1,
        explanation: 'Apagar e criar arquivos depende da permissão da pasta. À noite, o root executa o arquivo trocado. O agendador comum não confere a pasta de cada script que chama.',
      },
      {
        question: 'A automação precisa reiniciar um único serviço. Qual regra de sudo é a mais adequada?',
        options: [
          'Permitir `/usr/bin/systemctl *`, porque só o `systemctl` está liberado.',
          'Permitir `ALL` com senha, guardada no cofre usado pela automação.',
          'Permitir `/usr/bin/systemctl restart pedidos.service`, sem curinga.',
          'Permitir `/opt/automacao/*`, pasta em que a automação grava scripts.',
        ],
        correctIndex: 2,
        explanation: 'O comando completo limita a tarefa. Com o curinga, a conta controla qualquer serviço e pode chegar ao root. A senha no cofre não reduz o poder, e uma pasta gravável permite rodar o que for colocado nela.',
      },
      {
        question: 'Depois de mover o site para uma pasta nova, o SELinux passou a negar o acesso. Como resolver?',
        options: [
          'Ler a recusa no registro e corrigir o rótulo da pasta nova.',
          'Desativar o SELinux, que é incompatível com pastas fora do padrão.',
          'Dar permissão 777 à pasta, para que a verificação deixe de falhar.',
          'Rodar o servidor web como root, que não é limitado pelo SELinux.',
        ],
        correctIndex: 0,
        explanation: 'A pasta nova tem um rótulo que o servidor web não pode ler. Permissões comuns são outra verificação, e abrir tudo não muda o rótulo. O SELinux também limita processos que rodam como root.',
      },
      {
        question: 'Um servidor tem regras de sudo impecáveis e a versão 1.9.16 do `sudo`, sem correção para a CVE-2025-32463. Qual é a situação?',
        options: [
          'Está protegido, porque a falha exige uma regra que dê poder total.',
          'Está protegido, porque a falha só pode ser usada pela rede externa.',
          'Está exposto: um usuário local vira root mesmo sem regra para ele.',
          'Está exposto, mas só se o login por senha estiver ativo no SSH.',
        ],
        correctIndex: 2,
        explanation: 'A falha está no programa, e as versões 1.9.14 a 1.9.17 dão root a contas que nem aparecem nas regras. Ela é local: exige já ter uma conta ou um serviço comprometido, por qualquer caminho.',
      },
    ],
    sources: [
      { title: 'CISA AA24-326A: lições de uma invasão autorizada', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-326a' },
      { title: 'Manual do sshd_config', url: 'https://man7.org/linux/man-pages/man5/sshd_config.5.html' },
      { title: 'Manual do sudoers', url: 'https://www.sudo.ws/docs/man/sudoers.man/' },
      { title: 'Sudo: aviso sobre a CVE-2025-32463', url: 'https://www.sudo.ws/security/advisories/chroot_bug/' },
      { title: 'Ubuntu: AppArmor', url: 'https://documentation.ubuntu.com/server/how-to/security/apparmor/' },
    ],
  },
  ...endpointLessonsPart2,
];

export const endpointModule: CourseModule = {
  id: 'mod-19',
  number: '12',
  title: 'Endpoint, Hardening & E-mail',
  subtitle: 'Endurecer Windows e Linux, medir o resultado, entender o que o EDR enxerga e impedir que falsifiquem o domínio da empresa.',
  category: 'soc-defesa',
  aiFocus: false,
  icon: 'ShieldCheck',
  accentColor: 'teal',
  estimatedHours: 235 / 60,
  tags: ['Hardening', 'CIS Benchmarks', 'SSH e sudo', 'LSASS', 'EDR', 'SPF/DKIM/DMARC', 'Infostealers'],
  lessons,
};

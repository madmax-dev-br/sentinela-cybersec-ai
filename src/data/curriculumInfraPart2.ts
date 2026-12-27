import { Lesson } from '../types/course';
import { purpleTeamLab } from './infraLab';

export const infraLessonsPart2: Lesson[] = [
  {
    id: 'l-27-04',
    title: 'Movimento Lateral e Persistência: De Uma Máquina a Todas',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Como um invasor usa os mesmos protocolos do administrador para se espalhar e ficar, e como separar um do outro pelos rastros.',
    objectives: [
      'Decompor um movimento lateral em credencial, caminho e execução',
      'Associar cada protocolo de administração remota aos registros que ele deixa',
      'Procurar persistência na máquina, no diretório e nos serviços de acesso',
    ],
    sections: [
      {
        heading: 'Expulso, ele tentou a senha com um número a mais',
        body: [
          '24 de maio de 2022. A Cisco percebe que alguém está na sua rede. O invasor tinha a senha de um funcionário, insistiu por telefone e notificações até ele aprovar um login e **cadastrou os próprios aparelhos** como segundo fator.',
          'Da VPN, passou a servidores Citrix e chegou aos controladores de domínio. A equipe o removeu e trocou todas as senhas.',
          'Nas semanas seguintes, ele voltou a tentar. Apostava em quem tinha mudado só um caractere da senha anterior.',
        ],
      },
      {
        heading: 'Três ingredientes',
        body: [
          'Quase nenhuma invasão começa na máquina que interessa. **Movimento lateral** é ir de uma à outra. Parece complexo, e sempre exige as mesmas três coisas. Falte uma, e o movimento para.',
        ],
        table: {
          headers: ['Ingrediente', 'Exemplo', 'Como tirar do alcance'],
          rows: [
            ['Credencial aceita no destino', 'Senha local repetida, conta de serviço com acesso amplo, tíquete na memória', 'LAPS, contas por função, privilégio só na hora do uso'],
            ['Caminho de rede', 'Estação que alcança a porta de administração de outra estação', 'Firewall em cada máquina e rede separada para administração'],
            ['Forma de executar', 'Serviço remoto, tarefa agendada, sessão de tela, terminal remoto', 'Desligar o que não se usa e limitar a origem'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'O corte mais barato',
          text: 'Estações de trabalho quase nunca precisam falar entre si. Bloquear a **entrada** das portas de administração nas estações, pelo firewall do próprio Windows, interrompe boa parte dos movimentos sem comprar nada. Libere só a origem das máquinas de suporte.',
        },
      },
      {
        heading: 'Os mesmos protocolos do administrador',
        body: [
          'O invasor evita trazer ferramentas quando a rede já oferece as dela. A tabela relaciona os meios mais comuns com o que cada um grava no **destino**. O registro do destino vale mais, porque a origem já está nas mãos dele.',
        ],
        table: {
          headers: ['Meio', 'Porta', 'Rastro no destino', 'O que é raro'],
          rows: [
            ['Compartilhamento administrativo e serviço', '445', '4624 tipo 3, 5145 e 7045', 'Serviço novo criado logo após acesso ao `ADMIN$`'],
            ['Área de Trabalho Remota', '3389', '4624 tipo 10', 'Sessão vinda de uma estação comum'],
            ['Terminal remoto (WinRM)', '5985 e 5986', '4624 tipo 3 e processo `wsmprovhost.exe`', 'Conta que não administra servidores'],
            ['Tarefa agendada remota', '445 e 135', '4698, com o conteúdo da tarefa', 'Tarefa criada e apagada em minutos'],
            ['SSH', '22', 'Registro do `sshd`, com a chave usada', 'Chave conhecida vinda de origem nova'],
          ],
        },
      },
      {
        heading: 'Um salto, visto por quatro registros',
        body: [
          'O evento 5145 precisa ser ligado e gera muito volume. Ligue-o primeiro nos servidores mais importantes. O 7045 já vem ligado, no registro de Sistema.',
        ],
        diagram: {
          title: 'da estação ao servidor de arquivos',
          actors: ['Estação tomada', 'Controlador de domínio', 'Servidor de arquivos', 'SIEM'],
          steps: [
            { from: 0, to: 1, label: 'Pede acesso ao servidor', tone: 'attack' },
            { from: 0, to: 2, label: 'Copia programa pelo ADMIN$', tone: 'attack' },
            { from: 0, to: 2, label: 'Cria um serviço remoto', tone: 'attack' },
            { from: 1, to: 3, label: '4769: tíquete para o servidor', tone: 'defense' },
            { from: 2, to: 3, label: '4624, 5145 e 7045 em 20 s', tone: 'defense' },
            { from: 3, to: 3, label: 'Estação que nunca fez isso', tone: 'defense' },
          ],
          caption: 'Cada evento existe em dias normais. A sequência curta, vinda de uma estação, é o sinal. O programa de inventário da empresa faz o mesmo, sempre da mesma origem.',
        },
      },
      {
        heading: 'A conta que ninguém desconfia',
        body: [
          'No caso da Cisco, depois de copiar o banco de senhas do domínio, o invasor passou a usar **contas de máquina** para se mover. Cada computador do domínio tem uma, com nome terminado em `$`. Muitas regras de detecção a ignoram, porque ela aparece o tempo todo.',
          'O normal de uma conta de máquina é bem definido: ela se autentica a partir do próprio computador. Uma regra simples pega o desvio. Se `SRV-07$` aparece vindo do endereço de outra máquina, investigue. Exceções existem, como clusters, e cabem em uma lista curta.',
          'A mesma lógica serve para contas de serviço. Uma conta que roda um programa em dois servidores não deveria aparecer em um terceiro. Faça a lista de origens de cada conta poderosa e alerte sobre a novidade.',
        ],
      },
      {
        heading: 'Persistência: onde ele deixa a chave reserva',
        body: [
          '**Persistência** é o que mantém o acesso depois de um reinício, de uma troca de senha ou da limpeza de uma máquina. A aula B1.3 mostrou os lugares locais. Em uma rede, há mais três camadas, e a limpeza só termina quando você passa por todas.',
        ],
        table: {
          headers: ['Camada', 'Exemplos', 'Onde procurar'],
          rows: [
            ['Máquina', 'Serviço, tarefa, chave de registro, conta local nova', '4720 (conta criada), 4732 (entrou em grupo local), 7045, 4698'],
            ['Diretório', 'Permissão em objeto sensível, membro novo em grupo, certificado emitido', '4728, 5136 e registros da autoridade certificadora'],
            ['Acesso remoto', 'Aparelho novo no segundo fator, chave de VPN, regra de e-mail', 'Registros do provedor de identidade e da VPN'],
            ['Programas legítimos', 'Ferramenta de suporte remoto instalada em servidor', 'Inventário de programas e destinos de rede'],
          ],
        },
      },
      {
        heading: 'O botão de acessibilidade na tela de login',
        body: [
          'Outra marca do caso merece atenção, porque resiste à troca de senhas. O Windows oferece recursos de acessibilidade **antes** do login. O invasor alterou o registro para que, no lugar de um deles, abrisse um terminal com poder de SYSTEM. Quem chega à tela de login não precisa mais de conta.',
          'A detecção é das mais limpas que existem. Vigie a chave `Image File Execution Options` para os programas de acessibilidade, como `sethc.exe` e `narrator.exe`. Um valor `Debugger` ali não tem uso legítimo no dia a dia. Exigir autenticação no nível da rede para a Área de Trabalho Remota impede que a tela de login seja oferecida a quem ainda não provou quem é.',
        ],
      },
      {
        heading: 'Impedir que a credencial viaje',
        body: [
          'A credencial fica onde alguém entrou. Reduza os lugares em que contas fortes entram, e o invasor encontra máquinas vazias.',
        ],
        bullets: [
          '**Negue por política** o logon de contas do nível 0 em servidores e estações, e o de administradores de servidor em estações.',
          '**Negue o logon pela rede a contas locais** nas estações. Senha local repetida deixa de servir para saltar.',
          '**Prefira sessões que não deixam credencial no destino**, como a administração restrita ou o Remote Credential Guard.',
          '**Avance no fim do NTLM.** O reaproveitamento do hash depende dele. Comece pela auditoria, descrita na aula 20.3.',
          '**Dê ao suporte uma conta por função**, com privilégio liberado pelo tempo do chamado.',
        ],
      },
      {
        heading: 'Conter sem brincar de gato e rato',
        body: [
          'A aula 15.3 trata da ordem de um corte coordenado. No movimento lateral, três cuidados fazem diferença.',
          'Primeiro, **mapeie antes de cortar**: liste máquinas e contas tocadas, porque cada ponto esquecido é uma volta. Segundo, **corte o caminho de rede** entre estações enquanto troca credenciais; do contrário, ele captura as novas. Terceiro, **revise os fatores de autenticação** de todas as contas envolvidas, e não só as senhas.',
          'Depois, espere novas tentativas. Impeça senhas parecidas com a anterior, alerte sobre logins de contas do incidente e mantenha a vigilância reforçada por semanas.',
        ],
      },
    ],
    workedExample: {
      title: 'achar o salto pela novidade',
      intro: 'O programa aprende, com trinta dias de logons fictícios, que conta entra em que máquina e a partir de onde. Depois pontua os logons de hoje. Nenhuma regra cita ferramenta ou nome de arquivo.',
      steps: [
        {
          text: 'Separe o histórico dos eventos de hoje. Cada linha traz conta, origem, destino e tipo de logon.',
          code: `historico = (
    [("svc-inventario", "SRV-INV", f"EST-{n:03}", 3) for n in range(1, 41)]
    + [("caio.adm", "ADM-01", d, 10) for d in ("SRV-WEB", "SRV-BD", "SRV-ARQ")]
    + [("SRV-ARQ$", "SRV-ARQ", "DC01", 3)]
    + [("lia", "EST-014", "SRV-ARQ", 3)]
)
hoje = [
    ("svc-inventario", "SRV-INV", "EST-041", 3),
    ("caio.adm", "ADM-01", "SRV-BD", 10),
    ("caio.adm", "EST-014", "SRV-BD", 10),
    ("caio.adm", "EST-014", "DC01", 10),
    ("SRV-ARQ$", "EST-014", "DC01", 3),
]`,
        },
        {
          text: 'Some sinais: origem nova para a conta, destino novo para a conta, administração saindo de uma estação e conta de máquina longe do próprio computador.',
          code: `origens, destinos = {}, {}
for conta, de, para, _ in historico:
    origens.setdefault(conta, set()).add(de)
    destinos.setdefault(conta, set()).add(para)

def sinais(conta, de, para, tipo):
    s = []
    if de not in origens.get(conta, ()):
        s.append("origem nova")
    if para not in destinos.get(conta, ()):
        s.append("destino novo")
    if tipo == 10 and de.startswith("EST-"):
        s.append("administracao a partir de estacao")
    if conta.endswith("$") and conta[:-1] != de:
        s.append("conta de maquina fora de casa")
    return s`,
        },
        {
          text: 'Mostre em ordem, com um corte em dois sinais.',
          code: `for evento in sorted(hoje, key=lambda e: -len(sinais(*e))):
    s = sinais(*evento)
    marca = "INVESTIGAR" if len(s) >= 2 else "rotina"
    print(f"{marca:<11}{evento[0]:<15}{evento[1]:>8} -> {evento[2]:<8}{', '.join(s)}")`,
        },
        { text: 'Três eventos pedem investigação, e todos saem da `EST-014`. O inventário tocou uma máquina nova e ficou em um sinal só: é a rotina dele.' },
      ],
      conclusion: 'A conta de Caio aparece nos dois lados. O programa não a acusa: ele aponta a **origem**. A próxima pergunta é o que aconteceu na estação de Lia antes do primeiro salto.',
    },
    commonErrors: [
      {
        error: 'Excluir das regras todas as contas terminadas em $',
        consequence: 'Quem obtém a credencial de uma máquina se move sem aparecer em nenhum alerta.',
        detection: 'Procure nos últimos 30 dias contas de máquina usadas a partir do endereço de outro computador. Se a consulta não existe, há um ponto cego.',
      },
      {
        error: 'Trocar senhas e não conferir os aparelhos do segundo fator',
        consequence: 'O aparelho cadastrado pelo invasor continua aprovando logins com a senha nova que ele vier a descobrir.',
        detection: 'Liste os fatores cadastrados no período do incidente e confirme cada um com a pessoa, por telefone conhecido.',
      },
      {
        error: 'Limpar a máquina em que o alerta apareceu e encerrar',
        consequence: 'Ela pode ser a quinta da sequência. As outras quatro continuam abertas.',
        detection: 'Trace os logons recebidos e originados por ela nas duas semanas anteriores. Toda ponta sem explicação amplia o alcance.',
      },
    ],
    realWorldCase: {
      title: 'Cisco: da conta pessoal aos controladores',
      year: '2022',
      target: 'Rede corporativa da Cisco',
      cveOrRef: 'Cisco Talos, 10 de agosto de 2022',
      impact: 'O invasor obteve dados de autenticação do diretório e arquivos de uma pasta de um funcionário, que a empresa disse não serem sensíveis. Não houve ransomware, e a empresa não achou acesso a sistemas críticos, como os de desenvolvimento de produtos.',
      attackVector: 'Senhas sincronizadas em uma conta pessoal, insistência com notificações e telefonemas e cadastro de novos aparelhos. Dentro da rede, uso de Citrix, Área de Trabalho Remota, contas de máquina, contas locais criadas e apagadas e registros limpos.',
      lesson: 'A equipe foi alertada quando o invasor passou a usar privilégio administrativo em vários sistemas. Vigiar logons incomuns de contas poderosas encurtou o ataque.',
    },
    quickCheck: {
      question: 'A conta `SRV-07$` se autentica no controlador a partir do endereço de um notebook. O que isso sugere?',
      options: [
        'Rotina, porque contas de máquina se autenticam o dia inteiro.',
        'Falha de rede, porque o endereço do servidor foi trocado.',
        'Rotina, porque notebooks usam a conta do servidor de arquivos.',
        'Uso indevido da credencial do servidor por outra máquina.',
      ],
      correctIndex: 3,
      explanation: 'Uma conta de máquina deve aparecer a partir do próprio computador. O volume alto delas explica por que são ignoradas, e não torna normal a origem errada. Confirme o endereço no inventário e trate como suspeito.',
    },
    extraChecks: [
      {
        question: 'Uma empresa pode adotar só uma medida esta semana contra o salto entre estações. Qual tem mais efeito?',
        options: [
          'Trocar o antivírus das estações por outro mais bem avaliado.',
          'Bloquear nas estações a entrada das portas de administração.',
          'Exigir senhas de 16 caracteres nas contas de todas as pessoas.',
          'Registrar em planilha quais programas cada estação executa.',
        ],
        correctIndex: 1,
        explanation: 'Sem caminho de rede, a credencial roubada não alcança a estação vizinha. Senhas longas ajudam contra adivinhação, e não contra uma credencial copiada da memória. As outras medidas não interrompem o salto.',
      },
      {
        question: 'Um servidor recebe, em 20 segundos, um logon de rede, acesso ao `ADMIN$` e um serviço novo. A origem é o servidor de inventário, como toda noite. E agora?',
        options: [
          'Confirmar que serviço e conta são os de sempre e registrar a exceção.',
          'Isolar o servidor de inventário e parar as cópias noturnas da rede.',
          'Criar uma exceção para qualquer serviço novo criado durante a noite.',
          'Ignorar, porque ferramentas de inventário nunca são alvo de ataques.',
        ],
        correctIndex: 0,
        explanation: 'A sequência é igual à de um salto, e a ferramenta legítima trabalha assim. A exceção deve citar origem, conta e serviço. Liberar a noite inteira cria um esconderijo, e a própria ferramenta é um alvo valioso.',
      },
      {
        question: 'Depois da limpeza, um servidor tem o valor `Debugger` na chave de `sethc.exe`. O que isso indica?',
        options: [
          'Uma opção de acessibilidade ativada por quem usa o servidor.',
          'Um resto inofensivo de instalação de ferramenta de programação.',
          'Uma porta na tela de login, que sobrevive à troca de senhas.',
          'Uma proteção do Windows contra a troca de programas do sistema.',
        ],
        correctIndex: 2,
        explanation: 'O valor faz o Windows abrir outro programa no lugar do recurso de acessibilidade, antes do login e com poder de SYSTEM. Sem essa revisão, a limpeza terminaria com uma entrada aberta.',
      },
      {
        question: 'Por que trocar credenciais **antes** de cortar os caminhos entre estações pode falhar?',
        options: [
          'Porque o Windows recusa trocas de senha durante um incidente.',
          'Porque senhas novas levam 30 dias para valer em toda a rede.',
          'Porque o firewall apaga as senhas novas gravadas na memória.',
          'Porque o invasor ainda presente pode capturar as senhas novas.',
        ],
        correctIndex: 3,
        explanation: 'As pessoas digitam a senha nova em máquinas que ele ainda controla. O corte de rede e a troca precisam acontecer na mesma janela, com o alcance já conhecido.',
      },
    ],
    sources: [
      { title: 'Cisco Talos: o ataque de 2022 à Cisco', url: 'https://blog.talosintelligence.com/recent-cyber-attack/' },
      { title: 'MITRE ATT&CK T1021.002: compartilhamentos administrativos', url: 'https://attack.mitre.org/techniques/T1021/002/' },
      { title: 'MITRE ATT&CK T1546.008: recursos de acessibilidade', url: 'https://attack.mitre.org/techniques/T1546/008/' },
      { title: 'Microsoft: evento 5145', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-5145' },
      { title: 'Microsoft: plano para desligar o NTLM por padrão', url: 'https://techcommunity.microsoft.com/blog/windows-itpro-blog/advancing-windows-security-disabling-ntlm-by-default/4489526' },
    ],
  },
  {
    id: 'l-27-05',
    title: 'Comando e Controle: O Canal que Precisa Sair',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'De que peças é feito um canal de comando, por que ele se esconde em serviços conhecidos e quais perguntas o revelam mesmo cifrado.',
    objectives: [
      'Identificar implante, canal, redirecionador e operador em um caso',
      'Usar processo e destino juntos para achar abuso de serviço legítimo',
      'Montar uma política de saída que reduza os canais possíveis',
    ],
    sections: [
      {
        heading: 'O invasor deixava recados na API da OpenAI',
        body: [
          'Julho de 2025. A equipe de resposta da Microsoft investiga uma rede ocupada havia meses. Um dos programas encontrados, o **SesameOp**, não falava com nenhum servidor suspeito. Ele se conectava à API da OpenAI.',
          'Nenhum modelo de linguagem era usado. O invasor aproveitava o serviço como quadro de avisos: deixava ordens cifradas em uma conta, e o programa as buscava, executava e devolvia o resultado.',
          'Para o firewall, era uma empresa usando inteligência artificial. O domínio tinha ótima reputação. A pergunta que faltava era outra: **por que este programa fala com aquele serviço?**',
        ],
      },
      {
        heading: 'As quatro peças',
        body: [
          'Depois de entrar, o invasor precisa mandar ordens e receber respostas. Esse conjunto se chama **comando e controle**, ou C2. Conhecer as peças ajuda a decidir onde cortar.',
        ],
        table: {
          headers: ['Peça', 'O que faz', 'O que a defesa consegue'],
          rows: [
            ['Implante', 'Programa na máquina da vítima, que executa as ordens', 'Achar o processo, colher a memória, isolar a máquina'],
            ['Canal', 'Protocolo e serviço que transportam as mensagens', 'Ver ritmo, volume, destino e processo de origem'],
            ['Redirecionador', 'Servidor intermediário, descartável, que esconde o verdadeiro', 'Bloquear, sabendo que ele será trocado'],
            ['Servidor do operador', 'Onde a pessoa dá as ordens', 'Raramente alcançável. Informe às autoridades e ao provedor'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Bloquear um endereço não expulsa ninguém',
          text: 'Implantes costumam ter uma lista de endereços reserva. O bloqueio cega você em um canal e deixa o outro funcionando. Descubra **qual processo** falava, isole a máquina e procure o mesmo processo nas demais.',
        },
      },
      {
        heading: 'Quem liga para quem',
        body: [
          'O firewall costuma barrar conexões que chegam. Por isso, é o implante que liga para fora, de tempos em tempos. A aula 14.4 mostra como a regularidade dessas chamadas aparece na estatística e como o sorteio de intervalos tenta escondê-la.',
          'Há duas situações em que esse método falha. Na primeira, o implante liga **uma vez por dia**, e não há série para medir. Na segunda, usa um serviço que muitos programas da empresa também consultam, e o ritmo se perde no meio. As próximas seções tratam desses dois casos.',
        ],
      },
      {
        heading: 'Canais e o que cada um revela',
        body: [
          'Todo canal troca discrição por velocidade. Quem se esconde em DNS fala devagar. Quem transfere muito aparece no volume.',
        ],
        table: {
          headers: ['Canal', 'Por que atrai', 'O que o denuncia'],
          rows: [
            ['HTTPS para servidor próprio', 'Sai em qualquer rede', 'Domínio novo, visto em uma só máquina'],
            ['DNS', 'Quase ninguém bloqueia', 'Nomes longos e variados sob um domínio, como na aula B2.2'],
            ['Serviço legítimo de nuvem', 'Reputação alta e certificado válido', 'Processo que não deveria usar aquele serviço'],
            ['Túnel de acesso remoto', 'Ferramenta assinada, às vezes já aprovada', 'Instalação fora do inventário, conta de fora da empresa'],
            ['Interno, de máquina a máquina', 'Só uma delas precisa sair', 'Estações conversando entre si por SMB'],
          ],
        },
      },
      {
        heading: 'Esconder-se atrás de um nome bom',
        body: [
          'Redes de distribuição de conteúdo atendem milhares de sites no mesmo endereço. Na técnica chamada **domain fronting**, a conexão anuncia um nome conhecido e, por dentro da cifra, pede outro. Vários provedores passaram a recusar a diferença entre os dois nomes, mas variações continuam surgindo.',
          'O uso de serviços legítimos resolve o mesmo problema com menos trabalho. O MITRE ATT&CK o cataloga como **T1102**, e a versão bidirecional, como T1102.002. Armazenamento de arquivos, mensageiros, repositórios de código e, agora, APIs de inteligência artificial já serviram de correio.',
          'Bloquear o serviço inteiro nem sempre é possível. O que se pode fazer é dizer **quem** o usa: quais processos, em quais máquinas, com qual conta.',
        ],
        diagram: {
          title: 'um quadro de avisos em serviço legítimo',
          actors: ['Implante', 'Proxy da empresa', 'Serviço de nuvem', 'Invasor', 'SOC'],
          steps: [
            { from: 3, to: 2, label: 'Deixa ordem cifrada', tone: 'attack' },
            { from: 0, to: 1, label: 'HTTPS para serviço conhecido', tone: 'attack' },
            { from: 1, to: 2, label: 'Permitido pela reputação' },
            { from: 2, to: 0, label: 'Entrega a ordem', tone: 'attack' },
            { from: 0, to: 2, label: 'Devolve o resultado', tone: 'attack' },
            { from: 1, to: 4, label: 'Processo e destino inéditos', tone: 'defense' },
          ],
          caption: 'O invasor e a vítima nunca se conectam um ao outro. O registro do proxy mostra só o serviço. Quem dá o nome do processo é o sensor da máquina.',
        },
      },
      {
        heading: 'A pergunta que funciona: quem está falando?',
        body: [
          'Destino e processo, juntos, valem mais do que cada um. Um navegador que acessa um serviço de IA é rotina. O mesmo acesso feito por um serviço do Windows, por um compilador ou por um programa em pasta temporária pede explicação.',
          'No SesameOp, o programa se escondia dentro de ferramentas do Visual Studio modificadas para carregar uma biblioteca maliciosa. O processo era legítimo e assinado. Mesmo assim, a combinação era rara: **aquela ferramenta, naquele servidor, com aquele destino**.',
          'A analítica do ATT&CK para essa técnica no Windows (DET0425) segue a mesma ideia: conexões incomuns a serviços web feitas por processos fora do padrão, com destaque para muito volume de saída ou persistência.',
        ],
      },
      {
        heading: 'Servidores: comece pelo que é fácil',
        body: [
          'Controlar a saída das estações é difícil, porque pessoas visitam de tudo. Servidores são previsíveis. Um servidor de banco fala com a aplicação, com as cópias e com as atualizações. Escreva essa lista e negue o resto.',
        ],
        bullets: [
          '**Saída negada por padrão** nos servidores, com destinos liberados por nome e por motivo.',
          '**Todo tráfego web por um proxy** que identifique máquina e conta. Conexão direta à internet vira alerta.',
          '**DNS só pelo resolvedor interno**, com registro das consultas.',
          '**Serviços de nuvem por conta da empresa**: quando o serviço permitir, libere só o espaço da organização, e não o domínio inteiro.',
          '**Ferramentas de acesso remoto**: uma aprovada, as demais bloqueadas. O ATT&CK trata o abuso delas como T1219.',
        ],
        callout: {
          type: 'tip',
          title: 'Aproveite a lista para detectar',
          text: 'Mesmo antes de bloquear, registre o que **seria** negado. Em duas semanas, você descobre dependências esquecidas e, às vezes, algo que não deveria estar ali.',
        },
      },
      {
        heading: 'O implante que não sai para a internet',
        body: [
          'Em redes com boa política de saída, o invasor mantém um implante na única máquina que sai e faz os outros falarem com ela. O relatório do SesameOp descreve algo parecido: vários pontos internos recebiam ordens repassadas por outros processos.',
          'Quem olha só a borda vê uma máquina suspeita e subestima o alcance. Ao encontrar um implante, pergunte **quem conversa com esta máquina por dentro**. Procure conexões SMB e web entre estações e servidores que não têm relação de trabalho. O isolamento de estações, da aula 20.4, também corta esse caminho.',
        ],
      },
      {
        heading: 'Achou o canal. E agora?',
        body: [
          'A reação imediata é bloquear. Antes disso, gaste alguns minutos, porque o bloqueio avisa o invasor.',
        ],
        bullets: [
          'Identifique o processo e colha a memória da máquina, como na aula 15.5. A chave do canal pode estar lá, e não no disco.',
          'Procure o mesmo destino, o mesmo processo e o mesmo arquivo nas outras máquinas.',
          'Isole todas as encontradas na mesma janela. Depois, bloqueie o destino.',
          'Se o canal usa um serviço legítimo, avise o provedor. No caso SesameOp, a OpenAI desativou a chave e a conta usadas.',
          'Transforme o achado em regra de comportamento, e não só em lista de endereços.',
        ],
      },
    ],
    workedExample: {
      title: 'o mesmo destino, três programas',
      intro: 'A empresa fictícia permite um serviço de IA, `api.ia.example`. O programa cruza conexões por processo e destino e aponta a combinação que não combina, sem usar ritmo nem lista de endereços ruins.',
      steps: [
        {
          text: 'Reúna os registros do sensor das máquinas: máquina, tipo, processo, destino, bytes enviados e recebidos.',
          code: `conexoes = []
for n in range(1, 61):
    conexoes.append((f"EST-{n:03}", "estacao", "navegador.exe", "api.ia.example", 4_000, 90_000))
for n in range(1, 13):
    conexoes.append((f"EST-{n:03}", "estacao", "editor.exe", "api.ia.example", 30_000, 20_000))
for _ in range(9):
    conexoes.append(("SRV-APP", "servidor", "compilador.exe", "api.ia.example", 61_000, 2_000))
conexoes.append(("EST-020", "estacao", "agenda.exe", "api.ia.example", 1_000, 1_500))`,
        },
        {
          text: 'Agrupe pelo par processo e destino e conte **máquinas**. Guarde o tipo de máquina e o balanço entre envio e recebimento.',
          code: `grupos = {}
for maquina, tipo, processo, destino, env, rec in conexoes:
    g = grupos.setdefault((processo, destino), {"maquinas": set(), "tipos": set(), "env": 0, "rec": 0})
    g["maquinas"].add(maquina)
    g["tipos"].add(tipo)
    g["env"] += env
    g["rec"] += rec`,
        },
        {
          text: 'Some os sinais e imprima.',
          code: `for (processo, destino), g in sorted(grupos.items(), key=lambda x: len(x[1]["maquinas"])):
    sinais = []
    if len(g["maquinas"]) <= 2:
        sinais.append("par raro")
    if "servidor" in g["tipos"]:
        sinais.append("parte de servidor")
    if g["env"] > 5 * g["rec"]:
        sinais.append("envia muito mais do que recebe")
    nota = "INVESTIGAR" if len(sinais) >= 2 else "observar" if sinais else "ok"
    print(f"{nota:<11}{processo:<16}{len(g['maquinas']):>3} maq.  {', '.join(sinais)}")`,
        },
        { text: 'O compilador soma os três sinais. O programa de agenda é raro e fica em observação: pode ser um piloto de alguém. O editor envia mais do que recebe, porque manda código para análise, e aparece em doze máquinas.' },
      ],
      conclusion: 'O destino era aprovado nos quatro casos. Uma lista de permissão por domínio deixaria todos passarem. A pergunta sobre **quem** fala separou um deles.',
    },
    commonErrors: [
      {
        error: 'Confiar na reputação do domínio para liberar a saída',
        consequence: 'O invasor hospeda o canal em um serviço conhecido e herda a reputação dele.',
        detection: 'Escolha três serviços de nuvem liberados e liste quais processos os acessam a partir de servidores.',
      },
      {
        error: 'Bloquear o endereço e fechar o chamado',
        consequence: 'O implante passa ao endereço seguinte da lista, e a equipe acredita que resolveu.',
        detection: 'Nos chamados de C2 do último trimestre, confira se cada um registra o processo, a máquina isolada e a busca nas demais.',
      },
      {
        error: 'Registrar conexões sem o nome do processo',
        consequence: 'O analista sabe que a máquina falou com o serviço, e não sabe qual dos duzentos programas dela falou.',
        detection: 'Pegue uma conexão de ontem no proxy e tente chegar ao processo em cinco minutos. Se não der, falta uma fonte.',
      },
    ],
    realWorldCase: {
      title: 'SesameOp: ordens guardadas em uma API de IA',
      year: '2025',
      target: 'Uma organização não identificada pela Microsoft',
      cveOrRef: 'Microsoft DART, 3 de novembro de 2025',
      impact: 'O invasor manteve presença por meses, com objetivo avaliado como espionagem de longo prazo.',
      attackVector: 'Ferramentas de desenvolvimento alteradas carregavam uma biblioteca maliciosa. Um dos programas usava a API de Assistentes da OpenAI para guardar e buscar mensagens comprimidas e cifradas. Não houve falha na API: o recurso foi mal usado.',
      lesson: 'Serviço permitido não é tráfego confiável. Registre o processo, trate servidores com saída restrita e desconfie de ferramenta legítima com destino inédito.',
    },
    quickCheck: {
      question: 'Um servidor de compilação envia dados todo dia a um serviço de IA aprovado pela empresa. O domínio tem boa reputação. Qual é o próximo passo?',
      options: [
        'Encerrar, porque o destino está na lista de serviços aprovados.',
        'Descobrir qual processo faz a conexão e quem pediu esse uso.',
        'Bloquear o serviço para a empresa inteira até o fim do mês.',
        'Reinstalar o servidor na mesma hora, antes de qualquer análise.',
      ],
      correctIndex: 1,
      explanation: 'A aprovação cobre um uso, e não qualquer programa em qualquer máquina. O processo e o dono respondem se é um projeto legítimo. Bloquear tudo para o trabalho de outros, e reinstalar já apagaria a prova.',
    },
    extraChecks: [
      {
        question: 'A análise estatística de ritmo não acusa nada, mas a memória de uma máquina contém um implante. Qual explicação é plausível?',
        options: [
          'O implante só recebe conexões, e o ritmo delas é impossível de medir.',
          'O implante usa HTTPS, e conexões cifradas não aparecem nos registros.',
          'O implante liga uma vez por dia, e a série é curta demais para a conta.',
          'O implante está desativado, pois todo C2 ativo gera tráfego constante.',
        ],
        correctIndex: 2,
        explanation: 'O método precisa de muitas conexões. Um intervalo longo produz poucas. A cifra esconde o conteúdo, mas horário, destino e volume continuam visíveis. Silêncio na rede não prova que o programa está inativo.',
      },
      {
        question: 'Você achou um implante no único servidor que sai para a internet. O que investigar em seguida?',
        options: [
          'Quais máquinas internas trocam dados com esse servidor sem motivo.',
          'Quais sites as pessoas visitaram nos últimos trinta dias úteis.',
          'Qual versão do navegador está instalada nas estações da empresa.',
          'Quanto custaria trocar o provedor de internet ainda neste mês.',
        ],
        correctIndex: 0,
        explanation: 'Em redes com saída restrita, uma máquina pode repassar ordens às demais. Olhar só a borda faz o caso parecer menor. As outras opções não ajudam a descobrir o alcance.',
      },
      {
        question: 'Por onde começar uma política de saída restrita com pouca equipe?',
        options: [
          'Pelas estações do comercial, que visitam os sites mais variados.',
          'Pela rede de visitantes, porque nela ninguém usa contas internas.',
          'Pelos celulares pessoais, que ficam fora da gestão da empresa.',
          'Pelos servidores, porque os destinos deles cabem em uma lista.',
        ],
        correctIndex: 3,
        explanation: 'Servidores têm função definida e poucos destinos, então a regra é simples e gera pouco chamado. Também guardam o que interessa ao invasor. Estações variadas dão mais trabalho e menos resultado no início.',
      },
      {
        question: 'Qual é o risco de bloquear o endereço do C2 antes de qualquer outra medida?',
        options: [
          'O provedor de internet pode cobrar multa pelo bloqueio indevido.',
          'O invasor percebe e muda de canal antes de você saber o alcance.',
          'O bloqueio apaga da memória das máquinas a chave usada no canal.',
          'O firewall perde os registros antigos quando uma regra é criada.',
        ],
        correctIndex: 1,
        explanation: 'O bloqueio é visível para quem está do outro lado. Implantes têm destinos reserva. Identificar o processo, procurar as demais máquinas e isolar todas juntas vem antes, salvo se houver dano em andamento.',
      },
    ],
    sources: [
      { title: 'Microsoft: SesameOp e a API da OpenAI como C2', url: 'https://www.microsoft.com/en-us/security/blog/2025/11/03/sesameop-novel-backdoor-uses-openai-assistants-api-for-command-and-control/' },
      { title: 'MITRE ATT&CK T1102: serviço web', url: 'https://attack.mitre.org/techniques/T1102/' },
      { title: 'MITRE ATT&CK T1090.004: domain fronting', url: 'https://attack.mitre.org/techniques/T1090/004/' },
      { title: 'MITRE ATT&CK T1219: ferramentas de acesso remoto', url: 'https://attack.mitre.org/techniques/T1219/' },
    ],
  },
  {
    id: 'l-27-06',
    title: 'Purple Team: Testar, Medir, Consertar e Testar de Novo',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Ataque e defesa na mesma sala: executar uma técnica com autorização, ver o que apareceu, melhorar e repetir até o resultado mudar.',
    objectives: [
      'Planejar um exercício a partir de ameaças reais, com regras de segurança',
      'Classificar cada execução como prevenida, detectada, registrada ou invisível',
      'Medir cobertura por variação e provar a melhoria com um novo teste',
    ],
    sections: [
      {
        heading: 'Oito gigabytes, e ninguém estranhou',
        body: [
          'Estados Unidos, 2023. Uma equipe da CISA simula um ataque a um grande órgão federal. A defesa não foi avisada. Um defeito em um dos programas dispara 8 GB de tráfego contínuo em uma tarde. As ferramentas não acusam nada de anormal.',
          'A equipe toma o domínio inteiro e chega à rede de outro órgão. Nessa fase, a defesa não a descobre.',
          'Então o exercício muda. Durante três meses, atacantes e defensores se sentam juntos, abrem os registros e criam detecções novas. É essa segunda parte que esta aula ensina.',
        ],
      },
      {
        heading: 'Red, blue e o que muda no meio',
        body: [
          'O **red team** simula o adversário. O **blue team** defende. No **purple team**, os dois trabalham juntos: um executa uma técnica anunciada, o outro mostra o que viu, e ambos ajustam antes de seguir. O nome descreve um modo de trabalhar, e uma equipe de três pessoas consegue praticá-lo.',
        ],
        table: {
          headers: ['', 'Pentest (módulo 18)', 'Red team', 'Purple team'],
          rows: [
            ['Pergunta', 'Que falhas existem aqui?', 'Alguém chega ao objetivo sem ser visto?', 'O que enxergamos de cada técnica?'],
            ['Defesa sabe?', 'Em geral, sim', 'Só poucas pessoas', 'Sim, e participa'],
            ['Resultado', 'Lista de achados', 'História do ataque e da reação', 'Regras novas, testadas no mesmo dia'],
            ['Quando usar', 'Sistema novo ou alterado', 'Defesa madura, que quer ser surpreendida', 'Sempre, em ciclos curtos'],
          ],
        },
      },
      {
        heading: 'O que testar: da ameaça à técnica',
        body: [
          'O ATT&CK v20 tem 227 técnicas e 479 subtécnicas para ambientes corporativos. Testar todas é impossível e desnecessário. Comece por quem ataca empresas como a sua, assunto do módulo 17, e escolha de cinco a dez técnicas que aparecem em vários desses grupos.',
          'Um atalho são os **planos de emulação** do Center for Threat-Informed Defense, ligado ao MITRE. Cada plano descreve, em ordem, o que um grupo real costuma fazer. Use a sequência como roteiro e adapte ao seu ambiente.',
          'Prefira técnicas do meio do ataque, como roubo de credencial e movimento lateral. A entrada varia muito. O meio se repete, e é onde ainda dá tempo de agir.',
        ],
      },
      {
        heading: 'Quatro resultados possíveis',
        body: [
          'Depois de cada execução, classifique o que houve. A palavra "falhou" não ajuda, porque cada resultado pede um conserto diferente. Só classifique com **prova**: o horário da execução ao lado do registro correspondente.',
        ],
        table: {
          headers: ['Resultado', 'O que aconteceu', 'Próximo passo'],
          rows: [
            ['Prevenida', 'Um controle impediu a ação', 'Conferir se houve aviso e testar uma variação'],
            ['Detectada', 'A ação ocorreu e um alerta chegou a alguém', 'Medir o tempo e a clareza do alerta'],
            ['Só registrada', 'O dado existe, e nenhuma regra olhou', 'Escrever a regra. É o conserto mais rápido'],
            ['Invisível', 'Não há registro em lugar nenhum', 'Ligar a coleta antes de pensar em regra'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O quinto resultado: teste inválido',
          text: 'Se o comando deu erro por falta de permissão ou de programa, a técnica **não foi executada**. Marcar "prevenida" nesse caso cria uma falsa segurança. Confirme o efeito na máquina antes de olhar o painel.',
        },
      },
      {
        heading: 'O ciclo de uma técnica',
        body: [
          'Uma sessão de duas horas cobre de três a cinco técnicas. O ganho está na repetição imediata: a regra nasce, é provocada de novo e só então vai para a lista de concluídos.',
        ],
        diagram: {
          title: 'uma técnica, do anúncio à prova',
          actors: ['Quem executa', 'Máquina de teste', 'Coleta e SIEM', 'Quem defende'],
          steps: [
            { from: 0, to: 3, label: 'Anuncia técnica e horário' },
            { from: 0, to: 1, label: 'Executa e confirma o efeito', tone: 'attack' },
            { from: 1, to: 2, label: 'Evento chega, sem alerta' },
            { from: 3, to: 2, label: 'Escreve e ativa a regra', tone: 'defense' },
            { from: 0, to: 1, label: 'Executa de novo, com variação', tone: 'attack' },
            { from: 2, to: 3, label: 'Alerta em 40 s', tone: 'defense' },
            { from: 0, to: 1, label: 'Limpa o que foi criado' },
          ],
          caption: 'A segunda execução muda um detalhe, como o nome do arquivo. Uma regra que só pega a repetição idêntica decorou a resposta.',
        },
      },
      {
        heading: 'Ferramentas e o estado delas',
        body: [
          'Você pode começar sem nenhuma ferramenta especial, com ações de administração comuns feitas em uma máquina de teste. Quando quiser escala, três projetos abertos ajudam.',
        ],
        bullets: [
          '**Atomic Red Team**: biblioteca de testes pequenos, ligados ao ATT&CK. A documentação promete testes de até cinco minutos, e muitos trazem comando de limpeza. Bom para uma técnica por vez.',
          '**Caldera**: plataforma que encadeia técnicas e executa sozinha. Em maio de 2026, o MITRE anunciou a doação do projeto à Apache, onde ele está em incubação. Busque a versão no endereço novo e desconfie de cópias.',
          '**Biblioteca de planos de emulação** do Center for Threat-Informed Defense: roteiros por grupo de ataque.',
          '**GOAD**: laboratório de Active Directory vulnerável, em máquinas virtuais. Os autores avisam que ele é extremamente vulnerável. Mantenha-o isolado.',
        ],
        callout: {
          type: 'danger',
          title: 'Leia o teste antes de rodar',
          text: 'Um teste pode apagar cópias de sombra, desligar o antivírus ou criar uma conta. Leia o que ele faz e como desfazer. Se não entendeu, não execute.',
        },
      },
      {
        heading: 'Regras para não virar o incidente',
        body: [
          'O exercício usa técnicas de verdade em máquinas de verdade. O módulo 18 trata da autorização formal. Aqui vai o mínimo para uma sessão interna:',
        ],
        bullets: [
          '**Autorização por escrito**, com máquinas, contas, técnicas, data e hora.',
          '**Contas e dados de teste**, criados para o exercício. Nunca use a senha real de alguém.',
          '**Um responsável por parar**, com telefone, e uma palavra combinada para interromper tudo.',
          '**Diário de execução**: hora, máquina, conta, comando e efeito. Sem ele, um ataque real no mesmo dia se confunde com o teste.',
          '**Limpeza conferida**: contas, tarefas, arquivos e exceções criadas para o teste são removidos por outra pessoa.',
        ],
      },
      {
        heading: 'Cobertura: conte variações, e não técnicas',
        body: [
          'A aula 14.3 avisou que uma célula verde no mapa significa só que existe alguma regra. A mesma técnica pode ser feita de várias maneiras, e a regra enxerga algumas.',
          'Em setembro de 2026, o projeto **Summiting the Pyramid** deu nome a essa conta: cobertura de implementação, ou quantas formas realmente diferentes de executar a técnica a detecção observa. Junto dela vai a qualidade: se o sinal é difícil de contornar e se gera pouco ruído.',
          'Na prática, registre três números por técnica: variações testadas, variações detectadas e tempo até o alerta. "Detectamos 2 de 5 formas, em 3 minutos" diz muito mais do que um quadrado pintado.',
          'Lembre-se das versões. Desde a v19, de abril de 2026, a antiga tática Defense Evasion está dividida em **Stealth** e **Defense Impairment**. Comparar um mapa antigo com um novo sem converter as táticas inventa lacunas e melhorias.',
        ],
      },
      {
        heading: 'Avaliações públicas: como ler',
        body: [
          'O programa ATT&CK Evaluations, do MITRE, submete produtos de segurança a ataques emulados. A edição corporativa de 2026 teve resultados divulgados em dezembro, com notas de qualidade para detecção, proteção e investigação, segundo o relato de um participante.',
          'O próprio MITRE avisa que os resultados não formam ranking nem recomendam produtos. Cada fabricante publica o recorte que o favorece. Leia o cenário, veja quanto ruído houve e quanto foi ajustado durante o teste.',
          'E lembre-se do órgão da abertura: a ferramenta de proteção existia e chegou a pôr arquivos da equipe em quarentena, mas a rotina nem sempre incluía ler esses alertas. O que decide é a **sua** configuração e a **sua** rotina. Só o seu teste mede isso.',
        ],
      },
      {
        heading: 'Do exercício ao hábito',
        body: [
          'Regras quebram em silêncio. Uma atualização muda o nome de um campo, uma exceção cresce, uma fonte para de enviar. Transforme cada técnica concluída em um **teste de regressão**: uma execução pequena, segura e agendada, que precisa gerar alerta. Se não gerar, a falha é da detecção, e você soube antes do invasor.',
          'Para começar, reserve duas horas por mês. Escolha três técnicas, uma máquina e duas pessoas. Ao final, leve à gestão uma página: o que estava invisível, o que mudou e o que depende de decisão ou dinheiro.',
        ],
      },
    ],
    workedExample: {
      title: 'o painel dizia 100%',
      intro: 'O programa recebe o diário de dois exercícios fictícios e calcula a cobertura de duas formas. A primeira é a do painel colorido. A segunda conta variações e descarta testes inválidos.',
      steps: [
        {
          text: 'Registre técnica, variação, resultado e segundos até o alerta, antes e depois da melhoria.',
          code: `antes = [
    ("Servico remoto", "ferramenta conhecida", "detectada", 95),
    ("Servico remoto", "comando nativo", "registrada", None),
    ("Servico remoto", "nome aleatorio", "registrada", None),
    ("Limpeza de registros", "comando nativo", "detectada", 30),
    ("Limpeza de registros", "por script", "invisivel", None),
    ("Pedido de tiquetes", "em massa", "detectada", 310),
    ("Pedido de tiquetes", "um por hora", "registrada", None),
    ("Copia de credenciais", "ferramenta conhecida", "prevenida", None),
    ("Copia de credenciais", "ferramenta do sistema", "invalida", None),
]
mudou = {("Servico remoto", "comando nativo"): ("detectada", 40),
         ("Servico remoto", "nome aleatorio"): ("detectada", 45),
         ("Limpeza de registros", "por script"): ("registrada", None),
         ("Copia de credenciais", "ferramenta do sistema"): ("prevenida", None)}
depois = [(t, v, *mudou.get((t, v), (r, s))) for t, v, r, s in antes]`,
        },
        {
          text: 'Calcule. No painel, basta uma variação boa para pintar a técnica. Na conta por variação, cada uma vale um, e as inválidas saem.',
          code: `BOAS = {"prevenida", "detectada"}

def medir(testes):
    tecnicas = {t for t, *_ in testes}
    pintadas = {t for t, _, r, _ in testes if r in BOAS}
    validos = [x for x in testes if x[2] != "invalida"]
    boas = [x for x in validos if x[2] in BOAS]
    tempos = sorted(s for *_, s in testes if s is not None)
    return (f"painel {len(pintadas)}/{len(tecnicas)}", f"variacoes {len(boas)}/{len(validos)}",
            f"pior tempo {tempos[-1]} s", f"invalidos {len(testes) - len(validos)}")

print("antes: ", *medir(antes), sep=" | ")
print("depois:", *medir(depois), sep=" | ")`,
        },
        {
          text: 'Liste o que ainda falta, separando o que pede regra do que pede coleta.',
          code: `for nome, estado in (("escrever regra", "registrada"), ("ligar coleta", "invisivel")):
    print(f"{nome}:", [f"{t} ({v})" for t, v, r, _ in depois if r == estado])`,
        },
        { text: 'O painel marcava 4 de 4 desde o começo. Por variação, a cobertura foi de 4 em 8 para 7 em 9. A limpeza por script saiu de invisível para registrada: ainda não há alerta, mas agora há o que consultar.' },
      ],
      conclusion: 'O pior tempo continuou em 310 segundos, porque ninguém mexeu naquela regra. Mostre também o que não melhorou. Um relatório só com avanços perde a confiança de quem decide.',
    },
    commonErrors: [
      {
        error: 'Marcar como prevenida uma técnica que nem chegou a executar',
        consequence: 'O mapa mostra proteção onde houve apenas um erro de digitação ou falta de permissão.',
        detection: 'Para cada "prevenida", exija o nome do controle que bloqueou e o registro do bloqueio.',
      },
      {
        error: 'Escrever a regra para passar no teste',
        consequence: 'O alerta procura o nome do arquivo usado no exercício. O invasor usa outro.',
        detection: 'Repita a técnica com nome, pasta e conta diferentes. Se o alerta sumir, a regra decorou o teste.',
      },
      {
        error: 'Fazer um grande exercício por ano e arquivar o relatório',
        consequence: 'As melhorias não são conferidas, e regras quebradas ficam meses sem ninguém notar.',
        detection: 'Pegue três achados do último exercício e execute de novo hoje. Conte quantos mudaram de resultado.',
      },
    ],
    browserLab: purpleTeamLab,
    realWorldCase: {
      title: 'SILENTSHIELD: a regra que procurava o nome da ferramenta',
      year: '2023',
      target: 'Um grande órgão civil do governo federal dos Estados Unidos, não identificado',
      cveOrRef: 'CISA AA24-193A, publicado em julho de 2024',
      impact: 'Em cerca de oito meses de avaliação, a equipe da CISA controlou o domínio Windows e alcançou sistemas de parceiros. Diante dos achados, o órgão eliminou mais de 30% das contas de serviço, por serem desnecessárias, e reconstruiu grupos de servidores.',
      attackVector: 'Exercício autorizado. A entrada foi por um servidor web sem correção e, em separado, por phishing. Havia regras para o pedido de tíquetes em massa (kerberoasting), mas elas buscavam nomes como `kerberoast` e `bloodhound.zip`. A equipe fez o ataque de outra forma e não foi detectada.',
      lesson: 'Escreva a regra para o comportamento, e não para o nome da ferramenta. Depois, chame quem ataca para executar a mesma técnica de outro jeito, com você olhando os registros.',
    },
    quickCheck: {
      question: 'No exercício, a técnica foi executada, o evento está no SIEM e nenhum alerta surgiu. Qual é o resultado e o conserto?',
      options: [
        'Invisível: é preciso instalar um sensor novo na máquina.',
        'Prevenida: a ausência de alerta mostra que nada aconteceu.',
        'Detectada: o evento está guardado e pode ser consultado.',
        'Só registrada: falta uma regra que use o dado existente.',
      ],
      correctIndex: 3,
      explanation: 'O dado chegou, e ninguém foi avisado. É a lacuna mais barata de fechar. Um sensor novo repetiria o que já existe. Chamar de detectada esconderia que nenhuma pessoa soube.',
    },
    extraChecks: [
      {
        question: 'Um teste terminou com "acesso negado", porque a conta usada não tinha permissão. Como registrar?',
        options: [
          'Prevenida, pois a técnica não teve efeito naquela máquina.',
          'Detectada, pois a mensagem de erro apareceu para quem executou.',
          'Teste inválido, a repetir com as condições que a técnica exige.',
          'Invisível, pois nenhum alerta foi gerado depois da tentativa.',
        ],
        correctIndex: 2,
        explanation: 'A técnica exige certo privilégio, e o teste não o tinha. Nada foi medido sobre os controles. Marcar como prevenida pintaria de verde algo que um invasor com a conta certa faria sem obstáculo.',
      },
      {
        question: 'A regra nova detectou a segunda execução, idêntica à primeira. O que falta para concluir?',
        options: [
          'Repetir com outro nome de arquivo, outra pasta e outra conta.',
          'Repetir o mesmo comando dez vezes para medir a estabilidade.',
          'Elevar a gravidade da regra e pintar a técnica como coberta.',
          'Enviar o relatório à gestão e agendar a revisão do próximo ano.',
        ],
        correctIndex: 0,
        explanation: 'A repetição idêntica prova que a regra reconhece aquele teste. A variação mostra se ela reconhece a técnica. Gravidade e relatório não respondem a essa dúvida.',
      },
      {
        question: 'O mapa de cobertura de 2025 tinha a tática Defense Evasion. O de dezembro de 2026 mostra duas táticas no lugar, com lacunas novas. O que fazer antes de se preocupar?',
        options: [
          'Voltar o mapa para a versão antiga e congelar as atualizações.',
          'Converter as regras antigas para Stealth ou Defense Impairment.',
          'Comprar uma ferramenta que cubra as duas táticas acrescentadas.',
          'Apagar as regras antigas, que perderam a validade com a divisão.',
        ],
        correctIndex: 1,
        explanation: 'A divisão mudou a classificação, e não o que as regras detectam. Sem converter, parte delas fica sem lugar no mapa e parece uma lacuna. Congelar a versão adia o problema, e apagar cria uma lacuna de verdade.',
      },
      {
        question: 'Um produto obteve ótimo resultado em uma avaliação pública. O que isso garante na sua rede?',
        options: [
          'Que as técnicas avaliadas serão bloqueadas com a sua configuração.',
          'Que o seu exercício interno pode ser dispensado durante um ano.',
          'Que o produto é o melhor do mercado, segundo a organizadora.',
          'Pouco: mostra o que ele consegue fazer naquele cenário de teste.',
        ],
        correctIndex: 3,
        explanation: 'O resultado vale para aquele cenário e aquela configuração. O MITRE afirma que as avaliações não são ranking nem recomendação. No caso da CISA, a ferramenta pôs arquivos em quarentena, e a rotina da equipe nem sempre incluía ler o aviso.',
      },
    ],
    sources: [
      { title: 'CISA AA24-193A: avaliação SILENTSHIELD', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-193a' },
      { title: 'CTID: Summiting the Pyramid', url: 'https://ctid.mitre.org/projects/summiting-the-pyramid/' },
      { title: 'Atomic Red Team', url: 'https://www.atomicredteam.io/' },
      { title: 'Apache Caldera (em incubação)', url: 'https://caldera.apache.org/' },
      { title: 'MITRE ATT&CK v20: notas da versão', url: 'https://attack.mitre.org/resources/updates/updates-october-2026/' },
    ],
  },
];

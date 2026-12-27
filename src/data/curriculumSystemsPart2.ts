import { Lesson } from '../types/course';
import { autorunsLab } from './windowsLab';

export const systemsLessonsPart2: Lesson[] = [
  {
    id: 'l-13-03',
    title: 'Windows por Dentro: Registro, Serviços e Tarefas',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Contas, permissões NTFS, processos e os lugares em que um programa se instala para voltar sempre, com um método para separar o normal do suspeito.',
    objectives: [
      'Explicar a diferença entre conta local, conta de domínio e contas do sistema',
      'Encontrar os principais pontos de inicialização automática do Windows',
      'Avaliar uma entrada pelo conjunto de caminho, assinatura, data e origem',
    ],
    sections: [
      {
        heading: 'Um invasor sem nenhum vírus',
        body: [
          'Maio de 2023. Agências de vários países alertam sobre o Volt Typhoon, um grupo ligado à China que entrou em redes de infraestrutura crítica nos Estados Unidos, quase sem usar programas próprios.',
          'As ferramentas eram do próprio Windows: `wmic`, `ntdsutil`, `netsh` e PowerShell. As mesmas que uma equipe de TI usa em um dia comum. Em 2024, um novo alerta informou acessos mantidos por pelo menos cinco anos.',
          'Quando a ferramenta é legítima, a pergunta muda. Não é mais "este programa é malicioso?", e sim "**faz sentido isto acontecer aqui, agora, por esta conta?**".',
        ],
      },
      {
        heading: 'Quem é quem: contas e privilégios',
        body: [
          'O Windows identifica cada conta por um **SID**, um número que não muda quando o nome muda. A conta Administrador local sempre termina em `-500`; renomeá-la não a esconde.',
          'Uma conta **local** vale só naquela máquina. Uma conta de **domínio** vale em toda a rede. Por isso, a mesma senha de administrador local em todos os computadores é tão perigosa: quem descobre uma tem todas. O Windows LAPS resolve isso com uma senha diferente e rotativa para cada máquina.',
        ],
        table: {
          headers: ['Conta', 'Para que serve', 'O que chama atenção'],
          rows: [
            ['LocalSystem', 'Serviços do sistema, com poder total na máquina', 'Programa fora das pastas do sistema rodando com ela'],
            ['LocalService e NetworkService', 'Serviços com poder reduzido', 'Processos filhos como `cmd.exe`'],
            ['Administrador local', 'Manutenção da máquina', 'Uso pela rede, ou em vários computadores em sequência'],
            ['Usuário comum', 'Trabalho diário', 'Criação de serviços ou contas'],
          ],
        },
        callout: {
          type: 'info',
          title: 'UAC não é uma muralha',
          text: 'O aviso que pede confirmação separa o uso comum do administrativo na mesma conta. É útil, mas a Microsoft não o trata como fronteira de segurança. A separação de verdade é ter duas contas, uma para o dia a dia e outra para administrar.',
        },
      },
      {
        heading: 'NTFS: permissões e o que não se vê',
        body: [
          'Cada arquivo tem uma lista de quem pode o quê, a ACL. O comando `icacls arquivo` mostra essa lista. Em pastas compartilhadas, valem duas camadas, a do compartilhamento e a do NTFS, e a **mais restritiva** vence.',
          'Procure por grupos amplos, como `Everyone` ou `BUILTIN\\Users`, com `(F)`, controle total, ou `(M)`, modificar. O caso grave é uma pasta com um programa que roda como serviço: quem pode trocar o arquivo ganha o poder da conta do serviço.',
          'O NTFS também permite mais de um conteúdo por arquivo, os **fluxos alternativos**. O Windows os usa para anotar que um arquivo veio da internet, na chamada marca da web. Invasores os usam para esconder dados, porque o Explorer não os mostra. `Get-Item arquivo -Stream *`, no PowerShell, revela todos.',
        ],
      },
      {
        heading: 'Onde um programa se instala para voltar',
        body: [
          'O Windows tem dezenas de pontos de inicialização. Quatro deles concentram a maior parte dos casos do dia a dia:',
        ],
        bullets: [
          '**Chaves Run** no Registro: `HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run` vale para todos os usuários e exige administrador. A mesma chave em `HKCU` vale para um usuário e **não** exige.',
          '**Serviços**: iniciam antes do login e costumam ter privilégio alto. Criar um exige administrador.',
          '**Tarefas agendadas**: rodam por horário, no login ou por evento. São as preferidas por parecerem manutenção.',
          '**Pasta Inicializar**: um atalho basta. É a mais simples e a mais visível.',
        ],
        callout: {
          type: 'tip',
          title: 'Autoruns mostra tudo em um lugar',
          text: 'A ferramenta gratuita da Sysinternals lista esses pontos e muitos outros. Ative "Hide Signed Microsoft Entries" para ver primeiro o que não é do Windows. O Process Explorer completa: mostra a árvore de processos e o que cada um mantém aberto.',
        },
      },
      {
        heading: 'Cinco sinais, um julgamento',
        body: [
          'Nenhum sinal decide sozinho. Some-os:',
        ],
        table: {
          headers: ['Sinal', 'Tranquiliza', 'Preocupa'],
          rows: [
            ['Caminho', '`C:\\Windows\\System32`, `C:\\Program Files`', '`AppData`, `ProgramData`, `Temp`, `Users\\Public`'],
            ['Assinatura', 'Válida, de um fabricante que você espera', 'Ausente em algo que diz ser da Microsoft'],
            ['Nome', 'Corresponde ao produto', 'Imitação: `svch0st`, `lsasss`, `WinDefendSvc`'],
            ['Data', 'Junto com uma instalação conhecida', 'Minutos depois de um anexo aberto'],
            ['Comando', 'Caminho simples', 'Janela oculta, texto codificado, download'],
          ],
        },
      },
      {
        heading: 'A família dos processos',
        body: [
          'Todo processo tem um pai, e certas famílias não fazem sentido. O Word abrir o PowerShell é um exemplo clássico: documentos não precisam de linha de comando.',
        ],
        diagram: {
          title: 'um anexo que vira acesso permanente',
          actors: ['Usuário', 'WINWORD.EXE', 'powershell.exe', 'Tarefa agendada', 'Defesa'],
          steps: [
            { from: 0, to: 1, label: 'Abre o anexo e habilita o conteúdo' },
            { from: 1, to: 2, label: 'Inicia, com janela oculta', tone: 'attack' },
            { from: 2, to: 3, label: 'Cria "Manutenção de Rede"', tone: 'attack' },
            { from: 3, to: 2, label: 'Repete a cada 15 minutos', tone: 'attack' },
            { from: 4, to: 1, label: 'Regra: Office não cria processo filho', tone: 'defense' },
            { from: 4, to: 3, label: 'Alerta: tarefa nova fora do padrão', tone: 'defense' },
          ],
          caption: 'Os passos 2, 3 e 4 usam somente programas do Windows. O que denuncia o ataque é a relação entre eles.',
        },
      },
      {
        heading: 'PowerShell para investigar',
        body: [
          'As janelas do Windows são boas para uma máquina. Para dez, use o PowerShell, que devolve **objetos** com campos, e não texto. Você filtra pelo nome do campo, sem contar colunas.',
        ],
        bullets: [
          '**Processos com a linha de comando e o pai**: `Get-CimInstance Win32_Process | Select-Object ProcessId, ParentProcessId, Name, CommandLine`',
          '**Serviços fora da pasta do Windows**: `Get-CimInstance Win32_Service | Where-Object PathName -notlike "*\\Windows\\*" | Select-Object Name, StartName, PathName`',
          '**Tarefas ativas**: `Get-ScheduledTask | Where-Object State -ne "Disabled"`',
          '**Quem é administrador local**: `Get-LocalGroupMember -SID S-1-5-32-544`. O SID funciona em qualquer idioma; o nome do grupo muda.',
          '**Assinatura de um arquivo**: `Get-AuthenticodeSignature "C:\\caminho\\programa.exe"`',
          '**Hash para pesquisar**: `Get-FileHash "C:\\caminho\\programa.exe"`',
        ],
        callout: {
          type: 'warning',
          title: 'Pesquise o hash, não o arquivo',
          text: 'Enviar um arquivo a um serviço público de análise pode torná-lo acessível a outros clientes, com os dados que houver dentro. Pesquise primeiro só o hash. Envie o arquivo apenas com autorização.',
        },
      },
      {
        heading: 'A terceira resposta: "preciso confirmar"',
        body: [
          'Entre normal e malicioso existe um grupo grande: o script que alguém do suporte fez em 2019, o programa do leitor de cartão, o agente que ninguém lembra de ter comprado. Apagar pode parar o fechamento do mês. Ignorar pode deixar o invasor em paz.',
          'Pergunte com fatos: "Encontrei a tarefa X, criada por você em março, que executa este arquivo. Você reconhece? Para que serve?". Use um canal que o invasor não controle, já que a conta de e-mail da pessoa pode ser a comprometida. Depois, registre a resposta na linha de base, para não perguntar de novo. Se ninguém reconhecer a entrada em um dia, trate-a como suspeita: isole a máquina, preserve o arquivo e siga o processo de incidente.',
        ],
      },
      {
        heading: 'Conheça o normal antes do incidente',
        body: [
          'Decidir se uma entrada é estranha exige saber como era antes. Escolha uma máquina recém-instalada, exporte a lista de inicialização com o `autorunsc`, a versão de linha de comando, e guarde o arquivo. Faça o mesmo a cada mudança de imagem.',
          'No dia da dúvida, compare as listas. Em vez de analisar duzentas entradas, você analisa as três que são novas. Essa **linha de base** foi citada no alerta do Volt Typhoon por um motivo simples: contra quem usa só ferramentas legítimas, a diferença é o único sinal.',
        ],
      },
    ],
    workedExample: {
      title: 'criar, encontrar e remover uma entrada de inicialização',
      intro: 'Faça em uma máquina virtual com Windows. A entrada abre o Bloco de Notas no próximo login, sem precisar de administrador. O objetivo é ver como ela aparece para quem investiga.',
      steps: [
        {
          text: 'Abra o Prompt de Comando, sem elevar, e crie a entrada na chave do seu usuário.',
          code: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" /v TesteCurso /t REG_SZ /d "notepad.exe" /f',
        },
        {
          text: 'Leia a chave. É o que o Autoruns mostra na aba Logon, com a vantagem de conferir a assinatura.',
          code: 'reg query "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"',
        },
        { text: 'Saia e entre de novo. O Bloco de Notas abre. Repare no que **não** aconteceu: nenhum aviso, nenhum pedido de senha.' },
        { text: 'Avalie com os cinco sinais. O caminho é incompleto, a assinatura é da Microsoft, o nome não diz nada e a data é de agora. A assinatura válida não basta: um programa legítimo pode ser usado por quem não é.' },
        {
          text: 'Remova a entrada e confirme.',
          code: 'reg delete "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" /v TesteCurso /f',
        },
      ],
      conclusion: 'Um usuário comum consegue persistência na própria conta com uma linha. Por isso, vigiar só o que exige administrador deixa uma porta aberta.',
    },
    commonErrors: [
      {
        error: 'Confiar em um arquivo só porque ele é assinado',
        consequence: 'O PowerShell é assinado, e o comando que ele recebe não é. Ataques com ferramentas do sistema passam direto.',
        detection: 'Olhe sempre a linha de comando completa e o processo pai, não só o nome do programa.',
      },
      {
        error: 'Apagar a entrada e encerrar o caso',
        consequence: 'Quase sempre há uma segunda persistência, e o invasor volta sabendo que foi visto.',
        detection: 'Monte a linha do tempo: liste tudo o que foi criado uma hora antes e uma hora depois da entrada achada.',
      },
      {
        error: 'Mesma senha de administrador local em todas as máquinas',
        consequence: 'Um notebook comprometido abre todos os outros.',
        detection: 'Verifique se o LAPS está ativo e se a data da última troca de senha varia entre as máquinas.',
      },
    ],
    browserLab: autorunsLab,
    realWorldCase: {
      title: 'Volt Typhoon: viver do que já está na máquina',
      year: '2023–2024',
      target: 'Infraestrutura crítica dos Estados Unidos',
      cveOrRef: 'CISA AA23-144A e AA24-038A',
      impact: 'As agências relataram acessos mantidos em alguns ambientes por pelo menos cinco anos, com reconhecimento detalhado de cada organização.',
      attackVector: 'O grupo usou ferramentas que já vêm no Windows e credenciais válidas, o que reduz alertas e se confunde com o trabalho da TI. Também apagou registros de forma seletiva.',
      lesson: 'Contra ferramentas legítimas, a defesa depende de conhecer o uso normal, registrar linhas de comando e guardar os registros fora da máquina.',
    },
    quickCheck: {
      question: 'Uma tarefa agendada executa `powershell.exe`, com assinatura válida, janela oculta e comando codificado. Como avaliar?',
      options: [
        'É segura, porque a assinatura da Microsoft está válida.',
        'É suspeita: o programa é legítimo, mas o uso não combina.',
        'É segura, porque tarefas agendadas exigem administrador.',
        'É suspeita só se o antivírus também apontar um problema.',
      ],
      correctIndex: 1,
      explanation: 'A assinatura vale para o programa, e não para o comando que ele recebe. Usuários comuns também criam tarefas, e o antivírus pode não alertar.',
    },
    extraChecks: [
      {
        question: 'Qual ponto de inicialização um usuário comum consegue alterar sem ser administrador?',
        options: [
          'Um serviço novo, com início automático, na conta LocalSystem.',
          'A chave Run em `HKLM`, que vale para todos os usuários.',
          'O valor Userinit, usado pelo Winlogon durante o login.',
          'A chave Run em `HKCU`, que vale só para a própria conta.',
        ],
        correctIndex: 3,
        explanation: '`HKCU` pertence ao usuário atual. Os outros três alteram a máquina inteira e exigem privilégio de administrador.',
      },
      {
        question: 'Uma pasta com o executável de um serviço permite que `BUILTIN\\Users` modifique os arquivos. O que pode acontecer?',
        options: [
          'Um usuário comum troca o programa e ganha o poder do serviço.',
          'O serviço deixa de iniciar, porque o Windows bloqueia a pasta.',
          'Um usuário comum passa a ver a senha da conta do serviço.',
          'O antivírus passa a ignorar todos os arquivos daquela pasta.',
        ],
        correctIndex: 0,
        explanation: 'Quando o serviço reiniciar, o programa trocado roda com a conta dele, muitas vezes a LocalSystem. É uma forma clássica de subir de privilégio.',
      },
      {
        question: 'Por que renomear a conta Administrador local protege pouco?',
        options: [
          'Porque o Windows restaura o nome original a cada atualização.',
          'Porque o nome antigo continua aceito na tela de login.',
          'Porque o SID dela termina em `-500`, seja qual for o nome.',
          'Porque o novo nome fica visível na pasta Inicializar.',
        ],
        correctIndex: 2,
        explanation: 'Ferramentas identificam a conta pelo SID. O que protege é uma senha única por máquina, trocada com frequência, e limitar o uso pela rede.',
      },
      {
        question: 'Você achou uma entrada maliciosa na chave Run. Qual é o próximo passo mais útil?',
        options: [
          'Apagar a entrada e reiniciar, para confirmar que ela não volta.',
          'Buscar o que mais foi criado perto daquele horário na máquina.',
          'Reinstalar o antivírus e executar uma verificação completa.',
          'Avisar o usuário para trocar a senha e seguir trabalhando.',
        ],
        correctIndex: 1,
        explanation: 'Persistências costumam vir em conjunto. A linha do tempo mostra as outras e ajuda a achar a entrada inicial. Apagar cedo alerta o invasor e perde evidência.',
      },
    ],
    sources: [
      { title: 'Sysinternals: Autoruns', url: 'https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns' },
      { title: 'Sysinternals: Process Explorer', url: 'https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer' },
      { title: 'Microsoft: chaves Run e RunOnce', url: 'https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys' },
      { title: 'Microsoft: contas locais', url: 'https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/local-accounts' },
      { title: 'MITRE ATT&CK: chaves Run e pasta Inicializar', url: 'https://attack.mitre.org/techniques/T1547/001/' },
      { title: 'CISA: Volt Typhoon, alerta de 2023', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-144a' },
      { title: 'CISA: Volt Typhoon, alerta de 2024', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a' },
    ],
  },
  {
    id: 'l-13-04',
    title: 'Logs dos Dois Mundos: Contar a História Certa',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Onde Linux e Windows guardam os registros, quais eventos de logon importam e como transformar linhas soltas em uma sequência de fatos.',
    objectives: [
      'Consultar registros com `journalctl`, `auth.log` e o Visualizador de Eventos',
      'Interpretar os eventos 4624 e 4625 e os tipos de logon',
      'Montar uma linha do tempo com fuso correto e reconhecer lacunas',
    ],
    sections: [
      {
        heading: 'Uma linha que não devia estar lá',
        body: [
          'Junho de 2023. Em uma agência federal americana, alguém revisa os registros do e-mail em nuvem e estranha um detalhe: caixas de mensagens acessadas por um aplicativo que **normalmente não fazia isso**. O evento se chamava `MailItemsAccessed`.',
          'A agência avisou a Microsoft e a CISA. Era um grupo de espionagem, usando uma chave roubada para fabricar credenciais e ler e-mails de várias organizações.',
          'A CISA disse não conhecer outro registro que teria revelado o ataque. Duas coisas salvaram o dia: o evento **estava sendo coletado**, e alguém **sabia como era o normal**.',
        ],
      },
      {
        heading: 'Linux: journal e arquivos de texto',
        body: [
          'Nas distribuições com systemd, o **journal** reúne as mensagens do sistema e dos serviços, e você o lê com `journalctl`. Muitas ainda gravam também arquivos de texto, como `/var/log/auth.log`, no Debian e no Ubuntu, ou `/var/log/secure`, na família Red Hat.',
          'Não se assuste se o `auth.log` não existir. Instalações novas do Debian, a partir da versão 12, usam só o journal, a menos que você instale o rsyslog.',
        ],
        bullets: [
          '`journalctl -u ssh --since "1 hour ago"`: um serviço, em um período. Em algumas distribuições, o serviço se chama `sshd`.',
          '`journalctl -p err -b`: erros desde que a máquina ligou.',
          '`journalctl -o json --utc`: saída para o `jq`, com horário universal.',
          '`last` e `lastb`: sessões abertas e tentativas que falharam, quando disponíveis.',
        ],
      },
      {
        heading: 'Windows: os eventos que valem decorar',
        body: [
          'O Visualizador de Eventos separa os registros em canais. Os de segurança ficam em **Security**; a instalação de serviços fica em **System**. Você não precisa conhecer centenas de números. Comece por estes:',
        ],
        table: {
          headers: ['Evento', 'O que registra', 'Quando investigar'],
          rows: [
            ['4624', 'Logon com sucesso', 'Horário, origem ou tipo fora do padrão da conta'],
            ['4625', 'Logon que falhou', 'Muitas falhas, ou poucas em muitas contas'],
            ['4688', 'Processo criado', 'Linha de comando estranha, pai inesperado'],
            ['4698', 'Tarefa agendada criada', 'Quase sempre vale uma olhada'],
            ['4720 e 4732', 'Conta criada; conta posta em grupo local', 'Fora de um chamado conhecido'],
            ['7045 (System)', 'Serviço instalado', 'Caminho em pasta de usuário, sem assinatura'],
            ['1102', 'Registro de segurança apagado', 'Sempre'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Nem tudo vem ligado',
          text: 'O 4688 e o 4698 dependem da política de auditoria. E, mesmo com o 4688 ativo, o campo da linha de comando vem **vazio** até você habilitar outra política. Teste em uma máquina antes de contar com eles.',
        },
      },
      {
        heading: 'O tipo de logon muda tudo',
        body: [
          'O evento 4624 traz um número que diz **como** a pessoa entrou. O mesmo usuário, com tipos diferentes, conta histórias diferentes.',
        ],
        bullets: [
          '**2, interativo**: no teclado da máquina.',
          '**3, rede**: acesso a uma pasta ou serviço, vindo de outra máquina. É o mais comum em servidores.',
          '**4 e 5, tarefa e serviço**: automáticos. Uma conta de pessoa aqui merece uma pergunta.',
          '**7, desbloqueio**: a pessoa voltou do café.',
          '**10, remoto**: Área de Trabalho Remota. Confira a origem.',
          '**11, em cache**: login de domínio feito sem falar com o controlador, comum em notebooks fora da rede.',
        ],
      },
      {
        heading: 'De linhas soltas a uma sequência',
        body: [
          'Um registro isolado é um fato. A investigação está na ordem entre eles. Veja como quatro fontes contam uma só história.',
        ],
        diagram: {
          title: 'a mesma invasão em quatro registros',
          actors: ['VPN', 'Servidor', 'Controlador', 'Coletor central'],
          steps: [
            { from: 0, to: 3, label: '02:58 falhas em 40 contas', tone: 'attack' },
            { from: 0, to: 3, label: '03:06 sucesso: marina', tone: 'attack' },
            { from: 1, to: 3, label: '03:09 4624 tipo 10, marina', tone: 'attack' },
            { from: 1, to: 3, label: '03:14 7045 serviço novo', tone: 'attack' },
            { from: 1, to: 3, label: '03:20 1102 registro apagado', tone: 'attack' },
            { from: 3, to: 2, label: '03:21 alerta: bloquear marina', tone: 'defense' },
          ],
          caption: 'Às 03:20 o invasor limpou o servidor. Os quatro fatos anteriores já estavam no coletor, fora do alcance dele.',
        },
      },
      {
        heading: 'Três armadilhas do tempo',
        body: [
          '**Fuso.** O journal mostra a hora local, a nuvem costuma usar UTC, e o Windows guarda em UTC e exibe no fuso de quem lê. Três horas de diferença trocam a causa pelo efeito. Converta tudo para UTC e escreva isso no relatório.',
          '**Relógio.** Se uma máquina está quatro minutos adiantada, a ordem dos fatos se inverte. Sincronize com NTP e, na investigação, meça a diferença antes de comparar.',
          '**Lacunas.** Um servidor que registra dez linhas por minuto e fica vinte minutos em silêncio está dizendo algo. Pode ser uma falha, uma reinicialização ou alguém apagando rastros. Procure o que falta com o mesmo cuidado com que lê o que existe.',
        ],
      },
      {
        heading: 'Escrever a linha do tempo',
        body: [
          'A linha do tempo é o documento mais lido de uma investigação. Diretoria, jurídico e equipe técnica partem dela. Cada linha precisa de quatro partes: hora em UTC, fonte, fato e **grau de certeza**.',
        ],
        table: {
          headers: ['Hora (UTC)', 'Fonte', 'Fato', 'Certeza'],
          rows: [
            ['06:06:30', 'VPN', 'Conta marina autenticada a partir de 203.0.113.58', 'Registrado'],
            ['06:09:02', 'Servidor, 4624 tipo 10', 'Sessão remota da conta marina', 'Registrado'],
            ['06:09 a 06:14', 'Nenhuma', 'Possível reconhecimento do servidor', 'Hipótese'],
            ['06:14:41', 'Servidor, 7045', 'Serviço novo com programa em ProgramData', 'Registrado'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'A conta não é a pessoa',
          text: 'Escreva "a conta marina entrou", e não "Marina entrou". O registro prova o uso da credencial. Quem estava no teclado é uma conclusão, que pede outras evidências e pode afetar a vida de alguém.',
        },
      },
      {
        heading: 'Comece pela pergunta',
        body: [
          'Abrir o visualizador e rolar a tela cansa e não responde nada. Escreva a pergunta antes: "esta conta entrou em outra máquina depois das 3h?". Ela define a fonte, o evento, o período e o campo.',
          'Se a fonte não existir, você descobriu uma lacuna na coleta. Anote: essa lista vale tanto quanto a resposta, porque diz o que ligar antes do próximo incidente.',
        ],
      },
      {
        heading: 'Guardar fora, guardar o bastante',
        body: [
          'Quem controla a máquina controla os registros dela. O Volt Typhoon apagava os próprios rastros de forma seletiva. A defesa é enviar cada evento, na hora, a um sistema separado, em que as contas do servidor não conseguem apagar nada.',
          'O segundo ponto é o prazo. Invasões costumam ser descobertas muito depois da entrada, e um registro que dura sete dias só conta o final da história. Lembre-se também da lei: aplicações com fins econômicos precisam guardar os registros de acesso por seis meses, como vimos na aula 00.2.',
          'E registre com critério. Senhas, tokens e dados pessoais não devem ir para o log. Um coletor central com senhas em texto claro vira o melhor alvo da rede.',
        ],
      },
    ],
    workedExample: {
      title: 'achar o sucesso que veio depois das falhas',
      intro: 'Mil falhas de senha são ruído na internet. Uma falha seguida de sucesso, repetida muitas vezes pela mesma origem, é um incidente. Este programa procura esse padrão e respeita uma janela de tempo.',
      steps: [
        {
          text: 'Leia as linhas e guarde só os campos necessários. O formato exige o texto do `sshd` antes da mensagem, o que evita linhas forjadas dentro de outro campo.',
          code: `import re
from collections import defaultdict, deque
from datetime import datetime, timedelta

LINHA = re.compile(
    r"^(\\S+) \\S+ sshd\\[\\d+\\]: (Failed|Accepted) \\w+ for (?:invalid user )?(\\S+) from (\\S+) port \\d+"
)`,
        },
        {
          text: 'Para cada origem, guarde as falhas recentes. Quando houver um sucesso, conte quantas ainda estão dentro da janela.',
          code: `def suspeitos(linhas, minimo=5, janela=timedelta(minutes=10)):
    falhas, achados = defaultdict(deque), []
    for linha in linhas:
        m = LINHA.match(linha)
        if not m:
            continue
        hora, tipo, conta, origem = datetime.fromisoformat(m[1]), m[2], m[3], m[4]
        fila = falhas[origem]
        while fila and hora - fila[0] > janela:
            fila.popleft()
        if tipo == "Failed":
            fila.append(hora)
        elif len(fila) >= minimo:
            achados.append((origem, conta, len(fila)))
    return achados`,
        },
        {
          text: 'Teste três situações: o ataque, a pessoa que errou duas vezes e as falhas antigas demais.',
          code: `def ev(minuto, tipo, conta, origem):
    return f"2026-12-10T03:{minuto:02}:00+00:00 web01 sshd[9]: {tipo} password for {conta} from {origem} port 5000 ssh2"

ataque = [ev(m, "Failed", "marina", "203.0.113.58") for m in range(6)] + [ev(6, "Accepted", "marina", "203.0.113.58")]
engano = [ev(m, "Failed", "ana", "10.0.0.31") for m in (1, 2)] + [ev(3, "Accepted", "ana", "10.0.0.31")]
antigo = [ev(m, "Failed", "beto", "10.0.0.40") for m in range(6)] + [ev(50, "Accepted", "beto", "10.0.0.40")]

assert suspeitos(ataque) == [("203.0.113.58", "marina", 6)]
assert suspeitos(engano) == []
assert suspeitos(antigo) == []
print("regra conferida")`,
        },
      ],
      conclusion: 'Junte os blocos em um arquivo e execute: a saída é `regra conferida`. A regra tem um limite: se o atacante usar um endereço por tentativa, ela não vê nada. O próximo passo seria contar também por conta.',
    },
    commonErrors: [
      {
        error: 'Descobrir no incidente que o evento não era coletado',
        consequence: 'A pergunta mais importante fica sem resposta, e ninguém pode voltar no tempo para ligar a auditoria.',
        detection: 'Uma vez por trimestre, crie uma tarefa agendada de teste e procure o evento 4698 no coletor.',
      },
      {
        error: 'Misturar fusos na mesma linha do tempo',
        consequence: 'O relatório conclui que o invasor agiu antes de entrar.',
        detection: 'Escolha um fato que aparece em duas fontes e compare os horários. A diferença deve ser de segundos.',
      },
      {
        error: 'Ler só as falhas de logon',
        consequence: 'O dano está nos sucessos. Uma senha correta de primeira, roubada, não gera nenhuma falha.',
        detection: 'Pergunte de onde cada conta administrativa entrou na última semana. Se a resposta demorar, falta uma consulta pronta.',
      },
    ],
    realWorldCase: {
      title: 'Espionagem descoberta por um evento de auditoria',
      year: '2023',
      target: 'Caixas de e-mail em nuvem de várias organizações',
      cveOrRef: 'CISA AA23-193A',
      impact: 'O grupo leu e copiou mensagens não sigilosas de um pequeno número de contas da agência que fez a descoberta. Outras organizações também foram avisadas pela Microsoft.',
      attackVector: 'Com uma chave de assinatura obtida da Microsoft, o grupo fabricou credenciais que o serviço aceitava. Não houve senha errada nem programa malicioso nas máquinas das vítimas.',
      lesson: 'O alerta nasceu da diferença entre um registro detalhado e o comportamento conhecido. Sem coletar o evento, não haveria nada para comparar.',
    },
    quickCheck: {
      question: 'Uma conta de pessoa aparece em eventos 4624 com tipo de logon 5. Por que isso merece uma pergunta?',
      options: [
        'Porque o tipo 5 indica que a senha foi digitada errada antes.',
        'Porque o tipo 5 é de serviço, e pessoas não iniciam serviços assim.',
        'Porque o tipo 5 só existe quando o registro de segurança é apagado.',
        'Porque o tipo 5 mostra que o login veio de fora da rede da empresa.',
      ],
      correctIndex: 1,
      explanation: 'O tipo 5 indica que um serviço iniciou com aquela conta. Alguém pode ter configurado um serviço com a própria senha, ou um invasor pode ter feito isso.',
    },
    extraChecks: [
      {
        question: 'Qual evento do Windows quase sempre justifica uma investigação imediata em um servidor?',
        options: [
          'O 4624, porque alguém conseguiu entrar no servidor.',
          'O 4625, porque alguém errou a senha uma única vez.',
          'O 4634, porque uma sessão foi encerrada no servidor.',
          'O 1102, porque o registro de segurança foi apagado.',
        ],
        correctIndex: 3,
        explanation: 'Logons, erros isolados e encerramentos são rotina. Apagar o registro de segurança raramente faz parte do trabalho normal.',
      },
      {
        question: 'O 4688 está ativo, mas a linha de comando aparece vazia. Qual é a explicação mais provável?',
        options: [
          'Falta habilitar a política que inclui a linha de comando no evento.',
          'O invasor apagou somente esse campo em cada um dos eventos.',
          'O processo foi iniciado pelo sistema, que não usa parâmetros.',
          'O Visualizador de Eventos só mostra o campo para o domínio.',
        ],
        correctIndex: 0,
        explanation: 'Por padrão, o campo fica vazio. A inclusão da linha de comando é uma política separada da auditoria de criação de processos.',
      },
      {
        question: 'A nuvem registra um acesso às 06:10 UTC. O servidor, em horário de Brasília, registra a criação de um serviço às 03:14. Qual fato veio antes?',
        options: [
          'O serviço, porque 03:14 é três horas mais cedo do que 06:10.',
          'Não é possível saber, porque as fontes são de sistemas diferentes.',
          'O acesso, porque 06:10 UTC corresponde a 03:10 em Brasília.',
          'Os dois ao mesmo tempo, já que a diferença é só de fuso horário.',
        ],
        correctIndex: 2,
        explanation: 'Brasília está em UTC−3. O acesso ocorreu às 03:10, quatro minutos antes do serviço. Sem converter, a ordem pareceria a inversa.',
      },
      {
        question: 'Por que enviar os registros para fora do servidor, na hora em que são gerados?',
        options: [
          'Porque os registros locais não guardam o nome dos usuários.',
          'Porque quem domina o servidor pode apagar o que está nele.',
          'Porque o envio dispensa a sincronização dos relógios da rede.',
          'Porque a lei proíbe manter registros no próprio servidor.',
        ],
        correctIndex: 1,
        explanation: 'A cópia externa sobrevive à limpeza feita pelo invasor. Ela não corrige relógios errados, e a lei trata do prazo e do sigilo, não do local.',
      },
    ],
    sources: [
      { title: 'Manual do journalctl', url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html' },
      { title: 'Microsoft: evento 4624 e tipos de logon', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624' },
      { title: 'Microsoft: evento 4688 e a linha de comando', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688' },
      { title: 'Microsoft: evento 4698, tarefa criada', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4698' },
      { title: 'Microsoft: evento 1102, registro apagado', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-1102' },
      { title: 'CISA: detecção no Outlook Online (AA23-193A)', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-193a' },
    ],
  },
  {
    id: 'l-13-05',
    title: 'Virtualização e Laboratório Seguro',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'A diferença entre máquina virtual e contêiner, como isolar um laboratório de verdade e como provar que o isolamento funciona.',
    objectives: [
      'Escolher entre máquina virtual e contêiner conforme o risco',
      'Montar um laboratório sem acesso à internet nem à sua rede',
      'Testar o isolamento em vez de confiar na configuração',
    ],
    sections: [
      {
        heading: 'A parede que tinha uma fresta',
        body: [
          'Janeiro de 2024. Pesquisadores e mantenedores divulgam uma falha no `runc`, o componente que inicia contêineres no Docker e em muitas outras plataformas. Ele deixava aberta, por engano, uma referência a uma pasta do computador hospedeiro.',
          'Uma imagem preparada podia usar essa referência para sair do contêiner e alcançar os arquivos da máquina. Bastava alguém **construir ou executar** a imagem errada.',
          'O contêiner continuava sendo útil. O erro era tratá-lo como um cofre. Isolamento tem níveis, e esta aula ajuda você a escolher o nível certo e a **conferir** se ele existe.',
        ],
      },
      {
        heading: 'Máquina virtual e contêiner',
        body: [
          'Uma **máquina virtual** simula um computador inteiro e roda o próprio sistema operacional, com o próprio kernel. Um **contêiner** é um processo do hospedeiro que enxerga um sistema de arquivos e uma rede só dele, mas usa o **mesmo kernel** dos outros.',
          'Por isso, uma falha no kernel ou no `runc` pode atravessar um contêiner. Atravessar uma máquina virtual também é possível, mas exige uma falha no hipervisor, que é bem mais rara.',
        ],
        table: {
          headers: ['Pergunta', 'Máquina virtual', 'Contêiner'],
          rows: [
            ['O que é compartilhado?', 'O hardware, por meio do hipervisor', 'O kernel do hospedeiro'],
            ['Quanto demora para iniciar?', 'Dezenas de segundos', 'Menos de um segundo, em geral'],
            ['Serve para outro sistema?', 'Sim, como Windows em um Mac compatível', 'Contêiner Linux precisa de um kernel Linux'],
            ['Bom para', 'Analisar programas suspeitos, treinar Windows', 'Subir aplicações vulneráveis de treino'],
            ['Ruim para', 'Dezenas de serviços em um notebook', 'Executar malware'],
          ],
        },
        callout: {
          type: 'info',
          title: 'E no Mac ou no Windows?',
          text: 'Ali, o Docker roda os contêineres dentro de uma máquina virtual Linux. Isso acrescenta uma camada. Mas pastas compartilhadas com o seu usuário continuam sendo uma ponte direta para os seus arquivos.',
        },
      },
      {
        heading: 'As pontes que você mesmo constrói',
        body: [
          'A maioria das fugas de laboratório não usa falha nenhuma. Usa uma comodidade que alguém ligou.',
        ],
        bullets: [
          '**Pasta compartilhada**: um programa que cifra arquivos cifra também o que está nela. Use somente leitura ou desligue.',
          '**Área de transferência**: o que você copia no computador pode ser lido na máquina virtual, inclusive senhas.',
          '**Rede em modo bridge**: a máquina vulnerável vira vizinha da sua TV e do seu trabalho.',
          '**`--privileged`**: remove quase todo o isolamento do contêiner. Tutorial que pede isso sem explicar merece desconfiança.',
          '**`/var/run/docker.sock`** dentro de um contêiner: quem fala com o Docker pode criar outro contêiner com o disco inteiro montado. Na prática, é o root do hospedeiro.',
          '**Grupo `docker`**: pelo mesmo motivo, incluir um usuário nele equivale a dar root.',
        ],
      },
      {
        heading: 'Escolher a rede',
        body: [
          'A configuração de rede é a decisão mais importante do laboratório. Comece pela mais fechada e abra só o necessário.',
        ],
        table: {
          headers: ['Modo', 'Fala com a internet?', 'Fala com a sua rede?', 'Use para'],
          rows: [
            ['Sem rede (`none`)', 'Não', 'Não', 'Analisar um arquivo'],
            ['Interna', 'Não', 'Não', 'Atacante e alvo no mesmo laboratório'],
            ['Host-only', 'Não', 'Só com o seu computador', 'Acessar a máquina pelo navegador'],
            ['NAT', 'Sim', 'Sim, na saída', 'Baixar atualizações antes do exercício'],
            ['Bridge (na máquina virtual)', 'Sim', 'Sim, nos dois sentidos', 'Quase nunca em laboratório'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'NAT não protege a sua casa',
          text: 'Muita gente acredita que o NAT isola. Ele impede que os outros iniciem conexão com a máquina, mas ela consegue iniciar conexão com o seu roteador, sua impressora e seu computador do trabalho.',
        },
      },
      {
        heading: 'O ciclo de um exercício',
        body: [
          'Instantâneos (snapshots) guardam o estado de uma máquina virtual e permitem voltar a ele. O valor está na ordem em que você os usa.',
        ],
        diagram: {
          title: 'um exercício que começa e termina limpo',
          actors: ['Você', 'VM de laboratório', 'Internet', 'Sua rede'],
          steps: [
            { from: 1, to: 2, label: 'NAT ligado: baixar atualizações' },
            { from: 0, to: 1, label: 'Desligar a rede e criar o snapshot', tone: 'defense' },
            { from: 0, to: 1, label: 'Provar: a VM não alcança nada', tone: 'defense' },
            { from: 1, to: 3, label: 'Exercício: tentativa bloqueada', tone: 'attack' },
            { from: 1, to: 0, label: 'Exportar só as anotações' },
            { from: 0, to: 1, label: 'Voltar ao snapshot', tone: 'defense' },
          ],
          caption: 'O passo 3 é o que quase todos pulam. Sem ele, você só descobre que a rede estava ligada quando já é tarde.',
        },
      },
      {
        heading: 'Lista de conferência antes de executar',
        body: [
          'Imprima ou cole perto do monitor. São dois minutos que evitam a pior tarde do mês.',
        ],
        bullets: [
          '**Autorização**: o arquivo ou a aplicação pode ser analisado por você, neste lugar?',
          '**Rede**: desligada ou interna, e **testada** nos últimos minutos.',
          '**Pontes**: sem pasta compartilhada, sem área de transferência, sem USB repassado.',
          '**Contas**: nenhuma sessão pessoal ou do trabalho aberta dentro da máquina.',
          '**Volta**: snapshot limpo criado, e você sabe restaurá-lo.',
          '**Saída**: como você vai levar suas anotações para fora sem religar as pontes?',
        ],
      },
      {
        heading: 'Quanto computador é preciso',
        body: [
          'Menos do que parece. Contêineres de treino rodam bem em um notebook comum, com 8 GB de memória. Uma máquina virtual com Windows pede mais: reserve de 4 a 8 GB só para ela e cerca de 60 GB de disco.',
          'Atenção ao processador. Macs com Apple Silicon e alguns notebooks novos usam a arquitetura **ARM**. Neles, máquinas virtuais ARM rodam bem; as x86 dependem de emulação e ficam lentas. Muitas imagens de treino e quase todo malware de estudo são x86. Se esse for o seu caso, prefira laboratórios em contêiner com versão ARM ou uma máquina alugada só para isso, desde que as regras do provedor permitam.',
          'Se o seu computador não aguentar, os dois laboratórios deste módulo rodam inteiros no navegador, sem instalar nada. Comece por eles, e deixe a máquina virtual para quando a curiosidade pedir mais.',
        ],
      },
      {
        heading: 'Snapshot não é backup',
        body: [
          'O snapshot depende do disco original. Se o arquivo da máquina virtual se perder, ele vai junto. E, quanto mais tempo passa, mais espaço ocupa e mais lento o sistema fica. Mantenha um ou dois: o limpo e o atual.',
          'Para guardar um laboratório pronto, exporte a máquina para outro lugar. Melhor ainda, escreva um arquivo que a **recria**. Os laboratórios deste curso seguem essa ideia: o estado inicial está em texto, e qualquer pessoa chega ao mesmo ponto com um comando.',
          'Lembre-se do que fica gravado: um snapshot com memória contém senhas e chaves que estavam em uso naquele instante. Trate o arquivo como um segredo.',
        ],
      },
      {
        heading: 'Imagens também têm origem',
        body: [
          'Baixar uma máquina virtual pronta ou uma imagem de contêiner é executar o trabalho de um desconhecido. Prefira imagens oficiais e confira o hash publicado pelo autor em um endereço diferente do download.',
          'Em contêineres, um nome como `app:latest` muda de conteúdo sem aviso. O **digest**, no formato `imagem@sha256:...`, sempre aponta para o mesmo conteúdo. Ele não diz que a imagem é boa, mas garante que é a mesma que você avaliou.',
          'E mantenha o hospedeiro atualizado. No caso do `runc`, a correção estava na versão 1.1.12. Nenhum cuidado dentro do contêiner resolveria a falha do lado de fora.',
        ],
      },
    ],
    workedExample: {
      title: 'montar uma rede isolada e provar que ela isola',
      intro: 'Vamos criar um alvo e um cliente que conversam entre si, mas não alcançam a internet. Você precisa do Docker. A parte importante é o teste.',
      steps: [
        {
          text: 'Crie a rede interna e o alvo: um servidor de arquivos simples, sem privilégios e sem porta publicada no seu computador.',
          code: `docker network create --internal lab-isolado
docker run -d --rm --name alvo --network lab-isolado \\
  --read-only --cap-drop ALL --security-opt no-new-privileges \\
  --user 65534:65534 --workdir /usr/share \\
  python:3.13-slim python -m http.server 8000`,
        },
        {
          text: 'Primeiro teste: o cliente alcança o alvo. O resultado esperado é `200`.',
          code: `docker run --rm --network lab-isolado python:3.13-slim python -c \\
  "import urllib.request as u; print(u.urlopen('http://alvo:8000', timeout=5).status)"`,
        },
        {
          text: 'Segundo teste: o cliente **não** alcança a internet. O resultado esperado é `isolado`.',
          code: `docker run --rm --network lab-isolado python:3.13-slim python -c "
import socket
try:
    socket.create_connection(('1.1.1.1', 443), timeout=5)
    print('FALHA: saiu para a internet')
except OSError:
    print('isolado')"`,
        },
        {
          text: 'Repita o segundo teste sem `--network lab-isolado`. Se o seu computador tem internet, o resultado muda para `FALHA`. Isso prova que o teste sabe distinguir os dois casos.',
        },
        { text: 'Desmonte tudo.', code: 'docker stop alvo && docker network rm lab-isolado' },
      ],
      conclusion: 'Um teste que nunca falha não prova nada. Ver o `FALHA` na rede comum é o que dá valor ao `isolado` na rede interna.',
    },
    commonErrors: [
      {
        error: 'Analisar um arquivo suspeito com a pasta pessoal compartilhada',
        consequence: 'O programa alcança seus documentos sem precisar de nenhuma falha.',
        detection: 'Antes de começar, liste as pastas compartilhadas nas configurações da máquina virtual. A lista deve estar vazia.',
      },
      {
        error: 'Publicar a aplicação vulnerável em todas as interfaces',
        consequence: 'No Docker, `-p 8080:80` abre a porta para a rede toda, e não só para você.',
        detection: 'Use `-p 127.0.0.1:8080:80` e confira a coluna PORTS em `docker ps`. Ela não deve mostrar `0.0.0.0`.',
      },
      {
        error: 'Montar o docker.sock em um contêiner por conveniência',
        consequence: 'Uma falha nesse contêiner entrega o computador inteiro.',
        detection: 'Rode `docker inspect` nos contêineres ativos e procure por `docker.sock` na lista de pastas montadas.',
      },
    ],
    realWorldCase: {
      title: 'A falha do runc que permitia sair do contêiner',
      year: '2024',
      target: 'Plataformas de contêiner que usavam o runc até a versão 1.1.11',
      cveOrRef: 'CVE-2024-21626',
      impact: 'Um contêiner malicioso podia acessar o sistema de arquivos do hospedeiro e chegar ao controle total da máquina.',
      attackVector: 'O runc deixava aberta uma referência interna a uma pasta do hospedeiro. Definir a pasta de trabalho do contêiner por meio dela colocava o processo do lado de fora.',
      lesson: 'Contêiner reduz o risco, mas não é um cofre. Atualize o hospedeiro, use imagens de origem conhecida e deixe programas suspeitos para uma máquina virtual.',
    },
    quickCheck: {
      question: 'Você recebeu um programa suspeito e quer observar o que ele faz. Qual ambiente é o mais adequado?',
      options: [
        'Um contêiner comum, porque ele tem um sistema de arquivos próprio.',
        'Uma máquina virtual sem rede e sem pastas, com snapshot limpo.',
        'Uma máquina virtual em modo bridge, para o programa agir à vontade.',
        'Um contêiner com `--privileged`, para o programa não perceber nada.',
      ],
      correctIndex: 1,
      explanation: 'A máquina virtual tem kernel próprio, e o snapshot permite voltar. O contêiner compartilha o kernel, e o modo bridge põe o programa na sua rede.',
    },
    extraChecks: [
      {
        question: 'Uma máquina virtual de treino usa NAT. Qual afirmação é verdadeira?',
        options: [
          'Ela está isolada, porque ninguém consegue iniciar conexão com ela.',
          'Ela só alcança a internet, e nunca os aparelhos da rede local.',
          'Ela fica visível para toda a rede, como qualquer outro aparelho.',
          'Ela consegue iniciar conexões com aparelhos da sua rede local.',
        ],
        correctIndex: 3,
        explanation: 'O NAT dificulta a entrada, mas permite a saída, inclusive para a rede de casa ou do trabalho. Para isolar, use uma rede interna ou nenhuma.',
      },
      {
        question: 'Por que incluir alguém no grupo `docker` de um servidor é uma decisão séria?',
        options: [
          'Porque o grupo permite montar o disco do servidor e agir como root.',
          'Porque o grupo impede que a pessoa use o `sudo` no mesmo servidor.',
          'Porque o grupo publica as portas dos contêineres na internet.',
          'Porque o grupo desativa os registros de comandos da pessoa.',
        ],
        correctIndex: 0,
        explanation: 'Quem controla o Docker pode iniciar um contêiner com a raiz do servidor montada. É um acesso de root, mesmo sem a senha dele.',
      },
      {
        question: 'Você testou o isolamento, e o resultado foi `isolado`. O que torna esse resultado confiável?',
        options: [
          'Repetir o mesmo teste várias vezes seguidas na mesma rede.',
          'Verificar que o contêiner foi criado com uma imagem oficial.',
          'Ver o mesmo teste acusar falha em uma rede com internet.',
          'Conferir se a configuração da rede tem a opção `--internal`.',
        ],
        correctIndex: 2,
        explanation: 'Um teste quebrado também poderia responder sempre "isolado". Vê-lo falhar quando deve mostra que ele mede o que promete.',
      },
      {
        question: 'Um serviço de treino foi iniciado com `-p 8080:80` no seu notebook, em uma rede de café. Qual é o risco?',
        options: [
          'Nenhum, porque contêineres só aceitam conexões do próprio notebook.',
          'Outras pessoas na mesma rede podem acessar o serviço vulnerável.',
          'O café passa a ver os arquivos pessoais guardados no seu notebook.',
          'O Docker envia a imagem usada para um repositório público.',
        ],
        correctIndex: 1,
        explanation: 'Sem um endereço antes da porta, o Docker escuta em todas as interfaces. Use `127.0.0.1:8080:80` para limitar ao seu computador.',
      },
    ],
    sources: [
      { title: 'Docker: segurança do Docker Engine', url: 'https://docs.docker.com/engine/security/' },
      { title: 'Docker: contêiner sem rede', url: 'https://docs.docker.com/engine/network/drivers/none/' },
      { title: 'Docker: modo rootless', url: 'https://docs.docker.com/engine/security/rootless/' },
      { title: 'runc: aviso da CVE-2024-21626', url: 'https://github.com/opencontainers/runc/security/advisories/GHSA-xr7r-f8xq-vfvv' },
    ],
  },
];

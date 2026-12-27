import { BrowserLab } from '../types/course';

export const telemetryLab: BrowserLab = {
  id: 'lab-12b',
  label: '12B',
  title: 'Ataque, rotina ou falta dado?',
  minutes: 60,
  goal: 'Você está no plantão da Loja Aurora, uma empresa fictícia. O EDR mostra 12 eventos do dia. Fatos da casa: o agente `C:\\Program Files\\Inventa\\inventa.exe` roda scripts assinados às 9h em todas as máquinas e fala com `10.20.0.15`; o antivírus é o `C:\\Program Files\\Escudo\\escudo.exe`; o backup é feito às 2h pela conta `svc-copia`; a equipe de TI administra servidores somente a partir de `adm-01`. Para cada evento, escolha a decisão e o motivo que os dados sustentam.',
  passCount: 9,
  items: [
    {
      title: 'Proposta comercial',
      prompt: '**10h12, est-com-04.** `outlook.exe` → `winword.exe proposta.docm` → `powershell.exe -w hidden -enc SQBFAFgA...`. Quatro segundos depois, o PowerShell conecta em `203.0.113.45:443`, destino nunca visto na empresa.',
      options: [
        'Rotina: o PowerShell é assinado pela Microsoft e usou a porta 443, comum em qualquer empresa.',
        'Ataque: isolar a estação e procurar o mesmo destino e o mesmo anexo nas outras máquinas.',
        'Falta dado: esperar o antivírus dar um nome ao arquivo antes de tomar qualquer medida.',
      ],
      correctIndex: 1,
      explanation: 'Família improvável, comando escondido e destino novo, em sequência. Cada sinal poderia ter explicação, e os três juntos não têm. A assinatura vale para o PowerShell, e não para a ordem que ele recebeu.',
    },
    {
      title: 'Todas as máquinas às nove',
      prompt: '**9h00, 212 máquinas.** `inventa.exe` → `powershell.exe -File C:\\Program Files\\Inventa\\coleta.ps1`. Script com assinatura válida e o mesmo hash dos últimos 90 dias. Conexão única com `10.20.0.15:443`.',
      options: [
        'Rotina: pai, script, hash, horário e destino batem com o que a empresa conhece do agente.',
        'Ataque: o mesmo comando em 212 máquinas ao mesmo tempo indica um programa que se espalha.',
        'Falta dado: todo uso de PowerShell precisa ser confirmado com o dono de cada uma das máquinas.',
      ],
      correctIndex: 0,
      explanation: 'Cinco fatos independentes confirmam a rotina. Repetição em massa também aparece em ataques, e por isso o hash e o destino importam. Se um deles mudasse, a resposta mudaria.',
    },
    {
      title: 'O agente mudou de hábito',
      prompt: '**15h40, est-fin-07.** `inventa.exe` → `powershell.exe -File C:\\Program Files\\Inventa\\coleta.ps1`. O hash do script é novo, e a assinatura não foi registrada. Só esta máquina. Sem conexão de rede até agora.',
      options: [
        'Rotina: o caminho e o processo pai são os do agente de inventário que a empresa conhece bem.',
        'Ataque: um script alterado prova que o invasor controla o servidor central de inventário.',
        'Falta dado: comparar o script com o original e perguntar por uma mudança, com prazo curto.',
      ],
      correctIndex: 2,
      explanation: 'Horário, hash e alcance fugiram do padrão. Pode ser um teste do suporte ou uma troca feita por um invasor. Obter o script e perguntar à equipe do agente resolve em minutos. Nada ainda prova o controle do servidor.',
    },
    {
      title: 'A biblioteca na pasta pública',
      prompt: '**11h03, est-rh-02.** `rundll32.exe C:\\Users\\Public\\a.dll,Start` abre a memória de `lsass.exe`. O pai é um `powershell.exe` iniciado por um anexo dois minutos antes. A usuária tem administrador local.',
      options: [
        'Ataque: isolar a estação e tratar como expostas as credenciais que passaram por ela.',
        'Falta dado: aguardar um segundo acesso ao LSASS, para descartar um falso positivo.',
        'Rotina: o `rundll32.exe` é do Windows, e vários programas da casa carregam bibliotecas por ele.',
      ],
      correctIndex: 0,
      explanation: 'Uma biblioteca em pasta pública, chamada a partir de um anexo, lendo o LSASS: não há uso legítimo com essa história. Além de isolar, é preciso saber quem entrou nessa estação, porque essas credenciais podem ter sido levadas.',
    },
    {
      title: 'O antivírus e o LSASS',
      prompt: '**8h15, 190 máquinas.** `C:\\Program Files\\Escudo\\escudo.exe`, assinado pelo fabricante, abre `lsass.exe` com acesso limitado, só para consulta. Acontece toda manhã há um ano, sempre com a mesma versão do arquivo.',
      options: [
        'Ataque: nenhum programa deve abrir o LSASS, e o antivírus pode ter sido adulterado.',
        'Rotina: programa conhecido, assinado, com histórico longo e um pedido de acesso limitado.',
        'Falta dado: falta saber a conta de cada usuário que estava conectado em cada máquina.',
      ],
      correctIndex: 1,
      explanation: 'Produtos de segurança consultam o LSASS. O que separa os casos é quem pede, qual acesso pede e desde quando. Um pedido de leitura completa da memória, pelo mesmo programa, já mereceria uma pergunta ao fabricante.',
    },
    {
      title: 'O acesso sem dono',
      prompt: '**13h27, srv-app-03.** O sensor registrou que o processo 4820 abriu `lsass.exe` para leitura. O evento de criação do processo 4820 não foi gravado: não há nome, pai nem comando. Nenhum outro alerta.',
      options: [
        'Ataque: um processo sem nome no registro é prova de que o invasor escondeu o programa.',
        'Rotina: sem outros alertas, um único acesso ao LSASS não justifica ocupar a equipe agora.',
        'Falta dado: identificar já o processo 4820 no servidor e descobrir por que o evento faltou.',
      ],
      correctIndex: 2,
      explanation: 'O fato é grave, e a causa é desconhecida. O sensor pode ter começado depois do processo ou perdido o evento. A coleta é urgente: se o processo ainda existe, nome, hash e pai estão a um comando de distância.',
    },
    {
      title: 'Backup de madrugada',
      prompt: '**2h05, srv-arq-01.** A conta `svc-copia` lê 48 mil arquivos em 30 minutos e envia 60 GB para `10.20.0.40`, o servidor de cópias. Volume parecido com o das últimas 30 noites.',
      options: [
        'Rotina: conta, horário, destino e volume são os do backup de sempre.',
        'Falta dado: abrir uma amostra dos arquivos para conferir se há informações sensíveis neles.',
        'Ataque: leitura em massa seguida de envio é o padrão de roubo de dados antes de um resgate.',
      ],
      correctIndex: 0,
      explanation: 'O padrão se parece com roubo de dados, e o contexto explica cada parte. Guarde esses números: um envio de 60 GB para outro destino, pela mesma conta, seria um alerta sério.',
    },
    {
      title: 'A mesma conta, outro destino',
      prompt: '**14h22, srv-arq-01.** A conta `svc-copia` abre uma sessão interativa, executa um compactador a partir de `C:\\ProgramData\\tmp\\` e envia 9 GB para `198.51.100.23:443`, fora da empresa.',
      options: [
        'Rotina: a conta é a do backup, e o volume é bem menor do que o de uma noite comum.',
        'Ataque: cortar a saída, isolar o servidor e bloquear a conta, preservando as evidências.',
        'Falta dado: esperar as 2h e ver se o backup desta noite roda com o volume de sempre.',
      ],
      correctIndex: 1,
      explanation: 'Uma conta de serviço não abre sessão no meio da tarde nem envia dados para a internet. O volume menor não tranquiliza: são 9 GB que já saíram. Esperar a noite dá doze horas ao invasor.',
    },
    {
      title: 'Um driver antigo',
      prompt: '**22h48, srv-web-02.** Um administrador local grava `C:\\Windows\\Temp\\drv64.sys`, driver assinado em 2016 por um fabricante de placas, e cria um serviço para carregá-lo. Às 22h50, o sensor do EDR para de responder.',
      options: [
        'Falta dado: abrir um chamado com o fabricante do EDR e aguardar o sensor voltar sozinho.',
        'Rotina: o driver tem assinatura válida, e sensores param de responder em manutenções.',
        'Ataque: isolar o servidor por outro meio e procurar o driver no resto do parque.',
      ],
      correctIndex: 2,
      explanation: 'É o padrão do driver vulnerável usado para derrubar a defesa, e costuma vir pouco antes do ransomware. O isolamento pelo EDR não funciona mais nesse servidor: use a rede, no switch ou no firewall.',
    },
    {
      title: 'Silêncio no notebook',
      prompt: '**Sexta, 18h10, note-dir-01.** O sensor do notebook de uma diretora parou de enviar dados. O último evento é o encerramento normal do Windows. O sistema da portaria mostra a saída dela às 18h15.',
      options: [
        'Rotina: o aparelho foi desligado de forma normal; conferir se volta a falar na segunda.',
        'Ataque: um sensor de diretoria em silêncio deve ser tratado como sensor derrubado.',
        'Falta dado: ligar para a diretora no fim de semana e pedir que ela ligue o notebook.',
      ],
      correctIndex: 0,
      explanation: 'O último evento explica o silêncio, e a portaria confirma. Compare com o caso do driver, em que o servidor seguia ligado. A conferência na segunda fecha a hipótese sem incomodar ninguém.',
    },
    {
      title: 'Comandos de reconhecimento',
      prompt: '**16h05, srv-app-03.** Em 40 segundos: `whoami /all`, `net group "Domain Admins" /domain`, `nltest /dclist`. A conta é de um técnico da TI. A sessão veio de `est-com-04`, a estação do evento das 10h12.',
      options: [
        'Rotina: são comandos do Windows, executados por alguém que trabalha na administração da rede.',
        'Ataque: a origem é a estação comprometida; bloquear a conta e isolar também este servidor.',
        'Falta dado: perguntar ao técnico por mensagem se foi ele e aguardar a resposta até amanhã.',
      ],
      correctIndex: 1,
      explanation: 'Vindos de `adm-01`, os comandos poderiam ser trabalho. Vindos de uma estação comercial já comprometida, mostram o invasor mapeando o domínio com uma conta roubada. A conta não prova quem está no teclado.',
    },
    {
      title: 'O navegador e o arquivo novo',
      prompt: '**12h31, est-mkt-05.** `chrome.exe` baixa `conversor-pdf.exe`, sem assinatura. O usuário o executa. O programa lê a pasta de perfil do navegador. O sensor deste setor não coleta conexões de rede.',
      options: [
        'Rotina: conversores de PDF são comuns no marketing, e o usuário baixou por vontade própria.',
        'Falta dado: ativar a coleta de rede e observar o programa por uma semana antes de agir.',
        'Ataque provável: isolar, encerrar as sessões do usuário e anotar a lacuna na coleta de rede.',
      ],
      correctIndex: 2,
      explanation: 'Um conversor não precisa ler senhas e cookies do navegador: é o comportamento de um infostealer. Falta saber para onde os dados foram, mas a decisão não depende disso. Uma semana de espera seria uma semana de sessão aberta.',
    },
  ],
};

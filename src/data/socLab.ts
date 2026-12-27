import { BrowserLab } from '../types/course';

export const intrusionHuntLab: BrowserLab = {
  id: 'lab-14a',
  label: '14A',
  title: 'Sexta-feira, 03:41: a invasão da Transportadora Aroeira',
  minutes: 60,
  goal: 'Você é a pessoa de plantão na Transportadora Aroeira, uma empresa fictícia. Um alerta chegou às 03:41 (UTC) de 11 de dezembro de 2026. Em cada etapa, leia os eventos, escolha a interpretação que eles sustentam ou a próxima consulta e siga a pista. Cuidado com três coisas: o fuso, o que os registros **não** mostram e a pressa de acusar alguém. Todos os horários estão em UTC, salvo quando o texto avisar. No final, você recebe a linha do tempo montada.',
  passCount: 10,
  document: 'Investigação — Transportadora Aroeira (exemplo fictício, horários em UTC)',
  items: [
    {
      title: 'O alerta das 03:41',
      prompt: '**Regra:** cópias de sombra apagadas. **Máquina:** SRV-ARQ, servidor de arquivos. **11/12 03:41:07** `vssadmin.exe delete shadows /all /quiet`. **Programa pai:** `cmd.exe`. **Conta:** AROEIRA\\adm.backup. **Contexto:** o programa de backup usa essa conta, mas roda às 22:00 e nunca usa `/all`. O que os dados sustentam?',
      options: [
        'Rotina do backup com horário trocado: a conta é a certa, e o comando é parecido com o habitual.',
        'Ação fora do padrão da conta adm.backup, típica da preparação de um ransomware. Prioridade máxima.',
        'Ransomware confirmado: os arquivos do SRV-ARQ já foram cifrados, e o servidor precisa ser reinstalado.',
      ],
      correctIndex: 1,
      explanation: 'Conta certa com comportamento errado é um sinal forte. Apagar todas as cópias dificulta a recuperação e costuma vir antes da cifragem. Mas nenhum evento mostra arquivos cifrados: afirmar isso agora seria inventar.',
    },
    {
      title: 'A primeira consulta',
      prompt: 'Você tem poucos minutos até decidir sobre a contenção. Qual consulta ajuda mais neste momento?',
      options: [
        'Sessão que executou o comando no SRV-ARQ: quando abriu, de qual origem e o que mais ela rodou.',
        'Todos os eventos de todas as máquinas nas últimas 24 horas, em ordem de horário, para não perder nada.',
        'Reputação do arquivo `vssadmin.exe` em um serviço externo, para saber se ele é um programa malicioso.',
      ],
      correctIndex: 0,
      explanation: 'A sessão liga o comando a uma origem e mostra se há algo em andamento. Ler tudo consome a noite. O `vssadmin.exe` é um programa legítimo do Windows, e a reputação dele não diz nada sobre quem o usou.',
    },
    {
      title: 'De onde veio a sessão',
      prompt: '**SRV-ARQ, logon 4624:** 10/12 02:06:03, conta adm.backup, **tipo 10**, origem 10.30.4.14. **Inventário:** 10.30.4.14 é a EST-14, notebook de Dora, do setor de contratos. **Histórico de 90 dias:** adm.backup só aparece com tipo 5 (serviço), nunca com tipo 10.',
      options: [
        '10/12 02:06: Dora usou a conta de backup para entrar no SRV-ARQ pela Área de Trabalho Remota.',
        '10/12 02:06: o serviço de backup abriu sessão no SRV-ARQ, com o notebook EST-14 como intermediário.',
        '10/12 02:06: sessão remota da conta adm.backup no SRV-ARQ, a partir da EST-14, inédita em 90 dias.',
      ],
      correctIndex: 2,
      explanation: 'O tipo 10 é uma sessão de Área de Trabalho Remota, e um serviço não abre tela. O registro prova a conta e a máquina de origem. Ele não prova que Dora estava ao teclado, e escrever isso pode acusar uma vítima.',
    },
    {
      title: 'Conter agora',
      prompt: 'São 03:49. A sessão da adm.backup ainda está aberta no SRV-ARQ. O plano de resposta autoriza o plantão a isolar máquinas e a bloquear contas. O que fazer?',
      options: [
        '03:49: isolar SRV-ARQ e EST-14 pela rede, sem desligar, bloquear adm.backup e acionar a coordenação.',
        '03:49: desligar o SRV-ARQ da tomada, para impedir a cifragem, e deixar a EST-14 para o horário comercial.',
        '03:49: não agir ainda, para o invasor não perceber, e observar a sessão até entender todo o caminho dele.',
      ],
      correctIndex: 0,
      explanation: 'Há dano em andamento, e a observação custaria caro. O isolamento pela rede interrompe o acesso e preserva a memória, que o corte de energia apagaria. A EST-14 é a origem: deixá-la livre mantém a porta aberta.',
    },
    {
      title: 'O começo na EST-14',
      prompt: 'Com o avanço contido, você quer saber como a EST-14 foi tomada. A sessão no servidor começou em 10/12 às 02:06. Qual consulta vem agora?',
      options: [
        'Processos da EST-14 a partir de 10/12 às 02:06, porque foi nesse momento que o ataque começou.',
        'Processos da EST-14 em 11/12, perto das 03:41, para comparar com o horário exato do alerta.',
        'Processos da EST-14 **antes** de 10/12 às 02:06, com destaque para pares raros de pai e filho.',
      ],
      correctIndex: 2,
      explanation: 'A máquina já estava sob controle quando originou a sessão. A entrada, portanto, é anterior. Procurar só do evento conhecido para a frente é um erro comum, que deixa a causa de fora.',
    },
    {
      title: 'A entrada',
      prompt: '**EST-14, processos de 09/12:** 13:20:11 `excel.exe` abre `C:\\Users\\dora\\Downloads\\frete_dez.xlsm`. 13:20:38 `excel.exe` inicia `wscript.exe`. 13:21:02 `wscript.exe` inicia `schtasks.exe /create /tn "Ajuste de Hora" /sc onlogon /tr "C:\\ProgramData\\hora\\ajuste.exe"`. **E-mail:** 13:12, mensagem externa para dora com `frete_dez.xlsm`.',
      options: [
        '09/12 13:21: Dora instalou por conta própria um programa para acertar o relógio do notebook dela.',
        '09/12 13:20: planilha recebida por e-mail iniciou um script, que criou uma tarefa para se manter ativo.',
        '09/12 13:12: o servidor de e-mail foi invadido e usado para distribuir a planilha a toda a empresa.',
      ],
      correctIndex: 1,
      explanation: 'A sequência é clara: e-mail, planilha, script e tarefa agendada em pasta gravável. O nome "Ajuste de Hora" é um disfarce. Receber um e-mail externo não indica invasão do servidor de correio.',
    },
    {
      title: 'A conversa com o lado de fora',
      prompt: '**Zeek, EST-14:** desde 09/12 13:22, 459 conexões TLS para `cdn-painel.example` (203.0.113.77). Mediana do intervalo: 301 s, entre 241 e 360 s. Cerca de 2 KB enviados em cada uma. **Empresa inteira, 90 dias antes:** nenhuma visita a esse destino.',
      options: [
        'Desde 09/12 13:22: comunicação periódica da EST-14 com destino inédito, compatível com comando e controle.',
        'Desde 09/12 13:22: navegação de Dora em um portal que atualiza a página sozinho a cada cinco minutos.',
        'Desde 09/12 13:22: vazamento contínuo de contratos da EST-14 para o endereço 203.0.113.77.',
      ],
      correctIndex: 0,
      explanation: 'O ritmo com variação, o destino nunca visto e o início um minuto depois da tarefa se reforçam. O volume total fica perto de 1 MB, pouco para um vazamento de contratos. E ninguém navega dia e noite com esse intervalo.',
    },
    {
      title: 'Quem mais fala com esse destino?',
      prompt: '**Consulta por `cdn-painel.example` em todas as máquinas:** EST-14, desde 09/12 13:22. **EST-22**, desde 10/12 03:02. **EST-22, 10/12 02:58:** logon tipo 3 da conta adm.backup, vindo do SRV-ARQ; em seguida, tarefa "Ajuste de Hora" criada. Nenhum e-mail suspeito para o usuário da EST-22.',
      options: [
        '10/12 02:58: a EST-22 também abriu a planilha, o que indica uma campanha de phishing mais ampla.',
        '10/12 02:58: a EST-22 foi a primeira máquina invadida, e a EST-14 recebeu o programa a partir dela.',
        '10/12 02:58: o invasor passou do SRV-ARQ para a EST-22 com a adm.backup. Isolar também a EST-22.',
      ],
      correctIndex: 2,
      explanation: 'Sem e-mail e com logon vindo do servidor, trata-se de movimentação interna. Os horários mostram a EST-14 antes. Sem essa consulta, você limparia duas máquinas, e o invasor voltaria pela terceira.',
    },
    {
      title: 'Como a senha foi obtida',
      prompt: '**SRV-ARQ, auditoria de arquivos:** 10/12 01:48:20, conta dora, a partir da EST-14, leu `\\\\SRV-ARQ\\TI\\antigos\\copia_noturna.cmd`. O arquivo contém a senha da adm.backup em texto claro. Dora não havia acessado essa pasta nos 90 dias anteriores. A sessão com adm.backup começou 18 minutos depois.',
      options: [
        '10/12 01:48: hipótese provável, a senha da adm.backup foi lida em um script guardado na pasta da TI.',
        '10/12 01:48: confirmado, Dora entregou ao invasor a senha da adm.backup que estava na pasta da TI.',
        '10/12 01:48: hipótese provável, a senha da adm.backup foi descoberta por tentativa e erro no servidor.',
      ],
      correctIndex: 0,
      explanation: 'A leitura e o uso, com 18 minutos entre eles, apoiam a hipótese, mas nenhum registro mostra a senha sendo copiada. Por isso, "provável". A conta de Dora estava sob controle do invasor, e não há sinal de tentativas repetidas.',
    },
    {
      title: 'O que saiu',
      prompt: '**SRV-ARQ, processos:** 11/12 01:02 a 01:14, um compactador grava `C:\\ProgramData\\hora\\c.7z` a partir de `D:\\Contratos`; tamanho final de 3,8 GB. **Firewall, em horário de Brasília (UTC-3):** 10/12 das 22:15 às 22:52, SRV-ARQ para 198.51.100.24, 3,9 GB enviados por TLS.',
      options: [
        '10/12 22:15 UTC: envio de 3,9 GB antes de o arquivo existir, portanto sem relação com a compactação.',
        '11/12 01:15 UTC: envio de 3,9 GB logo após a compactação de `D:\\Contratos`. Vazamento muito provável.',
        '11/12 01:15 UTC: envio confirmado de todos os contratos, com a lista de clientes afetados já conhecida.',
      ],
      correctIndex: 1,
      explanation: 'Às 22:15 em Brasília são 01:15 em UTC, um minuto depois do fim da compactação. O tamanho também combina. O conteúdo viajou cifrado, então "muito provável" é honesto. A lista de afetados ainda precisa ser levantada.',
    },
    {
      title: 'Uma lacuna',
      prompt: '**SRV-ARQ:** 11/12 03:38:50, evento 1102, registro de segurança apagado pela conta adm.backup. O SIEM recebeu normalmente os eventos do SRV-ARQ até 03:12 e voltou a receber às 03:38:50. Nesse intervalo, costumam chegar cerca de 400 eventos. Como escrever isso na linha do tempo?',
      options: [
        '03:12 a 03:38: nenhuma atividade do invasor no SRV-ARQ, já que o SIEM não recebeu nenhum evento.',
        '03:12 a 03:38: falha de rede sem relação com o ataque; o intervalo pode ser omitido do relatório.',
        '03:12 a 03:38: sem registros do SRV-ARQ, com sinais de ocultação. Buscar outras fontes do período.',
      ],
      correctIndex: 2,
      explanation: 'A ausência de registros não prova ausência de ação, ainda mais seguida da limpeza do log. Declare a lacuna e procure no firewall, no Zeek e nas outras máquinas. Omiti-la tiraria a credibilidade do resto.',
    },
    {
      title: 'A história em ordem',
      prompt: 'A coordenação pede um resumo em uma frase, com a ordem correta dos fatos já apurados.',
      options: [
        'E-mail e planilha, controle da EST-14, leitura do script, SRV-ARQ, EST-22, compactação, envio, cópias apagadas.',
        'E-mail e planilha, controle da EST-14, SRV-ARQ, leitura do script, compactação, envio, EST-22, cópias apagadas.',
        'Acesso ao SRV-ARQ, leitura do script, e-mail e planilha, controle da EST-14, EST-22, envio, cópias apagadas.',
      ],
      correctIndex: 0,
      explanation: '09/12 13:12 e 13:20, 13:22, depois 10/12 01:48, 02:06 e 02:58, e 11/12 01:02, 01:15 e 03:41. A leitura do script veio antes do acesso ao servidor com a adm.backup, e a EST-22 foi tomada um dia antes do envio.',
    },
    {
      title: 'O que dizer à direção',
      prompt: 'Às 06:00, a direção quer saber: "Acabou? Vazou alguma coisa?". Qual resposta os dados sustentam?',
      options: [
        'O ataque foi bloqueado antes de causar danos. Nenhum arquivo foi cifrado, e a operação segue normal.',
        'Três máquinas isoladas e uma conta bloqueada. Vazamento de contratos muito provável. A busca por outros acessos continua.',
        'A responsável foi identificada, os contratos vazaram por completo e não resta nenhum outro acesso do invasor.',
      ],
      correctIndex: 1,
      explanation: 'A resposta diz o que foi feito, o que é provável e o que falta. "Sem danos" ignora 3,9 GB enviados. A terceira acusa uma vítima e garante algo que ninguém verificou. Com dados pessoais envolvidos, o jurídico precisa entrar agora.',
    },
  ],
};

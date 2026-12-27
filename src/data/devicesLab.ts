import { BrowserLab } from '../types/course';

export const otZonesLab: BrowserLab = {
  id: 'lab-23b',
  label: '23B',
  title: 'Zonas e conduítes da Estação Nascente',
  minutes: 60,
  goal: 'A Estação Nascente, fictícia, trata a água de 80 mil pessoas, dia e noite. Ela tem supervisão, controladores de bombas e de dosagem, um sistema de segurança para o gás cloro, três poços ligados por modem celular e um escritório na mesma rede. Você assessora a engenheira de operação, Lia. Em cada item, escolha a decisão que protege as pessoas primeiro e mantém a água correndo. No final, você recebe o plano montado.',
  passCount: 10,
  document: 'Plano de segmentação — Estação Nascente (exemplo fictício)',
  items: [
    {
      title: '1. A primeira reunião',
      prompt: 'Lia tem uma hora por semana para o projeto. **Pergunta:** o que você pede no primeiro encontro?',
      options: [
        'A lista de endereços da planta, para preparar uma varredura completa no fim de semana.',
        'Os piores resultados físicos possíveis e as barreiras que existem hoje para cada um.',
        'A autorização para instalar o antivírus do escritório nas estações de supervisão.',
      ],
      correctIndex: 1,
      explanation: 'Dose errada de produto, vazamento de cloro e falta de água definem o que proteger primeiro. A varredura pode derrubar controladores, e um antivírus sem teste do fabricante pode travar a supervisão.',
    },
    {
      title: '2. Os três poços',
      prompt: '**Achado:** os controladores dos poços têm endereço público, por modem celular, com a senha de fábrica. A operação lê o nível e liga as bombas por ali. **Pergunta:** o que fazer nesta semana?',
      options: [
        'Tirar os endereços públicos, exigir VPN e trocar as senhas, um poço por vez.',
        'Trocar as três senhas hoje e deixar a mudança de rede para o orçamento do próximo ano.',
        'Desligar os três modems agora e voltar a ligá-los quando o projeto inteiro estiver pronto.',
        'Mudar a porta de acesso dos controladores para um número alto, que ninguém costuma testar.',
      ],
      correctIndex: 0,
      explanation: 'É o mesmo cenário dos ataques de 2026 a serviços de água. Um poço por vez, com alguém no local, mantém a água. Só a senha deixa o equipamento exposto a falhas, desligar tudo tira a visão da operação, e porta alta é achada por varredura.',
    },
    {
      title: '3. O gás cloro',
      prompt: '**Desenho atual:** o controlador que fecha o cloro em caso de vazamento está no mesmo switch da supervisão, "para aparecer na tela". **Pergunta:** qual desenho você propõe?',
      options: [
        'Manter como está e criar um alerta para qualquer conexão nova com esse controlador.',
        'Manter no mesmo switch, em outra VLAN, com roteamento livre entre as duas redes.',
        'Rede própria para o sistema de segurança, que envia o estado à supervisão em um só sentido.',
      ],
      correctIndex: 2,
      explanation: 'A barreira que protege vidas não pode aceitar comandos da rede que ela vigia. A tela continua mostrando o estado. O alerta chega depois do comando, e VLAN com roteamento livre não separa.',
    },
    {
      title: '4. O painel do diretor',
      prompt: '**Pedido:** o diretor quer ver vazão e qualidade da água no computador dele. Hoje, a planilha consulta o servidor de supervisão direto. **Pergunta:** qual conduíte você desenha?',
      options: [
        'Do escritório para a supervisão, só na porta do banco, com uma conta de leitura.',
        'Da supervisão para uma cópia na DMZ; o escritório lê a cópia e não passa dali.',
        'Do escritório para os controladores, só com a função de leitura do protocolo.',
      ],
      correctIndex: 1,
      explanation: 'O dado sai, e ninguém entra. Um computador do escritório infectado alcança, no máximo, a cópia. A conta de leitura ainda deixa um caminho até o servidor que comanda a planta.',
    },
    {
      title: '5. Inventário',
      prompt: '**Situação:** ninguém sabe quantos equipamentos há. O switch da supervisão permite espelhar portas. Dois controladores são de 2003. **Pergunta:** qual método usar?',
      options: [
        'Escutar pela porta espelhada por um mês e visitar tudo com um operador.',
        'Varrer a rede em horário de baixa vazão, com a velocidade da ferramenta no mínimo.',
        'Pedir ao fabricante a lista do que foi vendido e adotá-la como inventário oficial.',
        'Escutar pela porta espelhada por um dia e considerar inexistente o que não aparecer.',
      ],
      correctIndex: 0,
      explanation: 'A escuta não envia pacotes, e a visita acha o que está calado, como o modem na gaveta. Mesmo lenta, a varredura fala com controladores frágeis. A lista de venda não mostra trocas, e um dia não cobre a rotina.',
    },
    {
      title: '6. O fornecedor da dosagem',
      prompt: '**Achado:** um programa de acesso remoto fica aberto na estação de engenharia, com uma senha que todos os técnicos do fornecedor conhecem. **Pergunta:** qual é a mudança certa?',
      options: [
        'Trocar a senha e pedir ao fornecedor que a compartilhe só com os técnicos em atividade.',
        'Proibir o acesso remoto e exigir visita presencial, mesmo em falha durante a madrugada.',
        'Portal na DMZ, conta por técnico com MFA, abertura por Lia com prazo e sessão gravada.',
      ],
      correctIndex: 2,
      explanation: 'A operação decide quando abre, sabe quem entrou e pode cortar. Senha compartilhada não identifica ninguém. A proibição total atrasa o socorro em uma falha de dosagem, que também é um risco para as pessoas.',
    },
    {
      title: '7. Quem pode escrever',
      prompt: '**Tráfego de um mês:** o servidor de supervisão lê e escreve nos controladores. O historiador só lê. O notebook de Lia escreve durante a manutenção. **Pergunta:** qual regra vai para o firewall que entende o protocolo?',
      options: [
        'Leitura e escrita para toda a zona de supervisão, para não interferir na operação diária.',
        'Escrita só do servidor de supervisão; leitura do historiador; manutenção aberta por janela.',
        'Leitura para todos e escrita para ninguém, com os comandos feitos sempre no painel local.',
      ],
      correctIndex: 1,
      explanation: 'A regra segue a função de cada um. Liberar a zona inteira permitiria que o historiador, se invadido, mudasse a dosagem. Barrar toda escrita impediria a operação de responder da sala de controle.',
    },
    {
      title: '8. O fluxo que ninguém viu',
      prompt: '**Situação:** as regras rodaram 30 dias em modo de registro, sem surpresas. Você quer ativar o bloqueio na segunda-feira. Lia diz: "em março, trocamos para o reservatório 2". **Pergunta:** o que fazer?',
      options: [
        'Ativar na segunda e corrigir em março, se a troca de reservatório falhar de verdade.',
        'Desistir do bloqueio e manter só o registro, já que a rotina muda durante o ano.',
        'Esperar até março para ativar qualquer bloqueio, inclusive o do escritório.',
        'Simular a troca com a operação, incluir os fluxos dela e ativar com plano de volta.',
      ],
      correctIndex: 3,
      explanation: 'O fluxo raro pode ser justamente o que importa. Simular agora evita descobrir a falta com a cidade esperando água. Desistir ou esperar meses mantém aberto o caminho do escritório até a planta.',
    },
    {
      title: '9. A correção de outubro',
      prompt: '**Situação:** saiu uma correção para o controlador de dosagem. A próxima parada é em outubro, daqui a cinco meses. A falha exige acesso pela rede à página web do equipamento, que ninguém usa. **Pergunta:** o que fazer agora?',
      options: [
        'Desligar a página, barrar o caminho até ela e testar a correção em um reserva.',
        'Instalar a correção nesta noite, sem teste, porque a falha recebeu nota crítica.',
        'Registrar a falha na planilha e tratar o assunto na semana da parada de outubro.',
      ],
      correctIndex: 0,
      explanation: 'Sem a página e sem o caminho, a falha perde a utilidade até a parada. Atualizar sem teste arrisca a dosagem da água. Só registrar deixa cinco meses de exposição que custaria pouco evitar.',
    },
    {
      title: '10. O alerta das 2h40',
      prompt: '**Alerta:** o historiador enviou um comando de escrita ao controlador de dosagem. O valor na tela parece normal. **Pergunta:** qual é a primeira ação do plantão de segurança?',
      options: [
        'Desligar o servidor de supervisão, que pode estar mostrando valores alterados.',
        'Ligar para a sala de controle e pedir a conferência da dosagem com medição local.',
        'Copiar a memória do historiador antes de avisar, para não perder nenhuma evidência.',
      ],
      correctIndex: 1,
      explanation: 'A tela pode mentir, e a amostra de água, não. A operação confirma e passa ao manual, se preciso. Depois, isola-se o historiador e guardam-se as evidências. Desligar a supervisão deixaria a sala cega.',
    },
    {
      title: '11. Cópias de segurança',
      prompt: '**Situação:** a lógica dos controladores está salva na estação de engenharia e em uma pasta do servidor de supervisão. **Pergunta:** o que falta para confiar nela?',
      options: [
        'Uma terceira cópia na estação de engenharia, em uma pasta com senha própria.',
        'Uma cópia automática por hora para o servidor de arquivos do escritório.',
        'Uma cópia fora da rede, conferida após cada mudança e já restaurada em um reserva.',
        'Um contrato em que o fornecedor da dosagem declara guardar a versão mais recente.',
      ],
      correctIndex: 2,
      explanation: 'As cópias atuais caem junto com a rede. A de fora sobrevive, e o teste prova que ela serve. O escritório é o lugar mais exposto, e a declaração do fornecedor não garante a versão que está em uso.',
    },
    {
      title: '12. O plano de isolamento',
      prompt: '**Cenário:** o escritório sofre um ataque de extorsão. A planta ainda funciona. **Pergunta:** o que precisa estar decidido **antes** desse dia?',
      options: [
        'Quem corta a ligação, como corta, o que para e por quanto tempo se opera.',
        'O valor máximo que a diretoria aceitaria pagar para recuperar os computadores do escritório.',
        'A lista dos computadores do escritório que devem ser recuperados antes dos outros.',
      ],
      correctIndex: 0,
      explanation: 'O corte precisa de dono, de método testado e de consequências conhecidas, como laudos e pedidos de produto que passam pelo escritório. As outras decisões interessam à empresa, mas não mantêm a água segura.',
    },
  ],
};

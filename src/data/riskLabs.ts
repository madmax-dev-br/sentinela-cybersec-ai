import { BrowserLab } from '../types/course';

export const trustBoundaryLab: BrowserLab = {
  id: 'lab-b5a',
  label: 'B5A',
  title: 'As fronteiras da Loja Caju',
  minutes: 45,
  goal: 'A Loja Caju é fictícia. O site e o serviço de pedidos rodam na nuvem, no mesmo grupo de servidores, cuidados pela mesma equipe. O banco fica em uma conta separada, com outra senha. O pagamento é da empresa PagRio, e a entrega, da transportadora Vento. O suporte e o marketing trabalham no escritório. Desenhe esse sistema no papel antes de começar. Depois, para cada fluxo, decida se ele cruza uma fronteira de confiança e que controle a travessia pede.',
  passCount: 10,
  items: [
    {
      title: 'Cliente → site: preço no carrinho',
      prompt: 'O navegador envia o pedido com o código do produto, a quantidade e o preço que aparece na tela.',
      options: [
        'Não é fronteira: o preço foi calculado pela página da própria loja.',
        'É fronteira: o servidor ignora o preço recebido e consulta o seu.',
        'É fronteira: basta o TLS, que impede a troca do preço no caminho.',
      ],
      correctIndex: 1,
      explanation: 'O navegador pertence ao cliente, que pode alterar qualquer valor antes de enviar. O TLS protege contra terceiros no caminho, e aqui quem mente é a própria ponta.',
    },
    {
      title: 'Site → serviço de pedidos',
      prompt: 'O site chama o serviço de pedidos. Os dois têm a mesma equipe, o mesmo grupo de servidores, as mesmas permissões e nenhum código de terceiros.',
      options: [
        'Não é fronteira hoje: anote a premissa e reveja se algo nela mudar.',
        'É fronteira: todo par de serviços distintos precisa de um firewall.',
        'É fronteira: o pedido contém dados pessoais, e isso cria a divisão.',
      ],
      correctIndex: 0,
      explanation: 'Dono, privilégio e confiança são iguais. O dado sensível pede cuidado, mas não cria fronteira sozinho. A premissa anotada é o que permite rever a decisão quando um plugin externo entrar no site.',
    },
    {
      title: 'Serviço de pedidos → banco',
      prompt: 'O serviço grava pedidos no banco, usando a conta de administrador do banco "para não dar erro".',
      options: [
        'Não é fronteira: aplicação e banco formam um sistema só, da mesma loja.',
        'É fronteira: trocar a senha do administrador a cada trinta dias resolve o problema.',
        'É fronteira: usar uma conta que só lê e grava as tabelas de pedidos.',
      ],
      correctIndex: 2,
      explanation: 'O privilégio muda de um lado para o outro, e o banco está em outra conta. Se o serviço for invadido, a conta limitada segura o estrago. A troca de senha mantém o poder excessivo.',
    },
    {
      title: 'PagRio → loja: "pagamento aprovado"',
      prompt: 'A PagRio avisa a loja por uma chamada a um endereço público. Ao receber o aviso, a loja libera o envio do produto.',
      options: [
        'É fronteira: conferir a assinatura do aviso e o valor antes de liberar.',
        'É fronteira: manter o endereço em segredo, conhecido só pela PagRio e pela loja.',
        'Não é fronteira: a PagRio é contratada e responde por contrato.',
      ],
      correctIndex: 0,
      explanation: 'Outra empresa administra o lado de lá, e o endereço é público. Sem assinatura, qualquer pessoa aprova o próprio pagamento. Endereços vazam, e o contrato não verifica mensagens.',
    },
    {
      title: 'Loja → Vento: dados de entrega',
      prompt: 'A loja envia à transportadora o cadastro completo do cliente: nome, endereço, CPF, e-mail e histórico de compras.',
      options: [
        'Não é fronteira: os dados saem da loja, e só o que entra oferece perigo.',
        'É fronteira: enviar tudo cifrado, para que a Vento guarde com segurança.',
        'É fronteira: enviar só nome, endereço e contato necessários à entrega.',
      ],
      correctIndex: 2,
      explanation: 'A saída também cruza fronteira: o dado passa a depender da segurança de outra empresa. O melhor controle é não enviar o que ela não precisa. A cifra no caminho não limita o que ela recebe.',
    },
    {
      title: 'Cliente → site: foto na avaliação',
      prompt: 'O cliente envia uma foto do produto. O site guarda o arquivo com o nome original, na mesma pasta das páginas.',
      options: [
        'Não é fronteira: o cliente já fez login, então o arquivo é confiável.',
        'É fronteira: gerar outro nome, conferir o tipo e guardar fora do site.',
        'É fronteira: aceitar apenas arquivos cujo nome termine em .jpg ou .png.',
      ],
      correctIndex: 1,
      explanation: 'Login diz quem enviou, e não o que foi enviado. O final do nome é escolhido pelo cliente. Guardar em um local que não executa nada reduz o dano mesmo que a verificação falhe.',
    },
    {
      title: 'Painel do suporte → dados de clientes',
      prompt: 'Os atendentes usam um painel interno que permite consultar qualquer cliente, sem registro de quem consultou.',
      options: [
        'Não é fronteira: os atendentes são funcionários e assinaram um termo de sigilo.',
        'É fronteira: deixar o painel acessível só pela rede do escritório.',
        'É fronteira: limitar ao cliente em atendimento e registrar a consulta.',
      ],
      correctIndex: 2,
      explanation: 'O atendente ganha, pelo painel, um poder que não tem fora dele. A rede do escritório não separa o uso certo do abuso, e uma conta roubada estaria lá dentro.',
    },
    {
      title: 'Marketing → site: script de anúncios',
      prompt: 'O marketing quer incluir em todas as páginas, inclusive na de pagamento, um script hospedado por uma agência.',
      options: [
        'É fronteira: retirar o script da página de pagamento e limitar as demais.',
        'Não é fronteira: o script roda no navegador, e não no servidor da loja.',
        'É fronteira: pedir à agência um certificado válido no servidor dela.',
      ],
      correctIndex: 0,
      explanation: 'O script age dentro da página e pode ler o que o cliente digita. Quem controla a agência controla a página. O certificado prova de onde veio o script, e não o que ele faz.',
    },
    {
      title: 'Pedidos → cópia do mesmo serviço',
      prompt: 'O serviço de pedidos roda em duas cópias idênticas, em dois prédios do mesmo provedor, com a mesma conta. Elas trocam entre si a lista de tarefas, por um canal já cifrado e autenticado.',
      options: [
        'É fronteira: prédios diferentes sempre indicam confiança diferente.',
        'Não é fronteira: mesmo dono, mesmo código e mesmo privilégio.',
        'É fronteira: cada cópia deve validar a outra como se fosse um cliente anônimo.',
      ],
      correctIndex: 1,
      explanation: 'Distância não muda confiança. O caminho entre os prédios precisa de proteção, e já tem. Gastar esforço aqui tira tempo dos fluxos em que alguém pode mentir.',
    },
    {
      title: 'Banco → planilha do financeiro',
      prompt: 'Toda noite, uma tarefa exporta os pedidos do dia para uma planilha e a envia por e-mail a seis pessoas.',
      options: [
        'É fronteira: pôr uma senha na planilha e enviá-la no mesmo e-mail.',
        'Não é fronteira: os dados saem e chegam dentro da mesma empresa.',
        'É fronteira: trocar o e-mail por um relatório com acesso por grupo.',
      ],
      correctIndex: 2,
      explanation: 'O dado sai de um banco com controle e vira cópias em caixas postais, celulares e encaminhamentos. A senha enviada junto não protege. Um relatório com acesso por grupo permite retirar o acesso depois.',
    },
    {
      title: 'Biblioteca externa → código do site',
      prompt: 'O processo de publicação baixa, a cada execução, a versão mais nova de cinquenta bibliotecas e a coloca em produção.',
      options: [
        'É fronteira: fixar versões com seus hashes e revisar cada atualização.',
        'Não é fronteira: as bibliotecas são públicas, e qualquer um pode lê-las.',
        'É fronteira: baixar as bibliotecas somente por conexões com TLS.',
      ],
      correctIndex: 0,
      explanation: 'Código de outras pessoas passa a rodar com o poder do site. Fixar a versão decide quando algo novo entra. O TLS garante a origem do arquivo, mas não a honestidade de quem o publicou.',
    },
    {
      title: 'Desenvolvedor → servidor de produção',
      prompt: 'Oito desenvolvedores entram nos servidores de produção com uma mesma chave SSH, guardada em uma pasta compartilhada.',
      options: [
        'Não é fronteira: os desenvolvedores criaram o sistema e já conhecem tudo.',
        'É fronteira: acesso individual, com MFA, por tempo curto e registrado.',
        'É fronteira: mudar a porta do SSH e trocar a chave uma vez por ano.',
      ],
      correctIndex: 1,
      explanation: 'Do notebook para a produção, o privilégio cresce muito. Com uma chave só, não há como saber quem fez o quê, nem retirar o acesso de uma pessoa. Trocar a porta apenas reduz ruído.',
    },
  ],
};

export const paymentThreatModelLab: BrowserLab = {
  id: 'lab-b5b',
  label: 'B5B',
  title: 'Cinco prioridades para o PagaJá',
  minutes: 60,
  goal: 'O PagaJá é um aplicativo de pagamentos fictício, com Pix, 80 mil clientes e uma equipe de seis pessoas. Ele tem um app, uma API, um banco de dados, um painel de suporte e a ligação com um parceiro que liquida os Pix. A direção aceita perder até R$ 300 mil por ano com fraudes e falhas. Há três meses até o lançamento da nova versão. Monte o modelo de ameaças e defenda cinco prioridades. No final, você recebe o documento pronto para adaptar.',
  passCount: 9,
  document: 'Modelo de ameaças — PagaJá (exemplo fictício)',
  items: [
    {
      title: 'Escopo',
      prompt: 'O que este modelo vai cobrir? Há uma tarde para a primeira sessão.',
      options: [
        'O PagaJá inteiro: app, API, banco, rede do escritório, contratos e os computadores de toda a equipe.',
        'O caminho de um Pix: app, API, banco, painel de suporte e parceiro. O site institucional fica fora.',
        'A API de pagamentos. App, suporte e parceiro serão tratados quando houver algum incidente.',
      ],
      correctIndex: 1,
      explanation: 'O escopo segue o dinheiro de ponta a ponta e diz o que ficou fora. Tudo de uma vez não cabe em uma tarde, e olhar só a API esconde as fronteiras em que a fraude acontece.',
    },
    {
      title: 'O que protegemos',
      prompt: 'Qual descrição dos ativos ajuda a priorizar?',
      options: [
        'O saldo dos clientes, o poder de iniciar um Pix, os dados pessoais e o registro que prova cada operação.',
        'Os servidores, o banco de dados, o código-fonte, os notebooks e as licenças de software contratadas.',
        'A imagem da marca PagaJá, que resume todas as perdas possíveis em um incidente de segurança grave.',
      ],
      correctIndex: 0,
      explanation: 'A lista mostra o que o atacante quer e o que a empresa precisa provar depois. Um inventário de máquinas não diz onde está o valor, e "imagem" é consequência das outras perdas.',
    },
    {
      title: 'Fronteiras de confiança',
      prompt: 'Quais travessias merecem mais atenção?',
      options: [
        'Entre a API e a segunda cópia da API, que ficam em prédios diferentes do mesmo provedor de nuvem contratado.',
        'Somente entre a internet e a API, já que app, suporte e parceiro são partes conhecidas e autorizadas.',
        'Do celular para a API, do parceiro para a API e do painel de suporte para os dados e limites do cliente.',
      ],
      correctIndex: 2,
      explanation: 'Nas três, quem envia pode mentir ou ter sido comprometido, e o privilégio muda. As cópias da API têm o mesmo dono e o mesmo poder. Parte conhecida também pode ser invadida.',
    },
    {
      title: 'Premissa a registrar',
      prompt: 'Qual premissa muda mais o desenho das defesas?',
      options: [
        'Um Pix se completa em segundos, e a devolução depende de ainda haver saldo. A defesa vem antes do envio.',
        'Todo Pix fraudulento pode ser desfeito pelo banco. A defesa pode se concentrar no atendimento posterior.',
        'O celular do cliente é seguro, porque o app só pode ser instalado a partir das lojas oficiais de aplicativos.',
      ],
      correctIndex: 0,
      explanation: 'O mecanismo de devolução do Pix ajuda, mas só alcança o que restou nas contas envolvidas. E o celular pode estar infectado ou na mão de outra pessoa. Premissas falsas derrubam o modelo inteiro.',
    },
    {
      title: 'Prioridade 1: tomada de conta',
      prompt: 'Um golpista convence a vítima a informar a senha e o código por SMS, entra em outro celular e esvazia a conta. Hoje, um aparelho novo tem acesso completo na hora. O que fazer?',
      options: [
        'Exigir senhas de dezesseis caracteres, trocadas a cada trinta dias, com aviso mensal sobre golpes por telefone.',
        'Enviar um segundo código por SMS sempre que o valor passar do limite diário definido pelo cliente.',
        'Vincular a conta ao aparelho com uma chave. Aparelho novo começa com limite baixo e espera.',
      ],
      correctIndex: 2,
      explanation: 'A vítima entrega senha e códigos, sejam longos ou repetidos. A chave no aparelho não pode ser ditada por telefone, e o limite inicial reduz a perda quando a troca for fraudulenta.',
    },
    {
      title: 'Prioridade 2: conta alheia pela API',
      prompt: 'A API recebe `conta_origem` no pedido de Pix e confere apenas se a sessão é válida. O que fazer?',
      options: [
        'Usar no app identificadores longos e aleatórios, para que ninguém descubra o número de outra conta.',
        'Verificar no servidor, a cada operação, se a conta é do dono da sessão. Testar com duas contas.',
        'Esconder o campo no app e recusar pedidos que não tragam o cabeçalho de identificação do aplicativo oficial.',
      ],
      correctIndex: 1,
      explanation: 'A falha é de autorização, e o servidor é o único lugar para corrigi-la. Identificadores vazam em telas e comprovantes. Cabeçalhos e campos escondidos são copiados por quem observa o tráfego.',
    },
    {
      title: 'Prioridade 3: aviso falso de recebimento',
      prompt: 'O parceiro avisa a API que um Pix chegou, e o saldo é creditado. O endereço é público, e o mesmo aviso pode chegar duas vezes. O que fazer?',
      options: [
        'Conferir a assinatura do aviso e creditar cada identificador de transação uma única vez. Conciliar todo dia.',
        'Aceitar avisos só dos endereços IP do parceiro e creditar o saldo toda vez que um aviso chegar de lá.',
        'Pedir ao parceiro, por contrato, que nunca envie avisos repetidos nem revele o endereço usado pela API.',
      ],
      correctIndex: 0,
      explanation: 'São duas ameaças: origem falsa e repetição. A assinatura cuida da primeira, o identificador único cuida da segunda, e a conciliação revela o que escapou. O filtro de IP ainda creditaria em dobro.',
    },
    {
      title: 'Prioridade 4: abuso do painel de suporte',
      prompt: 'Qualquer um dos doze atendentes consegue aumentar o limite de um cliente e trocar o telefone dele, sem aprovação. O que fazer?',
      options: [
        'Renovar o termo de responsabilidade dos atendentes e gravar as ligações, para apurar os casos denunciados.',
        'Retirar do suporte toda consulta e alteração, passando os pedidos dos clientes aos desenvolvedores.',
        'Exigir uma segunda pessoa nas duas ações, avisar o cliente no app e registrar quem aprovou.',
      ],
      correctIndex: 2,
      explanation: 'O atendente pode ser enganado, subornado ou ter a conta roubada. A dupla aprovação atrapalha os três casos. O termo só age depois, e levar o poder aos desenvolvedores muda o problema de lugar.',
    },
    {
      title: 'Prioridade 5: fraude que ninguém vê',
      prompt: 'Hoje, a equipe descobre uma fraude quando o cliente reclama, em média dois dias depois. O que fazer?',
      options: [
        'Guardar todos os logs por cinco anos em um armazenamento barato, para consulta quando houver uma reclamação.',
        'Alertar sobre aparelho novo seguido de Pix alto a destino inédito, segurar o envio e ter alguém de plantão.',
        'Contratar uma ferramenta que cubra a matriz ATT&CK inteira e apresentar a porcentagem de cobertura à direção.',
      ],
      correctIndex: 1,
      explanation: 'O alerta segue o caminho do golpe mais caro e age antes de o dinheiro sair. Log guardado sem ninguém olhando não encurta os dois dias, e a porcentagem de cobertura não diz se esta fraude seria vista.',
    },
    {
      title: 'O que fica para depois',
      prompt: 'Uma sexta ameaça ficou fora da lista: um ataque que tira o app do ar por algumas horas. Como registrar?',
      options: [
        'Risco aceito pela diretora de operações até junho: a perda estimada cabe no limite. Rever antes, se crescer.',
        'Risco removido do documento, para que a direção não questione por que ele não foi tratado nesta versão.',
        'Risco pendente, sem prazo nem responsável, a ser tratado assim que a equipe de desenvolvimento tiver tempo.',
      ],
      correctIndex: 0,
      explanation: 'Aceitar exige nome, motivo e data. Esconder a escolha tira da direção uma decisão que é dela. "Quando houver tempo" é aceitar sem que ninguém tenha assinado.',
    },
    {
      title: 'Como saberemos se funcionou',
      prompt: 'Qual verificação fecha o modelo?',
      options: [
        'Uma reunião de encerramento em que cada responsável confirma, por escrito, que concluiu a sua parte do plano.',
        'Uma varredura automática da API na véspera do lançamento, com o relatório anexado a este documento.',
        'Um teste para cada prioridade, repetido a cada versão, e a revisão do desenho quando surgir um fluxo novo.',
      ],
      correctIndex: 2,
      explanation: 'O teste prova que a defesa age, e a revisão mantém o modelo vivo. A confirmação por escrito registra opinião. A varredura não entende regras como "esta conta é desta pessoa?".',
    },
  ],
};

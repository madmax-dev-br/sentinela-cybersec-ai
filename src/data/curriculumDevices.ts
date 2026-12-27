import { CourseModule, Lesson } from '../types/course';
import { devicesLessonsPart2 } from './curriculumDevicesPart2';

const lessons: Lesson[] = [
  {
    id: 'l-30-01',
    title: 'Android e iOS: A Caixa de Areia e Suas Portas',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como o celular separa os aplicativos, onde cada um guarda segredos, de onde os programas chegam e o que fazer quando o risco é uma pessoa próxima.',
    objectives: [
      'Explicar o que a caixa de areia impede e o que uma permissão devolve',
      'Escolher onde guardar uma chave, um token e um arquivo comum',
      'Orientar com segurança alguém que suspeita de vigilância no próprio celular',
    ],
    sections: [
      {
        heading: 'Uma imagem que ninguém abriu',
        body: [
          'Setembro de 2023. O Citizen Lab, da Universidade de Toronto, examina o iPhone de um funcionário de uma organização civil de Washington. O sistema está na versão mais nova. Mesmo assim, alguém usava ali uma falha para instalar o **Pegasus**, um programa espião vendido a governos.',
          'A pessoa não clicou em nada. O ataque chegava pelo iMessage, em anexos com imagens preparadas.',
          'A Apple corrigiu duas falhas em 7 de setembro. O **Modo de Isolamento**, que corta recursos do aparelho, já bloqueava esse ataque.',
        ],
      },
      {
        heading: 'Cada aplicativo na própria caixa',
        body: [
          'Em um computador comum, um programa costuma enxergar todos os arquivos da pessoa que o abriu. No celular, não. Cada aplicativo roda em uma **caixa de areia**: tem a própria pasta, o próprio processo e nenhum acesso direto ao vizinho.',
          'No Android, o sistema dá a cada aplicativo um usuário Linux diferente, e o núcleo do sistema faz a separação. O SELinux acrescenta regras que nem o aplicativo nem o usuário mudam. No iOS, quase tudo roda como um usuário sem privilégio, a partição do sistema é só de leitura, e o que cada aplicativo pode pedir está em **direitos assinados** junto com o programa.',
          'A consequência prática: um jogo malicioso não lê o banco de dados do aplicativo do banco. Para isso, ele precisa de uma falha no sistema, como no caso da abertura, ou da **sua ajuda**. O segundo caminho é muito mais barato, e é o que os golpes usam.',
        ],
      },
      {
        heading: 'Permissão é um buraco com o seu nome',
        body: [
          'A permissão abre uma passagem na caixa. As de baixo risco são dadas na instalação. As sensíveis, como câmera, contatos e localização, precisam de um pedido na hora do uso. Poucas mudam o jogo inteiro, e são essas que você deve procurar primeiro.',
        ],
        table: {
          headers: ['Acesso', 'Uso legítimo', 'O que um golpe faz com ele'],
          rows: [
            ['Acessibilidade (Android)', 'Leitor de tela para pessoas cegas', 'Lê a tela e toca nos botões por você, inclusive no aplicativo do banco'],
            ['Leitura de notificações', 'Relógio inteligente', 'Copia códigos de confirmação'],
            ['Sobrepor outros aplicativos', 'Bolha de conversa', 'Desenha um login falso por cima do verdadeiro'],
            ['Administração do aparelho ou perfil de gestão', 'Celular da empresa', 'Impede a remoção e altera configurações'],
            ['Localização o tempo todo', 'Entregas e emergência', 'Monta a rotina da pessoa'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'A pergunta que resolve a maioria dos casos',
          text: 'Pergunte **qual função visível precisa deste acesso**. Um leitor de PDF que pede acessibilidade não tem resposta. No Android 17, o modo de Proteção Avançada retira a acessibilidade de todo aplicativo que não se declara ferramenta de acessibilidade.',
        },
      },
      {
        heading: 'Onde guardar cada coisa',
        body: [
          'A caixa protege contra os vizinhos. Ela não protege contra um aparelho destravado na mão de outra pessoa, uma cópia de segurança mal configurada ou uma falha do sistema. Por isso, o lugar importa.',
        ],
        bullets: [
          '**Pasta privada do aplicativo**: serve para dados comuns. Os dois sistemas cifram o armazenamento, e a chave depende do código de bloqueio. Aparelho sem código perde boa parte dessa proteção.',
          '**Área compartilhada**: fotos e documentos que outros aplicativos podem ler. Nada sigiloso deve passar por aqui, nem por um instante.',
          '**Cofre do sistema**: Android Keystore e Keychain. Guarda chaves e segredos pequenos, com regras de uso.',
          '**Memória do processo**: para o que só precisa existir agora. Uma senha digitada não precisa ser gravada em lugar algum.',
          '**Registro de depuração, área de transferência e captura de tela**: não são armazenamento, mas acabam guardando segredos. São os vazamentos mais comuns.',
        ],
      },
      {
        heading: 'O cofre que usa a chave sem entregá-la',
        body: [
          'No **Android Keystore**, o aplicativo pede uma operação, como "assine isto", e recebe o resultado. A chave não entra no processo dele. Quando ela fica presa ao hardware, nem um sistema invadido consegue copiá-la para outro aparelho. Repare no limite: o invasor ainda pode **usar** a chave enquanto estiver ali.',
          'Alguns aparelhos têm o **StrongBox**, um chip separado, com processador e memória próprios. No iPhone, o papel cabe ao **Secure Enclave**, isolado do processador principal.',
          'A biometria deve destravar uma chave, e não responder "sim". Se o aplicativo só pergunta "a digital confere?" e recebe verdadeiro, quem altera o programa troca a resposta. Se a digital libera a chave que decifra o token, não há resposta para trocar. No Android, isso se faz com um objeto de criptografia ligado ao pedido de biometria.',
          'As **passkeys** usam a mesma ideia: a chave privada fica com o gerenciador de credenciais, o site guarda só a pública, e a assinatura vale para um endereço. As aulas de identidade mostram o fluxo completo.',
        ],
      },
      {
        heading: 'De onde vem o programa: as regras de 2026',
        body: [
          'A loja revisa, mas não garante. E 2026 mudou bastante o caminho de instalação, com o Brasil no primeiro grupo nas duas plataformas.',
          'No **Android**, desde 30 de setembro de 2026, sete lojas, entre elas Google Play, Galaxy Store e GetApps, exigem no Brasil, na Indonésia, em Singapura e na Tailândia que o aplicativo pertença a um **desenvolvedor verificado**. A regra deve chegar ao resto do mundo em 2027. Ainda é possível instalar programas de quem não se identificou, por cabo com o ADB ou por um fluxo avançado que obriga a reiniciar e esperar um dia. A espera existe por um motivo: o golpista ao telefone vive da pressa.',
          'No **iPhone**, um acordo com o Cade abriu espaço no Brasil para lojas alternativas, a partir do iOS 26.5, em junho de 2026. A Apple autoriza essas lojas e faz uma checagem básica em cada aplicativo, chamada notarização. Ela procura programas maliciosos conhecidos e é menos completa do que a revisão da App Store.',
        ],
        diagram: {
          title: 'um golpe por telefone encontra a espera de um dia',
          actors: ['Golpista', 'Vítima', 'Android', 'Banco'],
          steps: [
            { from: 0, to: 1, label: '"Instale o módulo de proteção"', tone: 'attack' },
            { from: 1, to: 2, label: 'Abre o arquivo recebido' },
            { from: 2, to: 1, label: 'Desenvolvedor não verificado', tone: 'defense' },
            { from: 0, to: 1, label: '"Ative o fluxo avançado agora"', tone: 'attack' },
            { from: 2, to: 1, label: 'Reinicie e volte amanhã', tone: 'defense' },
            { from: 1, to: 3, label: 'Liga no número do cartão' },
          ],
          caption: 'Reiniciar derruba a chamada e o acesso remoto. A espera dá tempo de conferir por outro canal. Verificar a identidade não prova que o programa é bom: cria alguém a quem cobrar.',
        },
      },
      {
        heading: 'Quando o risco mora perto',
        body: [
          'O Pegasus mira poucas pessoas. O **stalkerware** atinge muito mais gente: é um programa de vigilância instalado às escondidas por um parceiro, ex-parceiro ou familiar, quase sempre com o aparelho destravado na mão. Quem instala comete um abuso, e no Brasil a perseguição é crime.',
          'Se alguém pedir a sua ajuda, a ordem técnica comum pode colocar a pessoa em perigo. Apagar o programa **avisa quem vigia**, e algumas pessoas reagem com violência. Destrói também uma prova. Por isso, primeiro a segurança da pessoa, depois o aparelho.',
        ],
        bullets: [
          'Converse por **outro aparelho**, de alguém de confiança ou de um serviço público. Suponha que o celular suspeito mostra tudo.',
          'Deixe a decisão com a pessoa. Ela conhece o risco melhor do que você.',
          'Indique apoio especializado antes de mexer: o **Ligue 180** atende mulheres em situação de violência, inclusive digital, de graça, 24 horas por dia. Em perigo imediato, **190**.',
          'Registre sinais com data, em papel ou em outro aparelho. O maior sinal costuma ser o comportamento: alguém que sabe demais.',
          'Nem sempre há um programa. Conta compartilhada, localização da família e um rastreador na bolsa produzem o mesmo efeito. No iPhone, a **Verificação de Segurança** reúne esses acessos.',
        ],
        callout: {
          type: 'warning',
          title: 'Não ensine a vigiar',
          text: 'Pedidos como "quero ver as mensagens do meu marido" são pedidos para cometer o abuso. Recuse. No trabalho, o monitoramento de um celular da empresa precisa de regra escrita, aviso à pessoa e limite claro.',
        },
      },
      {
        heading: 'Modos para quem é alvo',
        body: [
          'Jornalistas, advogados, ativistas e executivos podem precisar de mais. O **Modo de Isolamento** do iPhone bloqueia a maior parte dos anexos em mensagens, tecnologias complexas na web e chamadas de desconhecidos no FaceTime. A **Proteção Avançada** do Android reúne várias travas em uma chave só, que não pode ser desligada por partes.',
          'O Android também ganhou o **registro de intrusão**, disponível a partir da versão 16 para quem usa a Proteção Avançada. Ele guarda eventos, como a instalação de programas, de um jeito que o invasor não apaga. Só registra o que acontece **depois** de ligado. Ative antes de precisar.',
          'Para todas as outras pessoas, quatro hábitos cobrem quase tudo: atualizar logo, usar um código de seis dígitos ou mais, instalar pouco e revisar as permissões de tempos em tempos.',
        ],
      },
      {
        heading: 'O celular da empresa',
        body: [
          'O gerenciamento de dispositivos permite exigir código, versão mínima e cifra, além de apagar dados à distância. Em aparelho pessoal, prefira o **perfil de trabalho**, que cria uma área separada: a empresa administra só aquele lado e não vê as fotos da família.',
          'Decida pelo acesso, e não pelo aparelho. Um celular sem atualização há um ano pode continuar com a pessoa, mas não deve abrir o sistema de clientes. As aulas de endpoint tratam da linha de base; aqui, a lista curta é versão do sistema, bloqueio de tela, origem dos aplicativos e ausência de adulteração.',
        ],
      },
    ],
    workedExample: {
      title: 'procurar segredos na pasta de um aplicativo',
      intro: 'Um teste simples de armazenamento usa **marcas**: valores únicos digitados em uma conta de teste. Depois, você copia a pasta do aplicativo de um aparelho seu e procura cada marca. O exemplo cria uma pasta fictícia com três vazamentos.',
      steps: [
        {
          text: 'Monte a pasta. Ela imita o que um aplicativo de clínica deixaria gravado.',
          code: `import base64, pathlib, sqlite3, tempfile, urllib.parse

MARCAS = {"senha": "Marca-Senha-7731", "token": "marca-token-58c2", "laudo": "marca laudo 0413"}

pasta = pathlib.Path(tempfile.mkdtemp())
for nome in ("preferencias", "banco", "cache"):
    (pasta / nome).mkdir()

acesso = base64.b64encode(b"ana:" + MARCAS["senha"].encode()).decode()
(pasta / "preferencias/login.xml").write_text(f'<string name="basic">{acesso}</string>')
(pasta / "cache/http.log").write_text("GET /laudos?texto=" + urllib.parse.quote(MARCAS["laudo"]))
banco = sqlite3.connect(pasta / "banco/app.db")
banco.execute("CREATE TABLE sessao (token TEXT)")
banco.execute("INSERT INTO sessao VALUES (?)", (MARCAS["token"],))
banco.commit()
banco.close()`,
        },
        {
          text: 'Um segredo raramente aparece como foi digitado. Gere as formas comuns. No base64, o mesmo texto muda conforme a posição, então calcule as três possíveis e corte as pontas que dependem dos vizinhos.',
          code: `def formas(texto):
    b = texto.encode()
    lista = {b, b.hex().encode(), urllib.parse.quote(texto).encode(), texto.encode("utf-16-le")}
    for desvio, corte in ((0, 0), (1, 2), (2, 3)):
        lista.add(base64.b64encode(b"\\0" * desvio + b)[corte:(len(b) + desvio) // 3 * 4])
    return lista`,
        },
        {
          text: 'Procure em todos os arquivos, sem escolher pela extensão.',
          code: `def procurar(pasta):
    for arquivo in sorted(p for p in pasta.rglob("*") if p.is_file()):
        conteudo = arquivo.read_bytes()
        for nome, valor in MARCAS.items():
            if any(f in conteudo for f in formas(valor)):
                print(f"{arquivo.relative_to(pasta)}: contém {nome}")

procurar(pasta)`,
        },
        { text: 'A saída tem três linhas: `banco/app.db: contém token`, `cache/http.log: contém laudo` e `preferencias/login.xml: contém senha`. Uma busca comum pela senha não acharia a última, porque ela está em base64, no meio de outro texto.' },
      ],
      conclusion: 'Achar o token na pasta privada não é, sozinho, uma falha grave. Pergunte quem consegue lê-lo, por quanto tempo ele vale e se ele vai para a cópia de segurança. A senha é outra história: não havia motivo para gravá-la.',
    },
    commonErrors: [
      {
        error: 'Tratar base64 ou uma chave fixa no código como proteção',
        consequence: 'Quem copia o aplicativo lê a chave e abre os dados de todos os clientes.',
        detection: 'Digite uma marca única na conta de teste e procure as formas dela na pasta do aplicativo. Depois, procure no código o nome da chave que cifra.',
      },
      {
        error: 'Usar a biometria só como resposta de sim ou não',
        consequence: 'Um programa alterado devolve "sim", e o dado protegido aparece sem digital alguma.',
        detection: 'No código, veja se o pedido de biometria leva um objeto de criptografia. Se só há uma função de sucesso que abre a tela, falta a chave.',
      },
      {
        error: 'Remover um programa espião assim que ele é achado',
        consequence: 'Quem vigia percebe e pode reagir contra a pessoa. A prova também some.',
        detection: 'Antes de tocar no aparelho, responda: a pessoa está segura hoje, tem apoio e decidiu o próximo passo? Se faltar uma resposta, pare.',
      },
    ],
    realWorldCase: {
      title: 'BLASTPASS: o ataque sem clique',
      year: '2023',
      target: 'Integrante de uma organização da sociedade civil',
      cveOrRef: 'CVE-2023-41064 e CVE-2023-41061',
      impact: 'Um iPhone com a versão mais recente do sistema podia ser tomado sem nenhuma ação da vítima. A correção saiu para iPhones, iPads, Macs e relógios.',
      attackVector: 'Anexos do Wallet com imagens maliciosas, enviados por iMessage, exploravam falhas no tratamento de imagens e de anexos. A cadeia servia para instalar o Pegasus, do NSO Group.',
      lesson: 'Todo código que abre conteúdo de estranhos é uma porta. Quem é alvo precisa reduzir o número de portas, e não só atualizar depressa.',
    },
    quickCheck: {
      question: 'Um aplicativo de lanterna, sem nenhuma falha conhecida no sistema, conseguiu mexer no aplicativo do banco. Qual é a explicação mais provável?',
      options: [
        'Ele leu a pasta privada do banco, que fica aberta a programas da mesma loja.',
        'Ele copiou a chave guardada no cofre e abriu a sessão em outro aparelho.',
        'A pessoa concedeu acessibilidade, e ele leu a tela e tocou nos botões.',
        'A caixa de areia só separa os programas que estão em segundo plano.',
      ],
      correctIndex: 2,
      explanation: 'A acessibilidade dá olhos e mãos sobre os outros aplicativos, sem romper a caixa. A pasta privada continua fechada, a chave do cofre não sai, e a separação vale o tempo todo.',
    },
    extraChecks: [
      {
        question: 'Uma mulher conta, por mensagem, que o ex-marido sabe tudo o que ela escreve no celular. Qual é o melhor primeiro passo?',
        options: [
          'Pedir que restaure o aparelho agora, para cortar o acesso dele.',
          'Combinar a conversa por outro aparelho e falar da segurança dela.',
          'Mandar um aplicativo de varredura para confirmar a suspeita antes.',
          'Orientar que troque a senha do e-mail no próprio celular suspeito.',
        ],
        correctIndex: 1,
        explanation: 'O celular pode mostrar a conversa a quem vigia. Restaurar, instalar uma varredura ou trocar senhas ali avisa o agressor e apaga provas. A pessoa decide os passos seguintes, com apoio especializado.',
      },
      {
        question: 'Um token de sessão está protegido por uma chave do Android Keystore presa ao hardware. O que um invasor com controle total do aparelho ainda consegue?',
        options: [
          'Pedir ao cofre que use a chave, enquanto mantiver o controle.',
          'Copiar a chave e decifrar o token depois, em outro aparelho.',
          'Nada, porque o hardware reconhece que o sistema foi invadido.',
          'Trocar a chave por outra e manter válido o mesmo token cifrado.',
        ],
        correctIndex: 0,
        explanation: 'O hardware impede a extração, e não o uso. Por isso, exigir a pessoa presente para cada operação importante ajuda. Outra chave não abriria o que foi cifrado com a primeira.',
      },
      {
        question: 'O que muda quando um aplicativo Android vem de um desenvolvedor verificado?',
        options: [
          'O programa foi analisado pelo Google e não contém código malicioso.',
          'O programa recebe permissões sensíveis sem perguntar ao usuário.',
          'O programa só pode ser instalado por meio da loja Google Play.',
          'Existe uma pessoa ou empresa identificada responsável por ele.',
        ],
        correctIndex: 3,
        explanation: 'A verificação trata de identidade. Ela dificulta voltar com outro nome depois de uma remoção. Não analisa o comportamento, não altera permissões e vale para várias lojas.',
      },
      {
        question: 'Uma jornalista ativou hoje o registro de intrusão do Android, porque teme ter sido invadida no mês passado. O que dizer a ela?',
        options: [
          'O registro mostrará as instalações do último ano, se o sistema for o 16.',
          'O registro só vale daqui em diante; o mês passado exige outra análise.',
          'O registro impede novas invasões, então o passado deixa de importar.',
          'O registro precisa ser desligado antes de levar o aparelho à perícia.',
        ],
        correctIndex: 1,
        explanation: 'O recurso não recupera eventos anteriores. Ele também não bloqueia: guarda evidências. Para o passado, procure um laboratório ou uma organização que examine aparelhos de pessoas em risco.',
      },
    ],
    sources: [
      { title: 'Citizen Lab: BLASTPASS', url: 'https://citizenlab.ca/2023/09/blastpass-nso-group-iphone-zero-click-zero-day-exploit-captured-in-the-wild/' },
      { title: 'Android: sistema de cofre de chaves', url: 'https://developer.android.com/privacy-and-security/keystore' },
      { title: 'Android: verificação de desenvolvedores, perguntas frequentes', url: 'https://developer.android.com/developer-verification/guides/faq' },
      { title: 'Apple: mudanças no iOS no Brasil', url: 'https://www.apple.com/newsroom/2026/06/apple-announces-changes-to-ios-in-brazil/' },
      { title: 'Ligue 180: Central de Atendimento à Mulher', url: 'https://www.gov.br/mulheres/pt-br/ligue180' },
    ],
  },
  {
    id: 'l-30-02',
    title: 'Teste de Aplicativos: O Pacote, o Aparelho e o Servidor',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Avaliar um aplicativo com o MASVS: ler o pacote, provar como ele reage a um certificado falso e separar o que é falha do que é só dificuldade a mais.',
    objectives: [
      'Planejar um teste de aplicativo com MASVS, MASWE e MASTG',
      'Ler o manifesto e a configuração de rede e apontar o que investigar',
      'Provar que o aplicativo recusa um servidor falso',
    ],
    sections: [
      {
        heading: 'A conferência que faltava',
        body: [
          'Um aplicativo vende ingressos de cinema e recebe o cartão do cliente. Outro mostra a situação de crédito. Os dois prometem conexão segura. Em 2014, a FTC, que defende o consumidor nos Estados Unidos, conta outra história.',
          'Fandango e Credit Karma tinham **desligado a conferência do certificado**. No Fandango, foram quase quatro anos. Em um Wi-Fi público, um estranho poderia se passar pelo servidor.',
          'Na Credit Karma, um usuário avisou. A empresa tratou do iOS e lançou o Android com a mesma falha.',
        ],
      },
      {
        heading: 'Três alvos com um ícone só',
        body: [
          'Quem testa um aplicativo testa três coisas. O **pacote** é o arquivo que qualquer pessoa baixa e abre. O **aparelho** é onde o programa grava, mostra e conversa com vizinhos. O **servidor** é onde ficam os dados de todos os clientes.',
          'O erro mais caro é parar nos dois primeiros. O aplicativo roda na mão de quem ataca, então tudo o que ele decide pode ser mudado. Se o preço, o limite ou a permissão são conferidos só na tela, não são conferidos. As aulas de web e APIs ensinam a testar esse lado; use-as aqui, com duas contas suas.',
          'O teste precisa de autorização escrita que cite o aplicativo, as versões, os servidores e as contas. Um programa de terceiros instalado no seu celular não vira alvo por estar no seu celular.',
        ],
      },
      {
        heading: 'MASVS, MASWE e MASTG: a escada',
        body: [
          'O projeto de segurança móvel da OWASP tem três documentos que se encaixam. O **MASVS** diz o que o aplicativo deve garantir, em oito grupos. O **MASWE** descreve a fraqueza que quebra a garantia. O **MASTG** traz o teste concreto, com demonstração. Os dois últimos amadureceram em 2026: o MASTG chegou à versão 2.0.0 em junho, e o MASWE à 1.0.0 em agosto. O MASVS está na 2.1.0.',
        ],
        table: {
          headers: ['Grupo do MASVS', 'Pergunta que ele faz', 'Primeiro teste'],
          rows: [
            ['STORAGE', 'O que fica gravado no aparelho?', 'Procurar marcas na pasta do aplicativo'],
            ['CRYPTO', 'De onde vem a chave?', 'Seguir a chave no código até a origem'],
            ['AUTH', 'Quem confere a identidade?', 'Repetir o pedido sem a tela de login'],
            ['NETWORK', 'Ele reconhece o servidor certo?', 'Apresentar um certificado inválido'],
            ['PLATFORM', 'O que outros aplicativos alcançam?', 'Listar telas e serviços exportados'],
            ['CODE', 'As partes estão atualizadas?', 'Inventariar bibliotecas e versões'],
            ['RESILIENCE', 'Quanto custa adulterar?', 'Só depois dos outros grupos'],
            ['PRIVACY', 'Coleta o mínimo e avisa?', 'Comparar o tráfego com a política'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Escolha o perfil antes de começar',
          text: 'Os perfis dizem quanto exigir. **MAS-L1** é o básico, para qualquer aplicativo. **MAS-L2** é para dados mais sensíveis. **MAS-R** trata de resistência à adulteração, e **MAS-P**, de privacidade. Uma lista de compras não precisa do que um banco precisa.',
        },
      },
      {
        heading: 'Ler o pacote sem executar nada',
        body: [
          'O pacote do Android é um arquivo ZIP. Ferramentas como `apktool` e `jadx`, ambas gratuitas, devolvem o manifesto, os recursos e uma versão legível do código. No iOS, o pacote da loja vem cifrado, e o caminho usual é pedir à equipe um pacote de teste.',
          'Comece pelo que rende mais: endereços de servidores, textos com cara de chave, bibliotecas e o manifesto. Depois siga perguntas. Onde o token é gravado? Quem chama a função que cifra? Existe um segundo endereço, de homologação, esquecido ali?',
          'Um segredo no pacote é público. Renomear, partir em pedaços ou esconder em uma biblioteca nativa só atrasa. A própria documentação do Android avisa que ferramentas de engenharia reversa recuperam segredos embutidos com facilidade. A correção é tirar o segredo dali: o servidor guarda a chave do parceiro e faz o pedido em nome do aplicativo.',
        ],
      },
      {
        heading: 'O manifesto conta as portas',
        body: [
          'O `AndroidManifest.xml` declara permissões e componentes. Um componente **exportado** pode ser aberto por qualquer outro aplicativo do aparelho. Às vezes é necessário, como na tela inicial. Às vezes, é a tela que mostra o extrato sem passar pelo login.',
        ],
        bullets: [
          '`android:exported="true"` sem uma permissão junto: pergunte o que acontece se um estranho abrir essa tela, com dados escolhidos por ele.',
          '`android:debuggable="true"`: abre o processo para inspeção. Não pode ir para a loja.',
          '`android:allowBackup`: o padrão é verdadeiro. Confira o que entra na cópia. Em alguns aparelhos com Android 12 ou mais novo, `false` bloqueia a nuvem, mas não a transferência entre aparelhos.',
          'Links que abrem o aplicativo: o endereço vem de fora. Trate cada parâmetro como entrada hostil.',
        ],
      },
      {
        heading: 'A rede: três testes, um de cada vez',
        body: [
          'A partir do Android 9, o padrão recusa tráfego sem cifra. A partir do Android 7, o aplicativo também deixa de confiar em autoridades que o usuário instalou. Os dois padrões podem ser desfeitos no arquivo de configuração de rede, e é ali que o descuido aparece.',
          'Para o teste, use um proxy sob o seu controle, em uma rede sua. O resultado esperado do primeiro passo é uma **falha de conexão**.',
        ],
        diagram: {
          title: 'o aplicativo reconhece um servidor falso?',
          actors: ['Aplicativo em teste', 'Seu proxy', 'Servidor de homologação'],
          steps: [
            { from: 0, to: 1, label: 'Quero falar com api.clinica.example' },
            { from: 1, to: 0, label: 'Certificado de autoridade desconhecida', tone: 'attack' },
            { from: 0, to: 1, label: 'Encerra a conexão', tone: 'defense' },
            { from: 1, to: 0, label: 'Certificado válido, de outro nome', tone: 'attack' },
            { from: 0, to: 1, label: 'Encerra a conexão', tone: 'defense' },
            { from: 0, to: 2, label: 'Certificado certo: conversa', tone: 'defense' },
          ],
          caption: 'Se o aplicativo enviar o pedido em qualquer um dos dois primeiros casos, pare e relate. Não é preciso capturar dados de ninguém para provar a falha.',
        },
      },
      {
        heading: 'Pinning: útil, com prazo',
        body: [
          'O **pinning** fixa no aplicativo a chave pública que o servidor deve apresentar. Assim, nem uma autoridade legítima enganada consegue se passar por ele. O MASVS pede isso para servidores sob controle do desenvolvedor, no MASVS-NETWORK-2.',
          'O custo aparece na troca da chave. Se o certificado muda e o aplicativo antigo não conhece a chave nova, todos os clientes ficam do lado de fora até atualizar. Fixe sempre uma **chave reserva**, defina prazo e treine a troca. A aula sobre certificados explica por que as renovações ficarão mais frequentes.',
          'Para testar um aplicativo com pinning, peça uma versão de teste que aceite a sua autoridade. O Android tem um lugar para isso, o `debug-overrides`, que só vale em pacotes de depuração. É muito mais seguro do que um "se for teste, aceite tudo" no meio do código. Um desvio desses, esquecido, produz a mesma falha do caso da abertura.',
        ],
      },
      {
        heading: 'Em execução: o que ele faz de verdade',
        body: [
          'A análise estática levanta hipóteses. A execução confirma. Use um aparelho só para testes, com contas fictícias, e observe quatro coisas: arquivos criados, mensagens no registro do sistema, tráfego e o que aparece na tela de aplicativos recentes.',
          'Ferramentas como o Frida permitem observar funções enquanto o programa roda. Elas também mostram por que uma checagem local cai: quem controla o aparelho muda a resposta. Por isso, "o aplicativo detecta root" é um atraso para o atacante, e nunca a barreira que protege o saldo.',
        ],
      },
      {
        heading: 'Falha, atraso ou preferência?',
        body: [
          'Relatórios de aplicativos costumam vir inchados. "Sem ofuscação", "sem detecção de root", "sem pinning": marcados como graves, eles escondem o achado que importa. O próprio MASVS diz que a falta de controles de resiliência não é, em si, uma vulnerabilidade.',
        ],
        bullets: [
          '**Falha**: alguém obtém algo que não deveria. Diga quem, em que posição e o que obtém.',
          '**Atraso**: a proteção só aumenta o esforço. Recomende conforme o risco, sem gravidade alta.',
          '**Preferência**: estilo ou versão nova de uma biblioteca sem falha conhecida. Fora do relatório principal.',
        ],
      },
    ],
    workedExample: {
      title: 'ler o manifesto e a configuração de rede',
      intro: 'O `apktool` entrega estes dois arquivos em texto. O programa aponta o que merece um teste. Ele não decide a gravidade: isso depende do que você confirmar em execução.',
      steps: [
        {
          text: 'Comece com um manifesto e uma configuração de rede fictícios, de um aplicativo de clínica.',
          code: `import xml.etree.ElementTree as ET

A = "{http://schemas.android.com/apk/res/android}"
MANIFESTO = """<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="example.clinica">
  <uses-permission android:name="android.permission.CAMERA"/>
  <uses-permission android:name="android.permission.READ_CONTACTS"/>
  <application android:allowBackup="true">
    <activity android:name=".Inicio" android:exported="true">
      <intent-filter><action android:name="android.intent.action.MAIN"/></intent-filter>
    </activity>
    <activity android:name=".Laudo" android:exported="true"/>
    <service android:name=".Envio" android:exported="true" android:permission="example.clinica.ENVIAR"/>
  </application>
</manifest>"""
REDE = """<network-security-config>
  <base-config cleartextTrafficPermitted="false"/>
  <domain-config cleartextTrafficPermitted="true"><domain>imagens.clinica.example</domain></domain-config>
  <domain-config><domain>api.clinica.example</domain>
    <trust-anchors><certificates src="system"/><certificates src="user"/></trust-anchors></domain-config>
</network-security-config>"""`,
        },
        {
          text: 'Liste os componentes que outros aplicativos alcançam. A tela inicial precisa ser exportada; as demais, só com motivo.',
          code: `def manifesto(texto):
    app = ET.fromstring(texto).find("application")
    if app.get(A + "debuggable") == "true":
        yield "pacote de depuração"
    if app.get(A + "allowBackup", "true") == "true":
        yield "cópia de segurança ligada: ver o que entra nela"
    for c in app:
        inicial = any(x.get(A + "name") == "android.intent.action.MAIN" for x in c.iter("action"))
        if c.get(A + "exported") == "true" and not inicial and not c.get(A + "permission"):
            yield f"{c.get(A + 'name')} abre para qualquer aplicativo"`,
        },
        {
          text: 'Na rede, procure as exceções. O padrão pode estar certo, e o problema, em um único domínio.',
          code: `def rede(texto):
    for bloco in ET.fromstring(texto):
        nome = bloco.findtext("domain", "todos os domínios")
        if bloco.get("cleartextTrafficPermitted") == "true":
            yield f"{nome}: aceita conexão sem cifra"
        if bloco.tag != "debug-overrides" and any(c.get("src") == "user" for c in bloco.iter("certificates")):
            yield f"{nome}: confia em autoridade instalada pelo usuário"

for achado in [*manifesto(MANIFESTO), *rede(REDE)]:
    print("-", achado)`,
        },
        { text: 'A saída tem quatro linhas: a cópia de segurança ligada, `.Laudo abre para qualquer aplicativo`, o domínio de imagens sem cifra e a API que confia em autoridades instaladas pelo usuário. O serviço `.Envio` ficou de fora porque exige uma permissão. Confira, em um teste real, se essa permissão é restrita a aplicativos da mesma empresa.' },
      ],
      conclusion: 'O achado da API é o mais urgente para testar. Alguém convencido a instalar um certificado, passo comum em golpes, teria o tráfego lido. A lista orienta onde pôr as próximas duas horas.',
    },
    commonErrors: [
      {
        error: 'Aceitar qualquer certificado "só no ambiente de teste"',
        consequence: 'A exceção vai para a loja, e qualquer rede pública consegue ler o tráfego.',
        detection: 'Aponte a versão final para um proxy com certificado inválido. Se a tela carregar, a exceção foi junto. Repita nas duas plataformas.',
      },
      {
        error: 'Confiar em uma conferência feita só no aplicativo',
        consequence: 'O atacante envia o pedido direto ao servidor e pula a tela.',
        detection: 'Repita o pedido com um cliente HTTP, com outra conta de teste e sem os campos que a tela esconde.',
      },
      {
        error: 'Dar gravidade alta à falta de ofuscação ou de detecção de root',
        consequence: 'A equipe gasta o prazo com atrasos e deixa a falha real para depois.',
        detection: 'Para cada item do relatório, complete a frase: "com isso, alguém consegue...". Se não houver final, rebaixe.',
      },
    ],
    realWorldCase: {
      title: 'Fandango e Credit Karma: a conferência desligada',
      year: '2014',
      target: 'Clientes de dois aplicativos populares',
      cveOrRef: 'Acordos com a FTC, aprovados em agosto de 2014',
      impact: 'Dados de cartão, senhas e informações de crédito trafegaram sem a conferência do servidor. As empresas assumiram um programa de segurança com avaliações independentes a cada dois anos, por 20 anos.',
      attackVector: 'Os aplicativos anulavam a validação padrão do certificado. Quem estivesse na mesma rede poderia se colocar no meio da conversa. Segundo a FTC, testes básicos teriam mostrado o problema.',
      lesson: 'Teste a recusa, e não só o funcionamento. E, ao corrigir uma plataforma, procure a mesma falha na outra.',
    },
    quickCheck: {
      question: 'Você aponta o aplicativo para o seu proxy, com um certificado de autoridade desconhecida, e a lista de consultas aparece normalmente. O que isso prova?',
      options: [
        'Que o servidor aceita conexões de redes que não conhece.',
        'Que o aplicativo não confere com quem está falando.',
        'Que falta pinning, mas a conferência padrão funciona.',
        'Que o aparelho de teste tem uma falha no sistema.',
      ],
      correctIndex: 1,
      explanation: 'Com a conferência padrão, a conexão cairia. Pinning é uma camada além dela. O servidor nem participou da decisão, que é do aplicativo.',
    },
    extraChecks: [
      {
        question: 'O pacote contém a chave de um serviço de mapas pago, em texto claro. A equipe propõe dividi-la em quatro partes no código. O que responder?',
        options: [
          'Aceitar, porque a análise automática deixará de encontrar a chave inteira.',
          'Aceitar, se as partes ficarem em uma biblioteca nativa e não em Java.',
          'Recusar: a chave deve ficar no servidor, ou ser restrita e trocável.',
          'Recusar: a chave deve ser cifrada com outra, também dentro do pacote.',
        ],
        correctIndex: 2,
        explanation: 'O programa precisa juntar as partes para usar a chave, e quem o observa vê o resultado. Uma segunda chave no pacote repete o problema. Mover o pedido para o servidor, ou limitar o que a chave faz, reduz o dano.',
      },
      {
        question: 'Uma tela `.Extrato` está exportada, sem permissão. Qual teste confirma se há falha?',
        options: [
          'Abri-la de outro aplicativo, sem login, e ver o que sai.',
          'Contar quantas telas exportadas existem no mesmo manifesto.',
          'Verificar se o nome da tela aparece no código ofuscado.',
          'Instalar o aplicativo em um aparelho com root e abri-lo.',
        ],
        correctIndex: 0,
        explanation: 'Exportar é uma possibilidade de acesso. A falha existe se a tela entrega algo sem conferir a sessão. Quantidade, ofuscação e root não respondem a isso.',
      },
      {
        question: 'O relatório de um aplicativo de receitas culinárias traz "não detecta root: gravidade crítica". Qual é o melhor tratamento?',
        options: [
          'Manter como crítica, porque o MASVS exige o controle de todos.',
          'Trocar por gravidade alta, já que root expõe todos os dados.',
          'Remover o grupo de resiliência do MASVS de qualquer teste.',
          'Rebaixar: é só um atraso, fora do perfil deste aplicativo.',
        ],
        correctIndex: 3,
        explanation: 'A falta de controles de resiliência não é vulnerabilidade por si só. Eles fazem sentido em aplicativos com muito a perder com adulteração, e nunca no lugar dos outros grupos.',
      },
      {
        question: 'A empresa fixou uma única chave no aplicativo e vai trocar o certificado do servidor, com chave nova, na sexta-feira. Qual é o risco?',
        options: [
          'O servidor recusará clientes que ainda usam a chave pública antiga.',
          'O certificado novo será emitido, mas sem a cifra que o antigo tinha.',
          'As versões já instaladas deixarão de conectar até serem atualizadas.',
          'O aplicativo passará a aceitar qualquer autoridade durante a troca.',
        ],
        correctIndex: 2,
        explanation: 'Quem recusa é o aplicativo, que só conhece a chave antiga. Uma chave reserva, publicada antes, evita a parada. O pinning não afrouxa a conferência nem altera a cifra.',
      },
    ],
    sources: [
      { title: 'OWASP MASVS', url: 'https://mas.owasp.org/MASVS/' },
      { title: 'OWASP MASTG', url: 'https://mas.owasp.org/MASTG/' },
      { title: 'Android: configuração de segurança de rede', url: 'https://developer.android.com/privacy-and-security/security-config' },
      { title: 'BankInfoSecurity: o caso Fandango e Credit Karma', url: 'https://www.bankinfosecurity.com/fandango-credit-karma-settle-ftc-a-6692' },
      { title: 'Hunton: acordos da FTC sobre os dois aplicativos', url: 'https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-settles-fandango-credit-karma-mobile-app-security-failures' },
    ],
  },
  {
    id: 'l-30-03',
    title: 'Dispositivos Conectados: O que Vem Dentro da Caixa',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Abrir o firmware de um aparelho, reconhecer o que não devia estar lá e exigir identidade própria, atualização assinada e prazo de suporte.',
    objectives: [
      'Descrever as partes de um firmware e o que procurar em cada uma',
      'Desenhar uma atualização que recusa pacotes falsos, antigos e incompletos',
      'Usar normas e leis atuais como lista de perguntas na compra',
    ],
    sections: [
      {
        heading: 'Sessenta e duas senhas',
        body: [
          'Setembro de 2016. O site do jornalista Brian Krebs recebe mais de 600 gigabits por segundo de tráfego falso. No mês seguinte, o alvo é a Dyn, que cuida do DNS de grandes sites.',
          'O tráfego vinha de câmeras, gravadores de vídeo e roteadores. O programa que os reuniu, o **Mirai**, não usava nenhuma falha sofisticada. Tentava entrar por Telnet com uma lista de **62 combinações** de usuário e senha de fábrica.',
          'No auge, foram cerca de 600 mil aparelhos. Os donos continuaram vendo a imagem da câmera, sem notar nada.',
        ],
      },
      {
        heading: 'Um computador que ninguém administra',
        body: [
          'Uma câmera é um computador pequeno, em geral com Linux. O programa dela, o **firmware**, costuma ter três partes: um carregador, que inicia o aparelho; o núcleo do sistema; e um sistema de arquivos compactado, com configurações, programas e páginas.',
          'O que muda em relação a um servidor é o abandono. Ninguém entra para ver registros. A atualização depende do fabricante, que talvez já tenha lançado outro modelo. E o aparelho fica anos ligado, na mesma rede do computador que paga as contas.',
          'Há também uma questão de escala. Uma falha em um servidor afeta uma empresa. Um segredo repetido em um firmware afeta **todas as unidades vendidas**, e basta comprar uma para descobri-lo.',
        ],
      },
      {
        heading: 'Abrir a imagem',
        body: [
          'Muitos fabricantes publicam o firmware no site. A análise começa sem tocar no aparelho: identificar as partes, extrair os arquivos e ler. Ferramentas como o `binwalk` procuram assinaturas conhecidas. Um sistema SquashFS, por exemplo, começa com os caracteres `hsqs`.',
        ],
        table: {
          headers: ['Onde olhar', 'O que procurar', 'Por que importa'],
          rows: [
            ['Contas e senhas', 'Senha fixa, conta de assistência', 'Vale para todas as unidades'],
            ['Chaves e certificados', 'Chave privada ou da nuvem embutida', 'Permite se passar por qualquer unidade'],
            ['O que inicia sozinho', 'Telnet, console, servidor de teste', 'Porta aberta que o manual não cita'],
            ['Programa de atualização', 'O que ele confere antes de gravar', 'Decide quem controla o aparelho'],
            ['Bibliotecas', 'Versões e falhas conhecidas', 'Mostra se alguém cuida do produto'],
            ['Sobras', 'Cópias, comentários, endereços internos', 'Contam a história do que foi "removido"'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Só no que é seu',
          text: 'Analise aparelhos e imagens que você tem o direito de examinar. Achou uma senha embutida? Não a teste em equipamentos de outras pessoas, nem para confirmar. Avise o fabricante e siga a divulgação responsável, vista na aula de ética.',
        },
      },
      {
        heading: 'Portas que ficaram na placa',
        body: [
          'Na montagem, os engenheiros precisam conversar com o aparelho. Usam a **UART**, um console serial de poucos fios, e a **JTAG** ou a SWD, que controlam o processador passo a passo. Muitos produtos chegam ao mercado com esses contatos ativos.',
          'O acesso físico limita o alcance: ninguém abre mil câmeras pela internet. Mas uma única unidade aberta entrega o firmware, e um segredo comum transforma esse achado em um problema de todos. A defesa vem em duas camadas. Desative ou exija autenticação nas portas de produção. E projete supondo que alguém **vai** ler a memória de uma unidade.',
        ],
      },
      {
        heading: 'Identidade própria para cada unidade',
        body: [
          'A regra mais importante cabe em uma linha: **o que se descobre em uma unidade não pode abrir outra**. Ela vale para a senha do painel, a chave da nuvem, a senha do Wi-Fi e qualquer credencial de manutenção.',
          'Na fábrica, cada aparelho recebe uma senha aleatória, impressa na etiqueta, e uma chave gerada para ele. Senha derivada do número de série ou do endereço MAC não serve: o cálculo está no firmware, e o endereço, no ar.',
          'Isso permite cortar **uma** unidade roubada sem desligar as outras. Com a chave comum, a única resposta a um vazamento é trocar a chave de todas ao mesmo tempo, e parte delas nunca mais voltará.',
        ],
      },
      {
        heading: 'Atualizar sem abrir outra porta',
        body: [
          'Sem atualização, toda falha é eterna. Com uma atualização mal feita, o próprio mecanismo instala o invasor. A aula sobre assinaturas explica a matemática. Aqui interessa a **ordem das perguntas**, feitas pelo aparelho, antes de gravar qualquer coisa.',
        ],
        diagram: {
          title: 'o que o aparelho pergunta antes de instalar',
          actors: ['Fabricante', 'Servidor de arquivos', 'Atacante', 'Aparelho'],
          steps: [
            { from: 0, to: 1, label: 'Pacote assinado, modelo e versão' },
            { from: 2, to: 1, label: 'Troca o arquivo', tone: 'attack' },
            { from: 1, to: 3, label: 'Pacote alterado', tone: 'attack' },
            { from: 3, to: 3, label: 'Assinatura inválida: descarta', tone: 'defense' },
            { from: 2, to: 3, label: 'Pacote antigo, com assinatura real', tone: 'attack' },
            { from: 3, to: 3, label: 'Versão menor que a atual: recusa', tone: 'defense' },
          ],
          caption: 'Um resumo como o SHA-256, dentro do pacote, só pega arquivo corrompido: quem troca o programa recalcula o resumo. A autoria vem da assinatura. E uma assinatura antiga continua válida, por isso a versão também precisa ser conferida.',
        },
        bullets: [
          'Assine **tudo** o que o aparelho usa para decidir, inclusive modelo e versão.',
          'Separe as chaves de produção e de teste. A de teste circula entre pessoas e não pode valer no produto vendido.',
          'Grave em um espaço reserva e só troque depois de confirmar que o novo funciona. Falta de energia no meio não pode matar o aparelho.',
          'Na dúvida, recuse e continue com a versão atual. Um termômetro que para de medir também causa dano.',
        ],
      },
      {
        heading: 'O que a lei e as normas já exigem',
        body: [
          'Há poucos anos, isso era conselho. Hoje, boa parte virou requisito. Use a lista como perguntas de compra, mesmo quando a norma não se aplica ao seu caso.',
        ],
        table: {
          headers: ['Referência', 'Situação em dezembro de 2026', 'Pergunta que ela inspira'],
          rows: [
            ['ETSI EN 303 645 (V3.1.3)', 'Norma europeia para produtos de consumo', 'A senha é única por unidade? Até quando há suporte?'],
            ['Cyber Resilience Act', 'Avisar sobre falhas exploradas é obrigatório desde 11/09/2026; o grosso vale em 11/12/2027', 'Quem me avisa de uma falha, e em quanto tempo?'],
            ['Anatel, Ato 77/2021', 'Fornecedor declara o que atende; a agência pode conferir e suspender', 'O que está na declaração deste modelo?'],
            ['Anatel, Ato 2436/2023', 'Obrigatório para roteadores e modems de assinante desde 10/03/2024', 'A senha de fábrica é diferente em cada um?'],
            ['Cyber Trust Mark (EUA)', 'Voluntário e ainda em construção: trocou de administrador em 2026', 'Há avaliação independente? Qual?'],
          ],
        },
      },
      {
        heading: 'O aparelho que já chega infectado',
        body: [
          'Trocar a senha não resolve quando o problema vem de fábrica. Em junho de 2025, o FBI alertou sobre a **BADBOX 2.0**, uma rede de milhões de aparelhos domésticos, como caixas de TV e projetores. Parte saiu da linha de montagem com o programa malicioso; parte foi infectada ao baixar aplicativos durante a configuração. Eles alugavam a conexão da casa para criminosos.',
          'Em agosto do mesmo ano, a Anatel encontrou a praga em caixas de TV clandestinas no Brasil. Os sinais são simples: promessa de canais pagos de graça, marca desconhecida, loja própria e o pedido para desligar o Play Protect. A resposta também é: não conecte. Confira a homologação antes de comprar e, se já comprou, desligue.',
        ],
      },
      {
        heading: 'Em casa e na empresa',
        body: [
          'Você nem sempre escolhe o aparelho. Pode, porém, escolher onde ele mora e o que alcança. A aula de segmentação mostra como criar a zona; para dispositivos, a regra é curta: falam com o próprio servidor e com mais ninguém.',
        ],
        bullets: [
          '**Antes**: prazo de suporte por escrito, contato para falhas, atualização automática e funcionamento sem a nuvem.',
          '**Na instalação**: senha própria, recursos sem uso desligados, UPnP desativado no roteador, rede separada.',
          '**Durante**: inventário com dono e data de fim do suporte. Alerta para destino novo.',
          '**No fim**: apagar os dados, remover da conta e retirar da rede. Um aparelho sem suporte pode continuar ligado se não alcançar nada importante, com data para sair.',
        ],
      },
    ],
    workedExample: {
      title: 'uma atualização que sobrevive à queda de energia',
      intro: 'Assinatura responde quem fez o pacote. Falta garantir que o aparelho sempre ligue. A técnica usa dois espaços: o novo programa vai para o reserva e só vira o principal depois de provar que funciona. A simulação testa três acidentes.',
      steps: [
        {
          text: 'Crie o aparelho, com dois espaços e um **contador de segurança**. O contador só sobe e impede a volta a versões com falhas conhecidas.',
          code: `class Aparelho:
    def __init__(self):
        self.espacos = {"A": ("programa 1", 7), "B": None}  # (programa, contador do pacote)
        self.ativo, self.teste, self.contador = "A", None, 7

    def gravar(self, programa, contador, queda=False):
        if contador < self.contador:
            return "recusado: contador menor que o do aparelho"
        reserva = "B" if self.ativo == "A" else "A"
        self.espacos[reserva] = None            # reserva inválido até o fim da gravação
        if queda:
            return "faltou energia durante a gravação"
        self.espacos[reserva] = (programa, contador)
        self.teste = reserva                    # vale para uma única tentativa
        return "gravado no reserva"`,
        },
        {
          text: 'Ao ligar, tente o novo uma vez. Se ele não passar no próprio teste, a próxima partida volta ao anterior.',
          code: `    def ligar(self, saudavel=lambda programa: True):
        tentativa, self.teste = self.teste, None
        if tentativa and self.espacos[tentativa] and saudavel(self.espacos[tentativa][0]):
            self.ativo = tentativa
            self.contador = self.espacos[tentativa][1]  # só sobe depois de confirmar
        return self.espacos[self.ativo][0]`,
        },
        {
          text: 'Provoque os acidentes em sequência no mesmo aparelho.',
          code: `a = Aparelho()
print(a.gravar("programa 2", 8, queda=True), "->", a.ligar())
print(a.gravar("programa 2 com defeito", 8), "->", a.ligar(lambda p: "defeito" not in p))
print(a.gravar("programa 2 corrigido", 8), "->", a.ligar())
print(a.gravar("programa 1", 7), "->", a.ligar())
print("contador:", a.contador)`,
        },
        { text: 'A saída mostra o `programa 1` funcionando depois da queda e depois do defeito. O corrigido entra. Na última tentativa, o aparelho recusa o pacote antigo e segue com o `programa 2 corrigido`, com o contador em 8.' },
      ],
      conclusion: 'O contador sobe **depois** da confirmação. Se subisse antes, um programa novo com defeito deixaria o aparelho sem volta: o anterior passaria a ser recusado. Em um produto real, a conferência da assinatura vem antes de tudo isso.',
    },
    commonErrors: [
      {
        error: 'Conferir só o resumo do arquivo, e não a assinatura',
        consequence: 'Quem altera o programa recalcula o resumo, e o aparelho instala o que o invasor quiser.',
        detection: 'Em um aparelho de teste seu, altere um byte do corpo, refaça o resumo e tente instalar. Tem que ser recusado.',
      },
      {
        error: 'Usar a mesma senha ou chave em toda a linha de produção',
        consequence: 'Uma unidade comprada na loja abre todas as outras, e trocar a chave derruba o parque inteiro.',
        detection: 'Compre duas unidades. Compare senhas, chaves e certificados. Qualquer valor igual precisa de uma explicação.',
      },
      {
        error: 'Comprar sem perguntar até quando haverá atualização',
        consequence: 'A primeira falha depois do fim do suporte fica aberta até alguém trocar o equipamento.',
        detection: 'Escolha cinco aparelhos do inventário e procure a data de fim do suporte. Se ela não existe, trate como já vencida.',
      },
    ],
    realWorldCase: {
      title: 'Mirai: senhas de fábrica contra a internet',
      year: '2016',
      target: 'Krebs on Security, OVH, Dyn e outros',
      cveOrRef: 'Estudo apresentado no USENIX Security 2017',
      impact: 'Os ataques passaram de 600 gigabits por segundo. A rede oscilou entre 200 mil e 300 mil aparelhos e chegou a 600 mil no fim de novembro de 2016.',
      attackVector: 'O programa varria a internet, testava usuários e senhas de fábrica e carregava uma cópia em cada aparelho aberto. O código foi publicado em setembro, e surgiram variantes que disputavam os mesmos equipamentos.',
      lesson: 'Um padrão ruim, repetido em escala, vale mais para o atacante do que uma falha rara. Quem define o padrão de fábrica define a segurança de milhares de casas.',
    },
    quickCheck: {
      question: 'Um fabricante diz: "nosso pacote traz um SHA-256, então ninguém consegue alterá-lo". O que falta?',
      options: [
        'Um resumo mais longo, porque o SHA-256 já pode ser invertido.',
        'Uma cópia do resumo no manual, para o cliente conferir à mão.',
        'Uma cifra no pacote, para que ninguém leia o programa novo.',
        'Uma assinatura, porque quem altera o pacote refaz o resumo.',
      ],
      correctIndex: 3,
      explanation: 'O resumo detecta acidente. Contra alguém que altera de propósito, é preciso algo que só o fabricante consiga produzir. Cifrar esconde o conteúdo, mas não prova a origem.',
    },
    extraChecks: [
      {
        question: 'Um pesquisador extrai a chave da nuvem de um sensor. Qual resposta mostra um bom projeto?',
        options: [
          '"Essa chave só identifica aquele sensor; vamos bloqueá-lo."',
          '"Isso exige abrir o aparelho, então não há risco a tratar."',
          '"Vamos trocar a chave de todos os sensores nesta madrugada."',
          '"A chave está em base64 e muda a cada versão do firmware."',
        ],
        correctIndex: 0,
        explanation: 'Com identidade própria, o dano fica em uma unidade. Abrir um aparelho é barato para quem quer a chave de todos. Trocar todas de uma vez revela que a chave era comum, e base64 não protege.',
      },
      {
        question: 'Um roteador recebe um pacote do próprio fabricante, com assinatura válida, de dois anos atrás. O que ele deve fazer?',
        options: [
          'Instalar, porque a assinatura prova que o pacote é legítimo.',
          'Instalar e avisar o usuário de que a versão é mais antiga.',
          'Recusar, porque a versão antiga traz de volta falhas velhas.',
          'Recusar, porque uma assinatura expira junto com o suporte.',
        ],
        correctIndex: 2,
        explanation: 'A assinatura diz quem fez, e não se convém instalar. Voltar a uma versão com falha pública é um ataque conhecido. Aviso não basta, já que o invasor pode ser quem envia o pacote.',
      },
      {
        question: 'O setor de compras quer câmeras 30% mais baratas, sem prazo de suporte publicado. Qual argumento pesa mais?',
        options: [
          'Câmeras baratas têm imagem pior e atrapalham investigações futuras.',
          'Sem prazo, a primeira falha grave pode obrigar a trocar todas elas.',
          'Equipamentos sem suporte são proibidos em empresas brasileiras.',
          'O fabricante mais caro garante que nunca haverá falhas graves.',
        ],
        correctIndex: 1,
        explanation: 'O preço precisa incluir a troca antecipada. Não há uma proibição geral, e nenhum fabricante promete ausência de falhas. O que se compra é a capacidade de corrigi-las.',
      },
      {
        question: 'Uma caixa de TV sem marca pede para desligar o Play Protect na primeira configuração. O que fazer?',
        options: [
          'Desligar, instalar os aplicativos e ligar a proteção de novo depois.',
          'Trocar a senha padrão da caixa e seguir com a configuração normal.',
          'Ligá-la na rede de visitantes, onde não há computadores da casa.',
          'Não conectar o aparelho e procurar um modelo homologado no lugar.',
        ],
        correctIndex: 3,
        explanation: 'O pedido é um dos sinais citados pelo FBI. Se o programa malicioso já está lá, senha e proteção religada não o removem. Na rede de visitantes, ele ainda usaria a sua conexão para crimes.',
      },
    ],
    sources: [
      { title: 'USENIX Security 2017: entendendo o Mirai', url: 'https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis' },
      { title: 'ETSI EN 303 645 V3.1.3 (PDF)', url: 'https://www.etsi.org/deliver/etsi_en/303600_303699/303645/03.01.03_60/en_303645v030103p.pdf' },
      { title: 'Comissão Europeia: obrigações de aviso do CRA', url: 'https://digital-strategy.ec.europa.eu/en/policies/cra-reporting' },
      { title: 'Anatel: Ato 77/2021', url: 'https://informacoes.anatel.gov.br/legislacao/atos-de-certificacao-de-produtos/2021/1505-ato-77' },
      { title: 'FBI: alerta sobre a BADBOX 2.0', url: 'https://www.ic3.gov/PSA/2025/PSA250605' },
    ],
    lab: {
      id: '23A',
      title: 'O termômetro das vacinas',
      minutes: 120,
      requirement: 'Docker e cerca de 250 MB em disco',
      path: 'labs/dispositivos',
      safety: 'o aparelho, o fabricante, as senhas e as chaves são fictícios, e tudo roda sem rede. Fora daqui, analise só firmware que você tem o direito de examinar e nunca teste uma senha encontrada no equipamento de outra pessoa.',
      goal: 'O FrioCerto FC-200 vigia a geladeira de vacinas de uma clínica. Primeiro, você extrai a imagem publicada pelo fabricante e anota o que não devia estar lá. Depois, troca de lado: corrige o firmware e prova que ele resiste a 12 ataques sem deixar de medir, avisar e atualizar.',
      steps: [
        {
          text: 'Baixe o repositório e suba a bancada.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/dispositivos
docker compose up --build -d --wait`,
        },
        {
          text: 'Ache o início do sistema de arquivos dentro da imagem. O número antes de `hsqs` é a posição.',
          code: `docker exec -it sentinela-dispositivos bash
grep -abo hsqs fc200-1.4.0.img`,
        },
        { text: 'Siga a parte 1 do `README.md` para recortar e extrair os arquivos. Leia todos, são poucos. Anote cada achado e o que ele permite contra **outra** unidade.' },
        { text: 'Volte ao seu computador e meça o firmware da pasta `firmware/`. O começo é 1 de 12 em segurança e 3 de 6 em funcionamento.', code: 'docker exec sentinela-dispositivos python3 /lab/verificar.py' },
        { text: 'Corrija primeiro as credenciais. O `README.md` lista o que a fábrica já grava em cada unidade. Rode o verificador depois de cada mudança.' },
        { text: 'Feche o que ninguém deveria alcançar e procure sobras. Um segredo removido de um arquivo pode continuar em outro.' },
        { text: 'Corrija a atualização em `usr/atualizar.py`. Antes de programar, escreva em uma frase cada pergunta que o aparelho precisa fazer, na ordem.' },
        { text: 'Faça uma experiência: recuse todas as atualizações e meça. O verificador não aceita um aparelho que se protege parando de receber correções.' },
        { text: 'Confirme 12 de 12 e 6 de 6. Depois encerre o ambiente.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'Uma página para o fabricante: cada achado, o que ele permitia em escala, a correção e o teste que prova que ela funciona.',
    },
  },
  ...devicesLessonsPart2,
];

export const devicesModule: CourseModule = {
  id: 'mod-30',
  number: '23',
  title: 'Eletivo: Mobile, IoT & OT',
  subtitle: 'Módulo eletivo. Avaliar um aplicativo e um firmware e entender por que a indústria põe a segurança física em primeiro lugar, com um aparelho para corrigir em Docker e uma estação de água para segmentar no navegador.',
  category: 'appsec',
  aiFocus: false,
  icon: 'Cpu',
  accentColor: 'rose',
  estimatedHours: 235 / 60,
  tags: ['Eletivo', 'MASVS', 'Android', 'iOS', 'Firmware', 'IoT', 'OT', 'IEC 62443', 'ATT&CK para ICS'],
  lessons,
};

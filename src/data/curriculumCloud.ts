import { CourseModule, Lesson } from '../types/course';
import { cloudLessonsPart2 } from './curriculumCloudPart2';

const lessons: Lesson[] = [
  {
    id: 'l-28-01',
    title: 'Responsabilidade Compartilhada: Quem Fecha Qual Porta',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que o provedor protege, o que continua sendo seu em cada tipo de serviço e como descobrir as tarefas que ninguém assumiu.',
    objectives: [
      'Dizer, para um serviço qualquer, quais tarefas de segurança são suas',
      'Comparar AWS, Azure e Google Cloud sem confundir nomes com garantias',
      'Avaliar um link de compartilhamento antes de publicá-lo',
    ],
    sections: [
      {
        heading: 'O cofre estava trancado, e a chave estava no GitHub',
        body: [
          'Junho de 2023. Pesquisadores da Wiz abrem um repositório público de IA da Microsoft. Ele ensina a baixar modelos por um link.',
          'O link abre bem mais do que os modelos: 38 terabytes, com cópias dos computadores de dois funcionários, senhas e mais de 30 mil mensagens internas. Ele também permite gravar e apagar, e vale até 2051.',
          'No painel, o armazenamento aparecia como **privado**. A plataforma fez o que foi pedido. O pedido é que estava errado, e a autora do erro foi uma equipe da própria dona da nuvem.',
        ],
      },
      {
        heading: 'Uma linha que muda de lugar',
        body: [
          'Todo provedor divide o trabalho em dois. Ele cuida da segurança **da** nuvem: prédios, energia, máquinas físicas, rede e a camada que separa os clientes. Você cuida da segurança **na** nuvem: o que coloca lá dentro e como configura.',
          'A posição da linha depende do serviço. Quanto mais pronto ele vem, menos tarefas sobram para você. Três siglas resumem os degraus.',
        ],
        table: {
          headers: ['Tarefa', 'IaaS: máquina virtual', 'PaaS: banco ou função gerenciada', 'SaaS: e-mail, CRM'],
          rows: [
            ['Prédio, hardware, virtualização', 'Provedor', 'Provedor', 'Provedor'],
            ['Atualizar o sistema operacional', '**Você**', 'Provedor', 'Provedor'],
            ['Regras de rede', '**Você**', 'Dividido', 'Provedor'],
            ['Código da aplicação', '**Você**', '**Você**', 'Provedor'],
            ['Configuração do serviço', '**Você**', '**Você**', '**Você**'],
            ['Quem tem acesso e com qual MFA', '**Você**', '**Você**', '**Você**'],
            ['Dados: o que guardar, por quanto tempo, com que cópia', '**Você**', '**Você**', '**Você**'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'As três linhas de baixo nunca mudam',
          text: 'Configuração, acesso e dados são seus em qualquer serviço. A Microsoft escreve isso na própria documentação: dados, dispositivos, contas e gestão de acesso ficam sempre com o cliente. Quando alguém disser "isso é com o provedor", olhe primeiro para essas linhas.',
        },
      },
      {
        heading: 'Três nuvens, um dicionário',
        body: [
          'Os três grandes provedores resolvem problemas parecidos com nomes diferentes. Conhecer os equivalentes evita retrabalho. Só não suponha que as regras são iguais: herança de permissões, valores padrão e exceções mudam bastante.',
        ],
        table: {
          headers: ['Conceito', 'AWS', 'Azure', 'Google Cloud'],
          rows: [
            ['Unidade que isola recursos e cobrança', 'Conta', 'Assinatura', 'Projeto'],
            ['Agrupamento', 'Unidade organizacional', 'Grupo de gerenciamento', 'Pasta'],
            ['Identidade de uma carga', 'Papel do IAM (role)', 'Identidade gerenciada', 'Conta de serviço'],
            ['Arquivos', 'S3', 'Blob Storage', 'Cloud Storage'],
            ['Limite imposto de cima', 'SCP e RCP', 'Azure Policy', 'Política da organização'],
            ['Registro de ações administrativas', 'CloudTrail', 'Log de atividades', 'Cloud Audit Logs'],
          ],
        },
      },
      {
        heading: 'O padrão melhorou, e o antigo ficou',
        body: [
          'Os provedores perceberam que muita gente erra a mesma configuração e passaram a trazer o ajuste seguro de fábrica. Isso ajuda quem começa hoje. O problema é a palavra **novo**, que aparece em quase todos os anúncios.',
        ],
        bullets: [
          '**Armazenamento público**: desde abril de 2023, todo balde novo do S3 nasce com o acesso público bloqueado. Baldes anteriores ficaram como estavam. No Azure, o acesso anônimo vem proibido na configuração padrão da conta de armazenamento.',
          '**Metadados de máquinas**: tipos de instância da AWS lançados desde meados de 2024 usam só a versão 2 do serviço. Instâncias antigas não mudam sozinhas.',
          '**MFA**: o Azure exige um segundo fator no portal desde outubro de 2024 e começou a exigir na linha de comando em outubro de 2025. A AWS exige do usuário raiz de todos os tipos de conta. O Google Cloud exige de contas pessoais desde maio de 2025 e de contas corporativas sem login único desde outubro de 2026. Para quem usa login federado, a data ainda não foi anunciada.',
          '**Chaves de conta de serviço**: organizações do Google Cloud criadas a partir de 3 de maio de 2024 já nascem com a criação dessas chaves bloqueada.',
        ],
        callout: {
          type: 'warning',
          title: 'Pergunte a idade da conta',
          text: 'Uma empresa que usa nuvem desde 2016 carrega os padrões de 2016. Ao revisar uma conta, ordene os recursos por data de criação e comece pelos mais velhos. É ali que os padrões atuais não chegaram.',
        },
      },
      {
        heading: 'Um link que vale como senha',
        body: [
          'No caso da abertura, a ferramenta era um **token SAS** do Azure: um endereço com assinatura, que dá acesso a quem o tiver. A AWS e o Google têm URLs assinadas parecidas. O recurso é útil. O perigo é o tamanho do que se assina.',
          'O tipo usado abrangia a conta inteira e era assinado com a **chave da conta**. O token é gerado no computador de quem o cria, e o Azure não guarda uma lista deles. Por isso, ninguém via no painel que aquele link existia. Hoje a Microsoft recomenda o tipo assinado com a identidade de uma pessoa, que dura no máximo sete dias.',
        ],
        diagram: {
          title: 'um link que ninguém enxerga',
          actors: ['Pesquisador', 'Conta de armazenamento', 'Repositório público', 'Visitante'],
          steps: [
            { from: 0, to: 0, label: 'Gera o link com a chave da conta' },
            { from: 0, to: 2, label: 'Publica o link no README' },
            { from: 3, to: 2, label: 'Copia o link' },
            { from: 3, to: 1, label: 'Lista a conta inteira', tone: 'attack' },
            { from: 1, to: 3, label: 'Assinatura válida: 38 TB' },
            { from: 1, to: 1, label: 'Chave trocada: link inválido', tone: 'defense' },
          ],
          caption: 'A geração acontece fora da nuvem e não deixa registro nela. O que se consegue ver é o uso, e só com os logs de acesso ligados.',
        },
      },
      {
        heading: 'Quem faz o quê, por escrito',
        body: [
          'O modelo do provedor diz o que é **seu**. Ele não diz quem, na sua empresa, faz. É nesse segundo buraco que as tarefas caem: a equipe de infraestrutura acha que é do desenvolvimento, e o desenvolvimento acha que vem pronto.',
          'Para cada serviço usado, preencha cinco colunas: dono, quem aplica correções, quem aprova acessos, quem recebe o alerta e quem testa a volta da cópia. Uma célula vazia é um risco conhecido. Uma célula com três nomes também.',
          'Se quiser um roteiro pronto, a **Cloud Controls Matrix**, da Cloud Security Alliance, lista 207 objetivos de controle em 17 áreas e ajuda a dividir os papéis entre provedor e cliente. É longa. Comece pelas áreas de identidade, dados e registros.',
        ],
      },
      {
        heading: 'O que os relatórios do provedor provam',
        body: [
          'Certificados e relatórios de auditoria do provedor cobrem o lado dele da linha. Eles ajudam a responder a um cliente ou a um auditor sobre prédios e hardware. Não dizem nada sobre o seu balde aberto.',
          'Leia o escopo antes de anexar um desses documentos a uma resposta: quais serviços e regiões foram avaliados, em qual período e quais controles ficam **a cargo do cliente**. Essa última lista costuma estar no próprio relatório e serve de tarefa de casa.',
        ],
      },
      {
        heading: 'O mapa de ameaças de 2026',
        body: [
          'A Cloud Security Alliance ouviu mais de 500 profissionais e publicou em agosto de 2026 a nova lista de principais ameaças à nuvem. A gestão falha de identidades e acessos passou para o primeiro lugar. Ataques potencializados por IA entraram em segundo, e recursos de terceiros, em terceiro. Erro de configuração, que liderava em 2024, caiu para quinto.',
          'Problemas da infraestrutura do provedor ficaram fora da lista. É uma pesquisa de opinião, e não uma contagem de incidentes, mas aponta para o seu lado da linha. Este módulo segue essa ordem: identidade na próxima aula, dados e rede em seguida, depois código, detecção e organização das contas. Containers, Kubernetes e cadeia de suprimentos ficam para o módulo 22.',
        ],
      },
    ],
    workedExample: {
      title: 'ler um link antes de publicá-lo',
      intro: 'O programa abaixo lê os parâmetros de um link no formato SAS e aponta os excessos. Os endereços e as assinaturas são inventados, e nada é acessado.',
      steps: [
        {
          text: 'Os parâmetros contam a história. `sp` traz as permissões, `se` é a validade, `srt` só existe nos links que valem para a conta e `skoid` identifica a pessoa que assinou.',
          code: `from datetime import datetime
from urllib.parse import urlsplit, parse_qs

NOMES = {"r": "ler", "l": "listar", "a": "acrescentar", "c": "criar", "w": "gravar", "d": "apagar"}

def ler_link(url, hoje):
    q = {k: v[0] for k, v in parse_qs(urlsplit(url).query).items()}
    if "sig" not in q:
        return None
    conta = "srt" in q
    return {
        "alcance": "a CONTA inteira" if conta else {"b": "um arquivo", "c": "uma pasta raiz"}.get(q.get("sr"), "?"),
        "pode": [NOMES.get(letra, letra) for letra in q["sp"]],
        "dias": (datetime.fromisoformat(q["se"].replace("Z", "+00:00")) - hoje).days,
        "assinado_por": "uma pessoa" if "skoid" in q else "chave da conta",
    }`,
        },
        {
          text: 'Compare com o que um compartilhamento público deveria ter: um arquivo, só leitura e prazo curto.',
          code: `def problemas(link):
    regras = [
        (link["alcance"] == "a CONTA inteira", "alcança a conta toda"),
        (set(link["pode"]) - {"ler"}, "permite mais do que ler"),
        (link["dias"] > 7, f"vale por {link['dias']} dias"),
        (link["assinado_por"] == "chave da conta", "assinado com a chave da conta: revogar pode exigir trocar a chave"),
    ]
    return [texto for falhou, texto in regras if falhou]`,
        },
        {
          text: 'Teste três links. O primeiro imita as características do caso real.',
          code: `hoje = datetime.fromisoformat("2026-12-27T00:00:00+00:00")
base = "https://modelos.armazenamento.example/publico/"
links = {
    "largo": base + "?ss=b&srt=sco&sp=rwdlac&se=2051-10-05T00:00:00Z&sig=FICTICIA",
    "restrito": base + "modelo.bin?sr=b&sp=r&skoid=1234&se=2026-12-28T00:00:00Z&sig=FICTICIA",
    "comum": base + "modelo.bin",
}
for nome, url in links.items():
    link = ler_link(url, hoje)
    if link is None:
        print(f"{nome}: sem assinatura; o acesso depende da configuração do balde")
        continue
    print(f"{nome}: {link['alcance']}, pode {'/'.join(link['pode'])}")
    for p in problemas(link) or ["nada a corrigir"]:
        print("   -", p)`,
        },
        { text: 'O link `largo` recebe quatro avisos, e um deles diz `vale por 9048 dias`. O `restrito` sai com `nada a corrigir`. O `comum` não tem assinatura: ali, quem decide é a configuração do armazenamento, e o programa avisa que não sabe responder.' },
      ],
      conclusion: 'O programa julga o link, e não o conteúdo. Se o arquivo certo está ao lado de cópias de computadores, o melhor conserto é outro: uma conta de armazenamento só para o que é público. Assim, mesmo um link largo demais não alcança nada privado.',
    },
    commonErrors: [
      {
        error: 'Supor que o serviço gerenciado já vem com cópia de segurança do jeito que você precisa',
        consequence: 'Um dado apagado por engano, ou por um invasor com acesso, some também do serviço. O provedor manteve o serviço no ar, que era a parte dele.',
        detection: 'Escolha um serviço gerenciado e peça para restaurar um item apagado há 40 dias. Anote se foi possível, quem fez e quanto demorou.',
      },
      {
        error: 'Confiar na etiqueta "privado" do painel',
        consequence: 'Links assinados, contas de terceiros e políticas herdadas dão acesso sem mudar a etiqueta.',
        detection: 'Procure por `sig=` e `X-Amz-Signature` nos repositórios e na documentação da empresa. Cada resultado precisa ter dono e validade.',
      },
      {
        error: 'Aplicar um padrão novo e achar que ele corrige o passado',
        consequence: 'Os recursos antigos seguem com a configuração antiga, e o relatório de novidades dá uma falsa tranquilidade.',
        detection: 'Liste os baldes e as máquinas por data de criação. Confira à mão os três mais antigos de cada tipo.',
      },
    ],
    realWorldCase: {
      title: 'Microsoft: 38 terabytes em um link de download',
      year: '2023',
      target: 'Uma conta de armazenamento da área de pesquisa em IA da Microsoft',
      impact: 'Ficaram expostas cópias de computadores de dois funcionários, com senhas, chaves e mais de 30 mil mensagens do Teams. O link também permitia gravar e apagar. Segundo a Microsoft, nenhum dado de cliente foi exposto.',
      attackVector: 'Um token SAS da conta inteira, com permissão total e validade até 2051, foi publicado em um repositório aberto. A Wiz avisou em 22 de junho, e a Microsoft invalidou o token em 24 de junho. Uma varredura anterior da própria empresa tinha achado o link e o descartado como alarme falso.',
      lesson: 'Separe o que é público em um armazenamento próprio, prefira links de um arquivo e de poucas horas, e revise com cuidado o que a varredura chama de alarme falso.',
    },
    quickCheck: {
      question: 'Uma empresa usa um banco de dados gerenciado. Um funcionário desligado há três meses ainda entra nele com a própria conta. De quem é a falha?',
      options: [
        'Do provedor, porque o banco é um serviço gerenciado por ele.',
        'Da empresa, porque a gestão de acessos é sempre do cliente.',
        'Dos dois, porque em serviços gerenciados tudo é dividido.',
        'Do funcionário, porque ele sabia que não podia mais entrar.',
      ],
      correctIndex: 1,
      explanation: 'O provedor atualiza o banco e mantém as máquinas. Quem entra, com qual permissão e até quando é decisão do cliente em IaaS, PaaS e SaaS. A conduta do ex-funcionário pode ter consequências, mas o acesso aberto é falha de processo da empresa.',
    },
    extraChecks: [
      {
        question: 'A equipe migrou uma aplicação de máquinas virtuais para funções gerenciadas. Qual tarefa deixou de ser dela?',
        options: [
          'Definir o que cada função pode acessar.',
          'Corrigir as falhas no código da aplicação.',
          'Atualizar o sistema operacional do servidor.',
          'Decidir por quanto tempo guardar os dados.',
        ],
        correctIndex: 2,
        explanation: 'Em funções gerenciadas, o provedor cuida do sistema operacional. Código, permissões e dados continuam com a equipe, e as permissões ganham importância, porque cada função tem a própria identidade.',
      },
      {
        question: 'Um auditor pergunta se os arquivos de clientes estão protegidos contra acesso público. O que responde à pergunta?',
        options: [
          'A lista dos baldes, com o bloqueio e a política de cada um.',
          'O certificado ISO 27001 do provedor, dentro da validade.',
          'O contrato, com a cláusula de confidencialidade do provedor.',
          'O anúncio de que baldes novos já nascem com o bloqueio ativo.',
        ],
        correctIndex: 0,
        explanation: 'A configuração do balde fica do seu lado da linha, e só a sua conta mostra o estado dela. O certificado e o contrato tratam do lado do provedor. O anúncio vale para baldes novos e não diz nada sobre os antigos.',
      },
      {
        question: 'Você precisa entregar um arquivo de 2 GB a um parceiro, uma única vez. Qual opção expõe menos?',
        options: [
          'Link da conta, só de leitura, com validade de um ano para evitar retrabalho.',
          'Balde público por uma tarde, com um nome longo e difícil de adivinhar.',
          'Chave da conta enviada por e-mail cifrado, para trocar depois do uso.',
          'Link de um arquivo, só de leitura, que expira no fim do mesmo dia.',
        ],
        correctIndex: 3,
        explanation: 'Um arquivo, uma ação e poucas horas: se vazar, o estrago é pequeno. O link da conta alcança o resto dos dados. Nomes longos aparecem em logs e no histórico. A chave da conta dá controle total e ainda depende de alguém lembrar de trocá-la.',
      },
      {
        question: 'Por que um token SAS da conta, vazado, é difícil de administrar?',
        options: [
          'Porque ele é criado fora da nuvem, e o Azure não mantém uma lista dos emitidos.',
          'Porque o Azure só permite cancelar esses tokens com uma ordem da justiça.',
          'Porque ele muda de valor a cada acesso, e o antigo continua funcionando.',
          'Porque ele fica gravado no arquivo baixado, e cada cópia renova o prazo.',
        ],
        correctIndex: 0,
        explanation: 'A assinatura é calculada no computador de quem cria o link. O administrador só percebe pelo uso, se os logs estiverem ligados, ou achando o link em algum lugar. Para invalidá-lo, em geral é preciso trocar a chave que o assinou, o que derruba os outros links dela.',
      },
    ],
    sources: [
      { title: 'AWS: modelo de responsabilidade compartilhada', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' },
      { title: 'Microsoft: responsabilidade compartilhada na nuvem', url: 'https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility' },
      { title: 'Wiz: 38 TB expostos por pesquisadores da Microsoft', url: 'https://www.wiz.io/blog/38-terabytes-of-private-data-accidentally-exposed-by-microsoft-ai-researchers' },
      { title: 'CSA: principais ameaças à nuvem em 2026', url: 'https://cloudsecurityalliance.org/press-releases/2026/08/13/ai-emerges-as-an-attack-enabler-and-target-in-csa-2026-top-threats-report' },
      { title: 'CSA: Cloud Controls Matrix', url: 'https://cloudsecurityalliance.org/research/cloud-controls-matrix' },
    ],
  },
  {
    id: 'l-28-02',
    title: 'Identidade na Nuvem: Papéis, Políticas e Atalhos até o Topo',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Como o provedor decide se um pedido passa, por que chaves permanentes são o pior jeito de entrar e como uma permissão modesta leva à administração.',
    objectives: [
      'Prever a decisão do IAM quando várias políticas se aplicam',
      'Trocar chaves de longa duração por credenciais temporárias e federação',
      'Achar um caminho de escalada olhando para o que uma identidade consegue alterar',
    ],
    sections: [
      {
        heading: 'Troquem todas as chaves, hoje',
        body: [
          '4 de janeiro de 2023. A CircleCI, que executa pipelines para milhares de empresas, pede a todos os clientes que troquem **todos** os segredos guardados na plataforma.',
          'Semanas antes, um programa malicioso no notebook de um engenheiro roubou uma sessão já autenticada, com segundo fator. Com ela, o invasor copiou variáveis de ambiente, tokens e chaves de clientes.',
          'Para muita gente, começou uma caça: quantas chaves há ali? O que cada uma abre? Quem não guardava chave nenhuma, e usava credenciais temporárias, teve bem menos a fazer.',
        ],
      },
      {
        heading: 'Na nuvem, tudo é um pedido',
        body: [
          'Criar um servidor, ler um arquivo, apagar um banco: tudo vira uma chamada de API com quatro partes. **Quem** pede, **que ação**, sobre **que recurso** e em **que condições**, como hora, rede de origem e uso de MFA. Uma **política** é um documento que responde a pedidos assim.',
          'Na AWS, as políticas ficam em lugares diferentes. Algumas são presas à identidade e dizem o que ela pode fazer. Outras são presas ao recurso e dizem quem pode mexer nele. Azure e Google Cloud preferem atribuir um papel a alguém em um nível da hierarquia, e o que está abaixo herda. Nos três, o ponto de partida é o mesmo: **nada é permitido até que alguém permita**.',
        ],
        table: {
          headers: ['Situação, dentro de uma conta da AWS', 'Resultado'],
          rows: [
            ['Nenhuma política fala da ação', 'Negado. É a negação implícita'],
            ['A política da identidade permite', 'Permitido'],
            ['Só a política do balde permite, citando a identidade', 'Permitido. As duas se somam'],
            ['Uma permite e outra tem `Deny`', 'Negado. O `Deny` explícito vence sempre'],
            ['A identidade permite, e o limite da organização não', 'Negado. O limite nunca concede, só restringe'],
            ['O pedido vem de outra conta', 'Os **dois** lados precisam permitir'],
          ],
        },
      },
      {
        heading: 'Usuário, papel e credencial que expira',
        body: [
          'Um **usuário** do IAM tem senha e pode ter chaves de acesso. A chave não expira: funciona até alguém apagá-la, de qualquer lugar do mundo. Um **papel** não tem senha nem chave. Alguém autorizado o assume e recebe uma credencial temporária, que vence em minutos ou horas.',
          'A recomendação da AWS é direta: pessoas entram por um provedor de identidade, com login único e MFA, e assumem papéis. Aplicações recebem papéis da própria máquina ou função em que rodam. Usuários com chave ficam para as exceções, com dono e data para acabar.',
          'O papel tem duas políticas. A de **permissão** diz o que ele faz. A de **confiança** diz quem pode vesti-lo. Muita revisão olha só a primeira. Um papel modesto com confiança aberta é uma porta, e um papel poderoso com confiança estreita pode ser aceitável.',
        ],
        callout: {
          type: 'tip',
          title: 'Comece pelas chaves',
          text: 'Liste todas as chaves de acesso, com data de criação e último uso. As que não são usadas há 90 dias podem ser desativadas primeiro e apagadas depois, como na aula 11.6. As usadas viram uma fila de migração para papéis.',
        },
      },
      {
        heading: 'Federação: confiar em quem, exatamente',
        body: [
          'Com a federação, a nuvem aceita a palavra de outro sistema. O pipeline do GitHub apresenta um token assinado, que diz qual repositório e qual branch está rodando. A nuvem confere e devolve uma credencial curta. Não há chave para guardar nem para vazar. AWS, Azure e Google Cloud aceitam esse arranjo.',
          'A segurança toda está no campo `sub`, que identifica o repositório. A aula 11.6 mostrou o risco de aceitar a organização inteira. Em 2026, surgiu uma novidade. O nome de uma organização pode ser abandonado e registrado por outra pessoa, que passaria a gerar o mesmo `sub`. Por isso, repositórios criados depois de 15 de julho de 2026 usam um formato com números fixos: `repo:empresa@123/projeto@456:ref:refs/heads/main`. Os antigos continuam no formato anterior até alguém optar pela troca.',
        ],
        diagram: {
          title: 'um pipeline sem chave guardada',
          actors: ['Pipeline', 'GitHub', 'IAM da nuvem', 'Balde do site'],
          steps: [
            { from: 0, to: 1, label: 'Pede um token para esta execução' },
            { from: 1, to: 0, label: 'Token assinado: repositório e branch' },
            { from: 0, to: 2, label: 'Quero o papel "publicador"' },
            { from: 2, to: 2, label: 'Confere emissor, destino e sub', tone: 'defense' },
            { from: 2, to: 0, label: 'Credencial válida por pouco tempo' },
            { from: 0, to: 3, label: 'Grava os arquivos do site' },
          ],
          caption: 'Se o passo 4 aceitar um padrão largo, o pipeline de um estranho recebe a mesma credencial, com a mesma facilidade.',
        },
      },
      {
        heading: 'Terceiros e o porteiro enganado',
        body: [
          'Uma empresa de auditoria pede acesso à sua conta. O caminho certo é um papel que a conta **dela** possa assumir. Falta um detalhe. Essa empresa atende centenas de clientes com o mesmo sistema. Se outro cliente informar o endereço do **seu** papel como se fosse dele, o sistema da auditoria entra na sua conta e mostra o resultado a ele.',
          'O nome disso é problema do **representante confuso**. A defesa é o **ID externo**: um código, diferente para cada cliente, que a auditoria envia ao assumir o papel e que a sua política de confiança exige. Ele não precisa ser secreto. Precisa ser único por cliente e gerado pelo fornecedor, e não escolhido por quem pede.',
        ],
      },
      {
        heading: 'Caminhos de escalada',
        body: [
          'Uma identidade não precisa ter administração para chegar até ela. Basta poder **alterar** ou **usar** algo que tenha. É a mesma ideia dos caminhos no Active Directory, da aula 11.4: olhe para as ligações, e não só para a lista de administradores.',
        ],
        table: {
          headers: ['O que a identidade pode', 'Por que isso sobe'],
          rows: [
            ['Escrever ou anexar políticas de papéis (`iam:PutRolePolicy`)', 'Ela dá a si mesma o que faltar'],
            ['Alterar a política de confiança de um papel', 'Ela se inclui entre os que podem assumi-lo'],
            ['Criar chaves para outro usuário', 'Ela passa a agir como ele'],
            ['Entregar um papel a um recurso novo (`iam:PassRole` com criação de função ou máquina)', 'O código dela roda com o papel de outro'],
            ['Trocar o código de uma função que já existe', 'Idem, sem precisar entregar papel algum'],
          ],
        },
      },
      {
        heading: 'Os dois últimos enganam mais',
        body: [
          'A permissão `iam:PassRole` parece burocracia e costuma ser liberada com `*` para um erro sumir. Ela autoriza entregar um papel a um serviço. Quem pode entregar qualquer papel e criar uma função escolhe o papel mais forte que confie naquele serviço e manda a função trabalhar para si.',
          'A troca de código é ainda mais discreta, porque o pipeline **precisa** dela para funcionar. O conserto, então, muda de lugar. Em vez de tirar a permissão do pipeline, reduza o papel da função. A regra que vale guardar: **quem controla o código tem as permissões do papel que o executa**.',
          'Existem dezenas de caminhos conhecidos. O site pathfinding.cloud, da Datadog, mantém um catálogo com exemplos para a AWS e o Google Cloud. Ferramentas abertas desenham o mapa da sua conta.',
        ],
      },
      {
        heading: 'Chegar ao mínimo sem parar a empresa',
        body: [
          'Ninguém acerta a permissão mínima de primeira. Trabalhe em ciclos, com registros de uso como guia.',
        ],
        bullets: [
          '**Comece largo em teste, e nunca em produção.** Em um ambiente separado, deixe a aplicação rodar e veja o que ela chamou.',
          '**Gere a política a partir do uso.** O IAM Access Analyzer, da AWS, propõe uma política com base nos registros. Revise: ele não sabe das tarefas que só rodam em dezembro.',
          '**Restrinja o recurso antes da ação.** `s3:GetObject` em um prefixo protege mais do que uma lista perfeita de ações sobre `*`.',
          '**Compare antes de aplicar.** O mesmo analisador tem uma verificação que diz se a versão nova permite algo que a antiga não permitia.',
          '**Teste a negativa.** Confirme que o trabalho continua e que o acesso indevido falha. Uma política só está pronta quando os dois lados foram provados.',
        ],
        callout: {
          type: 'warning',
          title: 'Cuidado com `Get*`',
          text: 'Curingas em ações de leitura parecem inofensivos. `s3:Get*` inclui a leitura da configuração do balde e também a do **conteúdo** dos arquivos. Um papel de auditoria com esse curinga lê tudo o que a empresa guarda ali.',
        },
      },
    ],
    workedExample: {
      title: 'quantos estranhos cabem em um asterisco?',
      intro: 'Vamos testar quatro políticas de confiança contra seis pipelines. Só o primeiro deveria entrar. O programa imita a comparação com curingas, sem falar com nuvem nenhuma.',
      steps: [
        {
          text: 'Cada pipeline apresenta um `sub`. Repare na organização de nome parecido e na que reaproveitou o nome com outro número.',
          code: `from fnmatch import fnmatchcase

PEDIDOS = {
    "main do site":              "repo:jatoba@90125/site@77031:ref:refs/heads/main",
    "outra branch":              "repo:jatoba@90125/site@77031:ref:refs/heads/teste",
    "pull request":              "repo:jatoba@90125/site@77031:pull_request",
    "outro repositório da casa": "repo:jatoba@90125/rascunhos@80411:ref:refs/heads/main",
    "organização parecida":      "repo:jatoba-fas@555/site@1:ref:refs/heads/main",
    "nome reaproveitado":        "repo:jatoba@99999/site@12:ref:refs/heads/main",
}`,
        },
        {
          text: 'Os padrões vão do mais largo ao mais estreito. Todos aparecem em políticas reais.',
          code: `CONFIANCA = {
    "repo:jatoba*": "começo do nome",
    "repo:jatoba@90125/*": "organização inteira",
    "repo:jatoba@90125/site@77031:*": "um repositório",
    "repo:jatoba@90125/site@77031:ref:refs/heads/main": "uma branch",
}`,
        },
        {
          text: 'Conte quem entra em cada um.',
          code: `for padrao, nome in CONFIANCA.items():
    entra = [quem for quem, sub in PEDIDOS.items() if fnmatchcase(sub, padrao)]
    print(f"{nome:20} {len(entra)} de {len(PEDIDOS)}: {', '.join(entra)}")

padrao = "repo:jatoba@90125/site@77031:ref:refs/heads/main"
assert [q for q, s in PEDIDOS.items() if fnmatchcase(s, padrao)] == ["main do site"]`,
        },
        { text: 'O resultado vai de `6 de 6` no primeiro padrão a `1 de 6` no último. O padrão que aceita um repositório inteiro ainda deixa passar `outra branch` e `pull request`: quem consegue abrir uma branch publica em produção sem revisão.' },
      ],
      conclusion: 'A AWS recusa uma confiança no GitHub sem o campo `sub`, ou com um asterisco sozinho. O padrão `repo:jatoba*` passa nessa verificação e aceita estranhos. O provedor barra o erro grosseiro. O erro largo é com você.',
    },
    commonErrors: [
      {
        error: 'Dar administração a uma aplicação "até descobrir o que ela precisa"',
        consequence: 'O provisório fica. Uma falha qualquer na aplicação passa a valer pela conta inteira.',
        detection: 'Procure políticas com `"Action": "*"` e `"Resource": "*"` presas a papéis de máquinas e funções. Veja a data de cada uma.',
      },
      {
        error: 'Revisar só as permissões do papel e pular a política de confiança',
        consequence: 'Outra conta, ou um pipeline desconhecido, veste o papel sem que a lista de permissões mostre nada estranho.',
        detection: 'Para cada papel, escreva em uma frase quem pode assumi-lo. Se a frase tiver "qualquer um que", pare e estreite.',
      },
      {
        error: 'Trocar uma chave e guardar a nova no mesmo lugar',
        consequence: 'O próximo vazamento daquele lugar leva a chave nova. O trabalho de troca se repete.',
        detection: 'Pergunte por que a chave existe. Se a resposta for um pipeline, um servidor ou outra nuvem, há uma forma de federação para isso.',
      },
    ],
    realWorldCase: {
      title: 'CircleCI: o cofre de chaves dos outros',
      year: '2023',
      target: 'A plataforma de integração contínua CircleCI e os segredos de seus clientes',
      impact: 'Variáveis de ambiente, tokens e chaves de clientes foram copiados em 22 de dezembro de 2022. A empresa pediu a troca de todos os segredos. Até o relatório, menos de cinco clientes tinham informado acesso indevido a outros sistemas.',
      attackVector: 'Um programa malicioso, não detectado pelo antivírus, roubou a sessão de um engenheiro que podia gerar tokens de produção. Os dados estavam cifrados em repouso, e o invasor extraiu as chaves de um processo em execução. Quem percebeu primeiro foi um cliente.',
      lesson: 'A primeira recomendação da CircleCI aos clientes foi usar tokens OIDC sempre que possível, para não guardar credenciais de longa duração. O que não está no cofre não sai dele.',
    },
    quickCheck: {
      question: 'A política de um papel permite `s3:*` em todos os baldes. A política do balde `folha` tem um `Deny` para todos, exceto o papel do RH. O primeiro papel tenta ler `folha`. O que acontece?',
      options: [
        'O pedido passa, porque a permissão do papel é mais ampla que a proibição.',
        'O pedido passa, porque a política da identidade é avaliada antes da do balde.',
        'O pedido é negado, porque um `Deny` explícito vence qualquer `Allow`.',
        'O pedido é negado, porque políticas de balde anulam as de identidade.',
      ],
      correctIndex: 2,
      explanation: 'A ordem de leitura e a amplitude não importam: uma proibição explícita que se aplique encerra a decisão. Também não é verdade que a política do balde anule a outra. Na mesma conta, as permissões das duas se somam, e só o `Deny` corta.',
    },
    extraChecks: [
      {
        question: 'Um pipeline precisa atualizar o código da função `relatorios`. O papel dessa função é administrador da conta. Qual correção fecha o caminho sem parar o trabalho?',
        options: [
          'Reduzir o papel da função ao que o relatório de fato usa.',
          'Tirar do pipeline a permissão de atualizar o código.',
          'Exigir MFA de quem abre o painel da função na nuvem.',
          'Trocar a chave do pipeline toda semana, sem exceção.',
        ],
        correctIndex: 0,
        explanation: 'Quem troca o código age com o papel da função. Com o papel reduzido, a troca continua possível e não leva à administração. Tirar a permissão para a entrega. MFA no painel e troca de chave não mudam o que o código novo consegue fazer.',
      },
      {
        question: 'Uma consultoria pede uma chave de acesso de administrador "por duas semanas". Qual resposta é melhor?',
        options: [
          'Criar a chave e marcar na agenda a data de apagá-la.',
          'Criar um usuário para cada consultor, com senha forte.',
          'Compartilhar a tela e executar os comandos ditados.',
          'Criar um papel com ID externo, prazo e só leitura.',
        ],
        correctIndex: 3,
        explanation: 'O papel dá credenciais temporárias, limita o que pode ser feito e registra quem o assumiu. O ID externo evita que outro cliente da consultoria chegue até você. A chave copiada não tem controle, e a agenda depende de memória.',
      },
      {
        question: 'Seu repositório foi criado em 2024, e a política de confiança usa `repo:empresa/site:ref:refs/heads/main`. O que muda com o novo formato do GitHub?',
        options: [
          'A política parou de funcionar em 15 de julho de 2026.',
          'Nada por enquanto; o formato muda se você optar pela troca.',
          'O GitHub atualizou a sua política com os novos números.',
          'O campo `sub` deixou de existir para repositórios antigos.',
        ],
        correctIndex: 1,
        explanation: 'O padrão novo vale para repositórios criados depois daquela data. Os antigos continuam iguais até a adesão, que protege contra o reaproveitamento do nome. Ao aderir, ajuste antes a política na nuvem, porque o GitHub não mexe nela.',
      },
      {
        question: 'Qual destas permissões, sozinha, mais preocupa em um papel de atendimento?',
        options: [
          '`cloudtrail:LookupEvents` em todos os recursos.',
          '`iam:ListRoles` em todos os recursos da conta.',
          '`iam:PutRolePolicy` em todos os papéis da conta.',
          '`s3:GetObject` nos arquivos do balde de registros.',
        ],
        correctIndex: 2,
        explanation: 'Escrever políticas de papéis permite que o atendimento dê a si mesmo qualquer poder. As outras são de leitura. Elas ajudam em um reconhecimento e merecem revisão, mas não transformam o papel em administrador.',
      },
    ],
    sources: [
      { title: 'AWS: lógica de avaliação de políticas', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html' },
      { title: 'AWS: boas práticas de IAM', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
      { title: 'GitHub: referência de OpenID Connect e formato do sub', url: 'https://docs.github.com/en/actions/reference/security/oidc' },
      { title: 'Datadog: catálogo de caminhos de escalada', url: 'https://pathfinding.cloud/' },
      { title: 'CircleCI: relatório do incidente de janeiro de 2023', url: 'https://circleci.com/blog/jan-4-2023-incident-report/' },
    ],
  },
  {
    id: 'l-28-03',
    title: 'Rede e Dados: Baldes, Chaves e a Porta dos Metadados',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Como um arquivo fica público, o que a cifra do provedor resolve de fato, por que exigir IMDSv2 e como sobreviver a quem tem a sua chave.',
    objectives: [
      'Explicar as camadas que decidem se um arquivo é público',
      'Escolher a proteção certa contra leitura, alteração e exclusão',
      'Fechar o serviço de metadados sem quebrar as aplicações',
    ],
    sections: [
      {
        heading: 'Cifrado pelo próprio provedor',
        body: [
          'Janeiro de 2025. A Halcyon descreve um ataque de resgate diferente. O invasor, apelidado de Codefinger, não instala nada. Ele usa chaves da AWS que vazaram e pede ao próprio S3 que regrave os arquivos com uma cifra cuja chave só ele conhece.',
          'O S3 obedece. O recurso existe desde 2014 e se chama SSE-C. A AWS não guarda essa chave: no registro fica só um código de verificação, inútil para decifrar.',
          'Em seguida, ele programa a exclusão dos arquivos para sete dias. Nenhuma falha foi explorada.',
        ],
      },
      {
        heading: 'Como um arquivo fica público',
        body: [
          'No S3, os contêineres de arquivos se chamam **baldes**. Um arquivo fica público quando uma permissão alcança qualquer pessoa. Isso acontece por uma política de balde com `"Principal": "*"` ou pelas antigas listas de acesso, as ACLs, que vêm desativadas em baldes novos desde abril de 2023.',
          'Por cima disso existe o **bloqueio de acesso público**, com quatro chaves. Duas valem para ACLs e duas para políticas. Em cada par, uma recusa novas permissões públicas, e a outra neutraliza as que já existem. Ligue as quatro, no balde e na conta inteira. Uma organização da AWS também pode impor essa configuração a todas as contas com uma política própria.',
          'Os equivalentes: no Azure, a opção que permite acesso anônimo na conta de armazenamento, desligada por padrão. No Google Cloud, a prevenção de acesso público, que pode ser exigida pela organização.',
        ],
        callout: {
          type: 'tip',
          title: 'E o site, que precisa ser público?',
          text: 'Mantenha o balde fechado e coloque uma rede de entrega de conteúdo na frente. A política autoriza só aquela distribuição, identificada pelo endereço dela. O público lê o site, e ninguém alcança o balde direto.',
        },
      },
      {
        heading: 'Público para quem?',
        body: [
          'O bloqueio impede o acesso de qualquer pessoa. Ele não avalia se o acesso **concedido** faz sentido. Um balde fechado para a internet ainda pode estar aberto para a conta de um fornecedor que saiu em 2021, ou para todos os papéis da empresa.',
          'Faça três perguntas por balde. Alguém sem login lê? Alguém de outra conta lê? Quais papéis da casa leem, e por quê? O IAM Access Analyzer responde às duas primeiras: ele calcula, a partir das políticas, quais recursos alcançam alguém de fora da conta ou da organização. A terceira exige conversa com quem usa os dados.',
        ],
      },
      {
        heading: 'O que a cifra do provedor resolve',
        body: [
          'Desde janeiro de 2023, todo arquivo novo no S3 é cifrado em repouso, sem custo. Isso protege contra o roubo físico de um disco. Contra um invasor com permissão de leitura, não muda nada: o serviço decifra e entrega. A mesma coisa acontece com o arquivo público.',
          'O que muda o jogo é **quem controla a chave**. Com uma chave sua no serviço de gestão de chaves, ler o arquivo passa a exigir duas permissões: a do balde e a da chave. Cada uso da chave fica registrado, e desativá-la corta o acesso a tudo de uma vez.',
        ],
        table: {
          headers: ['Opção', 'Quem guarda a chave', 'Serve bem para', 'Não protege contra'],
          rows: [
            ['Chave do serviço (padrão)', 'Provedor', 'Disco roubado, exigência básica', 'Papel com leitura excessiva'],
            ['Chave sua no serviço de chaves', 'Provedor, com regras suas', 'Dados sensíveis, corte rápido, registro de uso', 'Papel que tem as duas permissões'],
            ['Chave enviada em cada pedido (SSE-C)', 'Você', 'Casos raros e antigos', 'Perda da chave. É o recurso usado no ataque'],
            ['Cifra antes de enviar', 'Você', 'Não confiar no provedor para ler', 'Erro na gestão das suas chaves'],
          ],
        },
      },
      {
        heading: 'A resposta ao Codefinger',
        body: [
          'Em abril de 2026, a AWS desligou o SSE-C em todo balde novo e nos existentes de contas que não tinham nenhum objeto cifrado assim. Houve exceção em duas regiões do Oriente Médio. Se a sua conta já tinha um único objeto nesse formato, **nada mudou nela**. Confira, e desligue balde a balde.',
          'A causa, segundo a própria AWS, eram as chaves permanentes que vazaram, assunto da aula anterior. A defesa seguinte é garantir que uma gravação maliciosa possa ser desfeita.',
        ],
        bullets: [
          '**Versões**: ao regravar um arquivo, o S3 guarda o anterior. O invasor precisa de outra permissão para apagar versões.',
          '**Trava de objetos**: em modo de conformidade, ninguém apaga nem altera aquela versão antes do prazo, nem o usuário raiz.',
          '**Cópia em outra conta**: a credencial roubada de uma conta não alcança a outra. A aula 16.4 trata dessa independência.',
          '**Permissões separadas**: quem grava arquivos não precisa mudar regras de expiração nem apagar versões.',
        ],
        callout: {
          type: 'info',
          title: 'No mapa do ATT&CK',
          text: 'A versão 20, de outubro de 2026, tem na matriz de nuvem a técnica de destruição de dados por **regra de ciclo de vida** (T1485.001). Uma alteração dessas regras em um balde de produção, fora de uma mudança planejada, merece alerta imediato.',
        },
      },
      {
        heading: 'A porta dos metadados',
        body: [
          'Toda máquina virtual consegue consultar o endereço `169.254.169.254`. É dali que ela obtém a credencial temporária do papel dela. Se a aplicação aceita um endereço do usuário e o visita, um invasor pode fazê-la visitar esse. O módulo 19 trata dessa falha, o SSRF, pelo lado da aplicação. Aqui, veja o lado da nuvem.',
          'A versão 2 do serviço, **IMDSv2**, exige dois passos: um pedido `PUT` com um cabeçalho especial, que devolve um token, e só depois a consulta com o token. Uma falha simples, que só faz a aplicação abrir um endereço, não consegue executar os dois. Uma falha que dá controle do método e dos cabeçalhos, ou a execução de comandos na máquina, ainda consegue.',
        ],
        diagram: {
          title: 'o mesmo golpe nas duas versões',
          actors: ['Invasor', 'Aplicação com SSRF', 'Metadados'],
          steps: [
            { from: 0, to: 1, label: 'Visite 169.254.169.254/...', tone: 'attack' },
            { from: 1, to: 2, label: 'GET simples (versão 1 aceita)' },
            { from: 2, to: 1, label: 'Credencial do papel' },
            { from: 1, to: 0, label: 'Credencial na resposta', tone: 'attack' },
            { from: 1, to: 2, label: 'GET simples (só versão 2)' },
            { from: 2, to: 1, label: '401: falta o token', tone: 'defense' },
          ],
          caption: 'Aceitar as duas versões equivale a ter só a primeira: o invasor escolhe a mais fraca. O que protege é exigir a segunda.',
        },
      },
      {
        heading: 'Exigir IMDSv2 sem susto',
        body: [
          'Os lançamentos rápidos pelo painel exigem a versão 2 desde novembro de 2023, e os tipos de instância novos, desde meados de 2024. Mas uma máquina criada por código, com imagem antiga, pode continuar aceitando as duas. Mudar o padrão da conta vale para máquinas novas, em cada região, e não altera as que já existem.',
          'Faça em ordem. Meça: a métrica `MetadataNoToken` mostra quantas chamadas ainda usam a versão 1. Atualize as bibliotecas que aparecerem. Exija a versão 2 em cada máquina. Por fim, ligue o padrão da conta e a regra que recusa lançamentos fora dele. Máquinas sem papel nenhum podem ter o serviço desligado.',
          'E trate a causa junto: se o papel da máquina lê um único prefixo de um único balde, a credencial roubada vale pouco.',
        ],
      },
      {
        heading: 'A rede ainda importa',
        body: [
          'A identidade virou a principal fronteira, e a rede continua reduzindo o que se alcança. Os conceitos do módulo B2 valem, com outros nomes.',
        ],
        bullets: [
          '**Grupo de segurança**: um filtro por recurso, só com permissões. Prefira citar outro grupo em vez de um endereço: "o banco aceita o grupo da aplicação".',
          '**Sub-rede privada**: sem rota de entrada da internet. Bancos e servidores internos moram aqui.',
          '**Administração sem porta aberta**: serviços de sessão do provedor dão um terminal com login e registro, sem expor SSH nem RDP.',
          '**Ponto de acesso privado**: o tráfego para o armazenamento não passa pela internet, e a política pode aceitar só o que vem dali.',
          '**Saída controlada**: uma máquina que só fala com três destinos dificulta tanto o roubo de dados quanto o controle remoto.',
        ],
      },
    ],
    workedExample: {
      title: 'o arquivo volta depois do ataque?',
      intro: 'Este simulador imita um balde com versões e trava. O invasor regrava um arquivo cifrado no dia 10 e apaga as versões antigas no dia 17. Quais configurações salvam o original?',
      steps: [
        {
          text: 'Com versões ligadas, gravar acrescenta. Apagar versões antigas respeita a trava, contada a partir do dia em que **cada versão foi gravada**.',
          code: `class Balde:
    def __init__(self, versoes=False, trava_dias=0):
        self.versoes, self.trava, self.dados = versoes, trava_dias, {}

    def gravar(self, nome, texto, dia):
        nova = {"texto": texto, "dia": dia}
        self.dados[nome] = (self.dados.get(nome, []) if self.versoes else []) + [nova]

    def apagar_antigas(self, dia):
        """O que faz uma regra de ciclo de vida, ou alguém com permissão de apagar versões."""
        for nome, vs in self.dados.items():
            self.dados[nome] = [v for v in vs[:-1] if dia - v["dia"] < self.trava] + vs[-1:]

    def recuperar(self, nome):
        legiveis = [v["texto"] for v in self.dados[nome] if not v["texto"].startswith("CIFRADO")]
        return legiveis[-1] if legiveis else None`,
        },
        {
          text: 'O ataque tem as duas fases do caso real: regravar e depois eliminar o que sobrou.',
          code: `def ataque(balde):
    balde.gravar("contrato.pdf", "original", dia=0)
    balde.gravar("contrato.pdf", "CIFRADO com a chave do invasor", dia=10)
    logo = balde.recuperar("contrato.pdf")
    balde.apagar_antigas(dia=17)
    return logo, balde.recuperar("contrato.pdf")`,
        },
        {
          text: 'Compare quatro configurações.',
          code: `casos = {
    "sem versões": Balde(),
    "com versões": Balde(versoes=True),
    "versões e trava de 5 dias": Balde(versoes=True, trava_dias=5),
    "versões e trava de 30 dias": Balde(versoes=True, trava_dias=30),
}
for nome, balde in casos.items():
    logo, depois = ataque(balde)
    print(f"{nome:27} no dia do ataque: {logo or 'perdido':9} uma semana depois: {depois or 'perdido'}")`,
        },
        { text: 'Sem versões, o arquivo está perdido no mesmo dia. Com versões, ele volta, desde que a equipe perceba antes da exclusão. Só a última linha mostra `original` nas duas colunas.' },
        { text: 'Olhe a trava de 5 dias. Ela falhou porque o arquivo foi gravado no dia 0, e no dia 17 o prazo já tinha vencido. Um arquivo antigo precisa de um prazo que ainda esteja correndo quando o ataque chegar, ou de uma cópia nova e travada de tempos em tempos.' },
      ],
      conclusion: 'O simulador trata o invasor como alguém com permissão de apagar versões. Se você separar essa permissão, a segunda linha também se salva. Um controle barato de permissões e uma trava bem calculada se completam.',
    },
    commonErrors: [
      {
        error: 'Ligar o IMDSv2 como opcional e considerar o assunto resolvido',
        consequence: 'A versão 1 continua respondendo, e é ela que o invasor usa.',
        detection: 'Em uma máquina de teste sua, rode `curl -s -o /dev/null -w "%{http_code}" http://169.254.169.254/latest/meta-data/`. O esperado é 401. Um 200 mostra que a versão 1 está ativa.',
      },
      {
        error: 'Tratar "cifrado em repouso" como proteção contra vazamento',
        consequence: 'O relatório fica verde, e um papel com leitura demais entrega os dados já decifrados.',
        detection: 'Para um balde sensível, liste quem tem permissão de decifrar com a chave. Se a chave for a padrão do serviço, a lista é a de quem lê o balde.',
      },
      {
        error: 'Ligar versões sem vigiar as regras de expiração',
        consequence: 'Quem tem a credencial programa a exclusão, e o provedor apaga tudo no prazo, em silêncio.',
        detection: 'Mude uma regra de ciclo de vida em um balde de teste. Alguém foi avisado? Em quanto tempo?',
      },
    ],
    realWorldCase: {
      title: 'Codefinger: resgate sem programa malicioso',
      year: '2025',
      target: 'Baldes do S3 de clientes com chaves da AWS expostas',
      impact: 'A Halcyon relatou duas vítimas em poucas semanas. Sem versões nem cópias, os arquivos regravados não têm como ser recuperados sem a chave do invasor.',
      attackVector: 'Chaves de acesso vazadas, com permissão de ler e gravar. O invasor regravou os objetos com SSE-C e uma chave própria, marcou os arquivos para exclusão em sete dias e deixou o pedido de resgate em cada pasta.',
      lesson: 'Elimine as chaves permanentes, bloqueie o recurso que ninguém usa e garanta que uma gravação possa ser desfeita por alguém que o invasor não controla.',
    },
    quickCheck: {
      question: 'Uma máquina aceita IMDSv1 e IMDSv2. A aplicação nela tem uma falha que a faz abrir qualquer endereço com `GET`. Qual medida corta o roubo da credencial por essa falha?',
      options: [
        'Exigir a versão 2, para que o pedido simples seja recusado.',
        'Cifrar o disco da máquina com uma chave própria da empresa.',
        'Atualizar a biblioteca, que passará a preferir a versão 2.',
        'Trocar a credencial do papel todos os dias, à meia-noite.',
      ],
      correctIndex: 0,
      explanation: 'Enquanto a versão 1 responder, um `GET` basta. A biblioteca nova muda o que a aplicação usa, e não o que o serviço aceita. A credencial já é temporária e trocada sozinha, e o invasor pega a atual. O disco não participa desse caminho.',
    },
    extraChecks: [
      {
        question: 'Um site estático mora em um balde. A equipe quer desligar o bloqueio de acesso público para ele abrir. Qual é a melhor saída?',
        options: [
          'Desligar o bloqueio só nesse balde e documentar a exceção.',
          'Desligar o bloqueio e usar um nome de balde imprevisível.',
          'Manter o bloqueio e distribuir links assinados aos leitores.',
          'Manter o bloqueio e autorizar só a CDN que serve o site.',
        ],
        correctIndex: 3,
        explanation: 'A distribuição lê o balde com identidade própria, e o público lê a distribuição. A exceção documentada funciona, mas deixa um balde aberto que um dia recebe o arquivo errado. Links assinados não servem para um site, e nomes não são controle de acesso.',
      },
      {
        question: 'Sua conta da AWS existe desde 2018 e tem alguns objetos antigos com SSE-C. O que a mudança de abril de 2026 fez nela?',
        options: [
          'Desligou o SSE-C em todos os baldes existentes da conta.',
          'Converteu os objetos antigos para a chave padrão do S3.',
          'Deixou os baldes existentes como estavam; só os novos mudam.',
          'Bloqueou a leitura dos objetos antigos até a conta se adequar.',
        ],
        correctIndex: 2,
        explanation: 'A AWS só alterou baldes existentes em contas sem nenhum objeto nesse formato. Na sua, o recurso continua ativo nos antigos, e desligá-lo é tarefa sua. A mudança trata de gravações novas, sem converter nem bloquear a leitura do que existe.',
      },
      {
        question: 'Um papel tem leitura no balde `exames`, cifrado com uma chave da empresa. Ele não tem permissão de usar a chave. O que acontece quando tenta ler um arquivo?',
        options: [
          'Ele recebe o arquivo normalmente, porque a cifra é transparente.',
          'O pedido é negado, porque decifrar exige permissão na chave.',
          'Ele recebe o arquivo cifrado e precisa da chave para abri-lo.',
          'O pedido passa e gera um alerta para o dono da chave no painel.',
        ],
        correctIndex: 1,
        explanation: 'Com uma chave própria, há duas portas. Sem permissão na chave, o serviço não consegue decifrar em nome daquele papel e recusa o pedido. Ele não entrega o conteúdo cifrado. A transparência só vale para quem tem as duas permissões.',
      },
      {
        question: 'Qual sequência de eventos mais lembra o ataque do Codefinger?',
        options: [
          'Muitas leituras de um balde pela CDN, em horário de promoção.',
          'Muitas regravações por uma chave, depois uma regra de expiração.',
          'Uma máquina nova, lançada pelo grupo de escala com o papel usual.',
          'Vários pedidos negados de leitura, vindos de um papel de testes.',
        ],
        correctIndex: 1,
        explanation: 'Regravar em massa e programar a exclusão são as duas fases do caso. Leituras pela CDN e máquinas criadas pelo grupo de escala são rotina. Pedidos negados merecem olhar, mas indicam alguém que não conseguiu entrar.',
      },
    ],
    sources: [
      { title: 'Halcyon: resgate no S3 com SSE-C', url: 'https://www.halcyon.ai/blog/abusing-aws-native-services-ransomware-encrypting-s3-buckets-with-sse-c' },
      { title: 'AWS: SSE-C desligado por padrão em baldes novos', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-s3-c-encryption-setting-faq.html' },
      { title: 'AWS: bloqueio de acesso público do S3', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html' },
      { title: 'AWS: padrões do serviço de metadados', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-IMDS-new-instances.html' },
      { title: 'MITRE ATT&CK: exclusão por ciclo de vida', url: 'https://attack.mitre.org/techniques/T1485/001/' },
    ],
  },
  ...cloudLessonsPart2,
];

export const cloudModule: CourseModule = {
  id: 'mod-28',
  number: '21',
  title: 'Segurança em Nuvem',
  subtitle: 'Identidade, dados, código, detecção e contas separadas: revisar uma nuvem e corrigir os erros que mais causam vazamento, com um laboratório em Docker e outro no navegador.',
  category: 'cloud-devsecops',
  aiFocus: false,
  icon: 'Cloud',
  accentColor: 'sky',
  estimatedHours: 270 / 60,
  tags: ['AWS', 'Azure', 'Google Cloud', 'IAM', 'IMDSv2', 'Terraform', 'CloudTrail', 'SCP'],
  lessons,
};

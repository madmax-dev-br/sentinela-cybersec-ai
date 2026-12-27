import { Lesson } from '../types/course';

export const supplyLessonsPart2: Lesson[] = [
  {
    id: 'l-29-04',
    title: 'Pipeline Blindado: Quem Publica Quando Você Dá Push',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'O pipeline tem as chaves da produção e executa código de muita gente. Esta aula mostra como reduzir quem o aciona, o que ele alcança e o que ele guarda.',
    objectives: [
      'Identificar gatilhos e textos externos que entregam o pipeline a estranhos',
      'Fixar ações de terceiros e planejar a atualização delas',
      'Trocar chaves guardadas por identidade de curta duração e separar construção de publicação',
    ],
    sections: [
      {
        heading: 'O varredor de segurança que roubava segredos',
        body: [
          '19 de março de 2026, 17h43 em UTC. Milhares de pipelines usam o Trivy, um varredor de falhas, chamado por uma etiqueta de versão. Alguém com uma credencial do projeto **move 76 das 77 etiquetas** da ação para um código alterado.',
          'Nos pipelines, tudo parece normal. O código novo copia os segredos da memória da máquina e, em seguida, executa a varredura verdadeira. O resultado sai verde.',
          'A troca dura cerca de doze horas. Quem chamava a ação pelo **hash do commit** não foi atingido.',
        ],
      },
      {
        heading: 'O funcionário com todas as chaves',
        body: [
          'A aula 04.2 apresentou a esteira de entrega e a gestão de segredos. Aqui, vamos olhar a esteira como um atacante olha: um computador que lê o código, guarda credenciais de produção, publica sem perguntar e **executa programas de desconhecidos** a cada dependência e a cada ação.',
          'Três perguntas organizam a defesa. Quem consegue fazer este pipeline rodar? Que código roda dentro dele? O que esse código alcança? Um invasor precisa de uma resposta ruim em cada uma.',
        ],
        diagram: {
          title: 'como a etiqueta movida chega ao segredo',
          actors: ['Invasor', 'Repositório da ação', 'Seu pipeline', 'Servidor do invasor'],
          steps: [
            { from: 0, to: 1, label: 'Usa credencial que sobrou', tone: 'attack' },
            { from: 0, to: 1, label: 'Move a etiqueta v2', tone: 'attack' },
            { from: 2, to: 1, label: 'Pede "v2", como sempre' },
            { from: 1, to: 2, label: 'Entrega o código trocado', tone: 'attack' },
            { from: 2, to: 3, label: 'Envia os segredos', tone: 'attack' },
            { from: 2, to: 2, label: 'Executa a varredura real' },
          ],
          caption: 'Nenhuma linha do seu repositório mudou. Por isso, a revisão do seu código não acusa nada.',
        },
      },
      {
        heading: 'Quem consegue acionar?',
        body: [
          'No GitHub Actions, o gatilho `pull_request` roda a proposta de um estranho **sem** segredos e com um token de leitura. É o comportamento seguro. O `pull_request_target` existe para outra tarefa, como pôr etiquetas em propostas, e roda com os segredos do projeto. O desastre acontece quando um fluxo com esse gatilho baixa e executa o código da proposta.',
          'A plataforma foi fechando essa porta em 2026. Desde junho, o `actions/checkout` na versão 7 se recusa a baixar código de fork nesse gatilho. Desde 2 de dezembro, repositórios públicos bloqueiam o `pull_request_target` por padrão. Há duas lacunas: repositórios privados e internos não mudaram, e quem prendeu o `checkout` a um hash antigo continua sem a proteção.',
        ],
        callout: {
          type: 'danger',
          title: 'Texto de fora vira comando',
          text: 'Em `run: echo "${{ github.event.issue.title }}"`, a plataforma cola o título no script antes de executá-lo. Um título com aspas e ponto e vírgula vira comando. Passe o valor por `env:` e use `"$TITULO"` no script. O exemplo desta aula mostra a diferença rodando.',
        },
      },
      {
        heading: 'Que código roda aqui dentro?',
        body: [
          'Uma linha `uses: terceiros/varredor@v2` busca o que estiver sob a etiqueta `v2` naquele instante. O dono do repositório pode movê-la, e quem roubar a conta dele também. O hash completo do commit, com 40 caracteres, aponta para um conteúdo só.',
          'Fixar o hash tem dois limites. Primeiro, a ação pode chamar **outras** ações por etiqueta, e essas continuam móveis. Segundo, o hash protege contra a troca, e não contra um código que já era ruim. Leia o que muda antes de atualizar.',
          'O GitHub passou a oferecer, em outubro de 2026, um **arquivo de trava** para fluxos, que registra também as ações chamadas por outras. É a recomendação atual da documentação. Se você ainda não adotou, use o hash completo com a versão em comentário e um robô que proponha a troca.',
        ],
        table: {
          headers: ['Como você chama', 'Quem pode mudar o conteúdo', 'Quando usar'],
          rows: [
            ['`@main`', 'Qualquer um que grave no ramo, a qualquer hora', 'Nunca em fluxo com segredos'],
            ['`@v2`', 'O dono, movendo a etiqueta', 'Só com versões imutáveis, conferidas'],
            ['`@<hash de 40 caracteres>`', 'Ninguém; ações internas a ela podem mudar', 'Mínimo para ações de terceiros'],
            ['Arquivo de trava', 'Ninguém, inclusive nas ações internas', 'Preferível, onde houver suporte'],
          ],
        },
      },
      {
        heading: 'O que esse código alcança?',
        body: [
          'Mesmo com tudo fixado, suponha que uma ferramenta seja maliciosa. O alcance dela é decidido pelo desenho do fluxo:',
        ],
        bullets: [
          '**Permissões**: declare `permissions: contents: read` no topo e amplie só no trabalho que precisa. O padrão antigo dava escrita em tudo.',
          '**Segredo no passo**: uma variável declarada no trabalho inteiro chega a todas as ações. Declare-a apenas no passo que a usa.',
          '**Trabalhos separados**: passos do mesmo trabalho dividem a máquina e a memória. Varredura e testes ficam em um, publicação em outro.',
          '**Aprovação**: ligue as credenciais de produção a um ambiente que exige revisor e só aceita o ramo principal.',
          '**Saída de rede**: limite para onde a máquina conecta. O roubo de segredos precisa de um destino.',
        ],
      },
      {
        heading: 'A melhor chave é a que não existe',
        body: [
          'Com **OIDC**, o pipeline prova quem é e recebe uma credencial que vale minutos. A aula 21.2 mostrou o lado da nuvem. A mesma ideia chegou aos registros de pacotes: npm e PyPI têm a **publicação confiável**, em que o registro só aceita versões vindas de um fluxo específico, sem token guardado.',
          'O cuidado está na condição. O registro ou a nuvem confere campos como repositório, ramo e ambiente. Uma regra que aceita qualquer fluxo do repositório aceita também um fluxo novo, criado por quem conseguiu gravar em um ramo qualquer. Amarre ao ambiente protegido.',
          'No npm, ligue também a opção que proíbe tokens tradicionais. Se as duas portas ficam abertas, o invasor usa a antiga. Foi por uma porta assim que entraram os pacotes falsos do caso da próxima aula. Há ainda a publicação em duas fases: o fluxo envia, e uma pessoa aprova com segundo fator.',
        ],
      },
      {
        heading: 'A máquina que executa',
        body: [
          'As máquinas fornecidas pela plataforma nascem e morrem a cada trabalho. Uma máquina **sua**, chamada de executor próprio, costuma ficar ligada, com rede interna e restos dos trabalhos anteriores. Quem executa código nela uma vez pode esperar pelo próximo segredo.',
          'Não ligue executores próprios a repositórios públicos. Nos privados, use máquinas descartáveis, uma por trabalho, e separe em grupos: a que publica em produção não roda testes de propostas. O cache merece a mesma atenção, porque um trabalho pouco confiável pode deixar ali um arquivo que o de publicação vai usar.',
        ],
      },
      {
        heading: 'Quando a ação que você usa é invadida',
        body: [
          'Alguém avisa que uma ferramenta do seu pipeline foi trocada. Este roteiro cabe em uma página e merece ser ensaiado:',
        ],
        bullets: [
          '**Descubra quem executou**, no intervalo divulgado, pelos registros: neles aparece o hash realmente baixado, e não só a etiqueta.',
          '**Pare a origem**: bloqueie a ação na organização antes de editar cem repositórios.',
          '**Revogue tudo o que ela podia ler**, de uma vez. No caso do Trivy, a primeira troca foi feita aos poucos, e uma credencial ainda válida pode ter capturado as novas.',
          '**Procure o uso**: publicações, imagens e acessos feitos com essas credenciais desde a exposição.',
          '**Reconstrua** o que foi publicado no período, a partir de uma máquina limpa, e só depois religue.',
        ],
      },
    ],
    workedExample: {
      title: 'revisar um fluxo e ver um título virar comando',
      intro: 'O fluxo abaixo é fictício e reúne erros comuns. O programa aponta os mais graves; depois, uma simulação inofensiva mostra por que um deles importa.',
      steps: [
        { text: 'Este é o arquivo a revisar.', code: `import re

FLUXO = """\\
name: revisar
on: [push, pull_request_target]
permissions: write-all
jobs:
  testar:
    runs-on: self-hosted
    steps:
      - uses: actions/checkout@v7
      - uses: terceiros/varredor@c84e2f1a6b90d7355ea1f04b28cd9973e610fa42
      - uses: terceiros/aviso@main
      - run: echo "Título: \${{ github.event.pull_request.title }}"
      - run: ./publicar.sh
        env:
          CHAVE: \${{ secrets.DEPOSITO }}
"""` },
        { text: 'Procure etiquetas móveis, gatilho perigoso, permissões amplas, executor próprio e texto externo dentro de `run`.', code: `DE_FORA = r"\\$\\{\\{\\s*github\\.(event\\.[\\w.]*(title|body|message|name|email|label|ref)|head_ref)"
SHA = re.compile(r"[0-9a-f]{40}")

def revisar(texto):
    for n, linha in enumerate(texto.splitlines(), 1):
        limpa = linha.split(" #")[0].rstrip()
        if m := re.search(r"uses:\\s*([^\\s@]+)@(\\S+)", limpa):
            if not SHA.fullmatch(m[2]):
                yield n, f"{m[1]} segue '{m[2]}', que pode mudar de lugar"
        if "pull_request_target" in limpa:
            yield n, "gatilho aberto a estranhos roda com os segredos do projeto"
        if re.search(r"permissions:\\s*write-all", limpa):
            yield n, "token com escrita em tudo"
        if "self-hosted" in limpa:
            yield n, "executor próprio: confira se é descartado a cada uso"
        if re.search(r"run:", limpa) and re.search(DE_FORA, limpa):
            yield n, "texto de fora vira parte do comando"` },
        { text: 'O programa imprime seis avisos, nas linhas 2, 3, 6, 8, 10 e 11. O `varredor`, na linha 9, está preso a um hash e passa.', code: `for n, motivo in revisar(FLUXO):
    print(f"linha {n}: {motivo}")` },
        { text: 'Agora, compare os dois modos de usar um título vindo de fora. O comando injetado só escreve uma frase.', code: `import subprocess
titulo = 'corrige erro"; echo "EXECUTADO: comando do estranho'

colado = f'echo "Título: {titulo}"'                    # o que a plataforma gera ao trocar \${{ }}
print(subprocess.run(["sh", "-c", colado], capture_output=True, text=True).stdout)

seguro = 'echo "Título: $TITULO"'                      # o valor chega como dado, em variável
print(subprocess.run(["sh", "-c", seguro], env={"TITULO": titulo},
                     capture_output=True, text=True).stdout)` },
        { text: 'No primeiro modo aparece `EXECUTADO: comando do estranho` em uma linha própria: o título virou comando. No segundo, ele é impresso inteiro, com aspas e tudo, como texto.' },
      ],
      conclusion: 'O programa lê linhas, e não entende o YAML nem as ações internas. Serve para aprender o que procurar. Em produção, use uma ferramenta mantida, como o `zizmor`, e a política da organização que exige hash completo.',
    },
    commonErrors: [
      {
        error: 'Fixar o hash e não acompanhar atualizações',
        consequence: 'O fluxo fica preso a versões sem as proteções novas, como a do `checkout` de junho de 2026.',
        detection: 'Liste os hashes em uso e a data de cada um. Um robô de atualização sem propostas há meses está desligado ou ignorado.',
      },
      {
        error: 'Declarar os segredos no topo do fluxo',
        consequence: 'Toda ação, inclusive a que só formata texto, recebe a chave de publicação.',
        detection: 'Procure `secrets.` em blocos `env:` fora de um passo. Cada caso deve descer para o passo que usa o valor.',
      },
      {
        error: 'Trocar credenciais vazadas uma por dia',
        consequence: 'Uma credencial antiga ainda válida pode ler as novas, e o invasor permanece.',
        detection: 'Desenhe quais credenciais leem outras. Se a troca não consegue derrubar todas juntas, comece pelas que dão acesso às demais.',
      },
    ],
    realWorldCase: {
      title: 'Trivy: etiquetas movidas em 76 versões',
      year: '2026',
      target: 'Projetos que usavam trivy-action e setup-trivy por etiqueta',
      cveOrRef: 'CVE-2026-33634',
      impact: 'Além das etiquetas, o invasor publicou uma versão 0.69.4 alterada e, dias depois, imagens no Docker Hub. Segredos presentes nos pipelines que rodaram o código trocado precisaram ser considerados expostos.',
      attackVector: 'Um fluxo mal configurado havia vazado credenciais no fim de fevereiro. O projeto as trocou, mas não todas ao mesmo tempo. Com acesso que restou, o invasor reescreveu etiquetas e publicou versões.',
      lesson: 'Fixe pelo hash ou digest, mantenha versões imutáveis e troque credenciais em uma única operação. Ferramentas de segurança também são dependências.',
    },
    quickCheck: {
      question: 'Uma ação de terceiros é chamada por `@v3`. Na madrugada, a etiqueta passa a apontar para outro commit. O que acontece no seu próximo pipeline?',
      options: [
        'Ele executa o commit novo, sem mudança no seu repositório.',
        'Ele falha, porque a plataforma compara o hash da véspera.',
        'Ele executa o commit antigo, que ficou guardado no projeto.',
        'Ele pede a aprovação de um revisor antes de continuar.',
      ],
      correctIndex: 0,
      explanation: 'A etiqueta é resolvida na hora da execução. Sem hash ou arquivo de trava, não há com o que comparar. A aprovação só existe se o trabalho usar um ambiente protegido, e ela não revela a troca.',
    },
    extraChecks: [
      {
        question: 'Um fluxo de testes de pull request usa `pull_request_target` "para ter acesso ao token de cobertura" e baixa o código da proposta. Qual é a correção?',
        options: [
          'Manter o gatilho e esconder o token com um nome incomum.',
          'Manter o gatilho e exigir que o autor tenha conta antiga.',
          'Testar com `pull_request` e enviar a cobertura em outro fluxo.',
          'Trocar o gatilho por `push` em todos os ramos do projeto.',
        ],
        correctIndex: 2,
        explanation: 'O código do estranho roda sem segredos, e a parte que precisa do token não executa esse código. Nome incomum não impede a leitura, contas antigas podem ser compradas, e `push` não atende propostas vindas de forks.',
      },
      {
        question: 'Varredura, testes e publicação estão no mesmo trabalho. O segredo só é declarado no passo de publicação. Que risco permanece?',
        options: [
          'Nenhum, porque o segredo só existe durante aquele passo.',
          'Um passo anterior pode alterar a máquina que vai publicar.',
          'O segredo fica visível no arquivo do fluxo para todos.',
          'O token de leitura deixa de funcionar no último passo.',
        ],
        correctIndex: 1,
        explanation: 'Os passos dividem a mesma máquina. Uma ação maliciosa pode deixar um processo rodando ou trocar um programa usado depois. Separar em trabalhos distintos resolve. O arquivo do fluxo mostra só o nome do segredo.',
      },
      {
        question: 'A equipe adotou a publicação confiável no npm, mas o token antigo de um mantenedor continua válido. O que concluir?',
        options: [
          'O npm rejeita o token assim que a publicação confiável é ligada.',
          'O risco acabou, porque o fluxo novo não usa nenhum segredo.',
          'O token só serve para ler pacotes privados, e não para publicar.',
          'Quem obtiver o token ainda publica por fora do fluxo revisado.',
        ],
        correctIndex: 3,
        explanation: 'As duas formas convivem até você proibir tokens nas opções do pacote. A segurança do fluxo novo não fecha a porta velha, e o alcance do token depende das permissões dele, que podem incluir publicar.',
      },
      {
        question: 'Um fluxo executa `run: ./etiquetar.sh "${{ github.head_ref }}"`. Por que isso é um problema?',
        options: [
          'O nome do ramo é escolhido por quem propõe e entra no comando.',
          'A variável fica vazia, e o script etiqueta a proposta errada.',
          'O nome do ramo revela a estrutura do repositório ao público.',
          'As aspas duplas impedem que o script receba o nome completo.',
        ],
        correctIndex: 0,
        explanation: 'O valor é colado no script antes da execução, e um nome de ramo pode conter caracteres que o shell interpreta. As aspas não protegem, porque o texto pode fechá-las. Passe o valor por `env:`.',
      },
    ],
    sources: [
      { title: 'Trivy: aviso oficial GHSA-69fq-xp46-6x23', url: 'https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23' },
      { title: 'GitHub: uso seguro do Actions', url: 'https://docs.github.com/en/actions/reference/security/secure-use' },
      { title: 'GitHub: injeção de scripts', url: 'https://docs.github.com/en/actions/concepts/security/script-injections' },
      { title: 'GitHub: OpenID Connect', url: 'https://docs.github.com/en/actions/concepts/security/openid-connect' },
      { title: 'npm: publicação confiável', url: 'https://docs.npmjs.com/trusted-publishers' },
    ],
  },
  {
    id: 'l-29-05',
    title: 'Dependências e Procedência: De Onde Veio Este Arquivo?',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Como saber o que há dentro do seu software, provar de onde cada parte veio e recusar o que não tem prova, com SBOM, assinatura e SLSA.',
    objectives: [
      'Distinguir o que hash, assinatura, procedência e SBOM provam',
      'Definir uma política que confira arquivo, construtor e origem',
      'Responder a uma dependência comprometida usando o inventário',
    ],
    sections: [
      {
        heading: 'Três horas com a biblioteca errada',
        body: [
          '31 de março de 2026, 00h21 em UTC. Sai a versão 1.14.1 do `axios`, uma biblioteca JavaScript com mais de 100 milhões de downloads por semana. O código dela está intacto. A novidade é uma **dependência a mais**, que instala um programa de controle remoto.',
          'O computador de um mantenedor havia sido invadido após um golpe de engenharia social. Às 03h15, as versões falsas saem do ar.',
          'Havia um sinal público: as versões legítimas vinham do pipeline do projeto, com prova de origem. Aquela não.',
        ],
      },
      {
        heading: 'Quatro provas que as pessoas confundem',
        body: [
          'A cadeia de suprimentos do software é tudo o que participa do seu produto sem ter sido escrito por você: bibliotecas, imagens base, ferramentas de construção. Em 2025, o OWASP a colocou em terceiro lugar no Top 10, na categoria **A03**. Metade dos participantes da pesquisa com a comunidade a apontou como a maior preocupação.',
          'As ferramentas dessa área respondem a perguntas diferentes. Saber qual delas falta evita muita compra inútil:',
        ],
        table: {
          headers: ['Prova', 'Pergunta que responde', 'O que ela não diz'],
          rows: [
            ['Hash ou digest', 'É o mesmo arquivo que avaliei?', 'Quem o fez e se ele é bom'],
            ['Assinatura', 'Quem se responsabiliza por ele?', 'De qual código ele saiu'],
            ['Procedência', 'Qual construtor o gerou, de qual fonte e ramo?', 'Se o código da fonte é seguro'],
            ['SBOM', 'O que há aqui dentro?', 'Se alguém conferiu a lista'],
            ['VEX', 'Esta falha conhecida me afeta?', 'Falhas que ainda não foram descobertas'],
          ],
        },
      },
      {
        heading: 'Travar: a mesma coisa, todas as vezes',
        body: [
          'O arquivo de trava registra a versão exata e o hash de cada dependência, inclusive as indiretas. Ele só protege se a instalação o **obedecer**: `npm ci` em vez de `npm install`, e `pip install --require-hashes` no Python. Com isso, um arquivo trocado no registro é recusado.',
          'A trava não ajuda no dia da atualização, que é quando a versão ruim entra. Dois hábitos ajudam. O primeiro é **esperar**: a maioria dos pacotes maliciosos é descoberta em horas ou dias. O npm tem a opção `min-release-age`, que ignora versões muito novas. Abra exceção para correções urgentes.',
          'O segundo é **não executar scripts na instalação**. O programa do caso do axios rodava em um `postinstall`, antes de qualquer linha sua. O npm permite bloquear esses scripts com `ignore-scripts`. Para nomes de pacotes inventados por IA ou parecidos com os verdadeiros, volte à aula B3.4.',
        ],
      },
      {
        heading: 'Procedência: a nota fiscal da construção',
        body: [
          'Uma **procedência** é uma declaração assinada pelo construtor: este arquivo, com este hash, foi gerado por mim, a partir deste repositório, neste commit, com estes materiais. O formato mais usado é o **in-toto**, com o conteúdo definido pelo **SLSA**.',
          'O SLSA, na versão 1.2, organiza a confiança em níveis. No **nível 1**, a procedência existe. No **nível 2**, quem a assina é uma plataforma hospedada, e não o computador de alguém. No **nível 3**, as construções são isoladas entre si, e a chave de assinatura fica fora do alcance dos passos escritos pelo projeto. A versão 1.2 trouxe também uma trilha para o código-fonte: histórico preservado, ramo protegido e revisão.',
          'O nível não mede qualidade. Um projeto cheio de falhas pode ter nível 3. O que o nível diz é o quanto seria difícil **falsificar** a origem.',
        ],
        callout: {
          type: 'warning',
          title: 'Assinado por quem?',
          text: 'Uma assinatura válida de um repositório que você nunca viu é uma prova perfeita de que o arquivo veio do lugar errado. Verificar significa comparar com o que você esperava: esta identidade, este repositório, este ramo.',
        },
      },
      {
        heading: 'Assinar sem guardar chave',
        body: [
          'Chaves de assinatura vazam e se perdem. O **Sigstore** propõe outro caminho. O pipeline prova a identidade com OIDC, recebe um certificado que vale minutos, assina, e o fato fica em um **registro público** em que não se apaga nada. Quem verifica confere a identidade, e não uma chave.',
          'Com o `cosign`, a verificação de uma imagem exige dizer quem se espera: `cosign verify <imagem> --certificate-identity=... --certificate-oidc-issuer=...`. Escreva a identidade completa. Um padrão largo demais aceita qualquer fluxo de qualquer projeto. Lembre-se também de que o registro é público: o nome do repositório e o do fluxo ficam visíveis.',
          'O npm e o PyPI usam a mesma base. O comando `npm audit signatures` confere assinaturas e atestados do que está instalado, e o PyPI mostra os atestados na página de cada arquivo.',
        ],
        diagram: {
          title: 'da construção à decisão no cluster',
          actors: ['Pipeline', 'Construtor', 'Registro', 'Admissão'],
          steps: [
            { from: 0, to: 1, label: 'Código e materiais travados' },
            { from: 1, to: 2, label: 'Imagem, pelo digest' },
            { from: 1, to: 2, label: 'Procedência e SBOM assinados' },
            { from: 0, to: 3, label: 'Publicar esta imagem@digest' },
            { from: 3, to: 2, label: 'Busca os atestados' },
            { from: 3, to: 0, label: 'Origem errada: recusa', tone: 'defense' },
          ],
          caption: 'Cada peça à esquerda só tem valor porque alguém, à direita, confere e pode dizer não.',
        },
      },
      {
        heading: 'SBOM: a lista de ingredientes',
        body: [
          'O **SBOM** lista os componentes de um software, com versão, fornecedor e hash. Há dois formatos correntes, **SPDX** e **CycloneDX**, e os dois servem. Em julho de 2026, a CISA publicou os novos elementos mínimos, que substituem os de 2021. Entraram, entre outros, o hash de cada componente, a licença, a ferramenta usada e em que momento a lista foi gerada.',
          'Esse momento importa. Uma lista feita a partir do código mostra o que foi **pedido**. Uma feita a partir da imagem pronta mostra o que foi **entregue**, inclusive pacotes da base. Gere durante a construção, ligue ao digest e assine.',
          'O valor aparece em um dia específico: aquele em que surge uma notícia ruim e alguém pergunta "nós usamos isso?". Com as listas guardadas em um lugar pesquisável, a resposta leva minutos. Um SBOM que ninguém consulta é papel.',
        ],
      },
      {
        heading: 'A política: o que recusar',
        body: [
          'Produzir provas é metade do trabalho. A outra metade é um ponto que **recusa** o que não as tem. Uma boa política confere, nesta ordem: a assinatura é de um construtor em que confio? O hash declarado é o do arquivo que recebi? O repositório e o ramo são os que espero? Só depois ela olha o conteúdo.',
          'Desconfie da **ausência**. Se um projeto sempre publicou com procedência e a versão nova veio sem, trate como alarme. Era esse o sinal no caso do axios.',
          'Comece em modo de aviso, meça quantas imagens seriam barradas e corrija. Preveja uma exceção de emergência com nome, motivo e prazo, ou a política será desligada inteira na primeira crise.',
        ],
      },
      {
        heading: 'Agora também é lei em alguns lugares',
        body: [
          'Se a empresa vende produtos com software na União Europeia, o **Cyber Resilience Act** se aplica. Desde 11 de setembro de 2026, o fabricante deve avisar sobre falhas exploradas ativamente: um primeiro alerta em 24 horas e uma notificação em 72. As demais obrigações, incluindo documentar componentes, valem a partir de 11 de dezembro de 2027.',
          'O prazo de 24 horas muda prioridades. Sem inventário, ele passa enquanto a equipe ainda pergunta quais produtos usam a biblioteca. Confirme com o jurídico se e como a regra alcança a sua empresa.',
        ],
      },
      {
        heading: 'Dependência comprometida: as primeiras horas',
        body: [
          'Guarde a ordem. Ela vale para o próximo nome que aparecer nas notícias:',
        ],
        bullets: [
          '**Quem usa?** Pesquise SBOMs e arquivos de trava pela versão exata e pela dependência escondida, e não só pelo nome famoso.',
          '**Quem instalou no intervalo?** Pipelines e computadores de quem programa contam. O programa malicioso pode ter rodado mesmo que nada tenha sido publicado.',
          '**Pare a entrada**: bloqueie a versão no espelho interno e volte à anterior, com a trava.',
          '**Trate como invasão** toda máquina que executou o pacote: isole, troque as credenciais dela a partir de outra máquina e reconstrua. Apagar a pasta de dependências não basta.',
          '**Reconstrua** os artefatos do período e registre o que faltou para responder mais rápido. A condução segue a aula 15.3.',
        ],
      },
    ],
    workedExample: {
      title: 'um verificador de procedência em miniatura',
      intro: 'Com o `openssl` e o Python, vamos assinar um atestado e tentar enganar quem o confere de quatro maneiras. O formato é simplificado; as decisões são as mesmas de uma ferramenta real.',
      steps: [
        { text: 'Crie dois pares de chaves: o do construtor conhecido e o de um invasor. O atestado reúne o hash do arquivo e a origem, e a assinatura cobre os dois.', code: `import base64, hashlib, json, pathlib, subprocess, tempfile

pasta = pathlib.Path(tempfile.mkdtemp())
def openssl(*args):
    return subprocess.run(["openssl", *args], cwd=pasta, capture_output=True)

for nome in ("construtor", "invasor"):
    openssl("ecparam", "-name", "prime256v1", "-genkey", "-noout", "-out", f"{nome}.key")
    openssl("ec", "-in", f"{nome}.key", "-pubout", "-out", f"{nome}.pub")

def atestar(arquivo, origem, chave):
    corpo = json.dumps({"sha256": hashlib.sha256(arquivo).hexdigest(), "origem": origem}).encode()
    (pasta / "corpo").write_bytes(corpo)
    openssl("dgst", "-sha256", "-sign", f"{chave}.key", "-out", "sig", "corpo")
    return {"corpo": base64.b64encode(corpo).decode(), "sig": base64.b64encode((pasta / "sig").read_bytes()).decode()}` },
        { text: 'O verificador só conhece a chave pública do construtor e sabe qual repositório espera. A ordem importa: nada do conteúdo é usado antes de a assinatura ser conferida.', code: `ESPERADO = "https://git.example/contas-abertas/moeda"

def conferir(arquivo, atestado):
    if atestado is None:
        return "RECUSADO: sem procedência, e este projeto sempre publica com ela"
    (pasta / "corpo").write_bytes(base64.b64decode(atestado["corpo"]))
    (pasta / "sig").write_bytes(base64.b64decode(atestado["sig"]))
    if openssl("dgst", "-sha256", "-verify", "construtor.pub", "-signature", "sig", "corpo").returncode:
        return "RECUSADO: assinatura não é do construtor conhecido"
    dito = json.loads((pasta / "corpo").read_text())
    if dito["sha256"] != hashlib.sha256(arquivo).hexdigest():
        return "RECUSADO: o atestado é de outro arquivo"
    if dito["origem"] != ESPERADO:
        return f"RECUSADO: veio de {dito['origem']}"
    return "aceito"` },
        { text: 'Teste o caso legítimo e quatro tentativas.', code: `bom, trocado = b"moeda 1.4.2", b"moeda 1.4.2 alterado"
legitimo = atestar(bom, ESPERADO, "construtor")
casos = {
    "legítimo": (bom, legitimo),
    "arquivo trocado": (trocado, legitimo),
    "assinado pelo invasor": (trocado, atestar(trocado, ESPERADO, "invasor")),
    "cópia de outro repositório": (trocado, atestar(trocado, "https://git.example/contas-abertas-br/moeda", "construtor")),
    "publicado à mão": (trocado, None),
}
for nome, (arquivo, atestado) in casos.items():
    print(f"{nome}: {conferir(arquivo, atestado)}")` },
        { text: 'Só o primeiro é `aceito`. Os outros são recusados por quatro motivos distintos: atestado de outro arquivo, assinatura desconhecida, origem inesperada e falta de procedência.' },
      ],
      conclusion: 'Repare na cópia de outro repositório: a assinatura é válida, e o hash também. Só a comparação com a origem esperada a barra. No laboratório, essa armadilha está em um dos pacotes do depósito.',
    },
    commonErrors: [
      {
        error: 'Conferir se existe assinatura, sem conferir de quem',
        consequence: 'Qualquer pessoa assina o próprio arquivo malicioso e passa na verificação.',
        detection: 'Assine uma imagem de teste com outra identidade e tente publicá-la. Se entrar, a política só verifica a presença.',
      },
      {
        error: 'Gerar SBOM em cada construção e não guardar em lugar pesquisável',
        consequence: 'No dia do incidente, a equipe volta a procurar repositório por repositório.',
        detection: 'Escolha uma biblioteca indireta e cronometre a resposta para "em quais produtos em produção ela está?".',
      },
      {
        error: 'Atualizar dependências no minuto em que saem',
        consequence: 'O seu pipeline vira um dos primeiros a executar a versão maliciosa, antes que alguém a denuncie.',
        detection: 'Compare a data de publicação de cada versão com a data em que entrou no projeto. Diferença de minutos, fora de correções urgentes, é sinal ruim.',
      },
    ],
    realWorldCase: {
      title: 'axios: a versão que não veio do pipeline',
      year: '2026',
      target: 'Projetos que instalaram axios 1.14.1 ou 0.30.4',
      impact: 'As duas versões ficaram disponíveis por cerca de três horas. Quem as instalou executou um programa de controle remoto na máquina de trabalho ou no pipeline, e precisou tratar as credenciais dali como expostas.',
      attackVector: 'O invasor enganou um mantenedor, controlou o computador dele e publicou por fora do pipeline. O pacote ganhou a dependência `plain-crypto-js`, que rodava um script na instalação. Avisos abertos pela comunidade foram apagados com a conta roubada.',
      lesson: 'Trave versões, espere antes de adotar as novas, bloqueie scripts de instalação e estranhe quando a prova de origem some. Quem mantém pacotes deve fechar a publicação manual por token.',
    },
    lab: {
      id: '22A',
      title: 'Do código à entrega, com origem comprovada',
      minutes: 90,
      requirement: 'Docker com Compose e cerca de 280 MB livres',
      path: 'labs/cadeia/',
      safety: 'Tudo é fictício: a chave, os pacotes, a ação e o registro. Os pacotes alterados não fazem nada além de carregar um aviso. O container roda sem rede, sem privilégios e sem acesso ao Docker. A assinatura usa chaves locais e um formato próprio de laboratório; não há cluster Kubernetes.',
      goal: 'Corrigir o projeto de notas da Loja Aurora: imagem sem segredo e sem root, dependências com origem conferida, pipeline com o mínimo de poder, atestados assinados e uma política que aceite só a sua imagem.',
      steps: [
        { text: 'Baixe o projeto do curso e entre na pasta do laboratório.', code: 'git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai\ncd sentinela-cybersec-ai/labs/cadeia' },
        { text: 'Construa a imagem inicial, exporte-a e veja a nota de partida. São 13 verificações, e só uma passa.', code: 'docker compose up --build -d --wait\ndocker save sentinela-cadeia-notas > entrega/imagem.tar\ndocker exec sentinela-fabrica python3 /lab/verificar.py' },
        { text: 'Corrija `projeto/Dockerfile`: base pelo digest, usuário numérico e chave fora de todas as camadas. O README mostra como achar o digest da base.' },
        { text: 'Examine o depósito e leia `projeto/pacotes/LEIA.txt`. Compare arquivo, assinatura e origem de cada versão. Escreva as escolhidas em `projeto/requirements.txt`, com hash.', code: 'docker exec sentinela-fabrica fabrica pacotes' },
        { text: 'Corrija `projeto/pipeline.yml`: gatilho, permissões, ação de terceiros, alcance da chave e os passos de SBOM e assinatura. O histórico da ação está em `projeto/acoes/`.' },
        { text: 'Reconstrua, exporte, rode o pipeline e confira. Repita este passo a cada mudança.', code: 'docker compose build notas\ndocker save sentinela-cadeia-notas > entrega/imagem.tar\ndocker exec sentinela-fabrica fabrica rodar\ndocker exec sentinela-fabrica python3 /lab/verificar.py' },
        { text: 'Escreva `projeto/politica.yml` para aceitar a sua imagem e recusar as impróprias. Depois, aponte `projeto/implantacao.yml` para o digest da imagem.', code: 'docker exec sentinela-fabrica fabrica digest\ndocker exec sentinela-fabrica fabrica admitir' },
        { text: 'Chegou a 13 de 13? Guarde a sua entrega e encerre.', code: 'docker compose down --rmi local\nrm -f entrega/imagem.tar' },
      ],
      deliverable: 'Os cinco arquivos corrigidos, a tela com 13 de 13 e um parágrafo que explique, para cada pacote recusado, qual prova falhou.',
    },
    quickCheck: {
      question: 'Uma imagem chega com assinatura válida e procedência completa. O repositório declarado é `git.example/loja-aurora-br/notas`; o da empresa é `git.example/loja-aurora/notas`. O que fazer?',
      options: [
        'Aceitar, porque a assinatura válida garante que ninguém a alterou.',
        'Aceitar, desde que a varredura não encontre nenhuma falha grave.',
        'Recusar, porque a origem comprovada não é a que a empresa espera.',
        'Recusar, porque procedência só tem valor quando não há assinatura.',
      ],
      correctIndex: 2,
      explanation: 'A prova funciona e mostra que a imagem veio de outro lugar. Assinatura atesta autoria, não legitimidade, e a varredura só conhece falhas publicadas. A procedência precisa justamente estar assinada.',
    },
    extraChecks: [
      {
        question: 'Sai a notícia de que a versão 4.2.1 de uma biblioteca indireta foi adulterada. O que responde mais depressa se a empresa foi atingida?',
        options: [
          'Perguntar em cada equipe se alguém se lembra de ter instalado.',
          'Pesquisar SBOMs e arquivos de trava pela versão exata.',
          'Rodar de novo a varredura de portas em todos os servidores.',
          'Atualizar todas as bibliotecas para a versão mais recente.',
        ],
        correctIndex: 1,
        explanation: 'O inventário responde em minutos e inclui dependências indiretas, que ninguém lembra. Portas abertas não revelam bibliotecas. Atualizar tudo sem saber quem executou o pacote ignora as máquinas já comprometidas.',
      },
      {
        question: 'O `package-lock.json` está no repositório, mas o pipeline usa `npm install`. Qual é o problema?',
        options: [
          'O arquivo de trava é apagado do repositório a cada execução.',
          'O comando só instala dependências diretas, sem as indiretas.',
          'O comando exige internet, e o `npm ci` funciona sempre sem ela.',
          'O comando pode ajustar a trava em vez de falhar na diferença.',
        ],
        correctIndex: 3,
        explanation: 'O `npm ci` instala exatamente o que a trava diz e falha se ela não combinar com o projeto. O `npm install` pode resolver a diferença sozinho. Ele instala indiretas também, e ambos precisam buscar o que não estiver em cache.',
      },
      {
        question: 'Um projeto tem procedência SLSA de nível 3. O que isso permite afirmar?',
        options: [
          'Falsificar a origem declarada exigiria vencer o construtor.',
          'O código foi revisado e não contém falhas de gravidade alta.',
          'As dependências dele também têm, todas, o mesmo nível três.',
          'O projeto pode ser atualizado sem testes nem revisão alguma.',
        ],
        correctIndex: 0,
        explanation: 'O nível de construção fala da dificuldade de adulterar o processo e a declaração. Ele não avalia o código nem se transmite às dependências, que precisam das próprias provas. Testes continuam necessários.',
      },
      {
        question: 'Um pacote que sempre teve procedência publica uma versão de correção sem ela. O changelog parece normal. Qual é a melhor conduta?',
        options: [
          'Instalar logo, porque correções não devem esperar por burocracia.',
          'Instalar em produção e observar se algo estranho acontece.',
          'Segurar a versão e confirmar com o projeto por outro canal.',
          'Remover o pacote de todos os sistemas ainda no mesmo dia.',
        ],
        correctIndex: 2,
        explanation: 'A falta repentina da prova indica publicação por outro caminho, legítima ou não. Segurar custa pouco e dá tempo de confirmar. Observar em produção já executa o código, e remover tudo causa dano sem evidência.',
      },
    ],
    sources: [
      { title: 'SLSA 1.2: especificação', url: 'https://slsa.dev/spec/v1.2/' },
      { title: 'Sigstore: verificar com o Cosign', url: 'https://docs.sigstore.dev/cosign/verifying/verify/' },
      { title: 'CISA: elementos mínimos de SBOM, 2026', url: 'https://www.cisa.gov/resources-tools/resources/2026-minimum-elements-software-bill-materials-sbom' },
      { title: 'axios: relato do incidente', url: 'https://github.com/axios/axios/issues/10636' },
      { title: 'OWASP Top 10 2025: A03', url: 'https://owasp.org/Top10/2025/A03_2025-Software_Supply_Chain_Failures/' },
    ],
  },
  {
    id: 'l-29-06',
    title: 'Detecção em Execução: O que o Container Fez Depois de Ligar',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Que sinais um container invadido deixa, onde colhê-los, como escrever regras que alguém consiga atender e como responder antes que o pod desapareça.',
    objectives: [
      'Combinar eventos do kernel, da API do cluster e da rede',
      'Escrever regras a partir do comportamento esperado de cada imagem',
      'Preservar evidência e conter um pod suspeito sem perder o rastro',
    ],
    sections: [
      {
        heading: 'Um painel aberto e um minerador discreto',
        body: [
          'Fevereiro de 2018. Pesquisadores da RedLock encontram um painel do Kubernetes na internet, **sem senha**. É da Tesla. Em um dos pods há credenciais da AWS, que davam acesso a dados de telemetria.',
          'Alguém havia chegado antes. Um programa minerava criptomoeda nos containers, com cuidado: pouco uso de CPU, porta incomum, servidor próprio escondido atrás da Cloudflare.',
          'As imagens eram as da empresa. Nenhuma varredura feita **antes** de ligar os containers mostraria aquilo. O problema só existia em execução.',
        ],
      },
      {
        heading: 'Por que containers ajudam quem defende',
        body: [
          'Um servidor comum faz mil coisas. Um container deveria fazer **uma**. A imagem é conhecida, os programas são poucos, e quase nada muda depois de ligar. Isso torna o estranho visível: em um container que só roda Python, qualquer `curl` é notícia.',
          'Há um lado ruim. Containers vivem pouco, e o invasor também conta com isso. Quando alguém abre o alerta, o pod pode ter sido substituído, com disco e memória. Quem não envia os registros para fora na hora perde a história.',
        ],
      },
      {
        heading: 'Quatro lugares para olhar',
        body: [
          'Nenhuma fonte conta tudo. A API sabe **quem pediu**, e o kernel sabe **o que rodou**. A força está em cruzar as duas:',
        ],
        table: {
          headers: ['Fonte', 'Mostra', 'Não mostra'],
          rows: [
            ['Auditoria da API', 'Quem abriu `exec`, leu segredos ou criou pods', 'O que foi digitado depois, e ações pelo `nodes/proxy`'],
            ['Sensor no kernel (eBPF)', 'Processos, arquivos e conexões de cada container', 'Quem é a pessoa por trás do pedido'],
            ['Rede', 'Destinos, volume e nomes consultados no DNS', 'Que programa conectou, se vista só de fora'],
            ['Saída da aplicação', 'Erros, acessos, regras de negócio', 'O que acontece fora do código dela'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'A auditoria pode estar desligada',
          text: 'Em um cluster montado por você, sem o arquivo de política de auditoria **nada** é registrado. Nos gerenciados, costuma ser uma opção a ativar. Registre segredos no nível `Metadata`: o nível com corpo gravaria o conteúdo deles no log.',
        },
      },
      {
        heading: 'Ouvir o kernel com eBPF',
        body: [
          'O **eBPF** permite rodar pequenos programas verificados dentro do kernel, presos a eventos como "um processo começou". Como todos os containers do nó dividem o kernel, um sensor por nó vê todos eles, sem mexer nas imagens.',
          'O **Falco** é a ferramenta aberta mais conhecida para isso. Ele traz regras prontas, como a que avisa quando um terminal é aberto em um container. O sensor precisa de privilégios altos no nó, então trate-o como peça crítica: origem conferida, atualização e acesso restrito.',
          'Lembre-se do limite que a aula 22.1 criou: com gVisor ou microVM, o sensor do nó deixa de ver as chamadas internas da aplicação. A escolha de isolamento muda o plano de detecção.',
        ],
      },
      {
        heading: 'Do comportamento esperado à regra',
        body: [
          'Regras genéricas geram ruído, porque alguém sempre tem um motivo legítimo. Comece pelo que **cada imagem** deveria fazer e pergunte o que nunca deveria acontecer nela.',
        ],
        bullets: [
          '**Programa que não veio na imagem**: um arquivo executável criado depois de ligar. Com raiz só de leitura, quase não há exceção.',
          '**Shell filho da aplicação**: um servidor web que abre `sh` é um dos sinais mais fortes de falha explorada.',
          '**Leitura do token da conta de serviço** por um programa que não fala com a API.',
          '**Conexão a destino novo**, à API do cluster ou ao endereço de metadados da nuvem, visto na aula 21.3.',
          '**Escrita em pastas do nó** ou uso do socket do runtime, os caminhos da aula 22.1.',
          '**Na API**: criação de pod privilegiado, vínculo novo com `cluster-admin`, `list` de segredos por uma conta que nunca fez isso.',
        ],
      },
      {
        heading: 'A linguagem comum: ATT&CK para containers',
        body: [
          'O ATT&CK tem uma matriz própria para containers. Use-a para achar buracos na sua lista de regras. O caso da Tesla percorre boa parte dela: serviço remoto exposto, **T1610** (implantar container), credenciais encontradas no ambiente e uso indevido de recursos. Na fuga, aparece a **T1611**, e em comandos pela API, a **T1609**.',
          'Uma matriz pintada de verde não prova nada. Para cada técnica que você diz cobrir, guarde a data do último teste e o alerta que ele gerou. A aula 04.1 mostra o endurecimento que reduz quantas técnicas sobram.',
        ],
      },
      {
        heading: 'O alerta que alguém consegue atender',
        body: [
          'Um bom alerta de execução responde sozinho às primeiras perguntas: qual imagem, por digest; qual pod, namespace e nó; qual programa e quem o iniciou; quem pediu algo parecido à API segundos antes; quem é o dono do serviço. Se o plantão precisa de quinze minutos para montar isso, o pod já sumiu.',
          'Separe também o trabalho legítimo. Pessoas abrem terminais para investigar problemas. Prefira que façam isso por um caminho marcado, como `kubectl debug` com um motivo registrado. Então, o terminal **sem** pedido na API vira o caso raro que merece acordar alguém.',
        ],
        diagram: {
          title: 'dois shells, duas histórias',
          actors: ['Pessoa', 'API do cluster', 'Container', 'Sensor', 'Plantão'],
          steps: [
            { from: 0, to: 1, label: 'exec no pod web' },
            { from: 1, to: 2, label: 'Abre o shell pedido' },
            { from: 2, to: 3, label: 'Shell, com pedido na API' },
            { from: 2, to: 2, label: 'A aplicação abre um shell', tone: 'attack' },
            { from: 2, to: 3, label: 'Shell, sem pedido na API', tone: 'attack' },
            { from: 3, to: 4, label: 'Alerta alto, com dono', tone: 'defense' },
          ],
          caption: 'O kernel vê dois shells iguais. O registro da API diz qual deles ninguém pediu.',
        },
      },
      {
        heading: 'Conter sem apagar a prova',
        body: [
          'O reflexo é apagar o pod. O controlador cria outro igual, com a mesma falha, e a evidência se perde. Siga outra ordem:',
        ],
        bullets: [
          '**Isole pela rede**: uma etiqueta de quarentena no pod e uma política que bloqueia tudo para ela. Confirme que conexões já abertas também caíram, pois isso varia conforme o componente de rede.',
          '**Tire do serviço**: remova a etiqueta usada pelo Service e pelo controlador. O pod sai do atendimento, e uma cópia nova assume.',
          '**Feche o nó para novos pods** com `kubectl cordon` e suspenda o ajuste automático que poderia descartá-lo durante a coleta.',
          '**Colete** processos, conexões, arquivos alterados e registros. O Kubernetes tem uma função de checkpoint, em beta, que grava o estado de um container para análise; ela contém a memória, com segredos, então proteja o arquivo.',
          '**Revogue** as credenciais que o pod alcançava: conta de serviço, segredos montados, papel na nuvem.',
          '**Se houve fuga**, o nó inteiro está comprometido. Substitua-o; não tente limpar.',
        ],
      },
      {
        heading: 'Fechar o ciclo',
        body: [
          'Cada incidente deve voltar para o começo da cadeia. Se um shell foi aberto, por que havia shell na imagem? Se o minerador saiu para a internet, por que a rede deixava? Se a credencial da nuvem estava no pod, por que não era curta e limitada?',
          'Teste as regras com ações inofensivas: abra um terminal em um pod de teste, crie um arquivo executável, conecte a um endereço seu. Meça o tempo entre a ação e o aviso chegar a uma pessoa. Repita depois de cada atualização do sensor ou do kernel. Regra que nunca disparou pode ser sinal de paz ou de sensor quebrado.',
        ],
      },
    ],
    workedExample: {
      title: 'cruzar o que rodou com quem pediu',
      intro: 'Dois registros fictícios: programas iniciados nos containers e pedidos à API do cluster. A pergunta é qual dos dois shells do dia merece um telefonema.',
      steps: [
        { text: 'Declare o que cada imagem deveria executar e carregue os eventos.', code: `from datetime import datetime, timedelta

BASE = {"loja/web": {"python"}, "loja/fila": {"python", "redis-cli"}}    # programas esperados
SHELLS = {"sh", "bash", "dash", "ash"}

EXECUCAO = [  # (hora, pod, programa, pai, destino de rede)
    ("14:02:10", "loja/web", "python", "containerd-shim", ""),
    ("14:07:31", "loja/web", "sh", "runc", ""),
    ("14:07:44", "loja/web", "curl", "sh", "203.0.113.80:443"),
    ("14:20:05", "loja/fila", "redis-cli", "python", "10.8.0.12:6379"),
    ("15:41:19", "loja/fila", "sh", "python", ""),
    ("15:41:22", "loja/fila", "xmr", "sh", "198.51.100.23:8443"),
]
AUDITORIA = [  # quem pediu o quê à API do cluster
    ("14:07:30", "ana@loja.example", "create", "pods/exec", "loja/web"),
    ("14:30:00", "ci/robo", "patch", "deployments", "loja/web"),
]` },
        { text: 'Para cada shell, procure na auditoria um `exec` no mesmo pod até cinco segundos antes. Programas fora do esperado são ligados ao dono da sessão.', code: `hora = lambda t: datetime.strptime(t, "%H:%M:%S")

def quem_abriu(pod, quando):
    for t, quem, verbo, recurso, alvo in AUDITORIA:
        if recurso == "pods/exec" and alvo == pod and timedelta(0) <= hora(quando) - hora(t) <= timedelta(seconds=5):
            return quem

sessao = {}
for t, pod, programa, pai, destino in EXECUCAO:
    if programa in BASE[pod]:
        continue
    if programa in SHELLS:
        sessao[pod] = quem_abriu(pod, t)
        origem = f"aberto por {sessao[pod]} pela API" if sessao[pod] else f"filho de {pai}, sem pedido na API"
        print(f"{t} {pod} shell {origem}")
    else:
        dono = sessao.get(pod) or "a aplicação"
        print(f"{t} {pod} programa novo '{programa}' -> {destino or 'sem rede'} (via {dono})")` },
        { text: 'O shell das 14:07 foi aberto por uma pessoa, e o `curl` que veio depois também é dela. O das 15:41 é `filho de python, sem pedido na API`, seguido de um programa novo que conecta para fora. Este é o urgente.' },
      ],
      conclusion: 'O primeiro caso não está absolvido: uma conta roubada também aparece com nome. Ele pede uma confirmação com a pessoa, e o segundo pede contenção. O nome do programa pode ser trocado; por isso, a regra compara com o esperado em vez de procurar nomes ruins.',
    },
    commonErrors: [
      {
        error: 'Confiar só na varredura feita antes da publicação',
        consequence: 'Falhas exploradas e programas baixados depois de ligar ficam invisíveis.',
        detection: 'Em um pod de teste, crie um arquivo executável e rode-o. Se nenhum aviso surgir, você não enxerga a execução.',
      },
      {
        error: 'Apagar o pod suspeito na primeira reação',
        consequence: 'Somem memória, disco e conexões, e a cópia nova nasce com a mesma falha.',
        detection: 'Leia o procedimento de resposta. Se o primeiro comando dele for `kubectl delete pod`, falta a etapa de isolar e coletar.',
      },
      {
        error: 'Alertar sobre uso alto de CPU e considerar a mineração coberta',
        consequence: 'O minerador que se limita, como no caso da Tesla, passa sem ser notado.',
        detection: 'Verifique se há regra para programa fora da imagem e para destino de rede novo, que não dependem de volume.',
      },
    ],
    realWorldCase: {
      title: 'Tesla: o minerador que não queria ser visto',
      year: '2018',
      target: 'Ambiente de nuvem da Tesla',
      impact: 'Capacidade de computação usada para mineração e exposição de credenciais que alcançavam um armazenamento com telemetria. A empresa disse ter corrigido em poucas horas e não ter visto sinal de risco à privacidade de clientes.',
      attackVector: 'O painel do Kubernetes estava acessível sem senha. O invasor usou o cluster para minerar, com uso baixo de CPU, porta fora do padrão e o servidor do grupo oculto atrás da Cloudflare.',
      lesson: 'Feche os painéis e tire credenciais de longa duração dos pods. E detecte pelo comportamento: o que esta imagem nunca faria? O volume pode ser disfarçado.',
    },
    quickCheck: {
      question: 'O sensor avisa: em um pod do site, `sh` foi iniciado pelo processo do servidor web. A auditoria não tem `exec` nesse pod. Qual é a leitura mais provável?',
      options: [
        'Alguém da equipe abriu um terminal para investigar um erro.',
        'O Kubernetes reiniciou o pod e usou um shell para ligá-lo.',
        'O sensor confundiu dois pods que rodam no mesmo nó do cluster.',
        'A própria aplicação executou comandos, talvez por uma falha.',
      ],
      correctIndex: 3,
      explanation: 'Um terminal pedido por pessoa deixaria registro na API, e o shell não seria filho do servidor web. A inicialização do pod também não passa por esse processo. É o padrão de falha explorada e pede contenção.',
    },
    extraChecks: [
      {
        question: 'Um pod foi invadido e ainda está ativo. Qual é a melhor primeira ação?',
        options: [
          'Isolá-lo pela rede e tirá-lo do serviço, mantendo-o ligado.',
          'Apagá-lo logo, para que o controlador crie uma cópia limpa.',
          'Reiniciar o nó inteiro, para encerrar os processos do invasor.',
          'Atualizar a imagem e aguardar a próxima janela de publicação.',
        ],
        correctIndex: 0,
        explanation: 'O isolamento interrompe o dano e preserva memória, disco e conexões para a coleta. Apagar e reiniciar destroem a prova, e a cópia nova tem a mesma falha. Esperar a janela deixa o invasor trabalhando.',
      },
      {
        question: 'A equipe quer auditar o acesso a segredos do cluster. Qual nível de registro escolher para `secrets`?',
        options: [
          '`None`, porque segredos não devem aparecer em nenhum log.',
          '`Metadata`, que registra quem, quando e qual objeto.',
          '`RequestResponse`, para saber exatamente o que foi lido.',
          '`Request`, que guarda o corpo enviado e omite o autor.',
        ],
        correctIndex: 1,
        explanation: 'O nível de metadados responde à investigação sem copiar o conteúdo. Os níveis com corpo gravariam segredos no log, e todos os níveis ativos incluem o autor. Sem registro, não há como investigar.',
      },
      {
        question: 'Um serviço migrou para o gVisor, e o sensor eBPF do nó parou de mostrar os programas iniciados nele. O que está acontecendo?',
        options: [
          'O gVisor impede que qualquer programa seja iniciado no container.',
          'O sensor foi desligado pelo invasor durante a migração.',
          'As chamadas são atendidas pelo kernel do gVisor, longe do sensor.',
          'O eBPF só funciona em containers que rodam como root no nó.',
        ],
        correctIndex: 2,
        explanation: 'O gVisor atende a maior parte dos pedidos sem repassá-los ao kernel do nó, onde o sensor escuta. É um efeito previsto, e a detecção precisa de outra fonte, como eventos do próprio gVisor. Os programas continuam rodando.',
      },
      {
        question: 'A regra "conexão para fora do cluster" gera 900 avisos por dia. Qual ajuste mantém o valor dela?',
        options: [
          'Desligá-la até que as equipes reduzam as conexões externas.',
          'Enviar os avisos a uma caixa de e-mail lida uma vez por mês.',
          'Avisar apenas quando a conexão transferir mais de um gigabyte.',
          'Comparar com os destinos esperados de cada imagem e avisar do novo.',
        ],
        correctIndex: 3,
        explanation: 'O destino conhecido deixa de fazer barulho, e o inédito aparece, mesmo com pouco volume. Um limite alto perde credenciais, que têm poucos bytes. Desligar ou acumular avisos equivale a não detectar.',
      },
    ],
    sources: [
      { title: 'Falco: documentação', url: 'https://falco.org/docs/' },
      { title: 'Kubernetes: auditoria', url: 'https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/' },
      { title: 'MITRE ATT&CK: matriz de containers', url: 'https://attack.mitre.org/matrices/enterprise/containers/' },
      { title: 'MITRE ATT&CK: T1611, fuga para o hospedeiro', url: 'https://attack.mitre.org/techniques/T1611/' },
      { title: 'Wired: mineração no ambiente da Tesla', url: 'https://www.wired.com/story/cryptojacking-tesla-amazon-cloud/' },
    ],
  },
];

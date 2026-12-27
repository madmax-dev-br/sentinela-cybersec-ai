import { CourseModule, Lesson } from '../types/course';
import { supplyLessonsPart2 } from './curriculumSupplyPart2';
import { manifestLab } from './supplyLab';

const lessons: Lesson[] = [
  {
    id: 'l-29-01',
    title: 'Isolamento de Containers: Um Processo com Paredes Finas',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que o kernel esconde de um container, o que ele continua compartilhando e como escolher um isolamento à altura do código que vai rodar.',
    objectives: [
      'Explicar o papel de namespaces, cgroups, capacidades e seccomp no isolamento',
      'Ler em /proc quanto poder um container tem de verdade',
      'Escolher entre container comum, user namespace, gVisor e microVM conforme o risco',
    ],
    sections: [
      {
        heading: 'Três avisos no mesmo dia',
        body: [
          '5 de novembro de 2025. Os mantenedores do `runc`, o programa que inicia containers no Docker e em boa parte dos clusters, publicam três avisos de gravidade alta. Os três permitem sair do container.',
          'Em um deles, bastava trocar o `/dev/null` de dentro do container no instante certo. O `runc`, que roda como root no servidor, confiava nele para montar outra coisa por cima.',
          'Dava para explorar com um **Dockerfile comum**, só na construção. Quem constrói imagens de desconhecidos já estava executando o código deles.',
        ],
      },
      {
        heading: 'Não existe "o container" no kernel',
        body: [
          'Na aula B1.5 você viu que o container divide o kernel com o servidor. Agora vamos abrir essa frase. O kernel não tem um objeto chamado container. Ele tem **processos**, e algumas funções que limitam o que cada processo vê, usa e pode pedir. O Docker combina essas funções e dá um nome ao conjunto.',
          'Isso muda a forma de pensar. Uma parede única ou está de pé ou caiu. Aqui são várias telas sobrepostas, e cada opção de linha de comando pode retirar uma delas sem que nada pareça diferente.',
        ],
        table: {
          headers: ['Peça', 'O que faz', 'O que some se for retirada'],
          rows: [
            ['Namespaces', 'Limitam o que o processo **vê**: arquivos, rede, processos, usuários', 'Com `--pid=host`, ele enxerga todos os processos do servidor'],
            ['cgroups', 'Limitam o que ele **consome**: memória, CPU, número de processos', 'Um container esgota a máquina e derruba os vizinhos'],
            ['Capacidades', 'Dividem o poder do root em cerca de 40 partes', 'Com todas, o root de dentro age como o root de fora'],
            ['seccomp', 'Filtra os pedidos ao kernel, as **chamadas de sistema**', 'Chamadas raras, que concentram falhas, ficam ao alcance'],
            ['AppArmor ou SELinux', 'Regras extras sobre arquivos e montagens', 'Um erro nas outras telas deixa de ter reserva'],
          ],
        },
      },
      {
        heading: 'Capacidades: o root em fatias',
        body: [
          'No Linux, o poder do root é dividido em **capacidades**. `NET_BIND_SERVICE` permite abrir portas baixas. `CHOWN` troca o dono de arquivos. `SYS_ADMIN` reúne tanta coisa, de montar discos a alterar namespaces, que costuma ser chamada de "o novo root".',
          'Um container do Docker recebe 14 delas por padrão. É menos do que as 41 de um root completo, e ainda é mais do que quase todo programa web precisa. A prática segura é retirar todas e devolver só o que faltar: `--cap-drop ALL`, e depois, se for o caso, `--cap-add NET_BIND_SERVICE`.',
          'A opção `--privileged` faz o contrário. Entrega todas as capacidades, desliga o seccomp e libera os dispositivos do servidor. Ela não é "um container com mais permissão". É um processo de root no servidor com outra pasta de arquivos.',
        ],
        callout: {
          type: 'tip',
          title: 'no-new-privileges',
          text: 'Um programa com o bit setuid, como o `su`, pode ganhar poder ao ser executado. A opção `--security-opt no-new-privileges` proíbe esse ganho para o processo e todos os seus filhos. Não custa nada para a maioria das aplicações.',
        },
      },
      {
        heading: 'seccomp: menos perguntas ao kernel',
        body: [
          'Todo programa conversa com o kernel por chamadas de sistema: abrir arquivo, criar processo, enviar pacote. O Linux tem mais de 300, e uma aplicação usa uma fração delas. O perfil padrão do Docker bloqueia cerca de 44, escolhidas entre as mais perigosas e menos usadas.',
          'No Kubernetes, o cuidado é outro: sem pedir, o pod pode rodar **sem** filtro nenhum, conforme a configuração do nó. Escreva `seccompProfile: {type: RuntimeDefault}` em cada manifesto. É uma linha que elimina a dúvida.',
        ],
      },
      {
        heading: 'Quem é o UID 0?',
        body: [
          'Por padrão, o usuário 0 de dentro do container é o **mesmo** usuário 0 do servidor. As outras telas o seguram. Quando uma falha rasga uma delas, ele chega do lado de fora como root.',
          'O **user namespace** resolve isso com uma tabela de tradução: o 0 de dentro vira, por exemplo, o 1245184 de fora, um número sem dono e sem poder. Se o processo escapar, ele escapa como ninguém. Os mantenedores do `runc` recomendam essa opção a todos, e ela barrava o pior efeito das falhas de novembro de 2025.',
          'No Kubernetes, o recurso ficou estável na versão 1.36 e se liga com `hostUsers: false` no pod. No Docker, há o `userns-remap` e o modo rootless, em que o próprio serviço roda sem root. Nenhum deles vem ativo por padrão em uma instalação comum. Confira os seus.',
        ],
        diagram: {
          title: 'a mesma fuga, com e sem tradução de usuário',
          actors: ['Processo no container', 'runc e kernel', 'Arquivos do servidor'],
          steps: [
            { from: 0, to: 1, label: 'Explora uma falha de montagem', tone: 'attack' },
            { from: 1, to: 2, label: 'Sem tradução: chega como UID 0', tone: 'attack' },
            { from: 2, to: 0, label: 'Leitura e escrita permitidas', tone: 'attack' },
            { from: 0, to: 1, label: 'A mesma falha, com user namespace' },
            { from: 1, to: 2, label: 'Chega como UID 1245184' },
            { from: 2, to: 0, label: 'Permissão negada', tone: 'defense' },
          ],
          caption: 'A falha é idêntica nos dois casos. Muda quem o processo é quando chega do outro lado.',
        },
      },
      {
        heading: 'As fugas que não usam falha nenhuma',
        body: [
          'O ATT&CK reúne essas situações na técnica **T1611, fuga para o hospedeiro**. As falhas do `runc` são as mais comentadas. As mais comuns, porém, são configurações que alguém escolheu. Em uma revisão, procure por elas primeiro:',
        ],
        bullets: [
          '**Container privilegiado**: as telas foram retiradas de propósito, em geral para "fazer funcionar".',
          '**Pasta do servidor montada**: `/`, `/etc`, `/var/run` ou a pasta do kubelet. Escrever ali é agir fora do container.',
          '**Socket do Docker ou do containerd**: quem fala com ele cria outro container, com o disco inteiro montado.',
          '**Namespaces do hospedeiro**: `hostPID`, `hostNetwork` e `hostIPC` devolvem a visão que o isolamento tirou.',
          '**Capacidades graves**: `SYS_ADMIN`, `SYS_PTRACE`, `SYS_MODULE` e `BPF` são as que mais aparecem em caminhos de fuga.',
        ],
      },
      {
        heading: 'Quando a parede precisa ser outra',
        body: [
          'Tudo o que vimos reduz o alcance de um processo que ainda conversa com o kernel de todos. Para código que você não escreveu nem revisou, como o enviado por clientes, gerado por IA ou vindo do pull request de um estranho, vale interpor outra camada.',
          'O **gVisor** põe um segundo kernel, escrito em Go e rodando como programa comum, entre a aplicação e o Linux. A aplicação faz o pedido a ele, e só uma parte pequena chega ao kernel real. A **microVM**, como a do Firecracker, dá a cada carga uma máquina virtual mínima, com kernel próprio. O projeto informa menos de 125 ms para ligar e menos de 5 MiB de memória extra por máquina.',
        ],
        table: {
          headers: ['Opção', 'O que separa', 'Custo', 'Use para'],
          rows: [
            ['Container comum, endurecido', 'Telas sobre o mesmo kernel', 'Quase nenhum', 'Aplicações da própria empresa'],
            ['Com user namespace', 'Idem, e o root vale pouco fora', 'Exige kernel e armazenamento compatíveis', 'Padrão para tudo o que aceitar'],
            ['gVisor', 'Um kernel de aplicação no meio', 'Mais lento em arquivos e rede; nem todo programa roda', 'Código de terceiros, ferramentas de IA'],
            ['MicroVM', 'Kernel próprio e hipervisor', 'Exige virtualização no nó', 'Clientes diferentes na mesma máquina'],
          ],
        },
      },
      {
        heading: 'Atualizar o que fica embaixo',
        body: [
          'Reconstruir as imagens não corrige o `runc`, o containerd nem o kernel. Eles ficam no **nó**, e muita equipe não tem um dono para isso. As falhas não pararam em 2025: em 18 de dezembro de 2026 saiu a correção da CVE-2026-151720, que atinge quem usa Podman ou CRI-O com o `runc`. O Docker e o containerd não usam a opção afetada.',
          'Repare no detalhe: a mesma falha é urgente para uma empresa e irrelevante para outra. Saiba responder, em uma linha, qual é o seu runtime e em que versão ele está: `docker info` ou `kubectl get nodes -o wide`. As séries antigas do `runc` saem de suporte e não recebem correção. A priorização segue a fila da aula 13.3.',
        ],
      },
    ],
    workedExample: {
      title: 'quanto poder este container tem?',
      intro: 'O kernel conta a verdade em `/proc`. Este programa lê as linhas que interessam e as traduz. As três primeiras amostras foram copiadas de containers reais; a quarta aplica uma tabela de usuários de exemplo.',
      steps: [
        { text: 'As capacidades aparecem como um número hexadecimal em que cada bit é um poder. Traduza-o com a lista do manual do Linux.', code: `NOMES = ("CHOWN DAC_OVERRIDE DAC_READ_SEARCH FOWNER FSETID KILL SETGID SETUID SETPCAP "
         "LINUX_IMMUTABLE NET_BIND_SERVICE NET_BROADCAST NET_ADMIN NET_RAW IPC_LOCK IPC_OWNER "
         "SYS_MODULE SYS_RAWIO SYS_CHROOT SYS_PTRACE SYS_PACCT SYS_ADMIN SYS_BOOT SYS_NICE "
         "SYS_RESOURCE SYS_TIME SYS_TTY_CONFIG MKNOD LEASE AUDIT_WRITE AUDIT_CONTROL SETFCAP "
         "MAC_OVERRIDE MAC_ADMIN SYSLOG WAKE_ALARM BLOCK_SUSPEND AUDIT_READ PERFMON BPF "
         "CHECKPOINT_RESTORE").split()

def poderes(mascara):
    valor = int(mascara, 16)
    return {nome for bit, nome in enumerate(NOMES) if valor >> bit & 1}` },
        { text: 'Combine quatro sinais: quem é o usuário 0, quais capacidades existem, se há filtro de chamadas e se o processo pode ganhar poder. O mapa vem de `/proc/self/uid_map`: número de dentro, número de fora, quantidade.', code: `GRAVES = {"SYS_ADMIN", "SYS_MODULE", "SYS_PTRACE", "SYS_RAWIO", "NET_ADMIN",
          "DAC_READ_SEARCH", "BPF", "SYS_BOOT"}

def avaliar(nome, status, mapa):
    c = dict(l.split(":", 1) for l in status.strip().splitlines())
    p = poderes(c["CapEff"].strip())
    dentro, fora, _ = mapa.split()
    avisos = []
    if c["Uid"].split()[0] == "0" and fora == "0":
        avisos.append("root aqui é root no nó")
    if p & GRAVES:
        avisos.append(f"{len(p & GRAVES)} capacidades graves")
    if c["Seccomp"].strip() == "0":
        avisos.append("sem filtro de chamadas")
    if c["NoNewPrivs"].strip() == "0":
        avisos.append("pode ganhar privilégio")
    print(f"{nome}: {len(p)} capacidades; {'; '.join(avisos) or 'nada a apontar'}")` },
        { text: 'Compare os quatro casos.', code: `COMUM = "Uid:\\t0\\t0\\t0\\t0\\nCapEff:\\t00000000a80425fb\\nNoNewPrivs:\\t0\\nSeccomp:\\t2"
PRIVILEGIADO = "Uid:\\t0\\t0\\t0\\t0\\nCapEff:\\t000001ffffffffff\\nNoNewPrivs:\\t0\\nSeccomp:\\t0"
RESTRITO = "Uid:\\t10001\\t10001\\t10001\\t10001\\nCapEff:\\t0000000000000000\\nNoNewPrivs:\\t1\\nSeccomp:\\t2"
avaliar("comum", COMUM, "0 0 4294967295")
avaliar("privilegiado", PRIVILEGIADO, "0 0 4294967295")
avaliar("restrito", RESTRITO, "0 0 4294967295")
avaliar("comum com user namespace", COMUM, "0 1245184 65536")` },
        { text: 'A saída mostra 14 capacidades no comum, 41 no privilegiado, com oito graves e sem filtro, e zero no restrito, sem nada a apontar. No comum com user namespace, some o aviso "root aqui é root no nó".' },
        { text: 'Para medir um container seu, rode `docker exec <nome> grep -E "Uid|CapEff|NoNewPrivs|Seccomp:" /proc/1/status` e `docker exec <nome> cat /proc/1/uid_map`.' },
      ],
      conclusion: 'A medida mostra o que o processo pode pedir, e não tudo o que ele alcança. Uma pasta do servidor montada com escrita não aparece aqui. Confira também as montagens, com `docker inspect`.',
    },
    commonErrors: [
      {
        error: 'Usar --privileged para resolver um erro de permissão',
        consequence: 'O programa funciona, e as telas de isolamento somem todas de uma vez. Qualquer falha nele vira controle do servidor.',
        detection: 'Rode `docker inspect --format \'{{.Name}} {{.HostConfig.Privileged}}\' $(docker ps -q)` e peça, para cada `true`, a capacidade exata que falta.',
      },
      {
        error: 'Contar com o container para conter código desconhecido',
        consequence: 'Um único defeito no kernel ou no runtime expõe todos os vizinhos da mesma máquina.',
        detection: 'Liste as cargas que executam código de fora, inclusive a construção de imagens. Veja se rodam em nós próprios, com gVisor ou microVM.',
      },
      {
        error: 'Atualizar as imagens e esquecer os nós',
        consequence: 'O runtime continua com falhas de fuga já públicas, mesmo com todos os painéis de imagem no verde.',
        detection: 'Pergunte a versão do `runc` de cada nó com `runc --version` e compare com a página de avisos do projeto.',
      },
    ],
    realWorldCase: {
      title: 'runc: três fugas em um só anúncio',
      year: '2025',
      target: 'Plataformas de container que usam o runc',
      cveOrRef: 'CVE-2025-31133, CVE-2025-52565 e CVE-2025-52881',
      impact: 'Um atacante capaz de iniciar containers, ou de fazer alguém construir ou iniciar uma imagem preparada, podia chegar a root no servidor ou travá-lo. As correções saíram nas versões 1.2.8, 1.3.3 e 1.4.0-rc.3.',
      attackVector: 'O runc prepara o container com poderes de root. Em momentos dessa preparação, ele confiava em arquivos que o próprio container podia trocar, como o `/dev/null`. Vencida a corrida, uma montagem ou uma escrita ia parar em arquivos sensíveis do kernel.',
      lesson: 'Conte com a próxima falha. User namespace, usuário comum e nós separados por nível de confiança reduzem o estrago antes de existir correção.',
    },
    quickCheck: {
      question: 'Uma plataforma vai executar scripts enviados por clientes diferentes na mesma máquina. Qual escolha separa melhor um cliente do outro?',
      options: [
        'Um container comum por cliente, com a imagem oficial e atualizada.',
        'Uma microVM por cliente, para que cada script tenha o próprio kernel.',
        'Um container privilegiado por cliente, com um limite de memória.',
        'Um usuário Linux por cliente, todos dentro do mesmo container.',
      ],
      correctIndex: 1,
      explanation: 'Com kernel próprio, uma falha explorada em um script fica presa à máquina virtual dele. Containers comuns dividem o kernel, o privilegiado retira as proteções, e usuários no mesmo container dividem ainda mais.',
    },
    extraChecks: [
      {
        question: 'Em `/proc/1/status` de um container aparece `CapEff: 000001ffffffffff` e `Seccomp: 0`. O que concluir?',
        options: [
          'É a configuração padrão do Docker, sem nada de incomum.',
          'O programa roda como usuário comum, já que o seccomp é zero.',
          'O container foi ligado com privilégios e quase sem telas.',
          'O kernel é antigo e ainda não conhece as capacidades.',
        ],
        correctIndex: 2,
        explanation: 'Todos os bits ligados significam todas as capacidades, e zero no seccomp significa ausência de filtro. O padrão do Docker mostra 14 capacidades e seccomp 2. O campo não diz quem é o usuário.',
      },
      {
        question: 'Um pod com `hostUsers: false` roda como root por dentro. Uma falha permite sair dele. O que muda para o atacante?',
        options: [
          'Nada muda, porque o root de dentro é sempre o root do nó.',
          'A falha deixa de funcionar, porque o kernel recusa a chamada.',
          'Ele perde a rede, já que os namespaces somem durante a fuga.',
          'Ele chega ao nó com um número de usuário sem poder ali.',
        ],
        correctIndex: 3,
        explanation: 'A tradução faz o UID 0 de dentro valer como um UID alto e sem dono fora. Ela não corrige a falha: reduz o que se consegue com ela. Sem user namespace, a primeira afirmação seria verdadeira.',
      },
      {
        question: 'A equipe reconstruiu todas as imagens após um aviso sobre fuga no `runc`. O risco foi resolvido?',
        options: [
          'Não, porque o runc fica no nó e precisa ser atualizado lá.',
          'Sim, porque cada imagem nova traz a versão corrigida do runc.',
          'Sim, desde que os containers tenham sido reiniciados depois.',
          'Não, porque só a troca do kernel elimina falhas desse tipo.',
        ],
        correctIndex: 0,
        explanation: 'O runtime pertence ao servidor. A imagem traz os programas da aplicação. Reiniciar containers no mesmo nó usa o mesmo runc antigo, e a correção desse caso está no runc, e não no kernel.',
      },
      {
        question: 'Um serviço web só precisa abrir a porta 80. Qual configuração segue o menor privilégio?',
        options: [
          'Manter as 14 capacidades do padrão, que já são poucas.',
          'Retirar todas e devolver apenas `NET_BIND_SERVICE`.',
          'Retirar `SYS_ADMIN` do padrão e manter todas as outras.',
          'Acrescentar `NET_ADMIN`, que cuida das portas do sistema.',
        ],
        correctIndex: 1,
        explanation: 'Começar do zero e devolver o necessário deixa só o poder usado. `SYS_ADMIN` nem está no padrão, então retirá-la não muda nada. `NET_ADMIN` altera a configuração de rede e é bem maior do que o necessário.',
      },
    ],
    sources: [
      { title: 'runc: aviso da CVE-2025-31133', url: 'https://github.com/opencontainers/runc/security/advisories/GHSA-9493-h29p-rfm2' },
      { title: 'runc: aviso da CVE-2026-151720', url: 'https://github.com/opencontainers/runc/security/advisories/GHSA-xvf6-j2xc-68w3' },
      { title: 'Kubernetes: user namespaces', url: 'https://kubernetes.io/docs/concepts/workloads/pods/user-namespaces/' },
      { title: 'Manual do Linux: capabilities(7)', url: 'https://man7.org/linux/man-pages/man7/capabilities.7.html' },
      { title: 'gVisor: documentação', url: 'https://gvisor.dev/docs/' },
    ],
  },
  {
    id: 'l-29-02',
    title: 'Imagens Seguras: O que Vai Dentro da Caixa',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como uma imagem guarda até o que você apagou, por que a base decide metade do risco e como construir algo pequeno, sem root e sem segredos.',
    objectives: [
      'Explicar como camadas preservam arquivos apagados e procurar segredos nelas',
      'Construir uma imagem com etapas, base presa por digest e usuário comum',
      'Interpretar o resultado de uma varredura de imagem sem perseguir ruído',
    ],
    sections: [
      {
        heading: 'A chave estava em uma camada do meio',
        body: [
          'A Codecov, uma ferramenta de cobertura de testes, publicava uma imagem Docker. Alguém a abriu camada por camada e achou, em uma **intermediária**, a chave de uma conta de armazenamento do Google.',
          'A chave permitia alterar o script que os clientes executam nos próprios pipelines. Em 31 de janeiro de 2021, o invasor acrescenta uma linha que envia as variáveis de ambiente para fora.',
          'Passam-se dois meses. Um cliente compara o SHA-256 do script com o publicado no GitHub, e os números não batem.',
        ],
      },
      {
        heading: 'Uma pilha de folhas transparentes',
        body: [
          'Uma imagem é uma lista de **camadas**. Cada instrução do Dockerfile que muda arquivos gera uma, com a diferença em relação à anterior. O container enxerga a soma, como folhas transparentes empilhadas.',
          'Apagar não remove. O `RUN rm chave.txt` cria uma camada nova com um arquivo vazio chamado `.wh.chave.txt`, que manda **esconder** o original. A folha de baixo continua no pacote, e qualquer pessoa que baixe a imagem pode lê-la.',
        ],
        diagram: {
          title: 'o segredo que o rm não apaga',
          actors: ['Dockerfile', 'Imagem', 'Registro', 'Estranho'],
          steps: [
            { from: 0, to: 1, label: 'COPY . /app: camada com a chave', tone: 'attack' },
            { from: 0, to: 1, label: 'RUN usa a chave' },
            { from: 0, to: 1, label: 'RUN rm: camada que esconde' },
            { from: 1, to: 2, label: 'Envio de todas as camadas' },
            { from: 2, to: 3, label: 'Baixa e abre uma por uma', tone: 'attack' },
          ],
          caption: 'Dentro do container, o arquivo não existe. No pacote publicado, ele está inteiro.',
        },
        callout: {
          type: 'danger',
          title: 'ARG e ENV também ficam',
          text: 'Valores passados em `ARG` e `ENV` aparecem no histórico e na configuração da imagem. `docker history --no-trunc` mostra. Trate como vazado todo segredo que entrou por ali em uma imagem publicada: troque-o primeiro, reconstrua depois. É a mesma ordem da aula B3.4.',
        },
      },
      {
        heading: 'Usar um segredo sem guardá-lo',
        body: [
          'Às vezes a construção precisa mesmo de uma credencial, por exemplo para baixar um pacote interno. Há dois caminhos.',
          'O primeiro é o **segredo montado**: `RUN --mount=type=secret,id=deposito ...`. O valor aparece como arquivo só durante aquela instrução e não entra em camada alguma. Exige o BuildKit, o construtor atual do Docker.',
          'O segundo é a **construção em etapas**. Uma etapa usa a credencial e produz um resultado. A imagem final começa do zero e copia só o resultado, com `COPY --from`. Foi uma das correções adotadas pela Codecov. Atenção: a etapa descartada ainda existe no cache da máquina que construiu.',
          'Nos dois casos, crie um `.dockerignore`. Sem ele, `COPY . /app` leva junto `.env`, a pasta `.git` com todo o histórico e o que mais estiver por perto.',
        ],
      },
      {
        heading: 'A base decide metade do risco',
        body: [
          'Sua aplicação tem algumas dezenas de arquivos. A imagem que vai para produção tem milhares, quase todos vindos da **base**. Escolher bem reduz falhas, tamanho e ferramentas que o invasor encontraria prontas.',
        ],
        table: {
          headers: ['Base', 'O que traz', 'Bom para', 'Cuidado'],
          rows: [
            ['Distribuição completa', 'Shell, gerenciador de pacotes, dezenas de bibliotecas', 'Etapa de construção', 'Muito ruído na varredura e ferramentas para o invasor'],
            ['Versão `slim` ou Alpine', 'O essencial da distribuição', 'A maioria das aplicações', 'Alpine usa outra biblioteca C, e alguns programas estranham'],
            ['Distroless', 'O interpretador e suas bibliotecas, sem shell', 'Imagem final em produção', 'Depurar exige outro caminho, como um container efêmero'],
            ['`scratch`', 'Nada', 'Programas compilados e autossuficientes', 'Certificados e fusos horários ficam por sua conta'],
          ],
        },
      },
      {
        heading: 'Imagem oficial, endurecida ou de um desconhecido?',
        body: [
          'O nome no registro diz pouco. Antes de adotar uma base, descubra quem a publica, com que frequência a reconstrói e se há **atestado de procedência** e SBOM junto dela. Em 2026, já existem catálogos gratuitos de imagens endurecidas com essas garantias, como o do Docker, que roda sem root por padrão.',
          'Uma base sem reconstrução envelhece parada. A aplicação não muda, e a lista de falhas cresce toda semana. Prefira poucas bases, mantidas por uma equipe, a cada projeto escolher a sua.',
        ],
      },
      {
        heading: 'Etiqueta é apelido; digest é conteúdo',
        body: [
          'A linha `FROM python:3.13-slim` pede "o que estiver com esse nome hoje". Amanhã pode ser outro conteúdo, quase sempre por um bom motivo, como uma correção. Só que duas construções do mesmo código deixam de ser iguais, e uma etiqueta trocada por má-fé entraria sem aviso.',
          'Com `FROM python:3.13-slim@sha256:...`, o Docker confere o conteúdo e recusa qualquer diferença. A etiqueta fica como lembrete para as pessoas.',
          'O digest tem um preço: ele também congela as falhas. Por isso, prender a base só funciona junto com um robô que proponha a troca do digest, com testes, toda semana. Sem isso, você troca um risco por outro.',
        ],
      },
      {
        heading: 'Rodar como ninguém',
        body: [
          'Sem a instrução `USER`, o programa roda como root. Quem explorar uma falha nele poderá trocar arquivos da aplicação, instalar ferramentas e tentar uma fuga em posição muito melhor.',
          'Use um número: `USER 10001:10001`. O Kubernetes, quando configurado para exigir usuário comum, não consegue confirmar isso a partir de um nome como `app`, e recusa o pod. Deixe os arquivos da aplicação com outro dono, para que o programa não possa alterar a si mesmo.',
        ],
        bullets: [
          '**Raiz só de leitura**: `--read-only` no Docker ou `readOnlyRootFilesystem: true`. Dê ao programa um `/tmp` temporário, se ele precisar.',
          '**Porta alta**: acima de 1024, o programa dispensa capacidades extras. Quem publica a porta 80 é o serviço da frente.',
          '**Escrita declarada**: se o programa grava dados, monte um volume com esse fim. O que ninguém declarou não deveria funcionar.',
        ],
      },
      {
        heading: 'Ler uma varredura sem se afogar',
        body: [
          'A varredura compara os pacotes da imagem com listas de falhas conhecidas. O primeiro relatório costuma trazer centenas de linhas, e a reação comum é ignorar todas. Filtre em três perguntas: a falha tem correção publicada? O pacote é usado pela aplicação, ou veio de carona? A imagem está exposta?',
          'O que veio de carona se resolve **trocando a base**, de uma vez. O que tem correção se resolve reconstruindo. Sobra uma lista curta, que entra na fila da aula 13.3. Para o que não se aplica, registre o motivo em um documento VEX, assunto da aula 22.5, para que a mesma linha não volte na semana seguinte.',
          'Lembre-se do limite: a ferramenta lê o banco de pacotes. Um binário copiado à mão ou baixado com `curl` pode passar sem ser visto. E ela procura falhas conhecidas, e não código malicioso novo.',
        ],
      },
    ],
    workedExample: {
      title: 'abrir as camadas de uma imagem',
      intro: 'Vamos montar duas camadas em memória, como o Docker faria, e comparar o que o container vê com o que o pacote guarda.',
      steps: [
        { text: 'Cada camada é um arquivo `tar`. A segunda contém apenas o marcador que esconde a chave.', code: `import io, tarfile

def camada(arquivos):
    b = io.BytesIO()
    with tarfile.open(fileobj=b, mode="w") as t:
        for nome, texto in arquivos.items():
            info = tarfile.TarInfo(nome)
            info.size = len(texto)
            t.addfile(info, io.BytesIO(texto.encode()))
    return b.getvalue()

imagem = [
    camada({"app/loja.py": "print('ok')", "app/chave.txt": "aurora-chave-ficticia"}),  # COPY . /app
    camada({"app/.wh.chave.txt": ""}),                                                 # RUN rm chave.txt
]` },
        { text: 'Escreva as duas leituras. A primeira aplica as camadas em ordem e respeita os marcadores. A segunda olha cada camada isoladamente, como faz quem procura segredos.', code: `def ler(blob):
    with tarfile.open(fileobj=io.BytesIO(blob)) as t:
        return {m.name: t.extractfile(m).read().decode() for m in t if m.isfile()}

def visao_do_container(camadas):
    final = {}
    for blob in camadas:
        for nome, texto in ler(blob).items():
            pasta, _, base = nome.rpartition("/")
            if base.startswith(".wh."):
                final.pop(f"{pasta}/{base[4:]}", None)
            else:
                final[nome] = texto
    return final

def procurar(camadas, trecho):
    return [(n, nome) for n, blob in enumerate(camadas, 1)
            for nome, texto in ler(blob).items() if trecho in texto]` },
        { text: 'Compare. Depois, repita com a imagem corrigida, em que a chave nunca entrou.', code: `print("o container vê:", sorted(visao_do_container(imagem)))
print("as camadas guardam:", procurar(imagem, "aurora-chave"))

corrigida = [camada({"app/loja.py": "print('ok')"})]     # a chave ficou em outra etapa
print("depois da correção:", procurar(corrigida, "aurora-chave"))` },
        { text: 'A saída é `o container vê: [\'app/loja.py\']`, seguida de `as camadas guardam: [(1, \'app/chave.txt\')]` e, por fim, de uma lista vazia.' },
      ],
      conclusion: 'Para uma imagem de verdade, `docker save nome > imagem.tar` gera o arquivo com todas as camadas. O laboratório 22A, na aula 22.5, usa exatamente esse caminho para conferir o seu trabalho.',
    },
    commonErrors: [
      {
        error: 'Apagar o segredo em uma instrução posterior',
        consequence: 'O arquivo fica legível na camada anterior para todos que baixarem a imagem.',
        detection: 'Exporte com `docker save`, abra as camadas e procure por um trecho do segredo. Procure também em `docker history --no-trunc`.',
      },
      {
        error: 'Prender a base pelo digest e nunca mais mexer',
        consequence: 'A construção é idêntica todos os dias, inclusive nas falhas que já têm correção.',
        detection: 'Veja a data da última troca de digest no histórico do Dockerfile. Mais de um mês sem mudança pede explicação.',
      },
      {
        error: 'Usar a mesma imagem para construir e para rodar',
        consequence: 'Compilador, gerenciador de pacotes e shell chegam à produção e ajudam quem invadir.',
        detection: 'Tente `docker run --rm --entrypoint sh <imagem> -c "which gcc curl pip"`. Cada caminho impresso é algo a justificar.',
      },
    ],
    realWorldCase: {
      title: 'Codecov: da camada esquecida ao pipeline dos clientes',
      year: '2021',
      target: 'Clientes que usavam o Bash Uploader da Codecov',
      impact: 'De 31 de janeiro a 1º de abril de 2021, o script alterado pôde enviar para fora as variáveis de ambiente dos pipelines dos clientes, onde costumam ficar tokens e chaves. A empresa orientou a troca de todas as credenciais expostas.',
      attackVector: 'Uma chave de conta de serviço ficou em uma camada intermediária da imagem pública. Com ela, o invasor modificou o script no armazenamento da empresa, que o servia direto aos usuários.',
      lesson: 'Procure segredos em cada camada antes de publicar e confira o hash do que você baixa. Foi um cliente que comparou os números, e não a empresa, quem percebeu.',
    },
    quickCheck: {
      question: 'Um Dockerfile copia `token.txt`, usa o token e, na instrução seguinte, executa `rm token.txt`. A imagem foi publicada. Qual é a situação?',
      options: [
        'O token foi removido, porque a última camada não o contém mais.',
        'O token só pode ser lido por quem tiver acesso root ao container.',
        'O token está em uma camada, e precisa ser trocado agora mesmo.',
        'O token foi removido, desde que a imagem tenha sido comprimida.',
      ],
      correctIndex: 2,
      explanation: 'A remoção cria uma camada que esconde o arquivo, e a anterior segue no pacote. Quem baixa a imagem lê as camadas sem ligar o container, então root não importa. A compressão não apaga conteúdo.',
    },
    extraChecks: [
      {
        question: 'A varredura aponta 180 falhas. Destas, 160 estão em pacotes da distribuição que a aplicação nunca chama. Por onde começar?',
        options: [
          'Pela troca da base por uma mínima, que elimina a maioria delas.',
          'Pela abertura de 180 chamados, um para cada falha encontrada.',
          'Pelo desligamento da varredura, já que quase tudo é ruído.',
          'Pela falha de maior nota, seguindo a lista de cima para baixo.',
        ],
        correctIndex: 0,
        explanation: 'Uma mudança resolve 160 linhas e deixa visível o que importa. Chamados um a um gastam semanas, a nota sozinha não diz se há caminho até a falha, e desligar a ferramenta esconde as 20 restantes.',
      },
      {
        question: 'Um pod com `runAsNonRoot: true` é recusado, embora o Dockerfile tenha `USER app`. Qual é a causa mais provável?',
        options: [
          'O usuário `app` precisa existir também em cada nó do cluster.',
          'O Kubernetes só aceita imagens que rodam com o usuário 1000.',
          'O campo `runAsNonRoot` exige que a imagem não tenha shell.',
          'O nome não prova qual é o UID; a imagem deve usar um número.',
        ],
        correctIndex: 3,
        explanation: 'O nó lê a configuração da imagem e não resolve o nome, que poderia até ser um apelido do UID 0. Com `USER 10001`, a verificação é direta. Qualquer número diferente de zero serve, e o nó não precisa conhecer o usuário.',
      },
      {
        question: 'O que se ganha ao trocar `FROM base:2` por `FROM base:2@sha256:...`?',
        options: [
          'A base passa a ser atualizada sozinha a cada correção.',
          'A construção recusa um conteúdo diferente do avaliado.',
          'A imagem final fica menor, porque reaproveita camadas.',
          'A base fica livre de falhas conhecidas naquele momento.',
        ],
        correctIndex: 1,
        explanation: 'O digest garante que é a mesma base, boa ou ruim. Ele impede a troca silenciosa e também a atualização, que precisa vir de um processo próprio. Tamanho e falhas dependem do conteúdo escolhido.',
      },
      {
        question: 'A construção precisa de uma credencial para baixar um pacote interno. Qual opção não a deixa em nenhuma camada nem na configuração?',
        options: [
          'Passar a credencial com `ARG` e não usá-la em `ENV`.',
          'Copiar o arquivo e apagá-lo ao final do Dockerfile.',
          'Montar o segredo só na instrução que faz o download.',
          'Guardar a credencial em Base64 dentro do repositório.',
        ],
        correctIndex: 2,
        explanation: 'O segredo montado existe apenas durante aquela instrução. O `ARG` aparece no histórico, a cópia fica na camada, e Base64 é só outra forma de escrever o mesmo texto.',
      },
    ],
    sources: [
      { title: 'Codecov: análise de causa raiz, abril de 2021', url: 'https://about.codecov.io/apr-2021-post-mortem/' },
      { title: 'Docker: segredos na construção', url: 'https://docs.docker.com/build/building/secrets/' },
      { title: 'Docker: boas práticas de construção', url: 'https://docs.docker.com/build/building/best-practices/' },
      { title: 'OCI: formato das camadas', url: 'https://github.com/opencontainers/image-spec/blob/main/layer.md' },
      { title: 'Distroless: imagens sem shell', url: 'https://github.com/GoogleContainerTools/distroless' },
    ],
  },
  {
    id: 'l-29-03',
    title: 'Kubernetes: Quem Pode Pedir o Quê ao Cluster',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'As quatro decisões que protegem um cluster: quem fala com a API, o que um pod pode ser, com quem ele conversa e o que é barrado na entrada.',
    objectives: [
      'Encontrar permissões de RBAC que levam ao controle do cluster',
      'Aplicar o perfil Restricted do Pod Security sem derrubar as aplicações',
      'Escrever políticas de rede que partem do bloqueio e abrem o necessário',
    ],
    sections: [
      {
        heading: 'O porteiro que lia todos os segredos',
        body: [
          '24 de março de 2025. A empresa Wiz divulga falhas no Ingress NGINX, a porta de entrada web de mais de 40% dos clusters. Um componente dele revisava configurações antes de aceitá-las, e podia ser levado a **executar código** de quem o alcançasse pela rede interna.',
          'Não era preciso senha. Na instalação padrão, esse componente lia os segredos do cluster **inteiro**.',
          'A falha abriu a porta. O estrago veio de duas escolhas comuns: rede interna sem divisões e uma conta de serviço que podia ler tudo.',
        ],
      },
      {
        heading: 'Tudo é um pedido à API',
        body: [
          'O Kubernetes é um banco de desejos com uma API na frente. Você declara "quero três cópias deste programa", e os componentes trabalham para que isso seja verdade. Pessoas, pipelines e os próprios programas falam com a mesma API.',
          'Cada pedido passa por três perguntas, nesta ordem: **quem é você** (autenticação), **você pode** (autorização, em geral com RBAC) e **este objeto é aceitável** (admissão). Só então ele é gravado no `etcd`, o banco do cluster.',
        ],
        diagram: {
          title: 'o caminho de um pedido até virar container',
          actors: ['Pipeline', 'API do cluster', 'Admissão', 'etcd', 'Nó'],
          steps: [
            { from: 0, to: 1, label: 'Criar um Deployment, com token' },
            { from: 1, to: 1, label: 'Token válido? RBAC permite?', tone: 'defense' },
            { from: 1, to: 2, label: 'O pod cumpre as regras?' },
            { from: 2, to: 1, label: 'Recusa: container privilegiado', tone: 'defense' },
            { from: 0, to: 1, label: 'Pedido corrigido' },
            { from: 1, to: 3, label: 'Grava o objeto' },
            { from: 4, to: 1, label: 'O nó busca o que deve rodar' },
          ],
          caption: 'Quem escreve direto no etcd ou fala direto com o nó pula as três perguntas. Por isso, esses dois caminhos precisam estar fechados.',
        },
      },
      {
        heading: 'RBAC: verbo, recurso e lugar',
        body: [
          'Uma **Role** lista verbos sobre recursos dentro de um namespace. Uma **ClusterRole** faz o mesmo para o cluster. Os **bindings** ligam o papel a uma pessoa, a um grupo ou a uma **conta de serviço**, a identidade de um programa.',
          'O RBAC só soma. Não existe regra de negação: se algum vínculo permite, está permitido. Por isso, revisar um papel isolado não basta; é preciso juntar todos os vínculos de cada conta. Alguns pares de verbo e recurso valem muito mais do que parecem:',
        ],
        table: {
          headers: ['Permissão', 'Parece', 'É'],
          rows: [
            ['`list` em `secrets`', 'Ver os nomes', 'A resposta traz o conteúdo de todos'],
            ['`create` em `pods`', 'Publicar um programa', 'Usar qualquer segredo e conta de serviço do namespace'],
            ['`get` em `nodes/proxy`', 'Ler métricas', 'Executar comandos nos pods do nó, sem passar pela auditoria'],
            ['`impersonate`, `bind`, `escalate`', 'Tarefas de suporte', 'Assumir ou conceder poder que a conta não tem'],
            ['`*` em `*`', 'Praticidade', 'Controle total, inclusive de recursos que ainda serão criados'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O grupo que não aparece nas revisões',
          text: 'Membros de `system:masters` ignoram o RBAC por completo, e apagar vínculos não retira esse acesso. Guarde esse certificado para emergências, fora do uso diário, como a conta de emergência que você viu nas aulas de identidade.',
        },
      },
      {
        heading: 'O token que ninguém pediu',
        body: [
          'Por padrão, cada pod recebe um token da conta de serviço do namespace, montado como arquivo. A maioria dos programas nunca fala com a API. Para um invasor, esse arquivo é o primeiro lugar a olhar.',
          'Escreva `automountServiceAccountToken: false` e ligue só onde houver uso. Quando houver, crie uma conta **por aplicação**. Dar poder à conta `default` significa dar o mesmo poder a todo pod do namespace que não declarou outra.',
        ],
      },
      {
        heading: 'Pod Security: três perfis e três modos',
        body: [
          'Os **Pod Security Standards** definem três perfis. **Privileged** não limita nada e serve a componentes da infraestrutura. **Baseline** barra o que quase ninguém deveria usar: container privilegiado, namespaces do hospedeiro, pastas do nó. **Restricted** exige as boas práticas da aula 22.1: usuário comum, todas as capacidades retiradas, sem ganho de privilégio e com seccomp.',
          'O controle já vem no cluster e se liga com etiquetas no namespace. Há três modos: `enforce` recusa, `warn` avisa quem enviou e `audit` registra. Comece com `enforce: baseline` e `warn: restricted`. Corrija o que os avisos mostrarem e só então suba a exigência.',
          'Dois detalhes evitam sustos. O `enforce` age sobre o **pod**, e não sobre o Deployment: o Deployment é aceito, e as cópias não sobem. Olhe os eventos. E o Restricted **não** exige raiz só de leitura nem digest na imagem; se você quer isso, precisa de outra regra.',
        ],
      },
      {
        heading: 'Rede: comece fechado',
        body: [
          'Sem política, qualquer pod fala com qualquer pod, de qualquer namespace, e com a internet. No caso da abertura, era só isso que faltava ao atacante.',
          'Uma **NetworkPolicy** funciona por seleção. Enquanto nenhuma política seleciona um pod, tudo passa. Quando a primeira o seleciona para entrada, só entra o que alguma política permitir. Elas também só somam. O ponto de partida é uma política que seleciona todos (`podSelector: {}`) nos dois sentidos e não permite nada. Depois, abra o necessário.',
        ],
        bullets: [
          '**Libere o DNS** na saída, ou nada mais funcionará, e o erro parecerá ser da aplicação.',
          '**Escreva os dois lados**: a saída de `web` para `banco` e a entrada em `banco` vinda de `web`.',
          '**Cuidado com os traços do YAML**: `namespaceSelector` e `podSelector` no mesmo item significam "e". Em itens separados, significam "ou", e a regra fica muito mais aberta.',
          '**Confirme que há quem aplique**: a política depende do componente de rede. Sem suporte, ela é aceita e **ignorada**, sem erro. Teste com uma conexão que deveria falhar.',
        ],
      },
      {
        heading: 'Admissão: a última porta antes de existir',
        body: [
          'O que os perfis não cobrem cabe em uma política de admissão. Desde a versão 1.30, o próprio Kubernetes traz a `ValidatingAdmissionPolicy`, com regras curtas na linguagem CEL. Exemplo: `object.spec.template.spec.containers.all(c, c.image.contains("@sha256:"))` recusa imagens sem digest. Na 1.36, ficou estável também a versão que altera objetos.',
          'Para conferir **assinatura e procedência** de imagens, use um componente dedicado, como o Kyverno ou o policy-controller do Sigstore. A aula 22.5 explica o que exigir deles.',
          'Lembre-se da lição do Ingress NGINX: quem decide a admissão recebe dados de todos e costuma ter muito poder. Limite na rede quem o alcança e dê a ele só a leitura necessária. Defina também o que ocorre se ele cair: aceitar tudo ou parar as publicações. As duas escolhas têm custo, e a decisão deve ser sua, e não do valor padrão.',
        ],
      },
      {
        heading: 'Segredos, versões e o que já se aposentou',
        body: [
          'Um Secret do Kubernetes vem em Base64, que é uma forma de escrever, e não uma cifra. Ative a cifra em repouso no `etcd` e prefira montar o segredo como arquivo. Melhor ainda, use credenciais curtas, buscadas pela identidade do pod, como na aula 21.2.',
          'O projeto mantém só as **três versões mais recentes**. Em dezembro de 2026, com a chegada da 1.38, são 1.38, 1.37 e 1.36, mais a 1.35 em fim de vida até fevereiro. Cada uma recebe correções por cerca de um ano. Atualizar precisa ser rotina.',
          'Confira também dois aposentados que continuam instalados por aí. O **Ingress NGINX** deixou de receber correções em março de 2026; o caminho indicado é a Gateway API ou outro controlador. O **Kubernetes Dashboard** foi arquivado em janeiro de 2026. Os dois seguem funcionando, e é esse o perigo.',
        ],
      },
    ],
    workedExample: {
      title: 'que contas podem tomar o namespace?',
      intro: 'O programa cruza papéis e vínculos e aponta as combinações da tabela. Os dados são fictícios e têm a mesma forma de regras reais: verbos e recursos.',
      steps: [
        { text: 'Descreva os papéis e quem os recebe. Repare que nenhum nome parece perigoso.', code: `def regra(verbos, recursos):
    return {"verbs": verbos.split(), "resources": recursos.split()}

PAPEIS = {
    "leitor-de-config": [regra("get list", "configmaps")],
    "painel":           [regra("get list watch", "pods services"), regra("list", "secrets")],
    "entregador":       [regra("get create patch", "deployments")],
    "monitor":          [regra("get", "nodes/proxy")],
    "tudo":             [regra("*", "*")],
}
VINCULOS = [  # (conta de serviço, papel, alcance)
    ("loja/web", "leitor-de-config", "loja"),
    ("loja/painel", "painel", "loja"),
    ("ci/robo", "entregador", "loja"),
    ("infra/coletor", "monitor", "cluster"),
    ("infra/legado", "tudo", "cluster"),
]` },
        { text: 'Defina o que é perigoso como pares de verbos e recursos. O `*` casa com qualquer pedido.', code: `CARGAS = {"pods", "deployments", "daemonsets", "statefulsets", "jobs", "cronjobs"}
PERIGOS = [
    ({"get", "list", "watch"}, {"secrets"}, "lê segredos"),
    ({"create", "patch", "update"}, CARGAS, "cria cargas: herda segredos e contas do namespace"),
    ({"get", "create"}, {"nodes/proxy"}, "executa comandos em qualquer pod do nó, sem auditoria"),
    ({"bind", "escalate", "impersonate"}, {"roles", "clusterroles", "users", "groups"}, "aumenta o próprio poder"),
]

def casa(pedidos, concedidos):
    return "*" in concedidos or bool(pedidos & set(concedidos))

def perigos(papel):
    return [texto for verbos, recursos, texto in PERIGOS
            if any(casa(verbos, r["verbs"]) and casa(recursos, r["resources"]) for r in PAPEIS[papel])]` },
        { text: 'Cruze os vínculos e diga o alcance.', code: `for conta, papel, alcance in VINCULOS:
    for texto in perigos(papel):
        onde = "no cluster inteiro" if alcance == "cluster" else f"no namespace {alcance}"
        print(f"{conta}: {texto} ({onde})")` },
        { text: 'O `web` não aparece. O `painel` lê segredos, embora só precisasse listar pods. O `robo` da esteira cria cargas. O `coletor`, que "só lê métricas", executa comandos em qualquer pod do nó. O `legado` aparece quatro vezes.' },
        { text: 'Em um cluster seu, a pergunta equivalente é `kubectl auth can-i --list --as=system:serviceaccount:loja:painel -n loja`. Este comando não foi executado aqui, porque o exemplo não usa um cluster.' },
      ],
      conclusion: 'O `robo` precisa mesmo criar cargas, então a permissão fica. O que muda é o entorno: um namespace só para ele publicar, admissão que recuse pods perigosos e nenhum segredo alheio por perto.',
    },
    commonErrors: [
      {
        error: 'Dar cluster-admin a um programa para acabar com um erro de permissão',
        consequence: 'Uma falha nesse programa entrega o cluster, com todos os segredos.',
        detection: 'Liste os `ClusterRoleBinding` que apontam para `cluster-admin`. Cada conta de serviço na lista precisa de um motivo escrito.',
      },
      {
        error: 'Criar NetworkPolicy em um cluster cuja rede não a aplica',
        consequence: 'Todos acreditam na separação, e o tráfego passa livre.',
        detection: 'Aplique o bloqueio total em um namespace de teste e tente conectar a partir de outro. Se conectar, a política é decorativa.',
      },
      {
        error: 'Ligar o perfil Restricted direto em produção',
        consequence: 'Nada cai na hora. No próximo reinício, os pods são recusados, e a aplicação desaparece aos poucos.',
        detection: 'Antes, use `kubectl label --dry-run=server --overwrite ns <nome> pod-security.kubernetes.io/enforce=restricted` e leia os avisos sobre os pods existentes.',
      },
    ],
    realWorldCase: {
      title: 'IngressNightmare: da rede interna a todos os segredos',
      year: '2025',
      target: 'Clusters com o controlador Ingress NGINX',
      cveOrRef: 'CVE-2025-1974 e outras quatro',
      impact: 'A Wiz estimou que 43% dos ambientes em nuvem eram vulneráveis e achou mais de 6.500 clusters com o componente exposto à internet. A falha principal recebeu nota 9,8.',
      attackVector: 'O webhook de admissão aceitava pedidos sem autenticação de qualquer ponto da rede dos pods. Uma configuração preparada era inserida no NGINX e, durante o teste dela, executava código com a conta do controlador, que lia segredos de todos os namespaces.',
      lesson: 'Isole os componentes de admissão na rede, limite o que a conta deles lê e tenha um plano para trocar peças sem manutenção. Um ano depois, o projeto foi encerrado.',
    },
    browserLab: manifestLab,
    quickCheck: {
      question: 'Uma conta de serviço só tem `list` em `secrets`, sem `get`. A equipe diz que ela "vê os nomes, e não os valores". O que responder?',
      options: [
        'Está certo: ler o conteúdo de um segredo exige o verbo `get`.',
        'Está certo, desde que a cifra em repouso do etcd esteja ativa.',
        'Está errado só se a conta estiver no grupo `system:masters`.',
        'Está errado: a listagem devolve os objetos com o conteúdo.',
      ],
      correctIndex: 3,
      explanation: 'A resposta de `list` inclui os objetos completos, e `watch` também. A cifra em repouso protege o disco, e não quem pergunta pela API. O grupo citado daria acesso a tudo, mas não é necessário aqui.',
    },
    extraChecks: [
      {
        question: 'O namespace recebeu `enforce: restricted`. O Deployment foi aceito, mas nenhuma cópia nova aparece. Onde olhar?',
        options: [
          'Nos eventos do ReplicaSet, que mostram os pods sendo recusados.',
          'No registro da imagem, que deve ter bloqueado o download dela.',
          'Na política de rede, que impede a criação de pods sem permissão.',
          'No RBAC de quem publicou, que não pode criar o Deployment.',
        ],
        correctIndex: 0,
        explanation: 'O modo `enforce` avalia o pod. O Deployment passa, e a recusa surge quando o controlador tenta criar as cópias. Se faltasse RBAC, o próprio Deployment teria sido negado. Política de rede não impede criação.',
      },
      {
        question: 'Uma política permite entrada no `banco` com `namespaceSelector: {time: loja}` em um item e `podSelector: {app: web}` em outro. Quem entra?',
        options: [
          'Só os pods `web` que estejam em namespaces do time loja.',
          'Ninguém, porque dois seletores em itens distintos se anulam.',
          'Todo pod do time loja e também os `web` do próprio namespace.',
          'Todo pod do cluster, porque o segundo item não tem namespace.',
        ],
        correctIndex: 2,
        explanation: 'Itens separados significam "ou". O primeiro libera todos os pods dos namespaces do time, e o segundo, os `web` do namespace da política. Para exigir as duas condições, os seletores ficam no mesmo item.',
      },
      {
        question: 'O pipeline precisa publicar no namespace `loja`. Qual combinação limita melhor o dano se o token dele vazar?',
        options: [
          'Token com `cluster-admin`, trocado manualmente a cada 90 dias.',
          'RoleBinding no `loja`, com admissão que exige pods restritos.',
          'ClusterRoleBinding que permite criar pods em todo o cluster.',
          'RoleBinding no `loja`, sem regra de admissão, por ser interno.',
        ],
        correctIndex: 1,
        explanation: 'O vínculo no namespace limita o lugar, e a admissão limita o que pode ser criado ali. Sem ela, quem cria pods ainda pode pedir um privilegiado e chegar ao nó. A troca a cada 90 dias deixa uma janela longa.',
      },
      {
        question: 'Em dezembro de 2026, um cluster ainda usa o Ingress NGINX, e nenhuma falha conhecida está aberta. Qual é a melhor decisão?',
        options: [
          'Manter, porque um projeto estável não precisa de correções.',
          'Desligar hoje, mesmo sem outro caminho para os clientes.',
          'Manter e bloquear apenas o webhook dele na rede interna.',
          'Planejar a troca com data e reduzir a exposição até lá.',
        ],
        correctIndex: 3,
        explanation: 'O projeto foi encerrado: a próxima falha não terá correção. Isolar o webhook ajuda agora, mas não resolve o futuro. Desligar sem alternativa causa a queda que se queria evitar.',
      },
    ],
    sources: [
      { title: 'Kubernetes: boas práticas de RBAC', url: 'https://kubernetes.io/docs/concepts/security/rbac-good-practices/' },
      { title: 'Kubernetes: Pod Security Standards', url: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/' },
      { title: 'Kubernetes: políticas de rede', url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/' },
      { title: 'Kubernetes: CVE-2025-1974 no ingress-nginx', url: 'https://kubernetes.io/blog/2025/03/24/ingress-nginx-cve-2025-1974/' },
      { title: 'Kubernetes: declaração sobre o fim do Ingress NGINX', url: 'https://kubernetes.io/blog/2026/01/29/ingress-nginx-statement/' },
    ],
  },
  ...supplyLessonsPart2,
];

export const supplyModule: CourseModule = {
  id: 'mod-29',
  number: '22',
  title: 'Containers, Kubernetes & Cadeia de Suprimentos',
  subtitle: 'Do commit à produção com origem comprovada: isolar containers, limitar o cluster, proteger o pipeline e verificar o que entra, com dois laboratórios.',
  category: 'cloud-devsecops',
  aiFocus: false,
  icon: 'Cloud',
  accentColor: 'sky',
  estimatedHours: 285 / 60,
  tags: ['Containers', 'Kubernetes', 'RBAC', 'CI/CD', 'SBOM', 'SLSA', 'Sigstore', 'Falco'],
  lessons,
};

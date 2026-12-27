import { Lesson } from '../types/course';

export const incidentLessonsPart2: Lesson[] = [
  {
    id: 'l-22-04',
    title: 'Forense de Disco: A Linha do Tempo que o Invasor Tentou Apagar',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Copiar um disco sem alterá-lo, provar que a cópia é fiel, recuperar o que foi apagado e contar a história em ordem.',
    objectives: [
      'Coletar uma imagem com hash e registro de custódia',
      'Ler os horários de um arquivo e reconhecer um que foi falsificado',
      'Combinar arquivos, logs e artefatos em uma única linha do tempo em UTC',
    ],
    sections: [
      {
        heading: 'Três horas e vinte de erros no log',
        body: [
          '27 de junho de 2017. O NotPetya se espalha a partir da Ucrânia, por atualizações de um programa de contabilidade, o M.E.Doc. A equipe Talos, da Cisco, analisa o servidor de atualizações.',
          'O invasor tinha desviado o tráfego para uma máquina dele e depois **restaurado o arquivo de configuração original**. A versão alterada sumiu. Mas o log de erros guardou falhas dessa ligação, das 09:11 às 12:31 UTC. O arquivo restaurado tinha horário de 12:33.',
          'Dois minutos separam o fim dos erros e a limpeza. O conteúdo foi apagado. A história ficou nos horários.',
        ],
      },
      {
        heading: 'A primeira regra: não mexa no original',
        body: [
          'Abrir um arquivo pode mudar o horário de acesso. Ligar o computador muda milhares de arquivos. Por isso, a perícia trabalha em uma **imagem**: uma cópia bit a bit do disco, que inclui o espaço livre, onde moram os arquivos apagados. Copiar e colar pastas não serve, porque leva só o que está visível.',
          'Com um disco físico, use um **bloqueador de escrita**, um adaptador que permite ler e impede gravar. Com uma máquina virtual, use o instantâneo do disco. Em ambos os casos, calcule o **hash** na coleta. Se um único bit mudar depois, o hash muda também.',
          'Guarde o original em lugar trancado, faça uma cópia de trabalho e analise a cópia. Se o disco usa cifra completa, como BitLocker ou LUKS, obtenha a chave de recuperação ou faça a coleta com o sistema ligado. Sem a chave, uma imagem perfeita é só ruído.',
        ],
        diagram: {
          title: 'da coleta à análise, com prova em cada passo',
          actors: ['Coletor', 'Disco original', 'Cofre', 'Analista'],
          steps: [
            { from: 0, to: 1, label: 'Lê com bloqueio de escrita' },
            { from: 1, to: 0, label: 'Imagem bit a bit' },
            { from: 0, to: 0, label: 'Calcula e anota o SHA-256', tone: 'defense' },
            { from: 0, to: 2, label: 'Entrega com registro assinado' },
            { from: 2, to: 3, label: 'Cópia de trabalho' },
            { from: 3, to: 3, label: 'Confere o hash antes de abrir', tone: 'defense' },
          ],
          caption: 'Se alguém perguntar, um ano depois, se a prova foi alterada, a resposta está no hash e nas assinaturas.',
        },
      },
      {
        heading: 'Cadeia de custódia',
        body: [
          'A **cadeia de custódia** é o histórico da evidência: quem coletou, quando, como, onde ficou guardada e quem a recebeu. Pode ser uma folha simples. O que não pode é ter um buraco.',
          'Nem todo incidente chega à Justiça, e o NIST reconhece que a formalidade completa nem sempre é aplicada. Ainda assim, você raramente sabe no primeiro dia se o caso vai virar demissão, processo ou acionamento de seguro. Registrar custa cinco minutos. Refazer a coleta costuma ser impossível.',
        ],
        bullets: [
          'Item, número de série e local em que estava.',
          'Data, hora em UTC e diferença do relógio da máquina para a hora certa.',
          'Ferramenta, versão e hash do resultado.',
          'Nome e assinatura de quem entregou e de quem recebeu.',
        ],
      },
      {
        heading: 'Os quatro horários de um arquivo',
        body: [
          'O sistema guarda até quatro horários por arquivo. As ferramentas os abreviam como **MACB**. Cada um responde a uma pergunta, e a graça está na diferença entre eles.',
        ],
        table: {
          headers: ['Letra', 'O que muda', 'Cuidado'],
          rows: [
            ['M (modificação)', 'O conteúdo', 'Qualquer programa pode definir o valor que quiser'],
            ['A (acesso)', 'A leitura', 'Muitos sistemas adiam ou desligam essa gravação'],
            ['C (mudança)', 'O registro do arquivo: dono, permissão, nome, conteúdo', 'No Linux, é **mudança**, e não criação'],
            ['B (nascimento)', 'A criação naquele disco', 'Nem todo sistema de arquivos ou ferramenta mostra'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O relógio falsificado',
          text: 'Mudar o horário de modificação é trivial: no Linux, `touch -r` copia o de outro arquivo. A técnica se chama timestomping. Ao fazer isso, o próprio ato atualiza o horário C, que os comandos comuns não deixam escolher. Um arquivo "de 2024" com C de ontem à noite merece atenção.',
        },
      },
      {
        heading: 'O que sobra de um arquivo apagado',
        body: [
          'Apagar costuma remover o nome e marcar o espaço como livre. O conteúdo continua lá até ser sobrescrito. Se o registro do arquivo ainda aponta para os blocos, a recuperação é direta. Se não aponta, resta o **carving**: procurar no espaço livre por inícios e fins conhecidos, como o cabeçalho de um PDF.',
          'Dois fatos mudaram esse jogo. Sistemas como o ext4 costumam limpar os ponteiros na remoção. E SSDs recebem o aviso de que o espaço está livre e podem descartar os blocos em pouco tempo. Quanto antes a máquina parar de gravar, maior a chance. E não instale a ferramenta de recuperação no disco que você quer recuperar.',
        ],
      },
      {
        heading: 'Onde o Linux e o Windows guardam pistas',
        body: [
          'Além dos arquivos do invasor, procure as marcas que o próprio sistema deixa. Nenhuma basta sozinha.',
        ],
        table: {
          headers: ['Pergunta', 'No Linux', 'No Windows'],
          rows: [
            ['Quem entrou?', '`auth.log` ou journal, `wtmp`', 'Eventos 4624 e 4625'],
            ['O que foi executado?', 'Histórico do shell, auditd', 'Prefetch, evento 4688, Amcache como indício'],
            ['Como ele volta?', 'cron, timers e serviços do systemd, `authorized_keys`', 'Tarefas agendadas, serviços, chaves Run do Registro'],
            ['O que foi aberto?', 'Horários de acesso, quando existem', 'Atalhos recentes (LNK) e Jump Lists'],
            ['O que mudou no disco?', 'Horários M, C e B dos inodes', 'Tabela MFT e o diário USN do NTFS'],
          ],
        },
      },
      {
        heading: 'Ausência também é pista, com cuidado',
        body: [
          'Um histórico de comandos vazio pode indicar limpeza, ou uma conta que nunca foi usada. O histórico do shell é texto comum: o dono pode editar, apagar ou desligar. Trate-o como depoimento, e não como gravação.',
          'O mesmo vale para o que aponta para a execução. O Prefetch registra programas executados e vem desligado em muitos servidores Windows. O Amcache mostra que um programa **esteve** na máquina, o que não prova que rodou. Escreva o que o artefato sustenta: "há registro da presença", "há registro da execução".',
          'Procure confirmação em um lugar que o invasor não alcança: o firewall, o DNS, o coletor central de logs.',
        ],
      },
      {
        heading: 'Montar a linha do tempo',
        body: [
          'A aula B1.4 mostrou como escrever uma linha do tempo a partir de logs. Agora você soma milhares de horários de arquivos. Ferramentas como `fls` e `mactime`, do Sleuth Kit, extraem os horários de uma imagem. O **Plaso** faz o mesmo com dezenas de formatos. O Autopsy oferece isso em janelas.',
          'O resultado tem linhas demais. Comece por um **ponto fixo**, um fato de que você tem certeza, como o horário do alerta. Olhe 15 minutos antes e depois. Cada achado vira um novo ponto fixo. Depois, selecione as poucas linhas que contam a história e escreva a fonte e o grau de certeza de cada uma.',
        ],
        bullets: [
          'Converta tudo para UTC **antes** de juntar. Logs antigos do Linux nem dizem o fuso.',
          'Anote a diferença do relógio de cada máquina.',
          'Prefira duas fontes independentes para cada fato importante.',
          'Deixe visíveis os buracos: "sem registros entre 04:52 e 05:01".',
        ],
      },
      {
        heading: 'Saber quando parar',
        body: [
          'A perícia responde a perguntas, e perguntas infinitas nunca terminam. Combine com o líder o que precisa ser respondido: como entrou, até onde foi, o que levou, se ainda tem acesso. Quando elas tiverem resposta, com a certeza possível, escreva o relatório.',
          'Separe também o que você **não** conseguiu saber e o motivo. No laboratório, você fará o ciclo inteiro em um servidor pequeno: conferir o hash, trabalhar na cópia, achar a entrada, desmascarar um horário falso, recuperar um arquivo e entregar a linha do tempo.',
        ],
      },
    ],
    workedExample: {
      title: 'desmascarar um horário falso',
      intro: 'Vamos falsificar o horário de um arquivo em uma pasta temporária, detectar o truque e juntar três fontes com fusos diferentes. Funciona em Linux e macOS.',
      steps: [
        {
          text: 'Crie um arquivo agora e finja que ele é de 2024. O hash não muda, porque só o registro foi alterado.',
          code: `import hashlib, os, tempfile
from datetime import datetime, timedelta, timezone

pasta = tempfile.TemporaryDirectory()
alvo = os.path.join(pasta.name, "relatorio.txt")
with open(alvo, "w") as f:
    f.write("exemplo inofensivo\\n")

def resumo(caminho):
    with open(caminho, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()

antes = resumo(alvo)
falso = datetime(2024, 3, 5, 9, tzinfo=timezone.utc).timestamp()
os.utime(alvo, (falso, falso))
print("Conteúdo igual:", resumo(alvo) == antes)`,
        },
        {
          text: 'Compare os horários M e C. Uma diferença grande não prova má-fé, mas diz onde olhar.',
          code: `s = os.stat(alvo)
print("Modificação:", datetime.fromtimestamp(s.st_mtime, timezone.utc).date())
print("C é de hoje:", datetime.fromtimestamp(s.st_ctime, timezone.utc).date() == datetime.now(timezone.utc).date())
print("Suspeito:   ", s.st_ctime - s.st_mtime > 86400)`,
        },
        {
          text: 'Agora junte três fontes fictícias. Cada uma grava a hora de um jeito: local sem fuso, com fuso e em segundos.',
          code: `SP = timezone(timedelta(hours=-3))
fatos = [
    (datetime(2026, 11, 3, 22, 15, 30, tzinfo=SP), "auth.log (hora local)", "senha aceita: fiscal"),
    (datetime.strptime("03/Nov/2026:22:31:05 -0300", "%d/%b/%Y:%H:%M:%S %z"), "access.log", "painel acessado"),
    (datetime.fromtimestamp(1793755281, timezone.utc), "inode, horário C", "programa alterado"),
]
for quando, fonte, fato in sorted(fatos):
    print(quando.astimezone(timezone.utc).strftime("%d/%m %H:%M:%SZ"), "|", fonte, "|", fato)`,
        },
        {
          text: 'A saída completa:',
          code: `# Conteúdo igual: True
# Modificação: 2024-03-05
# C é de hoje: True
# Suspeito:    True
# 04/11 01:15:30Z | auth.log (hora local) | senha aceita: fiscal
# 04/11 01:21:21Z | inode, horário C | programa alterado
# 04/11 01:31:05Z | access.log | painel acessado`,
        },
        { text: 'Sem converter o fuso, a entrada apareceria às 22:15 do dia 3 e a alteração à 01:21 do dia 4, três horas depois. Seis minutos virariam uma madrugada inteira, e você procuraria um segundo acesso que não existiu.' },
      ],
      conclusion: 'Instalar um pacote também cria arquivos com M antigo e C novo, e por isso a regra gera falsos positivos. Compare com os vizinhos: em uma pasta em que tudo foi instalado no mesmo dia, o arquivo com C diferente é o que interessa.',
    },
    commonErrors: [
      {
        error: 'Analisar o disco original, "só para dar uma olhada"',
        consequence: 'Horários mudam, blocos apagados são sobrescritos, e ninguém consegue separar o que fez o invasor do que fez você.',
        detection: 'Recalcule o hash da evidência e compare com o registro de custódia. Se diferir, a análise anterior perde força.',
      },
      {
        error: 'Ler ctime como "hora de criação" no Linux',
        consequence: 'Uma simples troca de permissão vira "arquivo criado", e a linha do tempo inventa um fato.',
        detection: 'Rode `stat` em um arquivo de teste, faça `chmod` e rode de novo. O campo de mudança andou, e o arquivo é o mesmo.',
      },
      {
        error: 'Misturar logs em hora local com horários em UTC',
        consequence: 'A ordem dos fatos se inverte, e o efeito aparece antes da causa.',
        detection: 'Ache um fato que apareça em duas fontes, como um acesso registrado no servidor e no firewall. Os horários precisam bater.',
      },
    ],
    lab: {
      id: '15A',
      title: 'O servidor que alguém arrumou',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/forense/servidor-invadido',
      safety: 'a imagem é gerada por um script, com dados inventados e sem programa malicioso. O container roda sem rede.',
      goal: 'Você recebe a imagem de disco de um servidor invadido. Descubra como entraram, o que deixaram para voltar, o que apagaram e quantas pessoas foram afetadas. No fim, entregue a linha do tempo, com a evidência original intacta.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/forense/servidor-invadido
docker compose up --build -d
docker exec -it sentinela-forense bash`,
        },
        {
          text: 'Confira o hash com o registro de custódia e faça a cópia de trabalho. Daqui em diante, use só a cópia.',
          code: `cat /lab/custodia.txt
sha256sum evidencia/servidor.img
cp evidencia/servidor.img trabalho/copia.img`,
        },
        { text: 'Liste os arquivos e leia os logs. O número que o `fls` mostra é o inode, que você passa ao `icat`. Descubra o fuso do servidor antes de anotar qualquer hora.', code: 'fls -r -p trabalho/copia.img' },
        {
          text: 'Gere a linha do tempo dos arquivos e procure horários que não combinam entre si.',
          code: `fls -r -m / trabalho/copia.img > trabalho/corpo.txt
mactime -b trabalho/corpo.txt -d -z UTC 2026-12-12`,
        },
        { text: 'Recupere o arquivo apagado que tem dados, conte as pessoas diferentes e descubra quem o baixou.', code: 'fls -r -d -p trabalho/copia.img' },
        { text: 'Preencha `respostas.txt` e `linha-do-tempo.csv` com o `nano` e confira. São 15 verificações, incluindo a integridade da evidência.', code: 'python3 /lab/verificar.py' },
        { text: 'Saia do container e encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'a linha do tempo em UTC, as respostas com 15 de 15 e um parágrafo com o que a evidência **não** permite afirmar.',
    },
    realWorldCase: {
      title: 'M.E.Doc: a investigação do servidor que espalhou o NotPetya',
      year: '2017',
      target: 'M.E.Doc, fabricante ucraniana de programa de contabilidade, e seus clientes',
      cveOrRef: 'Cisco Talos, "The MeDoc Connection"',
      impact: 'O servidor de atualizações serviu de porta para um programa destrutivo que atingiu empresas dentro e fora da Ucrânia.',
      attackVector: 'O invasor usou credenciais roubadas de um administrador, obteve poder total e alterou o servidor web para desviar o tráfego de atualizações. Uma porta dos fundos já vinha em atualizações desde abril. No mesmo dia do ataque, ele restaurou a configuração e apagou a máquina de apoio.',
      lesson: 'O horário de um arquivo restaurado, os erros do servidor web e os registros de acesso, lidos juntos, revelaram o desvio e a janela do ataque. Guarde logs de erro: eles registram o que o invasor não planejou.',
    },
    quickCheck: {
      question: 'Em `/usr/local/bin`, um programa tem modificação de 2025 e mudança (C) de ontem, às 3h. Os vizinhos têm as duas datas em 2025. O que concluir?',
      options: [
        'Nada relevante: o conteúdo é de 2025, anterior à invasão.',
        'Ele foi mexido ontem às 3h, e o horário M pode ser falso.',
        'O relógio do servidor estava errado quando foi instalado.',
        'O programa foi lido ontem pela rotina de cópia do sistema.',
      ],
      correctIndex: 1,
      explanation: 'O horário C registra a última mudança no inode, e comandos comuns não o escolhem. A leitura mudaria o acesso, e não o C. Um relógio errado afetaria também os vizinhos. O horário M antigo não garante nada, porque pode ser definido por qualquer programa.',
    },
    extraChecks: [
      {
        question: 'Um colega copiou as pastas do usuário para um pendrive e chamou isso de "imagem". O que se perdeu?',
        options: [
          'Os arquivos maiores, porque o pendrive usa outro sistema.',
          'Apenas o nome do computador, que pode ser anotado à mão.',
          'Nada, desde que o hash de cada arquivo tenha sido calculado.',
          'O espaço livre, com os apagados, e vários horários originais.',
        ],
        correctIndex: 3,
        explanation: 'A cópia de pastas leva só o que está visível e costuma criar horários novos. O hash provaria que a cópia não mudou depois, mas não devolve o que ficou para trás. Tamanho de arquivo e nome da máquina são detalhes secundários.',
      },
      {
        question: 'O servidor suspeito usa cifra de disco completa e está ligado e aberto. Ninguém acha a chave de recuperação. Qual é o melhor caminho?',
        options: [
          'Desligar, retirar o disco e copiar em um laboratório equipado.',
          'Reiniciar em modo de segurança e copiar as pastas principais.',
          'Coletar a memória e a imagem com o sistema ainda ligado.',
          'Esperar a chave aparecer, com o servidor em uso normal.',
        ],
        correctIndex: 2,
        explanation: 'Com o sistema aberto, os dados estão legíveis. Se ele desligar ou reiniciar sem a chave, a imagem fica cifrada e pode não servir para nada. Deixar em uso normal sobrescreve evidência e mantém o risco.',
      },
      {
        question: 'O Amcache mostra que uma ferramenta de invasão esteve na máquina. Como escrever isso no relatório?',
        options: [
          '"Há registro da presença da ferramenta; não há prova de execução."',
          '"O invasor executou a ferramenta na máquina e obteve as senhas."',
          '"A ferramenta foi instalada pelo dono da conta que estava logada."',
          '"Não há nada a relatar, porque o arquivo já não está no disco."',
        ],
        correctIndex: 0,
        explanation: 'O relatório afirma o que o artefato sustenta. Execução, autoria e resultado pedem outras fontes. Omitir o achado também seria errado: a presença é relevante e orienta a busca, mesmo sem o arquivo.',
      },
      {
        question: 'A linha do tempo gerada tem 180 mil linhas. Por onde começar?',
        options: [
          'Pelo primeiro registro do disco, lendo em ordem até o fim.',
          'Pelos minutos em volta de um fato de que você tem certeza.',
          'Pelos arquivos maiores, que têm mais chance de ser dados.',
          'Pelos arquivos do sistema, que são o alvo mais provável.',
        ],
        correctIndex: 1,
        explanation: 'Um ponto fixo, como o horário do alerta, reduz milhares de linhas a dezenas, e cada achado abre outra janela. Ler tudo em ordem consome dias. Tamanho e tipo de arquivo ajudam como filtro, mas não dizem quando o ataque ocorreu.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-86: técnicas forenses na resposta a incidentes', url: 'https://csrc.nist.gov/pubs/sp/800/86/final' },
      { title: 'Sleuth Kit: manual do fls', url: 'https://www.sleuthkit.org/sleuthkit/man/fls.html' },
      { title: 'Linux man-pages: horários do inode', url: 'https://man7.org/linux/man-pages/man7/inode.7.html' },
      { title: 'MITRE ATT&CK T1070.006: falsificação de horários', url: 'https://attack.mitre.org/techniques/T1070/006/' },
      { title: 'Cisco Talos: The MeDoc Connection', url: 'https://blog.talosintelligence.com/the-medoc-connection/' },
    ],
  },
  {
    id: 'l-22-05',
    title: 'Forense de Memória: O que Só Existe com a Máquina Ligada',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Capturar a memória na ordem certa e usar o Volatility 3 para achar processos escondidos, conexões e código injetado.',
    objectives: [
      'Decidir quando capturar a memória e com qual ferramenta',
      'Interpretar árvore de processos, conexões e regiões suspeitas',
      'Confirmar um achado em mais de uma fonte antes de afirmá-lo',
    ],
    sections: [
      {
        heading: 'Logs apagados, memória intacta',
        body: [
          'Dezembro de 2023. A Volexity investiga um invasor que circula pela rede de um cliente. As pistas levam ao equipamento de VPN. Os logs tinham sido apagados, e o registro, desligado.',
          'O invasor também havia mexido no verificador de integridade do aparelho, para que ele não acusasse os arquivos alterados. O equipamento dizia estar bem.',
          'A equipe conseguiu cópias do disco e da **memória**. Na memória estava a sequência usada para entrar: duas falhas que ninguém conhecia. O que o invasor apagou do disco continuava onde o programa tinha trabalhado.',
        ],
      },
      {
        heading: 'O que mora na memória',
        body: [
          'Todo programa precisa estar na memória para rodar. Mesmo que nunca grave um arquivo, ou que chegue cifrado, em algum momento ele aparece ali em forma executável. Por isso, a memória responde a perguntas que o disco não responde.',
        ],
        bullets: [
          '**Processos** em execução e alguns que já terminaram.',
          '**Conexões** de rede e qual processo as abriu.',
          '**Linhas de comando**, com os parâmetros usados.',
          '**Código injetado** em programas legítimos.',
          '**Segredos**: senhas, chaves e tokens em uso. Uma captura de memória precisa do mesmo cuidado que um cofre.',
        ],
      },
      {
        heading: 'Do mais volátil ao menos volátil',
        body: [
          'A **ordem de volatilidade** diz o que coletar primeiro: aquilo que some mais rápido. A RFC 3227 é de 2002, e a ideia continua valendo. A própria captura altera um pouco a memória, porque a ferramenta também precisa rodar. Aceite isso, anote a hora e a ferramenta e siga.',
        ],
        table: {
          headers: ['Ordem', 'O que coletar', 'Quanto dura'],
          rows: [
            ['1', 'Memória, processos, conexões', 'Some ao desligar; muda a cada segundo'],
            ['2', 'Arquivos temporários', 'Somem em uma reinicialização ou limpeza'],
            ['3', 'Disco', 'Dura, mas o espaço livre é reaproveitado'],
            ['4', 'Logs centrais', 'Duram o prazo de guarda'],
            ['5', 'Cópias e documentação', 'Meses ou anos'],
          ],
        },
        callout: {
          type: 'danger',
          title: 'A ferramenta que reinicia',
          text: 'No caso da abertura, a Volexity avisou: rodar o verificador do fabricante **reiniciava** o equipamento e sobrescrevia boa parte da memória. Antes de usar qualquer ferramenta de diagnóstico em uma máquina suspeita, descubra o que ela altera.',
        },
      },
      {
        heading: 'Capturar',
        body: [
          'Em máquinas virtuais, o caminho mais limpo é pelo hipervisor: um instantâneo com memória, feito de fora, sem executar nada no sistema suspeito. Em máquinas físicas, use uma ferramenta própria, a partir de uma mídia sua: **WinPmem** no Windows, **AVML** ou **LiME** no Linux.',
          'Teste antes. A captura exige poder de administrador, espaço igual ao da memória e, no Linux, pode falhar por proteções do kernel: o AVML não funciona com o modo de bloqueio do kernel ativo. Grave o resultado em outro disco ou pela rede, calcule o hash e registre a custódia, como na aula anterior.',
          'Um EDR pode oferecer captura remota. Confirme no contrato e no console **antes** do incidente se o recurso está ligado, e quem pode usá-lo.',
        ],
      },
      {
        heading: 'Volatility 3: da massa de bytes à lista de processos',
        body: [
          'Uma captura é um arquivo enorme sem índice. O **Volatility 3** conhece as estruturas internas do sistema e as reconstrói. Em dezembro de 2026, a versão mais recente é a 2.28.2, de setembro; o "3" faz parte do nome, e não do número da versão. Ele precisa dos **símbolos**, o mapa dessas estruturas. Para Windows, costuma baixá-los sozinho. Para Linux, muitas vezes você precisa gerá-los para o kernel exato.',
          'Alguns plugins mudaram de nome. O antigo `windows.malfind` agora é `windows.malware.malfind`. Tutoriais de poucos anos atrás ainda usam o nome velho.',
        ],
        table: {
          headers: ['Pergunta', 'Windows', 'Linux'],
          rows: [
            ['Quem é filho de quem?', '`windows.pstree`', '`linux.pstree`'],
            ['Há processo fora da lista oficial?', '`windows.psscan`', '`linux.psscan`'],
            ['Com que comando começou?', '`windows.cmdline`', '`linux.psaux`'],
            ['Com quem fala?', '`windows.netscan`', '`linux.sockstat`'],
            ['Há código fora do lugar?', '`windows.malware.malfind`', '`linux.malware.malfind`'],
          ],
        },
      },
      {
        heading: 'A família entrega o impostor',
        body: [
          'Dar a um programa malicioso o nome de um programa do sistema é fácil. Imitar a **família** dele é mais difícil. No Windows, o `svchost.exe` normal é filho do `services.exe`, roda a partir da pasta do sistema e recebe parâmetros. Um `svchost.exe` filho do PowerShell é um estranho com crachá falso.',
          'Aprenda o normal antes. Capture a memória de uma máquina limpa da sua empresa e guarde a árvore de processos. Na investigação, compare. Lembre-se de que o número do pai pode ser falsificado e de que o pai pode já ter terminado. Um pai ausente, sozinho, não condena ninguém.',
        ],
      },
      {
        heading: 'Injeção: o parasita e o hospedeiro',
        body: [
          'Na **injeção de processo**, o invasor coloca código dentro de um programa legítimo e o faz rodar ali. Quem olha a lista vê só o programa conhecido. O ATT&CK reúne as variações na técnica T1055.',
        ],
        diagram: {
          title: 'código injetado e onde ele aparece',
          actors: ['Programa malicioso', 'Processo legítimo', 'Servidor do invasor', 'Analista'],
          steps: [
            { from: 0, to: 1, label: 'Reserva memória gravável e executável', tone: 'attack' },
            { from: 0, to: 1, label: 'Escreve o código e o inicia', tone: 'attack' },
            { from: 0, to: 0, label: 'Termina e some da lista' },
            { from: 1, to: 2, label: 'Conexão em nome do hospedeiro', tone: 'attack' },
            { from: 3, to: 1, label: 'malfind: região sem arquivo no disco', tone: 'defense' },
            { from: 3, to: 1, label: 'netscan: conexão que não combina', tone: 'defense' },
          ],
          caption: 'Cada pista isolada tem explicação inocente. As duas no mesmo processo formam um caso.',
        },
      },
      {
        heading: 'O malfind aponta, você decide',
        body: [
          'O plugin procura regiões de memória com permissões incomuns, que não vêm de um arquivo no disco. Navegadores, .NET e Java geram código enquanto rodam e aparecem na lista sem culpa. Se você relatar cada linha como infecção, perde a confiança do time no primeiro dia.',
          'Para cada região, pergunte: o conteúdo parece um programa? O processo costuma gerar código? Há conexão, comando ou pai estranhos? Extraia a região, calcule o hash e procure em outras máquinas. Não envie a amostra a sites públicos sem pensar: ela pode conter dados da empresa, e o invasor pode estar vigiando esses sites.',
        ],
      },
      {
        heading: 'Sem captura completa, ainda há o que salvar',
        body: [
          'Às vezes não dá tempo ou não há permissão. No Linux, com o processo ainda vivo, você pode copiar o executável mesmo que o arquivo tenha sido apagado do disco: o sistema mantém o acesso em `/proc/NUMERO/exe`, e o caminho aparece com a marca `(deleted)`. É uma pista forte, embora uma atualização de pacote também deixe programas antigos nesse estado.',
          'Registre também a lista de processos, as conexões e os usuários logados, com hora. Prefira ferramentas trazidas por você: em uma máquina invadida, até o `ps` pode mentir. Guarde a saída fora dela.',
        ],
      },
    ],
    workedExample: {
      title: 'interpretar três saídas do Volatility',
      intro: 'As saídas abaixo são **fictícias** e simplificadas; não vieram de uma captura real. Elas imitam o que `windows.pslist`, `windows.psscan`, `windows.netscan` e `windows.malware.malfind` mostrariam. O programa cruza as quatro.',
      steps: [
        {
          text: 'A `pslist` segue a lista oficial do sistema. A `psscan` varre a memória atrás de processos, inclusive encerrados ou escondidos.',
          code: `PSLIST = """
PID  PPID Nome           Criado
4    0    System         2026-12-09T10:02
612  500  services.exe   2026-12-09T10:02
884  612  svchost.exe    2026-12-09T10:02
2204 2190 explorer.exe   2026-12-10T11:30
2950 2204 chrome.exe     2026-12-10T11:41
3120 2204 WINWORD.EXE    2026-12-10T13:41
3388 3120 powershell.exe 2026-12-10T13:42
4016 3388 svchost.exe    2026-12-10T13:42
"""
PSSCAN = PSLIST + "4252 4016 rundll32.exe   2026-12-10T13:44"
REDE = """
PID  Destino
884  10.0.0.5:443
2950 198.51.100.30:443
4016 203.0.113.90:443
4252 10.0.0.10:445
"""
MALFIND = {2950, 4016}  # processos com região gravável e executável, sem arquivo

def ler(texto):
    linhas = [l.split() for l in texto.strip().splitlines()[1:]]
    return {int(l[0]): l[1:] for l in linhas}

oficial, varridos, rede = ler(PSLIST), ler(PSSCAN), ler(REDE)`,
        },
        {
          text: 'Dê um ponto para cada sinal independente. O `services.exe` é o pai esperado do `svchost.exe`, e o Word não costuma abrir o PowerShell.',
          code: `PAI_CERTO = {"svchost.exe": "services.exe"}
PAI_RUIM = {("WINWORD.EXE", "powershell.exe")}

def sinais(pid):
    ppid, nome, _ = varridos[pid]
    pai = varridos.get(int(ppid), ["", "?"])[1]
    if pid not in oficial:
        yield "fora da lista oficial"
    if nome in PAI_CERTO and pai != PAI_CERTO[nome]:
        yield f"pai inesperado ({pai})"
    if (pai, nome) in PAI_RUIM:
        yield f"aberto por {pai}"
    if pid in MALFIND:
        yield "região suspeita"
    if pid in rede and not rede[pid][0].startswith("10."):
        yield f"fala com {rede[pid][0]}"

for pid in varridos:
    s = list(sinais(pid))
    if s:
        print(len(s), pid, varridos[pid][1], "->", "; ".join(s))
# 2 2950 chrome.exe -> região suspeita; fala com 198.51.100.30:443
# 1 3388 powershell.exe -> aberto por WINWORD.EXE
# 3 4016 svchost.exe -> pai inesperado (powershell.exe); região suspeita; fala com 203.0.113.90:443
# 1 4252 rundll32.exe -> fora da lista oficial`,
        },
        { text: 'Leia a história: um documento do Word abriu o PowerShell, que criou um falso `svchost.exe`. Ele fala com um endereço externo. Dois minutos depois, abriu um `rundll32.exe` que procurou outra máquina na porta 445 e já não está na lista.' },
        { text: 'O `chrome.exe` tem dois sinais, mas os dois são normais em um navegador: ele gera código e fala com a internet. Contar pontos ajuda a ordenar a fila, e não a dar a sentença.' },
      ],
      conclusion: 'O próximo passo sai da memória: procurar 203.0.113.90 no firewall, o documento no e-mail e um acesso à porta 445 de 10.0.0.10 às 13:44. Se as três fontes concordarem, a hipótese vira fato. E 10.0.0.10 entra na lista de máquinas a investigar.',
    },
    commonErrors: [
      {
        error: 'Reiniciar para "ver se o problema passa"',
        consequence: 'Processos, conexões e código que só existiam na memória desaparecem, e a causa também.',
        detection: 'Compare a hora em que a máquina ligou com a do alerta. Se ela reiniciou depois, a memória do ataque se perdeu. Ajuste o roteiro do suporte.',
      },
      {
        error: 'Tratar todo resultado do malfind como infecção',
        consequence: 'O time isola navegadores e aplicações .NET, e o caso verdadeiro se perde no barulho.',
        detection: 'Rode o plugin em uma captura de máquina limpa. Os processos que aparecerem são o seu ruído de base.',
      },
      {
        error: 'Guardar capturas de memória em uma pasta comum',
        consequence: 'Senhas e tokens de quem usava a máquina ficam legíveis para qualquer pessoa com acesso.',
        detection: 'Liste os arquivos com o tamanho exato da memória das máquinas em pastas compartilhadas e confira quem pode ler.',
      },
    ],
    realWorldCase: {
      title: 'Ivanti Connect Secure: a falha achada na memória',
      year: '2023 a 2024',
      target: 'Um cliente da Volexity e, depois, usuários do mesmo equipamento de VPN',
      cveOrRef: 'CVE-2023-46805 e CVE-2024-21887',
      impact: 'O invasor roubou credenciais, alterou a página de login para capturar senhas e chegou a sistemas internos, inclusive a uma cópia de segurança de um controlador de domínio.',
      attackVector: 'Duas falhas desconhecidas, usadas em sequência: uma contornava o login, e a outra executava comandos. Os logs foram apagados, e o verificador interno foi manipulado para ignorar os arquivos do invasor.',
      lesson: 'A Volexity recomendou não apagar e reconstruir de imediato. Colete memória, disco e logs primeiro, trate como roubado todo segredo guardado no aparelho e procure o movimento dentro da rede.',
    },
    quickCheck: {
      question: 'O suporte achou uma estação lenta e com conexões estranhas. Quer rodar o diagnóstico do fabricante, que reinicia a máquina. O que você orienta?',
      options: [
        'Rodar já, porque o diagnóstico mostrará qual é a causa.',
        'Reinstalar o sistema, para devolver a máquina no mesmo dia.',
        'Capturar a memória antes e só depois decidir o diagnóstico.',
        'Copiar os documentos do usuário e então reiniciar a máquina.',
      ],
      correctIndex: 2,
      explanation: 'A reinicialização apaga processos e conexões, justamente o que chamou a atenção. O diagnóstico e a reinstalação podem esperar alguns minutos. Copiar documentos protege o usuário, mas não preserva nada sobre o programa suspeito.',
    },
    extraChecks: [
      {
        question: 'A `psscan` mostra um processo que não aparece na `pslist`. O que isso significa?',
        options: [
          'Pode ser processo encerrado ou escondido; falta confirmar qual.',
          'É a prova de um rootkit, e a máquina deve ser destruída já.',
          'É um defeito da captura, e o processo pode ser ignorado.',
          'É um processo de outro usuário, que a `pslist` não mostra.',
        ],
        correctIndex: 0,
        explanation: 'A varredura acha restos de processos que já terminaram, o que é comum, e também processos retirados da lista de propósito. A hora de término, a rede e outros plugins separam os casos. A `pslist` mostra processos de todos os usuários.',
      },
      {
        question: 'O `malfind` apontou regiões em um navegador e em um `svchost.exe` filho do PowerShell. Qual investigar primeiro, e por quê?',
        options: [
          'O navegador, porque é o programa mais exposto à internet.',
          'Os dois ao mesmo tempo, porque o plugin deu o mesmo aviso.',
          'Nenhum, porque o plugin produz falsos positivos demais.',
          'O `svchost.exe`, porque o pai errado reforça o aviso.',
        ],
        correctIndex: 3,
        explanation: 'Navegadores geram código em execução e costumam aparecer na lista. O `svchost.exe` tem um segundo sinal independente: o pai esperado é o `services.exe`. Sinais que se somam definem a ordem da fila, e falsos positivos não anulam a ferramenta.',
      },
      {
        question: 'A máquina suspeita é virtual, e você administra o hipervisor. Qual captura altera menos o sistema?',
        options: [
          'Instalar um agente no sistema e pedir a captura por ele.',
          'Fazer o instantâneo com memória, pelo próprio hipervisor.',
          'Entrar por acesso remoto e copiar o arquivo de paginação.',
          'Desligar a máquina e copiar o arquivo do disco virtual.',
        ],
        correctIndex: 1,
        explanation: 'O hipervisor enxerga a memória de fora, sem executar nada no sistema suspeito. Um agente ou uma sessão remota ocupam memória e deixam marcas. Desligar preserva o disco e perde tudo o que era volátil.',
      },
      {
        question: 'No Linux, um processo desconhecido roda, e `/proc/4016/exe` mostra `/tmp/x (deleted)`. O que fazer?',
        options: [
          'Encerrar o processo, já que o arquivo dele não existe mais.',
          'Criar um arquivo vazio em `/tmp/x`, para o processo falhar.',
          'Copiar `/proc/4016/exe` para outro disco e calcular o hash.',
          'Reiniciar o servidor, para que o sistema limpe a pasta `/tmp`.',
        ],
        correctIndex: 2,
        explanation: 'Enquanto o processo vive, o sistema ainda dá acesso ao executável apagado. Encerrar ou reiniciar elimina essa última cópia. Criar outro arquivo com o mesmo nome não afeta o processo e ainda suja a evidência.',
      },
    ],
    sources: [
      { title: 'Documentação do Volatility 3', url: 'https://volatility3.readthedocs.io/en/latest/' },
      { title: 'Volatility 3: versões publicadas', url: 'https://github.com/volatilityfoundation/volatility3/releases' },
      { title: 'RFC 3227: ordem de volatilidade', url: 'https://www.rfc-editor.org/rfc/rfc3227' },
      { title: 'MITRE ATT&CK T1055: injeção de processo', url: 'https://attack.mitre.org/techniques/T1055/' },
      { title: 'Volexity: exploração do Ivanti Connect Secure', url: 'https://www.volexity.com/blog/2024/01/10/active-exploitation-of-two-zero-day-vulnerabilities-in-ivanti-connect-secure-vpn/' },
    ],
  },
  {
    id: 'l-22-06',
    title: 'Nuvem e SaaS: Investigar Onde Você não Tem o Disco',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Quanto tempo cada serviço guarda seus registros, como revogar o que sobrevive à troca de senha e como preservar uma máquina que pode sumir sozinha.',
    objectives: [
      'Saber quais registros existem, por quanto tempo e o que não é registrado por padrão',
      'Responder a uma caixa de e-mail invadida sem deixar caminhos abertos',
      'Preservar uma máquina na nuvem antes que ela seja substituída',
    ],
    sections: [
      {
        heading: 'Quatorze dias olhando para o log errado',
        body: [
          '29 de setembro de 2023. A 1Password avisa a Okta de uma atividade suspeita. A Okta investiga por duas semanas e não acha downloads estranhos no sistema de suporte.',
          'O sistema registrava a abertura de um arquivo **dentro de um chamado** com um tipo de evento. Quem abria a aba geral de arquivos gerava **outro evento**, com outro identificador. O invasor usou a aba. A equipe procurava só o primeiro.',
          'Em 13 de outubro, outro cliente forneceu um endereço IP. A busca pelo IP revelou tudo em três dias. A pergunta certa era "o que este endereço fez?".',
        ],
      },
      {
        heading: 'O que muda sem o disco',
        body: [
          'Em um servidor seu, você copia tudo e decide depois. Em um serviço na nuvem, você só tem o que o fornecedor **registra, mostra e guarda**. Não há espaço livre para vasculhar nem memória para capturar.',
          'Em compensação, os registros da nuvem são ricos: cada ação de administrador é uma chamada com hora, conta, origem e resultado. E o invasor tem mais dificuldade para apagá-los. O trabalho passa a ser saber quais eventos existem **antes** de precisar deles. Faça um teste: baixe um arquivo de três formas diferentes e veja o que cada uma deixa no log.',
        ],
      },
      {
        heading: 'Quanto tempo você tem',
        body: [
          'Esta tabela mostra os prazos padrão consultados em dezembro de 2026. Eles mudam conforme a licença e já mudaram antes. Confira os seus e exporte o que precisa durar mais.',
        ],
        table: {
          headers: ['Serviço', 'Guarda padrão', 'Detalhe que engana'],
          rows: [
            ['Microsoft 365, Audit Standard', '180 dias', 'Era de 90 dias até outubro de 2023'],
            ['Microsoft 365, licença E5', '1 ano para Exchange, SharePoint, OneDrive e Entra', 'Os demais serviços ficam em 180 dias; vale a licença de **cada usuário**'],
            ['Entra ID, logins no portal', '7 dias no gratuito, 30 no P1 e P2', 'Prazo separado do Microsoft 365'],
            ['Google Workspace', '6 meses para a maioria dos eventos', 'Não dá para aumentar; a busca de log de e-mail guarda 30 dias'],
            ['AWS CloudTrail, histórico', '90 dias', 'Só eventos de gerenciamento, por região; a leitura de arquivos no S3 não entra'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O primeiro ato é exportar',
          text: 'Se a invasão começou há 85 dias, o histórico da AWS perde um dia de evidência a cada dia de reunião. Exporte os registros antes de analisar e guarde-os em uma conta separada, com hash. Para o futuro, crie uma trilha do CloudTrail com validação de integridade, que assina os arquivos e revela alterações.',
        },
      },
      {
        heading: 'Caixa de e-mail invadida: a lista completa',
        body: [
          'É o incidente de nuvem mais comum, e o mais mal encerrado. A aula 11.5 mostrou por que o consentimento a um aplicativo sobrevive à troca de senha. A resposta precisa cobrir todos os caminhos.',
        ],
        bullets: [
          '**Bloqueie a conta** enquanto investiga. É o que a Microsoft recomenda.',
          '**Revogue as sessões**. Um token de acesso já emitido pode valer por cerca de uma hora em alguns aplicativos.',
          '**Confira os fatores de MFA** e remova os que a pessoa não reconhece.',
          '**Revise aplicativos autorizados** e retire as concessões estranhas.',
          '**Procure regras e encaminhamentos**, inclusive regras ocultas. Mover mensagens para "RSS" ou "Anotações" é um truque clássico.',
          '**Veja o que foi lido e enviado**. O evento `MailItemsAccessed` ajuda a dimensionar o vazamento.',
          '**Avise quem recebeu mensagens** dessa conta no período. O golpe pode estar na caixa deles.',
        ],
      },
      {
        heading: 'Tokens: a chave que não pede senha',
        body: [
          'No caso da Okta, os arquivos roubados eram gravações de navegação, do tipo **HAR**, enviadas por clientes para diagnóstico. Dentro deles havia tokens de sessão. Com eles, o invasor assumiu sessões de cinco clientes sem precisar de senha nem de MFA.',
          'Duas lições. Um arquivo de suporte pode conter a chave da casa: limpe-o antes de enviar. E a resposta a um token roubado é **invalidá-lo no servidor**. Na AWS, por exemplo, credenciais temporárias de uma função continuam válidas até expirar. Você pode aplicar uma política que nega tudo o que foi emitido antes de certa hora. Atenção: ela derruba também os usos legítimos daquela função.',
        ],
        diagram: {
          title: 'a senha mudou, e o acesso continuou',
          actors: ['Equipe', 'Provedor de identidade', 'Caixa de e-mail', 'Invasor'],
          steps: [
            { from: 0, to: 1, label: 'Troca a senha' },
            { from: 3, to: 2, label: 'Usa o token já emitido', tone: 'attack' },
            { from: 0, to: 1, label: 'Revoga as sessões', tone: 'defense' },
            { from: 3, to: 2, label: 'Lê pelo aplicativo autorizado', tone: 'attack' },
            { from: 0, to: 1, label: 'Remove a concessão', tone: 'defense' },
            { from: 2, to: 3, label: 'A regra ainda encaminha cópias', tone: 'attack' },
            { from: 0, to: 2, label: 'Apaga a regra oculta', tone: 'defense' },
          ],
          caption: 'São quatro caminhos e quatro ações. Quem para na primeira encerra o chamado com o invasor lendo a resposta.',
        },
      },
      {
        heading: 'Uma máquina virtual que não pode sumir',
        body: [
          'Na nuvem, servidores são descartáveis. Um grupo de escala automática pode **destruir** a máquina suspeita porque ela parece doente, e criar outra. Antes de investigar, impeça isso.',
        ],
        bullets: [
          'Marque a máquina como evidência, retire-a do grupo de escala e ative a proteção contra encerramento.',
          'Anote os metadados: identificador, imagem, função, rede, etiquetas, hora de criação.',
          'Capture a memória, se o seu ambiente permitir.',
          'Faça o **instantâneo do disco** e copie-o para uma conta de perícia, com acesso restrito.',
          'Troque o grupo de segurança por um que não permita entrada nem saída. Na AWS, conexões já abertas podem continuar por algum tempo, porque são rastreadas. Confira.',
          'Revogue as credenciais da função que a máquina usava. Elas podem estar em uso fora dali.',
        ],
      },
      {
        heading: 'Contêineres e funções: mais curto ainda',
        body: [
          'Um contêiner pode viver minutos, e uma função, segundos. Quando o alerta chega, a máquina já não existe. Nesse mundo, a perícia depende quase toda do que foi enviado para fora: logs da aplicação, do orquestrador, da rede e das chamadas à nuvem.',
          'Pergunte à equipe de plataforma: se um contêiner for invadido agora, o que sobra dele amanhã? Se a resposta for "nada", essa é a primeira correção, e ela vale mais do que qualquer ferramenta de análise.',
        ],
      },
      {
        heading: 'Responsabilidade compartilhada, também na resposta',
        body: [
          'O fornecedor não vai investigar por você, mas tem registros que você não vê. Descubra antes: como abrir um chamado de segurança urgente, quais logs ele entrega, em quanto tempo e com qual licença. Coloque no contrato o prazo para que ele avise **você** de um incidente dele.',
          'Quando um fornecedor relata um incidente, não espere a lista de afetados. Pergunte o que vocês compartilharam com ele: arquivos, tokens, contas de integração. Revogue e procure o uso. No caso Okta, foram clientes que perceberam primeiro e insistiram.',
        ],
      },
      {
        heading: 'Perguntar pelo ator, e não pelo evento',
        body: [
          'O erro da abertura é comum: montar a busca a partir do evento que você **conhece**. Inverta. Comece pela conta, pelo IP, pelo token ou pelo identificador do navegador e liste **todos** os tipos de evento que aparecem. Os nomes desconhecidos são os mais interessantes.',
          'Depois, compare com o normal da mesma conta no mês anterior. Um administrador que cria usuários não chama a atenção. O mesmo administrador consultando 300 caixas de e-mail em uma hora, sim.',
          'Verifique ainda se há buracos. A Okta descobriu que faltavam as últimas horas no relatório, porque os registros chegaram com atraso, e precisou repetir a consulta. Registros de nuvem demoram: refaça as buscas importantes no dia seguinte.',
        ],
      },
    ],
    workedExample: {
      title: 'o que continua aberto depois da troca de senha?',
      intro: 'Este programa lê eventos fictícios de uma conta invadida, no estilo de um log de auditoria. Primeiro, mostra a armadilha de procurar um só tipo de evento. Depois, lista os acessos que sobreviveram à senha nova.',
      steps: [
        {
          text: 'Os eventos têm hora, ação, origem e meio de acesso. O IP do invasor é conhecido.',
          code: `import json
from collections import Counter
from datetime import date, timedelta

EVENTOS = [json.loads(l) for l in """
{"h":"2026-12-10T12:01","acao":"Login","ip":"203.0.113.44","via":"senha"}
{"h":"2026-12-10T12:04","acao":"RegraCriada","ip":"203.0.113.44","via":"sessao","alvo":"encaminhar para x@fora.example"}
{"h":"2026-12-10T12:06","acao":"AppAutorizado","ip":"203.0.113.44","via":"sessao","alvo":"Leitor PDF"}
{"h":"2026-12-10T12:09","acao":"ArquivoListadoEBaixado","ip":"203.0.113.44","via":"sessao","alvo":"contratos.zip"}
{"h":"2026-12-10T15:30","acao":"SenhaTrocada","ip":"10.0.0.8","via":"suporte"}
{"h":"2026-12-10T15:52","acao":"MensagemLida","ip":"203.0.113.44","via":"sessao"}
{"h":"2026-12-11T03:10","acao":"MensagemLida","ip":"198.51.100.77","via":"app:Leitor PDF"}
{"h":"2026-12-11T09:00","acao":"MensagemEncaminhada","ip":"servico","via":"regra"}
""".strip().splitlines()]
INVASOR = "203.0.113.44"`,
        },
        {
          text: 'A busca pelo evento conhecido não acha nada. A busca pelo ator acha cinco ações, com um nome que ninguém esperava.',
          code: `print("Busca por 'ArquivoBaixado':", sum(e["acao"] == "ArquivoBaixado" for e in EVENTOS))
print("Busca pelo IP:", dict(Counter(e["acao"] for e in EVENTOS if e["ip"] == INVASOR)))`,
        },
        {
          text: 'Agora veja quais meios de acesso foram usados depois da troca de senha.',
          code: `troca = next(e["h"] for e in EVENTOS if e["acao"] == "SenhaTrocada")
CORRIGE = {"sessao": "revogar sessões", "app": "remover a autorização", "regra": "apagar a regra"}
for meio in dict.fromkeys(e["via"] for e in EVENTOS if e["h"] > troca):
    print(f"Ainda aberto: {meio:15} -> {CORRIGE[meio.split(':')[0]]}")`,
        },
        {
          text: 'Por fim, calcule quando a evidência começa a vencer em cada serviço.',
          code: `inicio = date(2026, 12, 10)
for nome, dias in [("Entra ID gratuito", 7), ("Entra ID P1", 30), ("CloudTrail, histórico", 90), ("M365 Standard", 180)]:
    print(f"{nome:22} {inicio + timedelta(days=dias)}")
# Busca por 'ArquivoBaixado': 0
# Busca pelo IP: {'Login': 1, 'RegraCriada': 1, 'AppAutorizado': 1, 'ArquivoListadoEBaixado': 1, 'MensagemLida': 1}
# Ainda aberto: sessao          -> revogar sessões
# Ainda aberto: app:Leitor PDF  -> remover a autorização
# Ainda aberto: regra           -> apagar a regra
# Entra ID gratuito      2026-12-17
# Entra ID P1            2027-01-09
# CloudTrail, histórico  2027-03-10
# M365 Standard          2027-06-08`,
        },
      ],
      conclusion: 'O aplicativo usou outro IP, 198.51.100.77. Quem filtrasse só pelo primeiro endereço perderia esse acesso. Por isso, alterne o ponto de partida: IP, conta, aplicativo e sessão. Cada um mostra uma parte.',
    },
    commonErrors: [
      {
        error: 'Descobrir o prazo de guarda dos logs durante o incidente',
        consequence: 'O início da invasão já foi apagado, e ninguém consegue dizer o que foi acessado.',
        detection: 'Hoje, tente abrir um evento de cinco meses atrás em cada serviço importante. O que não aparecer precisa ser exportado de rotina.',
      },
      {
        error: 'Encerrar a máquina invadida na nuvem para "conter"',
        consequence: 'Discos configurados para sumir junto com ela são apagados, e a evidência acaba ali.',
        detection: 'Em uma máquina de teste, confira a opção de apagar o disco ao encerrar. Veja também se o grupo de escala a substituiria sozinho.',
      },
      {
        error: 'Trocar a senha da conta e parar por aí',
        consequence: 'Sessões, aplicativos autorizados e regras de encaminhamento seguem ativos.',
        detection: 'Pegue uma conta de um caso encerrado e liste regras, aplicativos e fatores de MFA. Pergunte à pessoa se reconhece cada um.',
      },
    ],
    realWorldCase: {
      title: 'Okta: o evento que ninguém estava procurando',
      year: '2023',
      target: 'O sistema de atendimento da Okta e seus clientes',
      impact: 'Entre 28 de setembro e 17 de outubro, o invasor acessou arquivos ligados a 134 clientes. Usou tokens achados neles para assumir sessões de cinco. Meses depois, a Okta anunciou que uma perícia externa não achou atividade além da já conhecida.',
      attackVector: 'Uma conta de serviço do sistema de suporte, cuja senha tinha sido salva na conta pessoal do Google de um funcionário, no navegador do notebook da empresa.',
      lesson: 'A Okta desativou a conta, revogou os tokens contidos nos arquivos e bloqueou perfis pessoais no navegador corporativo. A lição para quem investiga: procure pelo ator, conheça todos os tipos de evento e leve a sério o cliente que insiste.',
    },
    quickCheck: {
      question: 'Uma conta de e-mail foi invadida. A senha foi trocada e as sessões, revogadas. No dia seguinte, cópias das mensagens ainda chegam a um endereço externo. Qual é a causa mais provável?',
      options: [
        'Uma regra de encaminhamento criada pelo invasor na caixa.',
        'A senha nova, que deve ter sido adivinhada pelo invasor.',
        'O antivírus da estação, que não removeu o programa espião.',
        'O atraso normal do serviço para entregar mensagens antigas.',
      ],
      correctIndex: 0,
      explanation: 'A regra roda no servidor, sem senha nem sessão, e sobrevive às duas ações. Um programa na estação precisaria de nova sessão, e adivinhar a senha em um dia é bem menos provável. Um atraso de entrega não envia cópias a um endereço externo.',
    },
    extraChecks: [
      {
        question: 'A investigação precisa saber quem leu um arquivo no S3 há 40 dias. O histórico do CloudTrail não mostra nada. Por quê?',
        options: [
          'O histórico guarda só 30 dias e já apagou os registros.',
          'O invasor apagou o histórico usando a conta de administrador.',
          'A leitura de objetos é evento de dados, fora do histórico.',
          'O arquivo não foi lido, porque toda leitura seria registrada.',
        ],
        correctIndex: 2,
        explanation: 'O histórico cobre 90 dias e só eventos de gerenciamento. Leituras de objetos precisam de uma trilha configurada para eventos de dados. A ausência no lugar errado não prova que a leitura não ocorreu.',
      },
      {
        question: 'Um servidor suspeito faz parte de um grupo de escala automática. O que fazer antes de isolá-lo da rede?',
        options: [
          'Aumentar o grupo, para que o serviço suporte a carga extra.',
          'Retirá-lo do grupo, para que não seja destruído e trocado.',
          'Encerrar a máquina, já que o grupo criará outra igual a ela.',
          'Atualizar a imagem do grupo, para corrigir a falha de entrada.',
        ],
        correctIndex: 1,
        explanation: 'Isolado, ele falha no teste de saúde, e o grupo o elimina junto com a evidência. Encerrar causa a mesma perda. Corrigir a imagem e ajustar a capacidade são tarefas úteis, mas não preservam aquela máquina.',
      },
      {
        question: 'Um fornecedor de SaaS avisa que foi invadido e "ainda levanta os afetados". Sua empresa enviava arquivos de diagnóstico a ele. O que fazer hoje?',
        options: [
          'Aguardar a lista, porque agir antes pode atrapalhar o fornecedor.',
          'Cancelar o contrato e migrar todos os dados para um concorrente.',
          'Avisar os titulares e a ANPD de que os dados deles vazaram.',
          'Levantar o que foi enviado, revogar tokens e procurar o uso deles.',
        ],
        correctIndex: 3,
        explanation: 'Você sabe o que compartilhou e pode agir sem esperar. No caso Okta, clientes notaram o ataque antes do fornecedor. Comunicar vazamento sem confirmar que dados pessoais foram afetados é prematuro, e trocar de empresa não invalida token nenhum.',
      },
      {
        question: 'Você precisa listar tudo o que um invasor fez em um serviço que conhece pouco. Qual busca é mais segura?',
        options: [
          'Por download, exclusão e login, que são os eventos principais.',
          'Por conta, IP e sessão, listando todos os tipos de evento.',
          'Por alertas de gravidade alta gerados no período da invasão.',
          'Por palavras-chave, como "senha", "exportar" e "confidencial".',
        ],
        correctIndex: 1,
        explanation: 'Partir do ator revela eventos cujo nome você nem conhecia. Listas de eventos, alertas e palavras-chave só acham o que alguém já imaginou, e foi assim que downloads passaram despercebidos por 14 dias no caso Okta.',
      },
    ],
    sources: [
      { title: 'Microsoft: retenção dos registros de auditoria', url: 'https://learn.microsoft.com/en-us/purview/audit-log-retention-policies' },
      { title: 'Google Workspace: prazos de guarda e atraso', url: 'https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times' },
      { title: 'AWS: histórico de eventos do CloudTrail', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html' },
      { title: 'Microsoft: responder a uma conta de e-mail invadida', url: 'https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account' },
      { title: 'Okta: causa raiz do acesso ao sistema de suporte', url: 'https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/' },
    ],
  },
];

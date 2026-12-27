import { CourseModule, Lesson } from '../types/course';
import { linuxLab } from './linuxLab';
import { systemsLessonsPart2 } from './curriculumSystemsPart2';

const lessons: Lesson[] = [
  {
    id: 'l-13-01',
    title: 'Linux Essencial: Arquivos, Permissões e Processos',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Como se localizar em um servidor Linux, ler permissões, entender o que está rodando e reconhecer o que não deveria estar ali.',
    objectives: [
      'Ler a saída de `ls -l` e dizer quem pode fazer o quê',
      'Ligar um processo ao seu arquivo, ao seu dono e ao serviço que o iniciou',
      'Verificar em qual máquina está antes de executar um comando sem volta',
    ],
    sections: [
      {
        heading: 'O comando certo, no servidor errado',
        body: [
          '31 de janeiro de 2017. Uma pessoa da equipe do GitLab tenta consertar a cópia do banco de dados. Ela precisa apagar uma pasta no servidor **secundário** e executa a remoção. Um ou dois segundos depois, percebe: está no **primário**.',
          'Cancela na hora. Cerca de 300 GB já tinham sumido. Os backups falham, um após o outro, e o que salva o serviço é uma cópia manual, feita seis horas antes para outro teste.',
          'Linux obedece sem perguntar. Por isso, a primeira habilidade não é decorar comandos. É saber **onde você está, quem você é e o que vai mudar**.',
        ],
      },
      {
        heading: 'Três perguntas antes de qualquer comando',
        body: [
          'Crie o hábito de responder a elas sempre que abrir um terminal. Leva cinco segundos.',
        ],
        bullets: [
          '**Onde estou?** `hostname` mostra a máquina, e `pwd` mostra a pasta. O texto antes do cursor costuma trazer os dois; leia-o.',
          '**Quem sou?** `whoami` mostra o usuário, e `id` mostra os grupos. Se a resposta for `root`, vá mais devagar.',
          '**O que vai mudar?** Troque a ação por uma listagem primeiro: `ls` no lugar de `rm`, com o mesmo caminho e os mesmos curingas.',
        ],
        callout: {
          type: 'tip',
          title: 'Trabalhe como usuário comum',
          text: 'Use `sudo` para o comando que precisa e volte ao normal. Além de limitar o estrago de um erro, isso deixa registro de quem pediu o quê, o que uma sessão aberta como root não faz.',
        },
      },
      {
        heading: 'O mapa das pastas',
        body: [
          'Tudo começa em `/`. Você não precisa conhecer todas as pastas, só saber o que esperar das principais. Um arquivo no lugar errado é um dos sinais mais simples de problema.',
        ],
        table: {
          headers: ['Pasta', 'O que mora ali', 'O que chama atenção'],
          rows: [
            ['/etc', 'Configurações do sistema e dos serviços', 'Alteração sem mudança planejada, senha em texto claro'],
            ['/var/log', 'Registros', 'Arquivo vazio, ou um intervalo sem linhas'],
            ['/home', 'Pastas dos usuários', 'Chave nova em `.ssh/authorized_keys`'],
            ['/usr/bin', 'Programas instalados', 'Arquivo que nenhum pacote reconhece'],
            ['/tmp, /dev/shm', 'Arquivos temporários, com escrita para todos', 'Programa em execução a partir dali'],
            ['/proc', 'Janela para os processos em execução', 'Processo cujo arquivo já foi apagado'],
          ],
        },
      },
      {
        heading: 'Ler permissões sem decorar',
        body: [
          'Em `-rwxr-x---`, o primeiro sinal é o tipo: `-` para arquivo, `d` para pasta. Os outros nove formam três grupos: **dono**, **grupo** e **outros**. Em cada um, `r` lê, `w` escreve e `x` executa.',
          'Os números são a soma de r=4, w=2 e x=1. Então `750` é 7 para o dono (tudo), 5 para o grupo (ler e executar) e 0 para os outros.',
          'Em pastas, o sentido muda, e é aí que muita gente erra. O `x` permite **entrar**, e o `w` permite criar e **apagar** o que está dentro, mesmo que o arquivo pertença a outra pessoa. Em pastas compartilhadas, como `/tmp`, um `t` no final impede apagar o que é dos outros.',
          'Há ainda o **SUID**, que aparece como `s` no lugar do primeiro `x`. O programa roda com o poder do dono, e não de quem o chamou. É assim que o `passwd` consegue alterar um arquivo que você não pode abrir. Um SUID inesperado, com dono root, é um atalho para o controle da máquina.',
        ],
        callout: {
          type: 'warning',
          title: 'chmod 777 não é conserto',
          text: 'Ele faz o erro sumir porque dá tudo a todos. Se um serviço não consegue gravar, descubra com qual usuário ele roda e dê a permissão a esse usuário, só naquela pasta.',
        },
      },
      {
        heading: 'Do processo ao serviço',
        body: [
          'Um **processo** é um programa em execução, com número (PID), dono e um processo pai. Um **serviço** é algo que o sistema mantém rodando; na maioria das distribuições, quem cuida disso é o systemd.',
          'Quando algo estranho aparece, percorra o caminho de volta: da porta ao processo, do processo ao arquivo, do arquivo ao pacote.',
        ],
        diagram: {
          title: 'da porta aberta até a origem',
          actors: ['Você', 'Rede', 'Processo', 'Arquivo', 'Pacote'],
          steps: [
            { from: 0, to: 1, label: 'ss -tulpn: quem escuta?' },
            { from: 1, to: 0, label: 'Porta 4444, PID 812', tone: 'attack' },
            { from: 0, to: 2, label: 'ps -fp 812: dono e pai' },
            { from: 0, to: 3, label: 'ls -l /proc/812/exe' },
            { from: 3, to: 0, label: '/tmp/.x/atualiza (deleted)', tone: 'attack' },
            { from: 0, to: 4, label: 'dpkg -S: é de algum pacote?' },
            { from: 4, to: 0, label: 'Nenhum. Abrir incidente', tone: 'defense' },
          ],
          caption: 'Nenhum passo isolado prova um ataque. Um programa oculto em /tmp, apagado e sem pacote, escutando na rede, já é um conjunto.',
        },
      },
      {
        heading: 'O que volta depois de reiniciar',
        body: [
          'Quem invade quer continuar dentro. No Linux, os lugares para isso são poucos, e vale conhecê-los limpos para notar a diferença.',
        ],
        bullets: [
          '**Serviços**: `systemctl list-unit-files --state=enabled` mostra o que inicia com a máquina.',
          '**Tarefas agendadas**: `/etc/cron*`, `crontab -l` de cada usuário e `systemctl list-timers --all`.',
          '**Chaves SSH**: uma linha a mais em `authorized_keys` dá acesso sem senha.',
          '**Arquivos do shell**: `.bashrc` e `.profile` rodam a cada sessão.',
          '**Contas**: `awk -F: \'$3 == 0\' /etc/passwd` deve mostrar apenas o root.',
        ],
      },
      {
        heading: 'Dez minutos em um servidor desconhecido',
        body: [
          'Você herdou um servidor sem documentação. Antes de mudar qualquer coisa, tire uma fotografia dele. Este roteiro só lê, e a saída vira a primeira página da documentação.',
        ],
        table: {
          headers: ['Pergunta', 'Comando', 'O que anotar'],
          rows: [
            ['Que sistema é este?', '`cat /etc/os-release; uname -r`', 'Versão, e se ainda recebe correções'],
            ['Quem pode entrar?', '`getent passwd; getent group sudo`', 'Contas de pessoas que já saíram'],
            ['Quem entrou há pouco?', '`last -n 20`', 'Origens que ninguém reconhece'],
            ['O que escuta na rede?', '`sudo ss -tulpn`', 'Portas abertas em `0.0.0.0` sem necessidade'],
            ['O que roda por horário?', '`systemctl list-timers --all; ls /etc/cron.d`', 'Scripts em pastas de usuários'],
            ['O que mudou esta semana?', '`sudo find /etc -mtime -7 -type f`', 'Arquivos sem uma mudança registrada'],
          ],
        },
        callout: {
          type: 'info',
          title: 'O grupo sudo muda de nome',
          text: 'No Debian e no Ubuntu, é `sudo`. Na família Red Hat, é `wheel`. O arquivo `/etc/sudoers` e a pasta `/etc/sudoers.d` podem dar o mesmo poder a contas fora desses grupos. Leia com `sudo -l -U nome`.',
        },
      },
      {
        heading: 'Scripts que o root executa',
        body: [
          'Um script de rotina é tão protegido quanto o ponto mais fraco do caminho até ele. Se o root executa `/opt/rotinas/limpar.sh`, verifique três coisas: quem pode escrever no **arquivo**, quem pode escrever na **pasta** e quem é o **dono**. Se qualquer uma apontar para um usuário comum, essa pessoa escolhe o que o root vai rodar hoje à noite.',
          'O arranjo seguro é dono root, modo `755` ou mais fechado, em uma pasta que só o root altera. Você vai encontrar e corrigir parte desse problema no laboratório da próxima aula.',
        ],
      },
      {
        heading: 'Pacotes: a origem importa',
        body: [
          'O gerenciador de pacotes (`apt`, `dnf`) baixa programas de repositórios assinados e sabe o que instalou. Um comando do tipo `curl ... | sudo bash` pula tudo isso: executa como root um texto que você não leu.',
          'Em sistemas Debian e Ubuntu, `dpkg -S caminho` diz de qual pacote veio um arquivo, e `dpkg -V pacote` compara os arquivos com o que foi instalado. Configurações alteradas aparecem ali normalmente. Um **programa** alterado, não.',
          'Lembre-se do limite: em uma máquina já dominada pelo root, as próprias ferramentas podem mentir. Para uma conclusão séria, analise uma cópia do disco em outra máquina.',
        ],
      },
    ],
    workedExample: {
      title: 'investigar um processo cujo arquivo sumiu',
      intro: 'Programas maliciosos costumam apagar o próprio arquivo depois de iniciar. O Linux ainda guarda uma referência. Faça em uma máquina de laboratório, com um programa inofensivo.',
      steps: [
        {
          text: 'Crie a situação: uma cópia do `sleep`, com nome disfarçado, em uma pasta oculta. Depois de iniciar, apague o arquivo.',
          code: `mkdir -p /tmp/.x
cp "$(command -v sleep)" /tmp/.x/atualiza
/tmp/.x/atualiza 600 &
PID=$!
rm /tmp/.x/atualiza`,
        },
        {
          text: 'Pergunte ao sistema de onde o processo veio. O caminho continua lá, com a marca `(deleted)`.',
          code: `readlink /proc/$PID/exe
# /tmp/.x/atualiza (deleted)`,
        },
        {
          text: 'Recupere o programa a partir da memória do sistema e calcule o hash. É a evidência que você enviaria para análise.',
          code: `cp /proc/$PID/exe /tmp/recuperado
sha256sum /tmp/recuperado "$(command -v sleep)"`,
        },
        { text: 'Os dois hashes são iguais: o "atualiza" é o `sleep`. Em um caso real, a comparação seria com uma base de programas conhecidos.' },
        { text: 'Encerre e limpe.', code: 'kill $PID; rm -r /tmp/.x /tmp/recuperado' },
      ],
      conclusion: 'A ordem importa: **copie antes de encerrar**. Depois do `kill`, a referência desaparece, e a prova vai com ela.',
    },
    commonErrors: [
      {
        error: 'Usar chmod 777 para resolver erro de permissão',
        consequence: 'Qualquer conta da máquina passa a alterar o arquivo. Se o root o executa, qualquer conta vira root.',
        detection: 'Rode `find / -xdev -type f -perm -o+w` e justifique cada resultado.',
      },
      {
        error: 'Encerrar o processo suspeito antes de coletar',
        consequence: 'Somem o programa apagado, as conexões e a linha de comando que explicavam o caso.',
        detection: 'Seu procedimento de resposta deve ter "copiar /proc/PID/exe" antes de "kill". Confira a ordem.',
      },
      {
        error: 'Terminais iguais para teste e produção',
        consequence: 'O próximo comando destrutivo pode ir para a máquina errada, como no caso do GitLab.',
        detection: 'Abra os dois lado a lado. Se não souber dizer qual é qual em um segundo, mude a cor e o nome no prompt.',
      },
    ],
    realWorldCase: {
      title: 'GitLab.com: a pasta apagada no servidor errado',
      year: '2017',
      target: 'Banco de dados principal do GitLab.com',
      impact: 'Cerca de seis horas de alterações foram perdidas, com estimativa de 5.000 projetos, 5.000 comentários e 700 contas novas afetados. Os repositórios de código não foram atingidos pela perda.',
      attackVector: 'Não houve ataque. Durante uma manutenção demorada, a remoção foi executada no servidor primário. Os procedimentos de backup falharam, e ninguém tinha percebido antes.',
      lesson: 'A empresa concluiu que proibir comandos não bastava: era preciso deixar claro em qual máquina se está e testar a recuperação com frequência.',
    },
    quickCheck: {
      question: 'Um arquivo mostra `-rwxr-x---`, com dono `ana` e grupo `web`. O que alguém fora do grupo `web` pode fazer?',
      options: [
        'Ler e executar o arquivo, mas não alterar o conteúdo.',
        'Somente executar, porque o arquivo é um programa.',
        'Nada: o último grupo de três letras está vazio.',
        'Somente ler, porque a leitura é liberada por padrão.',
      ],
      correctIndex: 2,
      explanation: 'Os três últimos sinais, `---`, valem para "outros". O `r-x` do meio pertence ao grupo `web`.',
    },
    extraChecks: [
      {
        question: 'Você achou um processo estranho, e o arquivo dele já foi apagado. O que fazer primeiro?',
        options: [
          'Encerrar o processo e só depois procurar o arquivo no disco.',
          'Copiar `/proc/PID/exe` e anotar as conexões e o processo pai.',
          'Reiniciar a máquina para ver se o processo volta sozinho.',
          'Atualizar todos os pacotes, para sobrescrever o programa.',
        ],
        correctIndex: 1,
        explanation: 'Enquanto o processo existe, o sistema mantém uma referência ao programa. Encerrar, reiniciar ou atualizar destrói essa evidência.',
      },
      {
        question: 'Uma pasta tem permissão de escrita para todos e não tem o `t`. Um arquivo dentro dela é seu, com modo `600`. Qual é o risco?',
        options: [
          'Outro usuário consegue ler o conteúdo do seu arquivo.',
          'Outro usuário consegue executar o arquivo como se fosse você.',
          'Nenhum, porque o modo `600` protege o arquivo por completo.',
          'Outro usuário consegue apagar o arquivo e pôr outro no lugar.',
        ],
        correctIndex: 3,
        explanation: 'Apagar e criar dependem da permissão da **pasta**. O `600` impede a leitura, mas não a troca do arquivo por outro com o mesmo nome.',
      },
      {
        question: 'O que o SUID em um programa com dono root significa?',
        options: [
          'O programa roda com o poder do root, seja quem for que o chame.',
          'O programa só pode ser executado por quem está logado como root.',
          'O programa pede a senha do root toda vez que alguém o inicia.',
          'O programa registra no log do root cada vez que é executado.',
        ],
        correctIndex: 0,
        explanation: 'É útil em casos como o `passwd` e perigoso em programas que permitem abrir um shell ou ler arquivos à escolha de quem chama.',
      },
      {
        question: 'Qual lição do caso GitLab se aplica melhor ao seu trabalho diário?',
        options: [
          'Proibir o `rm` em todos os servidores e usar só ferramentas gráficas.',
          'Confiar no backup automático, desde que ele rode todas as noites.',
          'Deixar visível em qual máquina se está e testar a restauração.',
          'Fazer manutenção apenas de madrugada, quando há menos usuários.',
        ],
        correctIndex: 2,
        explanation: 'O erro foi de máquina, e o estrago cresceu porque os backups falharam em silêncio. Backup que nunca foi restaurado é uma suposição.',
      },
    ],
    sources: [
      { title: 'The Linux Command Line (livro gratuito)', url: 'https://linuxcommand.org/tlcl.php' },
      { title: 'Manual do chmod', url: 'https://man7.org/linux/man-pages/man1/chmod.1.html' },
      { title: 'GitLab: análise da perda de dados de 2017', url: 'https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/' },
    ],
  },
  {
    id: 'l-13-02',
    title: 'Texto e Pipes: Fazer Perguntas a Milhares de Linhas',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Filtrar, recortar, contar e ordenar texto com ferramentas pequenas ligadas em sequência, sem cair nas armadilhas das expressões regulares.',
    objectives: [
      'Montar um pipeline passo a passo, conferindo a saída de cada etapa',
      'Escolher entre `grep`, `cut`, `awk`, `sed` e `jq` conforme o formato do dado',
      'Escrever expressões regulares que não perdem casos nem travam o sistema',
    ],
    sections: [
      {
        heading: 'A regra que derrubou sites no mundo todo',
        body: [
          '2 de julho de 2019. A Cloudflare publica uma regra nova em seu firewall de aplicações. Ela traz uma expressão regular com um trecho equivalente a `.*.*=.*`. Em instantes, os processadores que atendem sites no mundo todo chegam a quase 100%.',
          'Por 27 minutos, quem acessa sites protegidos por ela vê páginas de erro. Não houve ataque. Para certos textos, a expressão tentava um número enorme de combinações antes de desistir.',
          'Expressões regulares e pipes são as ferramentas de texto mais poderosas que você vai usar. Esta aula ensina a usá-las com cuidado.',
        ],
      },
      {
        heading: 'A ideia do pipe',
        body: [
          'Cada ferramenta do Linux faz uma coisa pequena. O sinal `|` liga a saída de uma à entrada da outra. Em vez de um programa que responde "qual endereço mais errou a senha?", você combina cinco que ninguém escreveu para isso.',
          'O segredo é **construir da esquerda para a direita**, olhando a saída a cada etapa. Quem escreve o pipeline inteiro de uma vez e recebe um número errado não sabe em qual parte errou.',
        ],
        diagram: {
          title: 'a mesma pergunta, etapa por etapa',
          actors: ['auth.log', 'grep', 'awk', 'sort + uniq', 'sort -rn'],
          steps: [
            { from: 0, to: 1, label: 'Todas as linhas' },
            { from: 1, to: 2, label: 'Só as falhas de senha' },
            { from: 2, to: 3, label: 'Só os endereços' },
            { from: 3, to: 4, label: 'Cada endereço, com a contagem' },
            { from: 4, to: 4, label: 'Maior primeiro', tone: 'defense' },
          ],
          caption: 'Se você retirar as etapas do fim para o começo, cada uma ainda mostra algo que dá para conferir a olho.',
        },
      },
      {
        heading: 'A caixa de ferramentas',
        body: [
          'Seis ferramentas resolvem quase tudo. A última coluna é a que evita respostas erradas.',
        ],
        table: {
          headers: ['Ferramenta', 'Para quê', 'Exemplo', 'Cuidado'],
          rows: [
            ['grep', 'Escolher linhas', "grep -i 'failed' auth.log", 'Aspas simples evitam que o shell altere o padrão'],
            ['cut', 'Recortar por separador fixo', 'cut -d: -f1 /etc/passwd', 'Dois espaços seguidos contam como dois separadores'],
            ['awk', 'Recortar por colunas e filtrar', "awk '$9 == 500 {print $1}'", 'O número da coluna muda conforme o formato da linha'],
            ['sort, uniq -c', 'Contar repetidos', 'sort | uniq -c | sort -rn', '`uniq` só junta linhas **vizinhas**: ordene antes'],
            ['sed', 'Substituir texto', "sed 's/senha=.*/senha=***/'", '`-i` altera o arquivo: teste sem ele primeiro'],
            ['jq', 'Ler JSON', "jq -r 'select(.status==401) | .ip'", 'Não use `grep` para extrair valores de JSON'],
          ],
        },
      },
      {
        heading: 'Expressões regulares em dez minutos',
        body: [
          'Uma expressão regular descreve um formato. Com poucos sinais, você cobre a maior parte do trabalho. No `grep`, use a opção `-E`, que dispensa barras antes de `+`, `|` e parênteses.',
        ],
        bullets: [
          '`^` e `$` marcam o início e o fim da linha. `^root:` não encontra `chroot:`.',
          '`.` é qualquer caractere. Para um ponto de verdade, escreva `\\.`. O padrão `10.0.0.1` também aceita `10a0b0c1`.',
          '`[0-9]` é um dígito, e `[^ ]` é tudo, menos espaço.',
          '`+` é um ou mais, `*` é zero ou mais, `?` é opcional e `{1,3}` é de um a três.',
          '`(a|b)` é um ou outro.',
        ],
        callout: {
          type: 'warning',
          title: 'O endereço que casa demais',
          text: 'Procurar por `10.0.0.1` também encontra `10.0.0.12` e `110.0.0.1`. Use `grep -wF 10.0.0.1`: o `-F` trata o texto como literal, e o `-w` exige que ele não continue com outra letra ou número.',
        },
      },
      {
        heading: 'Quando a expressão vira o problema',
        body: [
          'Alguns motores de expressão regular testam uma possibilidade, voltam atrás e testam a próxima. Duas repetições seguidas que aceitam os mesmos caracteres, como `.*.*` ou `(a+)+`, multiplicam as possibilidades. Com um texto preparado, uma única linha ocupa o processador por minutos.',
          'Isso é um ataque conhecido, chamado **ReDoS**, e atinge qualquer sistema que aplique expressões a texto vindo de fora: validação de formulário, firewall, regra de detecção.',
          'A defesa tem três partes. Troque `.*` por algo específico, como `[^=]*=`. Limite o tamanho do texto antes de aplicar a expressão. E prefira motores com tempo previsível, como o RE2, quando o padrão ou o texto não forem seus. A Cloudflare anunciou essa troca logo após a falha.',
        ],
      },
      {
        heading: 'Dados que mentem',
        body: [
          'Texto de log é escrito, em parte, por quem está do outro lado. O nome de usuário de uma tentativa de login é escolhido pelo atacante. Se alguém tentar entrar com um nome que imita uma linha de sucesso, uma busca descuidada vai contá-la.',
          'Por isso, prefira **campos** a trechos soltos. Em um registro em JSON, `jq` lê o campo `usuario` e não se confunde com o que está dentro dele. Em texto puro, prenda o padrão ao início da mensagem e confira algumas linhas a olho antes de confiar no total.',
          'E nunca monte um comando com texto que veio de um log. Um nome de arquivo como `x; rm -rf ~` é inofensivo como dado e desastroso como comando. Use aspas em volta das variáveis e `--` para encerrar as opções: `grep -- "$padrao" arquivo`.',
        ],
      },
      {
        heading: 'Perguntas que você vai repetir',
        body: [
          'Estas combinações resolvem boa parte das dúvidas do dia a dia. Entenda cada etapa e adapte; copiar sem ler é o caminho mais curto para um número errado.',
        ],
        bullets: [
          '**Quais são os dez valores mais comuns da coluna 1?** `awk \'{print $1}\' acesso.log | sort | uniq -c | sort -rn | head`',
          '**Quais contas têm shell de verdade?** `grep -v nologin /etc/passwd | cut -d: -f1,7`',
          '**O que há em volta deste erro?** `grep -n -C 3 "erro fatal" app.log` mostra três linhas antes e três depois.',
          '**Que linhas de hoje não existiam ontem?** `comm -13 <(sort ontem.txt) <(sort hoje.txt)`',
          '**Quais arquivos citam esta chave?** `grep -rlF "AKIA" .` lista só os nomes, sem espalhar o segredo na tela.',
          '**Como acompanhar ao vivo?** `tail -F app.log | grep --line-buffered ERRO` continua mesmo quando o arquivo é trocado.',
        ],
      },
      {
        heading: 'Arquivos grandes, com calma',
        body: [
          'Abrir um log de 20 GB em um editor pode travar o servidor que você tentava salvar. Use `less`, que lê aos poucos, e `head` para ver o formato antes de filtrar.',
          'Filtre cedo: coloque o `grep` mais restritivo no começo, para que as etapas seguintes recebam menos linhas. E, sempre que puder, copie o arquivo e trabalhe em outra máquina. Você preserva o original, não disputa o processador com o serviço e pode errar à vontade.',
          'Por fim, guarde o pipeline junto com o resultado. Daqui a seis meses, "212 falhas" não significa nada sem o comando que produziu o número e o período que ele cobria. Um arquivo de texto com a pergunta, o comando, a data e a resposta já é suficiente, e outra pessoa consegue repetir a conta.',
        ],
      },
      {
        heading: 'Confira a conta',
        body: [
          'Um número que sai de um pipeline parece exato, e é aí que mora o perigo. Antes de colocá-lo em um relatório, faça três verificações:',
        ],
        bullets: [
          '**A soma fecha?** O total por endereço deve ser igual a `grep -c` do mesmo filtro. Se faltar, alguma linha tem outro formato.',
          '**O que ficou de fora?** Rode o filtro com `-v` e leia algumas linhas descartadas.',
          '**O período está completo?** Veja a primeira e a última linha com `head -1` e `tail -1`. Registros antigos podem estar em arquivos `.gz`, que o `zgrep` lê.',
        ],
      },
    ],
    workedExample: {
      title: 'do JSON bruto à resposta',
      intro: 'A equipe da loja suspeita de tentativas em massa na API. O registro está em JSON, uma linha por acesso. A pergunta: qual endereço mais recebeu a resposta 401?',
      steps: [
        {
          text: 'Crie um arquivo pequeno para testar. Observe a última linha: o atacante escreveu `"status":401` dentro do nome de usuário.',
          code: `cat > api.jsonl <<'FIM'
{"ip":"203.0.113.9","status":401,"usuario":"ana"}
{"ip":"203.0.113.9","status":401,"usuario":"beto"}
{"ip":"198.51.100.4","status":200,"usuario":"ana"}
{"ip":"203.0.113.9","status":401,"usuario":"caio"}
{"ip":"198.51.100.7","status":401,"usuario":"ana"}
{"ip":"198.51.100.4","status":200,"usuario":"x\\"status\\":401"}
FIM`,
        },
        {
          text: 'Tente com `grep`. A conta dá 5, mas só quatro acessos receberam 401. A linha com o nome forjado entrou.',
          code: `grep -c '401' api.jsonl
# 5`,
        },
        {
          text: 'Use o campo. O `jq` separa o que é valor do que é texto dentro de outro valor.',
          code: `jq -r 'select(.status == 401) | .ip' api.jsonl | sort | uniq -c | sort -rn
#       3 203.0.113.9
#       1 198.51.100.7`,
        },
        { text: 'Confira a soma: 3 + 1 = 4, igual ao número de acessos com 401. A conta fecha.' },
      ],
      conclusion: 'As duas respostas pareciam boas. Só a segunda sobreviveu à conferência. Um caso de teste com uma linha maliciosa mostra isso em um minuto.',
    },
    commonErrors: [
      {
        error: 'Usar uniq -c sem ordenar antes',
        consequence: 'O mesmo endereço aparece várias vezes, com contagens pequenas, e o maior passa despercebido.',
        detection: 'Procure repetições na saída. Se um valor aparece em duas linhas, faltou o `sort`.',
      },
      {
        error: 'Esquecer que o ponto casa com qualquer caractere',
        consequence: 'Bloqueios e buscas atingem endereços que não eram o alvo.',
        detection: 'Teste o padrão com um caso que **não** deve casar, como `10.0.0.12` para `10.0.0.1`.',
      },
      {
        error: 'Rodar sed -i direto no arquivo de produção',
        consequence: 'Uma expressão ampla demais altera linhas que ninguém revisou, sem cópia para voltar.',
        detection: 'Compare antes: `sed ... arquivo | diff arquivo -`. Depois, use `-i.bak` para manter uma cópia.',
      },
    ],
    terminalLab: linuxLab,
    realWorldCase: {
      title: 'A expressão regular que derrubou a Cloudflare',
      year: '2019',
      target: 'Sites atendidos pela rede da Cloudflare',
      impact: 'Durante 27 minutos, a rede devolveu erros a visitantes no mundo todo, com os processadores perto de 100%.',
      attackVector: 'Uma regra nova do firewall de aplicações continha uma expressão com repetições sobrepostas. A regra foi publicada em toda a rede de uma vez, sem a etapa gradual usada para outros tipos de mudança.',
      lesson: 'Expressão regular é código: precisa de teste de desempenho, com textos difíceis, e de publicação aos poucos.',
    },
    quickCheck: {
      question: 'Um pipeline termina em `awk \'{print $1}\' | uniq -c`, e o mesmo IP aparece em várias linhas da saída. O que faltou?',
      options: [
        'Trocar o `awk` pelo `cut`, que não repete valores.',
        'Pôr a opção `-i` no `uniq`, para unir maiúsculas.',
        'Pôr um `sort` antes do `uniq`, para juntar os iguais.',
        'Usar `wc -l` no final, para somar cada endereço.',
      ],
      correctIndex: 2,
      explanation: 'O `uniq` compara cada linha só com a anterior. Sem ordenar, os repetidos ficam separados.',
    },
    extraChecks: [
      {
        question: 'Você precisa achar exatamente o endereço `10.0.0.1` em um log. Qual comando é o mais seguro?',
        options: [
          "`grep -wF '10.0.0.1' acesso.log`",
          "`grep -i '10.0.0.1' acesso.log`",
          "`grep -E '10.0.0.1+' acesso.log`",
          "`grep -v '10.0.0.1' acesso.log`",
        ],
        correctIndex: 0,
        explanation: 'O `-F` trata os pontos como pontos, e o `-w` impede que `10.0.0.12` entre. As outras opções aceitam endereços a mais ou invertem a busca.',
      },
      {
        question: 'Por que `(a+)+$` é perigosa em um campo que recebe texto de fora?',
        options: [
          'Porque ela aceita texto vazio e deixa passar o campo sem valor.',
          'Porque ela executa o texto recebido como se fosse um comando.',
          'Porque ela só funciona com letras minúsculas e falha com outras.',
          'Porque um texto preparado pode ocupar o processador por minutos.',
        ],
        correctIndex: 3,
        explanation: 'As repetições aninhadas criam um número enorme de combinações quando o final não casa. É o ataque chamado ReDoS.',
      },
      {
        question: 'O registro está em JSON e o atacante controla o campo `usuario`. Como contar os acessos com resposta 401?',
        options: [
          'Com `grep 401`, porque o número é incomum no restante do texto.',
          'Com `jq`, selecionando pelo valor do campo de status da resposta.',
          'Com `sed`, apagando os nomes de usuário antes de fazer a contagem.',
          'Com `cut`, separando por vírgulas e lendo sempre a segunda coluna.',
        ],
        correctIndex: 1,
        explanation: 'O `jq` entende a estrutura. As outras opções tratam o JSON como texto solto e podem ser enganadas pelo conteúdo do campo.',
      },
      {
        question: 'Seu pipeline diz que houve 212 falhas por endereço, somadas. O `grep -c` do mesmo filtro diz 230. O que concluir?',
        options: [
          'Que o `grep -c` conta também as linhas vazias do arquivo.',
          'Que 18 endereços estavam repetidos e foram unidos pelo `uniq`.',
          'Que 18 linhas têm outro formato e se perderam em uma etapa.',
          'Que a diferença é normal e pode ser ignorada no relatório.',
        ],
        correctIndex: 2,
        explanation: 'O `uniq -c` une linhas, mas mantém a contagem, então a soma deveria fechar. Leia as linhas que a etapa de recorte não reconheceu.',
      },
    ],
    sources: [
      { title: 'OverTheWire Bandit: jogo para praticar a linha de comando', url: 'https://overthewire.org/wargames/bandit/' },
      { title: 'Manual do jq', url: 'https://jqlang.org/manual/' },
      { title: 'Cloudflare: detalhes da falha de 2 de julho de 2019', url: 'https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/' },
    ],
  },
  ...systemsLessonsPart2,
];

/** Os módulos de base (B1, B2...) vêm logo depois do 00 e não alteram a numeração dos demais. */
export const systemsModule: CourseModule = {
  id: 'mod-13',
  number: 'B1',
  title: 'Base: Linux, Windows & Linha de Comando',
  subtitle: 'Mover-se nos dois sistemas e reconhecer o que é normal neles, com um terminal e uma triagem no navegador.',
  category: 'fundamentos',
  aiFocus: false,
  icon: 'Terminal',
  accentColor: 'emerald',
  estimatedHours: 225 / 60,
  tags: ['Linux', 'Windows', 'Terminal', 'Logs', 'Persistência', 'Docker', 'Máquinas virtuais'],
  lessons,
};

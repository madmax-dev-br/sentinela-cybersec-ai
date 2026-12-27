import { CourseModule, Lesson } from '../types/course';
import { infraLessonsPart2 } from './curriculumInfraPart2';

const lessons: Lesson[] = [
  {
    id: 'l-27-01',
    title: 'Escalação no Linux: Quem Roda como Root e Quem Pode Mexer Nisso',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como uma conta comum vira root em um servidor Linux, que rastros isso deixa e como fechar os atalhos antes de alguém procurá-los.',
    objectives: [
      'Separar as três famílias de escalação: falha, configuração e credencial',
      'Revisar SUID, capacidades, sudo, tarefas agendadas e grupos pelo caminho inteiro',
      'Escolher registros que mostrem a passagem de conta comum para root',
    ],
    sections: [
      {
        heading: 'O servidor que se comportava quando alguém olhava',
        body: [
          'Outubro de 2024. A Aqua Security descreve o **perfctl**, um programa que passou anos procurando servidores Linux mal configurados. O minerador esgotava o processador. O administrador entrava para investigar, e o consumo caía na hora. Ele saía, e tudo recomeçava.',
          'O programa percebia o login e se calava. Para se esconder tão bem, queria ser root. Ele tentava uma falha do polkit, a CVE-2021-4034, corrigida em janeiro de 2022.',
          'A porta de entrada variava. O segundo passo, de conta comum a root, dependia de uma correção que já existia havia mais de dois anos.',
        ],
      },
      {
        heading: 'Três famílias de escalação',
        body: [
          'Quem invade um site raramente cai como root. Cai na conta do servidor web, que lê pouco e grava menos. **Escalar privilégio** é sair dessa conta e chegar a outra com mais poder. Todos os caminhos cabem em três famílias, e cada uma pede uma defesa diferente.',
        ],
        table: {
          headers: ['Família', 'O que acontece', 'Como você fecha', 'Quem costuma ser o dono'],
          rows: [
            ['Falha', 'Um erro no kernel ou em um programa privilegiado dá mais poder do que devia', 'Correção rápida e menos programas privilegiados instalados', 'Equipe de correções'],
            ['Configuração', 'Algo que roda como root aceita ordens ou arquivos de quem não é root', 'Revisar permissões pelo caminho inteiro', 'Dono do sistema'],
            ['Credencial', 'Uma senha ou chave de outra conta está em um arquivo legível', 'Tirar o segredo do arquivo e trocá-lo', 'Equipe da aplicação'],
          ],
        },
        callout: {
          type: 'info',
          title: 'A pergunta que cobre quase tudo',
          text: 'O que roda como root nesta máquina, e **quem mais** consegue alterar o que ele lê, executa ou grava? Se a resposta for "só o root", você fechou a família da configuração.',
        },
      },
      {
        heading: 'SUID: o programa que empresta o dono',
        body: [
          'Normalmente, um programa roda com o poder de quem o iniciou. Com o bit **SUID**, ele roda com o poder do **dono do arquivo**. O `passwd` precisa disso: qualquer pessoa troca a própria senha, mas só o root grava no arquivo de senhas.',
          'Cada programa SUID de root é uma pequena porta mantida aberta. O `pkexec`, do polkit, era uma dessas portas, e a falha dele dava root a qualquer usuário local.',
          'A lista normal de uma distribuição é curta e estável. O trabalho é **comparar**. Guarde a lista de uma máquina recém-instalada e procure o que apareceu depois. Um interpretador, um editor ou um programa em `/usr/local/bin` com SUID pede explicação imediata.',
          'Há duas travas úteis. Partições montadas com `nosuid` ignoram o bit. E um processo marcado com `no_new_privs` não ganha poder ao iniciar outro programa, o que o systemd liga com `NoNewPrivileges=yes`.',
        ],
      },
      {
        heading: 'Capacidades: o root em fatias',
        body: [
          'O kernel divide o poder do root em pedaços, chamados de **capacidades**. Um servidor web que só precisa abrir a porta 80 recebe `CAP_NET_BIND_SERVICE`, e nada mais. É uma ótima ideia, com uma armadilha: algumas fatias valem o bolo.',
          'O comando `getcap -r /` lista os programas que carregam capacidades. Ele costuma ficar fora das revisões, porque o `ls -l` não mostra nada de diferente nesses arquivos.',
        ],
        table: {
          headers: ['Capacidade', 'Uso legítimo', 'Por que merece atenção'],
          rows: [
            ['`CAP_NET_BIND_SERVICE`', 'Abrir portas abaixo de 1024', 'Risco baixo'],
            ['`CAP_NET_RAW`', 'Capturar e montar pacotes', 'Permite ler tráfego da máquina'],
            ['`CAP_DAC_READ_SEARCH`', 'Programas de cópia de segurança', 'Lê qualquer arquivo, inclusive o de senhas'],
            ['`CAP_SETUID`', 'Programas que trocam de usuário', 'Permite virar root'],
            ['`CAP_SYS_ADMIN`', 'Montagens e muito mais', 'Na prática, quase tudo o que o root faz'],
          ],
        },
      },
      {
        heading: 'Tarefas agendadas: ninguém invade o cron, só o que ele chama',
        body: [
          'O agendador costuma estar bem protegido. O problema mora adiante. O root executa um script; o script chama um programa; o programa está em uma pasta que a equipe inteira pode alterar. Quem altera o último elo dá ordens ao root na próxima execução.',
          'A aula 12.3 mostrou que a permissão da pasta vale tanto quanto a do arquivo. Aqui, siga a corrente completa: a tarefa, o script, cada programa chamado, cada arquivo de configuração lido e cada pasta desse caminho, até a raiz. Vale para o cron, para os temporizadores do systemd e para os scripts de instalação.',
        ],
        diagram: {
          title: 'a tarefa das duas da manhã',
          actors: ['Conta web', 'Pasta /opt/copia', 'Agendador (root)', 'Auditoria', 'SOC'],
          steps: [
            { from: 0, to: 1, label: 'Troca o script da cópia', tone: 'attack' },
            { from: 1, to: 3, label: 'Escrita por conta inesperada', tone: 'defense' },
            { from: 3, to: 4, label: 'Alerta às 23h40', tone: 'defense' },
            { from: 2, to: 1, label: '02h00: lê o script', tone: 'attack' },
            { from: 2, to: 2, label: 'Executa como root', tone: 'attack' },
          ],
          caption: 'Entre a troca e a execução há mais de duas horas. O alerta sobre a **escrita** chega a tempo; o alerta sobre a execução chega tarde.',
        },
      },
      {
        heading: 'Sudo e grupos: root com outro nome',
        body: [
          'O `sudo` concede tarefas, e a aula 12.3 ensina a escrever regras que não entreguem a máquina. O projeto GTFOBins cataloga programas comuns que, com privilégio, leem arquivos ou abrem um terminal. Use-o como **lista de conferência**: se um programa da sua regra está lá, a regra concede mais do que parece.',
          'Alguns grupos também equivalem a root, sem que o nome avise.',
        ],
        bullets: [
          '**`docker`**: a documentação do Docker diz que o grupo concede privilégios de root. Quem cria um contêiner pode entregar a ele o disco da máquina.',
          '**`disk`**: lê e grava o disco diretamente, por baixo das permissões de arquivos.',
          '**`adm`**: em algumas distribuições, lê os registros. Não dá root, mas registros guardam senhas digitadas no lugar errado.',
          '**`sudo` ou `wheel`**: root por definição. Todo membro deve ser uma pessoa com nome, e nunca a conta de um serviço.',
        ],
      },
      {
        heading: 'Falhas: a corrida que se repete',
        body: [
          'Falhas locais no kernel surgem todo ano. Em 2026, a **Copy Fail** (CVE-2026-31431) atingiu o código de criptografia do kernel. A equipe do Ubuntu a tratou como prioridade alta e descreveu a escalação como trivial, com possível fuga de contêiner.',
          'Equipes adiam essas correções porque "é só local". O argumento falha no servidor que hospeda sites, no que recebe código de clientes e no que roda contêineres. Neles, uma conta local é exatamente o que o invasor consegue primeiro.',
          'Ordene assim: primeiro, máquinas em que muita gente ou muito código externo executa; depois, as expostas à internet; por fim, as demais. A correção do kernel só vale depois de **reiniciar**, então confira a versão em uso, e não a instalada.',
        ],
      },
      {
        heading: 'O que a escalação deixa para trás',
        body: [
          'Uma escalação bem-feita dura segundos. Ainda assim, ela atravessa pontos que você pode vigiar. Escolha registros que saiam da máquina na hora, porque o root apaga os que ficam nela.',
        ],
        table: {
          headers: ['Sinal', 'Onde aparece', 'O que costuma ser normal'],
          rows: [
            ['Processo de root cujo pai é um servidor web', 'EDR ou auditd', 'Quase nada: investigue'],
            ['Arquivo novo com SUID ou capacidade', 'Verificação de integridade', 'Atualização de pacote, no mesmo minuto'],
            ['Escrita em pasta usada por tarefa do root', 'Regra de auditd sobre a pasta', 'Publicação feita pela conta de implantação'],
            ['Uso de sudo por conta de serviço', 'Registro do sudo', 'Só os comandos previstos na regra'],
            ['Mudança em `/etc/ld.so.preload`', 'Verificação de integridade', 'Raríssimo. O perfctl usava esse recurso para se esconder'],
          ],
        },
      },
      {
        heading: 'Uma revisão de trinta minutos',
        body: [
          'Escolha um servidor seu e responda por escrito. Repita a cada três meses e guarde o resultado: o que mudou entre as duas listas interessa mais do que cada lista.',
        ],
        bullets: [
          'Quais arquivos têm SUID ou SGID? `find / -xdev -perm /6000 -type f`. Quais não existem em uma instalação limpa?',
          'Quais programas têm capacidades? `getcap -r / 2>/dev/null`.',
          'Que tarefas o root executa? `systemctl list-timers --all` e as pastas `/etc/cron*`. Para cada uma, `namei -l` no script e nos programas que ele chama.',
          'Quem está nos grupos que valem root? `getent group sudo wheel docker disk`.',
          'O kernel em uso é o mais novo instalado? Compare `uname -r` com a lista de pacotes.',
        ],
      },
    ],
    workedExample: {
      title: 'seguir o caminho até o elo fraco',
      intro: 'O programa cria uma pasta temporária que imita um servidor e procura dois problemas: arquivos SUID fora da lista esperada e tarefas do root que passam por pastas abertas. Ele só lê permissões e roda sem privilégio, no Linux e no macOS.',
      steps: [
        {
          text: 'Monte o cenário. A tarefa do root chama um script com permissão correta, dentro de uma pasta em que todos gravam.',
          code: `import os, stat, tempfile
from pathlib import Path

raiz = Path(tempfile.mkdtemp())

def criar(caminho, modo, pasta=0o755):
    p = raiz / caminho
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text("exemplo")
    p.parent.chmod(pasta)
    p.chmod(modo)

criar("usr/bin/passwd", 0o4755)
criar("usr/local/bin/relatorio", 0o4755)
criar("opt/copia/copiar.sh", 0o755, pasta=0o777)
criar("opt/limpeza/limpar.sh", 0o755)`,
        },
        {
          text: 'Compare os arquivos SUID com a lista de uma instalação limpa. A diferença é o que você investiga.',
          code: `esperados = {"usr/bin/passwd"}
com_suid = {str(p.relative_to(raiz)) for p in raiz.rglob("*")
            if p.is_file() and p.stat().st_mode & stat.S_ISUID}
print("SUID a explicar:", sorted(com_suid - esperados))`,
        },
        {
          text: 'Para cada tarefa do root, suba do script até a raiz e aponte todo trecho em que o grupo ou outras pessoas podem gravar.',
          code: `def elos_fracos(tarefa):
    p, fracos = raiz / tarefa, []
    while p != raiz:
        if p.stat().st_mode & 0o022:
            fracos.append(str(p.relative_to(raiz)))
        p = p.parent
    return fracos

for tarefa in ("opt/copia/copiar.sh", "opt/limpeza/limpar.sh"):
    print(tarefa, "->", elos_fracos(tarefa) or "caminho fechado")`,
        },
        { text: 'A saída aponta `usr/local/bin/relatorio` e a pasta `opt/copia`. O arquivo `copiar.sh` tem permissão 755 e passaria em uma revisão que olhasse só para ele.' },
      ],
      conclusion: 'As duas verificações têm a mesma forma: uma lista esperada e a diferença. Em um servidor real, inclua os programas que cada script chama. É ali que o elo fraco costuma estar.',
    },
    commonErrors: [
      {
        error: 'Conferir a permissão do script e parar por aí',
        consequence: 'A pasta aberta permite trocar o arquivo inteiro, e o root executa o substituto.',
        detection: 'Rode `namei -l` em cada script agendado e procure `w` para grupo ou outros em qualquer linha.',
      },
      {
        error: 'Pôr a conta de um serviço no grupo docker para facilitar a implantação',
        consequence: 'Uma falha na aplicação vira controle total da máquina, sem explorar mais nada.',
        detection: 'Rode `getent group docker` e pergunte, para cada nome, se você daria a senha de root a ele.',
      },
      {
        error: 'Instalar a correção do kernel e não reiniciar',
        consequence: 'O relatório mostra o pacote novo, e a máquina continua rodando o antigo.',
        detection: 'Compare `uname -r` com o kernel mais novo instalado em toda a frota. Diferença é correção pela metade.',
      },
    ],
    realWorldCase: {
      title: 'perfctl: minerador discreto em busca de root',
      year: '2024',
      target: 'Servidores Linux expostos à internet, em vários países',
      cveOrRef: 'CVE-2021-4034',
      impact: 'A Aqua supõe que as vítimas cheguem a milhares. O programa minerava criptomoeda e, em alguns casos, vendia a conexão da máquina. Também abria uma porta de acesso para o operador.',
      attackVector: 'Entrada por falha ou erro de configuração. Depois, tentativa de virar root pela falha do polkit, cópias com nomes parecidos com os do sistema e troca de utilitários, como `ldd` e `lsof`, por versões que mentem.',
      lesson: 'O utilitário da máquina invadida pode mentir. Envie registros para fora, vigie a integridade dos programas do sistema e trate falhas locais como parte do ataque remoto.',
    },
    quickCheck: {
      question: 'Uma tarefa do root executa `/opt/copia/copiar.sh`. O arquivo é do root, com permissão 755. A pasta `/opt/copia` tem permissão 777. Qual é a situação?',
      options: [
        'Segura, porque só o root pode alterar o conteúdo do script.',
        'Aberta, porque qualquer conta pode trocar o arquivo da pasta.',
        'Segura, porque o agendador confere o dono antes de executar.',
        'Aberta, porque 755 permite que outras contas gravem no script.',
      ],
      correctIndex: 1,
      explanation: 'Quem grava na pasta apaga o arquivo e cria outro com o mesmo nome. A permissão 755 protege o conteúdo, e não a troca. O agendador não faz essa verificação por você.',
    },
    extraChecks: [
      {
        question: 'A revisão encontra `/usr/local/bin/relatorio` com SUID de root, ausente na instalação limpa. Qual é o primeiro passo?',
        options: [
          'Apagar o arquivo na hora, pois todo programa com SUID é malicioso.',
          'Incluir o arquivo na lista esperada, já que ninguém reclamou dele.',
          'Rodar o programa como root para descobrir o que ele costuma fazer.',
          'Descobrir quem o criou e quando, preservando o arquivo e a sua data.',
        ],
        correctIndex: 3,
        explanation: 'A diferença pede explicação. Pode ser um programa interno mal instalado ou uma porta deixada por alguém. Apagar destrói a prova, aceitar esconde o risco, e executar algo desconhecido como root é o pior teste possível.',
      },
      {
        question: 'Um programa de cópia tem `CAP_DAC_READ_SEARCH` e nenhum SUID. O que isso significa?',
        options: [
          'Ele lê qualquer arquivo da máquina, inclusive o que guarda as senhas.',
          'Ele tem menos poder do que um programa comum, pois não possui SUID.',
          'Ele grava em qualquer pasta, mas continua sem ler arquivos alheios.',
          'Ele só funciona quando o próprio root o inicia por meio do terminal.',
        ],
        correctIndex: 0,
        explanation: 'Essa capacidade ignora as permissões de leitura. O programa pode precisar dela, mas então quem consegue executá-lo, e com quais opções, passa a ser uma decisão de segurança. Gravar exigiria outra capacidade.',
      },
      {
        question: 'Duas máquinas aguardam a correção de uma falha local do kernel: a que compila código enviado por clientes e um servidor interno com dois administradores. Qual vem antes?',
        options: [
          'O servidor interno, porque administradores têm mais privilégio.',
          'As duas juntas, porque a nota de gravidade da falha é a mesma.',
          'A que compila código, porque estranhos já executam algo nela.',
          'Nenhuma, porque falhas locais exigem acesso físico à máquina.',
        ],
        correctIndex: 2,
        explanation: 'A falha local exige poder executar algo. Na máquina de compilação, isso é o serviço oferecido. No servidor interno, só quem já é administrador executa. "Local" não quer dizer diante do teclado.',
      },
      {
        question: 'Qual regra tem a melhor chance de avisar **antes** da execução como root no caso da tarefa das duas da manhã?',
        options: [
          'Alerta de processador acima de 90% por mais de dez minutos.',
          'Alerta de escrita na pasta do script por conta inesperada.',
          'Alerta de tarefa agendada executada pelo root na madrugada.',
          'Alerta de reinício do agendador fora da janela de mudanças.',
        ],
        correctIndex: 1,
        explanation: 'A troca do arquivo acontece horas antes. A execução da tarefa é rotina e dispararia toda noite. Processador alto é efeito tardio, e o agendador não precisa ser reiniciado para ler o script novo.',
      },
    ],
    sources: [
      { title: 'Aqua Security: análise do perfctl', url: 'https://www.aquasec.com/blog/perfctl-a-stealthy-malware-targeting-millions-of-linux-servers/' },
      { title: 'Manual do Linux: capacidades', url: 'https://man7.org/linux/man-pages/man7/capabilities.7.html' },
      { title: 'MITRE ATT&CK T1548.001: SUID e SGID', url: 'https://attack.mitre.org/techniques/T1548/001/' },
      { title: 'Ubuntu: CVE-2026-31431, Copy Fail', url: 'https://ubuntu.com/security/CVE-2026-31431' },
      { title: 'GTFOBins', url: 'https://gtfobins.org/' },
    ],
  },
  {
    id: 'l-27-02',
    title: 'Escalação no Windows: Serviços, Tokens e Senhas Esquecidas',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que separa um usuário comum da conta SYSTEM, por onde essa separação costuma ceder e quais eventos mostram a passagem.',
    objectives: [
      'Explicar o que um token carrega e por que contas de serviço são um degrau',
      'Encontrar serviços cujo programa, pasta ou configuração outras contas alteram',
      'Eliminar senhas guardadas em arquivos, scripts e políticas',
    ],
    sections: [
      {
        heading: 'A correção que saiu no mesmo dia da notícia',
        body: [
          '8 de abril de 2025. A Microsoft corrige uma falha no CLFS, o sistema de registros do kernel, e conta que ela já estava em uso. As vítimas eram de tecnologia, imóveis, finanças e varejo, em quatro países.',
          'O grupo já estava dentro. A falha transformava um usuário comum em **SYSTEM**. Com esse poder, ele lia credenciais da memória e distribuía ransomware.',
          'A Microsoft explica por que esses grupos valorizam falhas locais: elas convertem um acesso qualquer em acesso privilegiado. Nem sempre é preciso uma falha inédita. Uma pasta mal configurada faz o mesmo serviço.',
        ],
      },
      {
        heading: 'O token: um crachá em cada processo',
        body: [
          'No Windows, cada processo carrega um **token de acesso**. Ele diz de quem é o processo, a que grupos essa conta pertence e que privilégios especiais possui. O sistema consulta o crachá, e não a pessoa, a cada pedido.',
          'Escalar é conseguir um crachá melhor. Há quatro níveis que você precisa reconhecer:',
        ],
        table: {
          headers: ['Conta', 'Quem usa', 'O que alcança'],
          rows: [
            ['Usuário comum', 'Pessoas no dia a dia', 'Os próprios arquivos e o que foi liberado'],
            ['Serviço (LocalService, NetworkService, conta própria)', 'Programas de servidor', 'Pouco na máquina, mas pode **representar** quem se conecta'],
            ['Administrador', 'Quem administra a máquina', 'Quase tudo, depois da elevação'],
            ['SYSTEM', 'O próprio Windows', 'Tudo na máquina, inclusive segredos da conta do computador no domínio'],
          ],
        },
        callout: {
          type: 'info',
          title: 'De administrador a SYSTEM o passo é curto',
          text: 'A fronteira que importa defender é a de **usuário comum para administrador**. Quem já administra a máquina chega a SYSTEM por recursos normais do Windows, como criar um serviço.',
        },
      },
      {
        heading: 'Serviços: quatro lugares para olhar',
        body: [
          'Um serviço é um programa que o Windows inicia sozinho, muitas vezes como SYSTEM. Quem altera o programa, ou a instrução que diz qual programa abrir, executa com o poder do serviço. São quatro pontos, e uma revisão completa passa por todos.',
        ],
        table: {
          headers: ['Ponto', 'O erro típico', 'Correção'],
          rows: [
            ['O arquivo do programa', 'Instalador deu escrita a `Usuários`', 'Só administradores e SYSTEM gravam'],
            ['A pasta do programa', 'Aplicação instalada fora de `Arquivos de Programas`, com permissões herdadas da raiz', 'Mover para uma pasta protegida'],
            ['A configuração do serviço', 'Conta comum tem direito de alterar o serviço', 'Revisar a permissão do serviço, e não só a do arquivo'],
            ['O caminho sem aspas', 'Caminho com espaços, sem aspas, e pasta intermediária gravável', 'Pôr aspas e fechar a pasta'],
          ],
        },
      },
      {
        heading: 'O caminho sem aspas, explicado',
        body: [
          'Imagine o serviço registrado como `C:\\Sistemas Internos\\Coleta\\coleta.exe`, sem aspas. O Windows não sabe onde termina o nome do programa e começa o parâmetro. Ele tenta as possibilidades em ordem, e a primeira é `C:\\Sistemas.exe`.',
          'Se uma conta comum puder criar esse arquivo, ele roda no lugar do serviço. Se não puder, a falha existe no papel e não tem uso. Por isso, um relatório que lista trezentos caminhos sem aspas precisa de uma segunda coluna: **quem grava nas pastas do caminho?** Corrija todos com calma e os graváveis hoje.',
        ],
      },
      {
        heading: 'A troca, vista de quem defende',
        body: [
          'O atacante precisa gravar um arquivo e esperar o serviço reiniciar. São dois eventos separados, e o primeiro já basta para agir. O diagrama mostra onde cada fonte de registro enxerga.',
        ],
        diagram: {
          title: 'um serviço com pasta aberta',
          actors: ['Usuário comum', 'Pasta do serviço', 'Windows', 'EDR', 'SOC'],
          steps: [
            { from: 0, to: 1, label: 'Grava outro programa', tone: 'attack' },
            { from: 1, to: 3, label: 'Executável novo, sem assinatura', tone: 'defense' },
            { from: 2, to: 1, label: 'Reinicia e abre o programa', tone: 'attack' },
            { from: 2, to: 3, label: 'Serviço inicia filho incomum', tone: 'defense' },
            { from: 3, to: 4, label: 'Dois sinais, mesma máquina', tone: 'defense' },
          ],
          caption: 'Um serviço de coleta que, de repente, abre um interpretador de comandos é estranho em qualquer empresa. Essa regra resiste à troca do nome do arquivo.',
        },
      },
      {
        heading: 'Representar o cliente: por que o servidor web é um degrau',
        body: [
          'Um servidor de arquivos precisa abrir o documento **como a pessoa que pediu**, para que as permissões dela valham. O direito de fazer isso se chama `SeImpersonatePrivilege`, e o Windows o concede por padrão a administradores e a contas de serviço.',
          'O abuso inverte o papel. O invasor domina a conta de serviço de um site e convence um componente do Windows, que roda como SYSTEM, a se conectar a ele. Depois, usa o direito de representar o "cliente". Várias ferramentas públicas exploram variações dessa ideia, e novas variações surgem quando as antigas são fechadas.',
          'A consequência para o desenho é direta. **Trate a invasão de um serviço web no Windows como invasão da máquina inteira.** Rode cada serviço com conta própria, retire o direito onde o fabricante confirmar que não é usado e não guarde na mesma máquina segredos de outros sistemas.',
        ],
      },
      {
        heading: 'Senhas que ficaram pelo caminho',
        body: [
          'Muitas vezes, ninguém explora nada. A senha do administrador está em um arquivo que todos leem. Procure antes do invasor, em cada um destes lugares:',
        ],
        bullets: [
          '**Restos de instalação**: arquivos de resposta automática, como `unattend.xml`, que às vezes trazem a senha local usada na montagem da máquina.',
          '**Scripts de logon e pastas de rede**: todo o domínio lê a pasta SYSVOL. Uma senha ali é pública dentro da empresa.',
          '**Tarefas e atalhos com credencial salva**: práticos para quem criou e para quem encontrar.',
          '**Histórico do PowerShell**: guarda em texto o que foi digitado, inclusive a senha passada como parâmetro.',
          '**Navegador**: senhas de sistemas internos gravadas no perfil de quem administra.',
        ],
        callout: {
          type: 'tip',
          title: 'Achou uma senha? Troque antes de apagar',
          text: 'O arquivo pode ter sido lido ontem. Apagar resolve a próxima leitura. A troca resolve as anteriores. Depois, elimine a causa: Windows LAPS para a senha do administrador local e gMSA para serviços, como na aula 11.4.',
        },
      },
      {
        heading: 'Políticas que entregam o jogo',
        body: [
          'A política `AlwaysInstallElevated` faz qualquer pacote de instalação rodar como SYSTEM. A própria Microsoft avisa que ela equivale a conceder direitos administrativos completos. Ela sobrevive em empresas que queriam evitar chamados de instalação. Se existe, desligue e ofereça um catálogo de programas aprovados.',
          'Drivers são outro atalho. Um administrador instala um driver legítimo e vulnerável, e por ele alcança o kernel, onde desliga o EDR. O Windows 11 traz ligada por padrão, desde a versão 2022, uma lista de drivers bloqueados. Confira se ninguém a desligou por causa de um programa antigo.',
          'O Windows 11 oferece também a **proteção de administrador**, que mantém a pessoa sem privilégio e pede confirmação a cada elevação. A documentação atual informa que ela vem desligada. Teste em um grupo pequeno.',
        ],
      },
      {
        heading: 'Eventos que contam a passagem',
        body: [
          'Combine sinais. Quase todo evento desta tabela aparece em dias normais. O valor está na conta errada, na hora errada ou na máquina errada.',
        ],
        table: {
          headers: ['Evento', 'O que registra', 'Quando desconfiar'],
          rows: [
            ['7045 (Sistema)', 'Serviço novo instalado', 'Programa em pasta de usuário ou nome sem sentido'],
            ['4697 (Segurança)', 'O mesmo, com a conta que instalou', 'Conta que nunca instala nada'],
            ['4688 (Segurança)', 'Processo criado', 'Processo SYSTEM filho de programa de usuário'],
            ['4672 (Segurança)', 'Logon com privilégios especiais', 'Conta comum aparecendo aqui pela primeira vez'],
            ['Sysmon 11', 'Arquivo criado', 'Executável novo em pasta de serviço'],
          ],
        },
      },
    ],
    workedExample: {
      title: 'priorizar trezentos avisos de serviço',
      intro: 'Uma ferramenta entregou a lista de serviços de um servidor fictício, com o caminho, a conta e quem pode gravar. O programa separa o que é explorável hoje do que é só arrumação. Ele lê texto, então roda em qualquer sistema.',
      steps: [
        {
          text: 'Carregue o inventário. A coluna `grava` lista quem altera o arquivo ou alguma pasta do caminho. O campo `config` diz quem altera o próprio serviço.',
          code: `import csv, io

inventario = r"""nome;caminho;conta;grava;config
Coleta;C:\\Sistemas Internos\\Coleta\\coleta.exe;SYSTEM;Usuarios;Administradores
Impressao;"C:\\Windows\\System32\\spoolsv.exe";SYSTEM;Administradores;Administradores
Etiquetas;C:\\Program Files\\Etiquetas 3\\eti.exe;SYSTEM;Administradores;Administradores
Ponto;"C:\\Ponto\\ponto.exe";svc-ponto;Administradores;Usuarios
Ajuda;"C:\\Ajuda\\ajuda.exe";usuario-local;Usuarios;Administradores"""
servicos = list(csv.DictReader(io.StringIO(inventario), delimiter=";", quoting=csv.QUOTE_NONE))`,
        },
        {
          text: 'Escreva as três perguntas: outros gravam no caminho? Outros mudam a configuração? O caminho tem espaço e está sem aspas?',
          code: `COMUNS = {"Usuarios", "Todos", "Usuarios autenticados"}

def avaliar(s):
    motivos = []
    if s["grava"] in COMUNS:
        motivos.append("programa ou pasta alteravel")
    if s["config"] in COMUNS:
        motivos.append("configuracao alteravel")
    sem_aspas = " " in s["caminho"] and not s["caminho"].startswith('"')
    if motivos:
        return ("HOJE" if s["conta"] != "usuario-local" else "SEMANA"), motivos
    return ("ARRUMAR", ["caminho sem aspas"]) if sem_aspas else ("OK", [])`,
        },
        {
          text: 'Mostre em ordem de urgência.',
          code: `ordem = ["HOJE", "SEMANA", "ARRUMAR", "OK"]
for s in sorted(servicos, key=lambda s: ordem.index(avaliar(s)[0])):
    prazo, motivos = avaliar(s)
    print(f"{prazo:<8}{s['nome']:<11}{s['conta']:<14}{', '.join(motivos)}")`,
        },
        { text: 'Dois serviços ficam para hoje: Coleta, pela pasta, e Ponto, pela configuração. Etiquetas também está sem aspas, mas só administradores gravam no caminho, e vira arrumação.' },
      ],
      conclusion: 'O serviço Ponto tem arquivo, pasta e aspas corretos. Uma revisão que olhasse só para o disco o aprovaria. A permissão sobre o próprio serviço é a mais esquecida das quatro.',
    },
    commonErrors: [
      {
        error: 'Tratar todo caminho sem aspas como urgente',
        consequence: 'A equipe gasta semanas em avisos sem uso e deixa para depois a pasta que qualquer pessoa altera.',
        detection: 'Cruze a lista com a permissão de cada pasta. Se nenhum item tem escrita de contas comuns, a urgência estava errada.',
      },
      {
        error: 'Usar a mesma senha de administrador local em todas as máquinas',
        consequence: 'Uma única estação dominada abre todas as outras com a mesma chave.',
        detection: 'No diretório, conte quantas máquinas têm senha gerenciada pelo Windows LAPS e trocada no último mês.',
      },
      {
        error: 'Dizer que uma falha "exige acesso local" para adiar a correção',
        consequence: 'O invasor que entrou por phishing já tem esse acesso. A falha local é o próximo passo dele.',
        detection: 'Liste as correções pendentes de elevação de privilégio e marque as que o fabricante diz estarem em uso.',
      },
    ],
    realWorldCase: {
      title: 'Storm-2460 e a falha do CLFS',
      year: '2025',
      target: 'Empresas nos Estados Unidos, na Venezuela, na Espanha e na Arábia Saudita',
      cveOrRef: 'CVE-2025-29824',
      impact: 'Leitura de credenciais da memória e distribuição de ransomware em um número pequeno de alvos, antes de a correção existir.',
      attackVector: 'Com um programa espião já instalado, o grupo usou uma falha no driver de registros do Windows para ligar todos os privilégios do próprio token e entrar em processos do SYSTEM. A Microsoft não determinou como foi a entrada inicial.',
      lesson: 'O ataque observado não funcionava no Windows 11 24H2, que limitou o acesso a informações do kernel. Manter a versão atual reduz até o que ainda não tem correção.',
    },
    quickCheck: {
      question: 'Um servidor web Windows foi invadido. O invasor controla só a conta de serviço do site. Como tratar o caso?',
      options: [
        'Como invasão do site, pois a conta de serviço não é administradora.',
        'Como falso positivo, porque contas de serviço não abrem sessão.',
        'Como invasão da máquina, pois essa conta é um degrau conhecido.',
        'Como invasão do domínio, com troca de todas as senhas da empresa.',
      ],
      correctIndex: 2,
      explanation: 'Contas de serviço podem representar quem se conecta, e há várias formas de abusar disso para chegar a SYSTEM. Limitar o caso ao site subestima o risco. Assumir o domínio inteiro sem indício é exagero, embora o alcance precise ser investigado.',
    },
    extraChecks: [
      {
        question: 'O arquivo de um serviço está protegido, e o caminho tem aspas. Uma conta comum pode alterar a **configuração** desse serviço. Há risco?',
        options: [
          'Sim, porque a conta pode apontar o serviço para outro programa.',
          'Não, porque o arquivo original do serviço continua protegido.',
          'Não, porque mudar o serviço sempre exige reiniciar o servidor.',
          'Sim, mas só se o serviço usar uma conta própria e não SYSTEM.',
        ],
        correctIndex: 0,
        explanation: 'A configuração diz qual programa abrir. Quem a altera escolhe o programa, e a proteção do arquivo antigo deixa de importar. O risco é ainda maior quando o serviço roda como SYSTEM.',
      },
      {
        question: 'Você achou a senha de uma conta de serviço em um script na pasta SYSVOL. O que fazer primeiro?',
        options: [
          'Apagar o script e registrar o caso como resolvido no mesmo dia.',
          'Esconder o arquivo, retirando a permissão de leitura do grupo.',
          'Avisar o autor do script e aguardar a próxima versão do sistema.',
          'Trocar a senha e só então retirar o script e corrigir a causa.',
        ],
        correctIndex: 3,
        explanation: 'Toda conta do domínio lê essa pasta, então a senha deve ser considerada conhecida. Apagar ou esconder não invalida o que já foi lido. A troca vem antes, e a correção da causa evita que a nova senha pare no mesmo lugar.',
      },
      {
        question: 'Qual sinal descreve melhor uma escalação por troca de programa de serviço?',
        options: [
          'Muitos logons recusados na mesma conta em poucos minutos.',
          'Executável novo na pasta, e o serviço abre um filho incomum.',
          'Aumento do tráfego de saída do servidor durante a madrugada.',
          'Certificado do servidor renovado antes da data de vencimento.',
        ],
        correctIndex: 1,
        explanation: 'A técnica tem duas partes: gravar o arquivo e esperar o serviço executá-lo. Os dois sinais juntos contam essa história. Logons recusados apontam tentativa de senha, e os outros dois têm explicações comuns.',
      },
      {
        question: 'Uma empresa ligou `AlwaysInstallElevated` para reduzir chamados. Qual é a melhor saída?',
        options: [
          'Manter a política e pedir cuidado aos usuários por e-mail.',
          'Manter a política só nas estações do setor administrativo.',
          'Desligar a política e publicar um catálogo de programas aprovados.',
          'Desligar a política e tornar todos administradores das máquinas.',
        ],
        correctIndex: 2,
        explanation: 'A política permite que qualquer pacote rode como SYSTEM, o que a Microsoft compara a direitos administrativos completos. O catálogo atende a necessidade original. Tornar todos administradores repete o problema com outro nome.',
      },
    ],
    sources: [
      { title: 'Microsoft: exploração da falha do CLFS', url: 'https://www.microsoft.com/en-us/security/blog/2025/04/08/exploitation-of-clfs-zero-day-leads-to-ransomware-activity/' },
      { title: 'MITRE ATT&CK T1574.010: permissões de arquivos de serviço', url: 'https://attack.mitre.org/techniques/T1574/010/' },
      { title: 'Microsoft: representar um cliente após autenticação', url: 'https://learn.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/impersonate-a-client-after-authentication' },
      { title: 'Microsoft: AlwaysInstallElevated', url: 'https://learn.microsoft.com/en-us/windows/win32/msi/alwaysinstallelevated' },
      { title: 'Microsoft: visão geral do Windows LAPS', url: 'https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview' },
    ],
  },
  {
    id: 'l-27-03',
    title: 'Active Directory a Fundo: Delegação, Certificados e Níveis',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Os caminhos até o controle do domínio que não aparecem na lista de administradores e como cortá-los sem parar a empresa.',
    objectives: [
      'Comparar os três tipos de delegação e escolher o menos arriscado',
      'Reconhecer modelos de certificado que permitem entrar como outra pessoa',
      'Cortar todos os caminhos até o nível 0 com o menor número de mudanças',
    ],
    sections: [
      {
        heading: 'Uma busca, 140 hospitais',
        body: [
          'Fevereiro de 2024. Alguém que presta serviço à Ascension, rede americana de hospitais, faz uma busca na internet, clica em um resultado malicioso e baixa um programa. Em maio, os 140 hospitais voltam ao papel.',
          'Segundo a carta do senador Ron Wyden, baseada no relato da empresa, os invasores usaram **Kerberoasting** para obter contas privilegiadas do Active Directory. Dali, espalharam o ransomware por milhares de computadores.',
          'A aula 11.4 explicou essa técnica. Esta trata dos outros caminhos que levam ao mesmo lugar.',
        ],
      },
      {
        heading: 'O que você já tem e o que falta',
        body: [
          'No módulo 11, você aprendeu Kerberos, permissões e a leitura do domínio como um grafo. Faltam três assuntos que quase nunca aparecem em uma auditoria comum, porque ninguém os chama de "permissão de administrador":',
        ],
        bullets: [
          '**Delegação**: um servidor que age em nome de quem se conecta.',
          '**Certificados**: um documento que serve de login e dura mais do que a senha.',
          '**Herança de contas de serviço**: um recurso novo do Windows Server 2025 que, mal protegido, passa poder de uma conta a outra.',
        ],
        callout: {
          type: 'info',
          title: 'Nível 0',
          text: 'Chame de **nível 0** tudo o que controla o diretório: controladores de domínio, autoridade certificadora, sincronização com a nuvem, as cópias de segurança deles e quem os administra. A regra do módulo cabe em uma frase: **nada de fora do nível 0 pode alcançá-lo**.',
        },
      },
      {
        heading: 'Delegação: emprestar a identidade do cliente',
        body: [
          'O portal da empresa precisa consultar o banco em nome da pessoa logada. Para isso, o Kerberos permite **delegar**. Há três formas, criadas em épocas diferentes, com riscos muito diferentes.',
        ],
        table: {
          headers: ['Tipo', 'O que o servidor pode fazer', 'Quem decide', 'Risco principal'],
          rows: [
            ['Irrestrita', 'Guardar o tíquete geral de quem se conecta e usá-lo em qualquer lugar', 'Administrador do domínio', 'Quem domina o servidor age como qualquer visitante, até um administrador'],
            ['Restrita', 'Agir em nome do cliente só nos serviços listados', 'Administrador do domínio', 'A lista cresce, ou inclui um serviço sensível'],
            ['Baseada em recurso', 'O destino diz de quem aceita delegação', 'Dono do destino', 'Quem altera a conta do destino concede a si mesmo o acesso'],
          ],
        },
      },
      {
        heading: 'Por que a irrestrita é a pior',
        body: [
          'O servidor recebe uma cópia do tíquete geral do visitante. Basta que uma conta privilegiada se conecte, e existem maneiras de provocar essa conexão, inclusive a do próprio controlador de domínio.',
          'A correção tem duas camadas. Troque a delegação irrestrita pela restrita em todo servidor que não for controlador. E marque as contas privilegiadas como "sensível, não pode ser delegada", ou inclua-as no grupo **Protected Users**, cujos membros não são delegados e não usam NTLM. Não ponha contas de serviço nesse grupo: elas param.',
        ],
        diagram: {
          title: 'o portal com delegação irrestrita',
          actors: ['Administrador', 'Portal invadido', 'Controlador de domínio', 'SOC'],
          steps: [
            { from: 0, to: 1, label: 'Acessa o portal, envia tíquete geral' },
            { from: 1, to: 1, label: 'Invasor copia o tíquete', tone: 'attack' },
            { from: 1, to: 2, label: 'Age como o administrador', tone: 'attack' },
            { from: 2, to: 3, label: 'Admin vindo do portal, inédito', tone: 'defense' },
          ],
          caption: 'Com a conta em Protected Users, o primeiro passo não entrega nada que sirva ao invasor. A prevenção é mais simples do que a detecção.',
        },
      },
      {
        heading: 'Certificados: um login que ninguém revoga',
        body: [
          'O **AD CS** é o serviço de certificados do Windows. Muitas empresas o instalaram para Wi-Fi ou VPN e esqueceram que esses certificados também servem para **entrar no domínio**. Em 2021, dois pesquisadores da SpecterOps catalogaram as configurações perigosas com a sigla ESC e um número. A lista cresceu desde então.',
          'Trocar a senha não invalida um certificado já emitido. Quem consegue um em nome de outra pessoa pode manter o acesso até o vencimento. Em um incidente, revise o que foi emitido no período e revogue.',
        ],
        table: {
          headers: ['Caso', 'O erro, em uma frase', 'Correção'],
          rows: [
            ['ESC1', 'O modelo serve para login, muita gente pode pedir e quem pede escolhe o nome do titular', 'Nome construído a partir do diretório'],
            ['ESC4', 'Contas comuns podem **editar** o modelo e criar o erro acima', 'Só o nível 0 edita modelos'],
            ['ESC7', 'Contas comuns administram a autoridade ou aprovam pedidos', 'Revisar as permissões da própria autoridade'],
            ['ESC8', 'A página de pedidos aceita NTLM sem proteção, e uma autenticação alheia é repassada a ela', 'Exigir HTTPS com proteção estendida, ou desligar a página'],
          ],
        },
      },
      {
        heading: 'BadSuccessor: herdar poder por parentesco',
        body: [
          'O Windows Server 2025 trouxe a **dMSA**, uma conta de serviço presa à máquina, que pode substituir uma conta antiga e herdar os acessos dela. A ideia é boa: acaba com a senha que o Kerberoasting quebra.',
          'Em maio de 2025, a Akamai mostrou que bastava criar uma dessas contas e **declarar** que ela sucedia um administrador. O controlador acreditava. A Microsoft corrigiu em agosto de 2025 (CVE-2025-53779), e agora os dois lados precisam confirmar o parentesco.',
          'O problema de fundo permanece. Muitas empresas deixam equipes de suporte criar qualquer objeto em uma pasta do diretório. Quem cria objetos e também escreve em contas alheias ainda combina as duas permissões. Instale a correção em **todos** os controladores 2025 e revise quem cria objetos e onde.',
        ],
      },
      {
        heading: 'O que o Windows está fechando sozinho',
        body: [
          'Parte da limpeza chega por atualização. Saiba em que ponto está cada mudança, porque a exceção que alguém criou para "voltar a funcionar" pode ter desfeito tudo.',
        ],
        table: {
          headers: ['Assunto', 'Situação em dezembro de 2026', 'O que conferir'],
          rows: [
            ['RC4 no Kerberos', 'Desde julho, contas sem configuração própria só recebem AES nos controladores atualizados', 'Contas em que alguém reativou RC4 de forma explícita, e eventos 201 a 209 do KDC'],
            ['NTLM', 'Obsoleto. A Microsoft planeja desligá-lo por padrão na próxima versão principal do Windows Server', 'A auditoria aprimorada, já disponível, mostra quem ainda usa'],
            ['Assinatura LDAP', 'Exigida por padrão em domínios novos com Windows Server 2025. Nas versões anteriores, é opcional', 'Eventos 2887 e 2889 apontam clientes que não assinam'],
            ['Certificados no login', 'O vínculo forte entre certificado e conta é obrigatório desde setembro de 2025', 'Isso não conserta um modelo que deixa o pedido escolher o titular'],
          ],
        },
      },
      {
        heading: 'Cortar com critério',
        body: [
          'Com o mapa na mão, a tentação é remover tudo o que parece perigoso. Na segunda-feira, o suporte não redefine senhas, a cópia de segurança falha e a mudança é desfeita às pressas, com os caminhos de volta. Um bom corte passa por três perguntas.',
        ],
        bullets: [
          '**Quem depende desta relação?** Pergunte ao dono e procure uso real nos registros. Uma relação sem dono é a melhor candidata.',
          '**Há um ponto em que vários caminhos se juntam?** Uma mudança ali vale por três. Às vezes ele está antes do alvo, e às vezes no próprio alvo.',
          '**O corte remove a causa?** Tirar uma pessoa de um grupo fecha o caminho dela. Tirar o poder excessivo do grupo fecha o de todos os próximos membros.',
        ],
      },
      {
        heading: 'O que vigiar enquanto o corte não vem',
        body: [
          'Algumas mudanças levam meses. Nesse intervalo, ponha alarme no que ainda está aberto.',
        ],
        bullets: [
          '**Eventos 4886 e 4887** na autoridade certificadora: pedido e emissão. Alerte quando o titular for diferente de quem pediu. A auditoria da autoridade precisa ser ligada.',
          '**Evento 5136**: objeto do diretório alterado. Vigie modelos de certificado, atributos de delegação e contas do nível 0. Exige configurar a auditoria nesses objetos.',
          '**Logon de conta do nível 0 fora das máquinas do nível 0**: em um ambiente bem dividido, o número esperado é zero.',
          '**Uma conta-isca**: um serviço falso, com senha longa, que ninguém usa. Qualquer pedido de tíquete para ele é suspeito.',
        ],
      },
    ],
    workedExample: {
      title: 'quais modelos de certificado são perigosos?',
      intro: 'Exportamos os modelos de uma autoridade fictícia para uma lista. O programa aplica duas regras: a combinação que permite entrar como outra pessoa e a edição do modelo por contas comuns.',
      steps: [
        {
          text: 'Descreva os modelos. Note que cada campo, sozinho, tem uso legítimo.',
          code: `modelos = [
    {"nome": "VPN", "login": True, "nome_no_pedido": True, "aprovacao": False,
     "pedem": {"Funcionarios"}, "editam": {"Admins-Dominio"}},
    {"nome": "Servidor-Web", "login": False, "nome_no_pedido": True, "aprovacao": False,
     "pedem": {"Operadores-Servidores"}, "editam": {"Admins-Dominio"}},
    {"nome": "Wi-Fi", "login": True, "nome_no_pedido": False, "aprovacao": False,
     "pedem": {"Funcionarios"}, "editam": {"Admins-Dominio", "Operadores-Servidores"}},
    {"nome": "Visitante", "login": True, "nome_no_pedido": True, "aprovacao": True,
     "pedem": {"Recepcao"}, "editam": {"Admins-Dominio"}},
]
NIVEL_0 = {"Admins-Dominio"}`,
        },
        {
          text: 'Escreva as regras. A primeira exige a combinação completa. A segunda ignora o conteúdo do modelo, porque quem edita muda o conteúdo.',
          code: `def avaliar(m):
    achados = []
    fora = m["pedem"] - NIVEL_0
    if m["login"] and m["nome_no_pedido"] and fora:
        if m["aprovacao"]:
            achados.append("depende so da aprovacao manual")
        else:
            achados.append("quem pede escolhe quem vai ser")
    if m["editam"] - NIVEL_0:
        achados.append("editavel por " + ", ".join(sorted(m["editam"] - NIVEL_0)))
    return achados

for m in modelos:
    print(f"{m['nome']:<14}{'; '.join(avaliar(m)) or 'sem achado'}")`,
        },
        { text: 'VPN é o caso clássico. Wi-Fi está bem configurado hoje, mas os operadores podem mudar isso amanhã. Servidor-Web aceita o nome no pedido e não serve para login, então não abre este caminho.' },
        { text: 'Visitante depende de uma pessoa ler cada pedido com atenção. É um controle real e frágil. Prefira tirar o nome do pedido.' },
      ],
      conclusion: 'O risco nasce da combinação. Por isso, listas de "configurações proibidas" geram tanto alarme falso e tanta omissão. Pergunte o que a pessoa que pede consegue se tornar.',
    },
    commonErrors: [
      {
        error: 'Deixar a autoridade certificadora fora do nível 0',
        consequence: 'O servidor recebe os cuidados de uma impressora e tem poder para emitir o login de qualquer administrador.',
        detection: 'Liste quem é administrador local do servidor da autoridade. Todos deveriam ser do nível 0.',
      },
      {
        error: 'Trocar a senha de uma conta invadida e esquecer os certificados',
        consequence: 'O invasor continua entrando com o certificado emitido, às vezes por mais de um ano.',
        detection: 'Na autoridade, filtre os certificados emitidos para a conta e confira data, origem do pedido e vencimento.',
      },
      {
        error: 'Reativar RC4 em uma conta para resolver uma falha de login e não voltar atrás',
        consequence: 'A conta volta a receber tíquetes fáceis de quebrar, apesar de a empresa achar que o assunto acabou.',
        detection: 'Procure contas com o atributo `msDS-SupportedEncryptionTypes` preenchido de modo a aceitar RC4 e cobre dono e prazo.',
      },
    ],
    lab: {
      id: '20A',
      title: 'Nada sobe para o nível 0',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/purple-team',
      safety: 'o diretório é um arquivo de dados fictício, e o container roda sem rede. Nada é atacado. Em um domínio real, só faça coleta com autorização por escrito e teste cada remoção antes.',
      goal: 'A Viação Jequitibá, empresa fictícia, tem 64 relações entre pessoas, máquinas, certificados e cópias de segurança. Doze pessoas, máquinas e contas alcançam o nível 0 sem que ninguém saiba. Remova o **menor** conjunto de relações que corta todos os caminhos e mantém as 14 funções da empresa.',
      steps: [
        {
          text: 'Baixe o repositório, suba o laboratório e veja a situação inicial: 14 de 18.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/purple-team
docker compose up --build -d
docker exec sentinela-niveis python3 verificar.py`,
        },
        {
          text: 'Conheça os objetos por nível e as funções que não podem parar.',
          code: `docker exec sentinela-niveis python3 diretorio.py resumo
docker exec sentinela-niveis python3 diretorio.py funcoes`,
        },
        {
          text: 'Liste o caminho mais curto de cada origem. Investigue a história de cada relação antes de decidir.',
          code: `docker exec sentinela-niveis python3 diretorio.py caminhos
docker exec sentinela-niveis python3 diretorio.py objeto srv-web
docker exec sentinela-niveis python3 diretorio.py relacao R38`,
        },
        { text: 'No seu computador, abra `respostas/remover.txt` e escreva uma remoção por linha, com o motivo. Salve e rode `caminhos` de novo: cortar o mais curto costuma revelar outro.' },
        { text: 'Quando nenhum caminho restar, confira as funções. Se uma quebrou, você cortou uma relação necessária. Procure outro ponto do mesmo caminho.' },
        { text: 'Falta só o último item? Então há mudança a mais. Retire uma por vez e veja se algum caminho volta.' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o arquivo com as remoções e os motivos, a saída com 18 de 18 e um parágrafo sobre uma relação que parecia perigosa e você decidiu manter.',
    },
    realWorldCase: {
      title: 'Ascension: do clique ao domínio',
      year: '2024',
      target: 'Ascension, rede de 140 hospitais em 19 estados americanos',
      impact: 'Semanas de operação manual, ambulâncias desviadas, consultas canceladas e dados de quase 6 milhões de pessoas expostos.',
      attackVector: 'Um resultado de busca malicioso levou à instalação de um programa. Segundo a carta do senador Wyden, os invasores usaram Kerberoasting contra o Active Directory e obtiveram contas privilegiadas.',
      lesson: 'O caminho dependia de uma configuração antiga aceita por padrão, o RC4, e de contas de serviço poderosas com senha vulnerável. As duas coisas apareceriam em uma revisão interna.',
    },
    quickCheck: {
      question: 'Um servidor de aplicação usa delegação irrestrita, e o único destino de que ele precisa é um banco de dados. Qual mudança resolve melhor?',
      options: [
        'Trocar por delegação restrita, limitada ao serviço do banco.',
        'Manter como está e trocar a senha do servidor todos os meses.',
        'Dar à conta do servidor direitos de administrador do banco.',
        'Transferir o banco para o mesmo servidor do controlador.',
      ],
      correctIndex: 0,
      explanation: 'A delegação restrita mantém a função e limita o destino. Trocar a senha não impede que o servidor guarde tíquetes alheios. As outras duas ampliam o poder do servidor ou expõem o controlador.',
    },
    extraChecks: [
      {
        question: 'Um modelo de certificado serve para login, todos podem pedir e o nome do titular vem **do diretório**. Ele permite entrar como outra pessoa?',
        options: [
          'Sim, porque qualquer funcionário consegue pedir o certificado.',
          'Sim, porque todo certificado de login ignora a senha da conta.',
          'Não, porque certificados de login só valem para acessar o Wi-Fi.',
          'Não, porque quem pede recebe um certificado com o próprio nome.',
        ],
        correctIndex: 3,
        explanation: 'O perigo aparece quando quem pede escolhe o titular. Com o nome vindo do diretório, cada pessoa só recebe o próprio certificado. Ainda é preciso conferir quem pode editar o modelo.',
      },
      {
        question: 'A correção do BadSuccessor foi instalada em dois dos três controladores com Windows Server 2025. O que concluir?',
        options: [
          'O risco acabou, porque a maioria dos controladores decide.',
          'O risco permanece, porque um controlador ainda aceita o truque.',
          'O risco acabou, pois ele só existe em domínios sem dMSA em uso.',
          'O risco permanece até que todas as estações sejam atualizadas.',
        ],
        correctIndex: 1,
        explanation: 'Cada controlador emite tíquetes por conta própria. O invasor escolhe o desatualizado. O problema existe mesmo sem usar dMSA, e a correção fica nos controladores, e não nas estações.',
      },
      {
        question: 'Um grupo de suporte redefine senhas em uma pasta que contém as contas comuns e, dentro dela, a pasta dos administradores. Qual corte preserva o trabalho?',
        options: [
          'Retirar do suporte o direito de redefinir qualquer senha.',
          'Exigir que o suporte peça autorização por e-mail a cada troca.',
          'Mover a pasta dos administradores para fora da pasta comum.',
          'Trocar a senha dos administradores no começo de cada semana.',
        ],
        correctIndex: 2,
        explanation: 'O direito desce por herança. Fora da pasta comum, as contas administrativas deixam de ser alcançadas, e o suporte segue atendendo. A primeira medida para o serviço, a segunda é promessa, e a última não impede nova redefinição.',
      },
      {
        question: 'Depois das atualizações de julho de 2026, uma conta de serviço ainda recebe tíquetes em RC4. Qual é a causa mais provável?',
        options: [
          'Alguém configurou a conta de forma explícita para aceitar RC4.',
          'O Kerberos usa RC4 sempre que a senha tem mais de 25 letras.',
          'A conta foi incluída no grupo Protected Users por um engano.',
          'O RC4 continua sendo o padrão em contas criadas antes de 2026.',
        ],
        correctIndex: 0,
        explanation: 'A mudança vale para contas sem configuração própria. Quem define o RC4 na conta mantém a exceção. O tamanho da senha não escolhe a cifra, e Protected Users proíbe o RC4.',
      },
    ],
    sources: [
      { title: 'The Record: carta do senador Wyden sobre a Ascension', url: 'https://therecord.media/ascension-ransomware-attack-wyden-seeks-ftc-microsoft-investigation' },
      { title: 'Microsoft: avaliações de segurança de certificados (ESC)', url: 'https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates' },
      { title: 'Microsoft: visão geral das dMSA', url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/delegated-managed-service-accounts/delegated-managed-service-accounts-overview' },
      { title: 'Microsoft: fim do RC4 por padrão no Kerberos', url: 'https://support.microsoft.com/en-us/topic/how-to-manage-kerberos-kdc-usage-of-rc4-for-service-account-ticket-issuance-changes-related-to-cve-2026-20833-1ebcda33-720a-4da8-93c1-b0496e1910dc' },
      { title: 'Microsoft: grupo Protected Users', url: 'https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/protected-users-security-group' },
    ],
  },
  ...infraLessonsPart2,
];

export const infraModule: CourseModule = {
  id: 'mod-27',
  number: '20',
  title: 'Infraestrutura, AD & Purple Team',
  subtitle: 'Entender o caminho do invasor dentro da rede o bastante para fechá-lo, detectá-lo e provar as duas coisas, com um diretório para consertar em Docker e um exercício de purple team no navegador.',
  category: 'appsec',
  aiFocus: false,
  icon: 'Network',
  accentColor: 'rose',
  estimatedHours: 280 / 60,
  tags: ['Escalação de Privilégio', 'Active Directory', 'AD CS', 'Movimento Lateral', 'C2', 'Purple Team', 'ATT&CK'],
  lessons,
};

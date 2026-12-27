import { Lesson } from '../types/course';

export const codingLessonsPart2: Lesson[] = [
  {
    id: 'l-15-03',
    title: 'Bash e PowerShell: Scripts que Não Viram Armas',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Aspas, variáveis vazias, erros ignorados e injeção: os detalhes que separam uma automação confiável de um desastre com permissão de administrador.',
    objectives: [
      'Escrever um script em Bash que para diante de variável vazia ou comando que falhou',
      'Reconhecer e corrigir injeção de comandos em Bash e em PowerShell',
      'Usar objetos no PowerShell em vez de recortar texto',
    ],
    sections: [
      {
        heading: 'Um comentário que dizia "Scary!"',
        body: [
          'Janeiro de 2015. Uma pessoa muda a pasta do Steam de lugar no Linux e abre o programa. Ele se reinstala. Pouco depois, ela percebe que **todos os seus arquivos sumiram**, inclusive os do disco externo de backup, que estava conectado.',
          'A causa era uma linha: `rm -rf "$STEAMROOT/"*`. Com a variável vazia, o comando vira `rm -rf "/"*`, ou seja, apagar tudo a partir da raiz.',
          'O script avisava, em um comentário ao lado: "Scary!". Quem escreveu sabia que era assustador. Faltou uma verificação.',
        ],
      },
      {
        heading: 'Qual linguagem para qual tarefa',
        body: [
          'O shell é imbatível para encadear programas que já existem. Fica ruim quando há lógica, dados estruturados ou entrada de estranhos. Uma regra prática: se o script passou de cem linhas ou precisou de uma lista dentro de outra, mude para Python.',
        ],
        table: {
          headers: ['Situação', 'Boa escolha', 'Motivo'],
          rows: [
            ['Copiar, compactar e enviar arquivos no Linux', 'Bash', 'São comandos prontos em sequência'],
            ['Consultar serviços, contas e eventos do Windows', 'PowerShell', 'Recebe objetos com campos, sem recortar texto'],
            ['Cruzar dados, chamar APIs, testar regras', 'Python', 'Tem estruturas de dados, erros e testes'],
            ['Tratar texto vindo de um usuário', 'Python', 'O dado não passa por um interpretador de comandos'],
          ],
        },
      },
      {
        heading: 'Bash: as aspas decidem quantos argumentos existem',
        body: [
          'Antes de executar uma linha, o Bash troca cada variável pelo seu valor. Se não houver aspas, ele ainda **divide** o resultado nos espaços e expande os curingas. Se `arquivo` vale `nota fiscal.pdf`, então `rm $arquivo` tenta apagar dois arquivos: `nota` e `fiscal.pdf`.',
          'A regra cabe em uma linha: **toda variável entre aspas duplas**, sempre. As aspas duplas trocam a variável e mantêm o valor inteiro. As simples não trocam nada, e servem para padrões e textos fixos.',
          'Há um segundo problema, que as aspas não resolvem: um arquivo chamado `-rf` é lido como opção. Escreva `--` para dizer "daqui em diante, só nomes": `rm -- "$arquivo"`. E, para percorrer arquivos, use `for f in ./*.log` ou o próprio `find`. Nunca percorra a saída do `ls`, porque um nome com espaço ou quebra de linha vira vários.',
        ],
      },
      {
        heading: 'O cabeçalho que evita metade dos acidentes',
        body: [
          'Por padrão, o Bash continua depois de um erro. Se o `cd` falhar, o comando seguinte roda na pasta errada. Comece os scripts com `set -euo pipefail`:',
        ],
        bullets: [
          '`-e` encerra quando um comando falha.',
          '`-u` trata o uso de uma variável nunca definida como erro.',
          '`-o pipefail` faz a sequência com `|` falhar se **qualquer** etapa falhar, e não só a última.',
        ],
        callout: {
          type: 'warning',
          title: 'O cabeçalho não salvaria o Steam',
          text: 'O `-u` só reclama de variável **não definida**. No Steam, ela estava definida e vazia. Para esse caso, use `"${PASTA:?}"`, que interrompe o script se o valor estiver ausente ou vazio. O `-e` também tem exceções: ele ignora falhas dentro de um `if` e antes de `&&` e `||`. Trate o cabeçalho como cinto de segurança, e confira você mesmo os passos perigosos.',
        },
      },
      {
        heading: 'Apagar é uma operação de alto risco',
        body: [
          'Comandos destrutivos merecem um ritual. Resolva o caminho real, porque um atalho pode apontar para outro lugar. Compare com o que você esperava. Rode primeiro em modo de simulação, que só lista. E limite o alcance: `-type f`, uma idade mínima, uma pasta específica.',
          'Prefira que o padrão seja o modo inofensivo. Quem quiser apagar precisa pedir. Um script que apaga sem argumentos vai ser executado sem argumentos por engano, um dia.',
          'Rode com a menor permissão possível. O bug do Steam apagou os arquivos **daquela pessoa**. O mesmo erro em uma tarefa do `root` levaria o servidor inteiro. E lembre-se do disco externo: um backup que está montado e aceita escrita é só mais uma pasta.',
        ],
      },
      {
        heading: 'Injeção: quando o dado vira comando',
        body: [
          'Injeção acontece sempre do mesmo jeito: um texto de fora é colado em uma linha, e a linha é **interpretada de novo**. No Bash, quem interpreta de novo são `eval`, `bash -c "..."` e o `ssh servidor "..."`. No PowerShell, é o `Invoke-Expression`, também escrito `iex`.',
          'Uma variável entre aspas em um comando comum é segura: `grep -- "$busca" arquivo` procura o texto, mesmo que ele seja `x; rm -rf ~`. A mesma variável dentro de `bash -c "grep $busca arquivo"` é um comando escrito por outra pessoa.',
          'A correção é manter código e dado separados. Se precisar do `bash -c`, passe o dado como argumento: `bash -c \'grep -- "$1" arquivo\' _ "$busca"`. O texto do comando fica fixo, entre aspas simples, e o valor chega pela porta certa.',
        ],
      },
      {
        heading: 'PowerShell: objetos em vez de texto',
        body: [
          'No Bash, cada etapa entrega texto, e a seguinte precisa adivinhar onde está a coluna. No PowerShell, cada etapa entrega **objetos**, com campos que têm nome e tipo. Para listar serviços parados, escreve-se `Get-Service | Where-Object Status -eq \'Stopped\' | Select-Object Name`. Não há coluna para contar.',
          'Para descobrir os campos de um objeto, passe-o para `Get-Member`. Para exportar, use `ConvertTo-Json` ou `Export-Csv`. Só formate no fim: `Format-Table` transforma os dados em instruções de tela, e quem vier depois dele já não acha os campos.',
        ],
        diagram: {
          title: 'a mesma tarefa nos dois mundos',
          actors: ['Origem', 'Filtro', 'Relatório'],
          steps: [
            { from: 0, to: 1, label: 'Bash: linha com colunas' },
            { from: 1, to: 1, label: 'Bash: conta espaços para achar a coluna 9', tone: 'attack' },
            { from: 1, to: 2, label: 'Bash: outro texto' },
            { from: 0, to: 1, label: 'PowerShell: objeto com Status e Name' },
            { from: 1, to: 1, label: 'PowerShell: compara o campo Status', tone: 'defense' },
            { from: 1, to: 2, label: 'PowerShell: os mesmos objetos' },
          ],
          caption: 'Se um nome tiver espaço, a coluna muda no texto e o filtro erra. No objeto, o campo continua sendo o mesmo.',
        },
      },
      {
        heading: 'PowerShell: aspas, erros e tipos',
        body: [
          'As aspas funcionam como no Bash: duplas trocam a variável, simples mantêm o texto. A diferença é que a variável não é dividida nos espaços. Os cuidados são outros:',
        ],
        bullets: [
          '**Erros que não param**: por padrão, muitos erros aparecem em vermelho, e o script segue. Comece com `$ErrorActionPreference = \'Stop\'` e `Set-StrictMode -Version Latest`.',
          '**Programas externos**: a falha de um `.exe` não vira erro do PowerShell por padrão. Confira `$LASTEXITCODE` depois de cada um.',
          '**Tipos nos parâmetros**: `param([int]$Id)` recusa `8; Write-Host oi` antes de qualquer linha rodar. O `[ValidateSet(...)]` aceita só os valores de uma lista.',
          '**Simulação**: comandos que alteram o sistema costumam aceitar `-WhatIf`, que descreve o que seria feito. Use antes de todo `Remove-Item`.',
          '**Caminhos**: prefira `-LiteralPath` quando o nome vier de fora, para que colchetes e asteriscos não sejam lidos como curingas.',
        ],
      },
      {
        heading: 'A política de execução não é uma barreira',
        body: [
          'Muita gente acredita que o PowerShell está protegido porque a **política de execução** impede scripts não assinados. A própria Microsoft explica que ela não é uma fronteira de segurança: quem consegue digitar comandos cola o conteúdo do script e pronto. Ela evita que alguém rode algo **sem querer**.',
          'A proteção de verdade vem de controlar quais aplicativos podem rodar, de não dar administração a quem não precisa e de registrar os blocos de script executados. A aula B1.3 mostra o outro lado: como reconhecer o PowerShell usado por um invasor.',
        ],
      },
      {
        heading: 'Segredos, arquivos temporários e revisão',
        body: [
          'Uma senha passada na linha de comando aparece na lista de processos, visível a outros usuários da máquina, e fica no histórico. Leia de um arquivo com permissão restrita ou de um cofre. Cuidado também com `set -x`, que imprime cada linha já com os valores.',
          'Não crie arquivos temporários com nome previsível, como `/tmp/saida.txt`. Outro usuário pode deixar ali um atalho e fazer o seu script escrever onde não devia. O `mktemp` cria um nome único com permissão só para você.',
          'Por fim, deixe uma ferramenta ler antes de você. O **ShellCheck** conhece esses erros pelo nome: a linha do Steam virou a regra SC2115. No PowerShell, o **PSScriptAnalyzer** faz o mesmo papel, e o módulo InjectionHunter acrescenta regras para injeção. Não elimine o aviso sem entender: cada um deles já foi o acidente de alguém.',
        ],
      },
    ],
    workedExample: {
      title: 'uma limpeza que se recusa a errar',
      intro: 'Vamos reproduzir o erro do Steam sem apagar nada e, depois, escrever uma limpeza segura. A função `mostrar` imprime cada argumento entre colchetes, no lugar do `rm`.',
      steps: [
        {
          text: 'Veja o que o `rm` receberia. A variável vazia aponta para a raiz do sistema, e a falta de aspas divide o nome em dois.',
          code: `#!/usr/bin/env bash
set -euo pipefail

mostrar() { printf '[%s]' "$@"; echo; }   # troca o rm por uma lista do que seria apagado

PASTA=""
arquivo="nota fiscal.pdf"
mostrar "$PASTA/"*  | cut -c1-20
mostrar $arquivo
mostrar "$arquivo"`,
        },
        {
          text: 'Agora com a proteção. O script para antes de expandir o curinga. Os parênteses criam um processo separado, para que só ele termine.',
          code: `if (mostrar "\${PASTA:?não foi definida}/"*); then echo "apagou"; else echo "parou antes"; fi`,
        },
        {
          text: 'Prepare uma área de teste com nomes difíceis: um com espaço e um que parece opção. O `trap` apaga a área no fim, mesmo se houver erro.',
          code: `LAB="$(mktemp -d)"
trap 'rm -rf -- "\${LAB:?}"' EXIT
mkdir "$LAB/temp" "$LAB/clientes"
touch "$LAB/temp/nota fiscal.tmp" "$LAB/temp/-rf" "$LAB/temp/ativo.log" "$LAB/clientes/lista.csv"
touch -t 202601010000 "$LAB/temp/nota fiscal.tmp" "$LAB/temp/-rf"`,
        },
        {
          text: 'Escreva a limpeza. Ela resolve o caminho real, exige que termine em `/temp`, só toca em arquivos com mais de 30 dias e, sem ordem explícita, apenas lista.',
          code: `limpar() {
  local base="\${1:?informe a pasta base}" modo="\${2:-simular}" pasta
  pasta="$(cd -- "$base/temp" && pwd -P)" || return 1
  case "$pasta" in
    */temp) ;;
    *) echo "recusado: $pasta" >&2; return 1 ;;
  esac
  if [[ "$modo" == apagar ]]; then
    find "$pasta" -type f -mtime +30 -delete
  else
    find "$pasta" -type f -mtime +30 -exec basename -- {} \\; | sort
  fi
}`,
        },
        {
          text: 'Simule, apague e confira. Depois, troque a pasta por um atalho que aponta para os clientes.',
          code: `limpar "$LAB"
limpar "$LAB" apagar
ls "$LAB/temp" "$LAB/clientes" | grep -v ':$' | grep .

rm -r "$LAB/temp" && ln -s "$LAB/clientes" "$LAB/temp"
if ! limpar "$LAB" apagar 2>/dev/null; then echo "o atalho foi recusado"; fi`,
        },
        { text: 'A simulação lista `-rf` e `nota fiscal.tmp`. Depois de apagar, sobram `lista.csv` e `ativo.log`. No último teste, sai `o atalho foi recusado`: o caminho real termina em `/clientes`.' },
        { text: 'O mesmo cuidado em PowerShell, para testar no Windows: `Get-ChildItem -LiteralPath $Pasta -File | Where-Object LastWriteTime -lt (Get-Date).AddDays(-30) | Remove-Item -WhatIf`. Retire o `-WhatIf` só depois de ler a lista.' },
      ],
      conclusion: 'Nenhuma proteção aqui é sofisticada. Cada uma responde a uma pergunta: a variável existe? O caminho é o que penso? O que seria apagado? Se a resposta não vier, o script para.',
    },
    commonErrors: [
      {
        error: 'Confiar em `set -e` como única proteção',
        consequence: 'A falha dentro de um `if`, ou antes de `&&`, é ignorada, e o script segue como se tudo estivesse certo.',
        detection: 'Troque um comando do meio por `false` e rode. Se a mensagem final de sucesso aparecer, a falha passou.',
      },
      {
        error: 'Montar comandos com texto de fora e `eval`, `bash -c` ou `Invoke-Expression`',
        consequence: 'Quem controla o texto executa o que quiser, com a permissão do script.',
        detection: 'Procure os três termos nos seus scripts. Em cada caso, passe o valor `x; echo invadido` e veja se a palavra sai sozinha em uma linha.',
      },
      {
        error: 'Testar só com nomes de arquivo bem-comportados',
        consequence: 'O script funciona no seu computador e falha, ou apaga a coisa errada, no primeiro nome com espaço.',
        detection: 'Crie arquivos chamados `a b.txt`, `-rf` e `*.txt` na pasta de teste e rode de novo.',
      },
    ],
    realWorldCase: {
      title: 'Steam para Linux: a linha que apagava tudo',
      year: '2015',
      target: 'Usuários do cliente Steam no Linux',
      cveOrRef: 'Relato nº 3671 no repositório da Valve; regra SC2115 do ShellCheck',
      impact: 'Pessoas perderam a pasta pessoal inteira. No relato original, foi junto o disco externo em que ficavam os backups.',
      attackVector: 'Não houve ataque. O script calculava a própria pasta com um `cd` seguido de `echo` e não conferia o resultado. Segundo a análise feita no próprio relato, o `cd` provavelmente falhava, a variável ficava vazia, e o comando de limpeza passava a valer para a raiz.',
      lesson: 'Verifique a variável no ponto de uso, com `"${VAR:?}"`. Um comentário de alerta não protege ninguém. E mantenha uma cópia de segurança que a sua conta não consiga apagar.',
    },
    quickCheck: {
      question: 'Um script começa com `set -euo pipefail` e contém `rm -rf "$DESTINO/"*`. O arquivo de configuração define `DESTINO=""`. O que acontece?',
      options: [
        'O script para, porque o `-u` recusa as variáveis que estão sem valor.',
        'O script tenta apagar a raiz, pois a variável está definida.',
        'O script para, porque o `-e` percebe que o caminho não existe.',
        'O script não apaga nada, porque as aspas impedem o uso do curinga.',
      ],
      correctIndex: 1,
      explanation: 'O `-u` só recusa variável não definida, e esta foi definida como vazia. O `-e` reage a comandos que falham, e o `rm` funciona. O asterisco está fora das aspas, então é expandido. Era preciso escrever `"${DESTINO:?}"`.',
    },
    extraChecks: [
      {
        question: 'Qual destas linhas permite injeção se `$nome` vier de um formulário?',
        options: [
          '`grep -F -- "$nome" clientes.csv`',
          '`printf \'%s\\n\' "$nome" >> pedidos.txt`',
          '`ssh relatorios "buscar --cliente $nome"`',
          '`[[ "$nome" == "admin" ]] && echo negado`',
        ],
        correctIndex: 2,
        explanation: 'O `ssh` envia o texto a um shell na outra máquina, que o interpreta de novo. Um `;` no nome vira um segundo comando. Nas demais linhas, o valor é um argumento único, e nada volta a interpretá-lo.',
      },
      {
        question: 'Um colega diz: "nossos servidores estão protegidos, a política de execução do PowerShell bloqueia scripts". Qual é a resposta certa?',
        options: [
          'Ela evita execuções acidentais, mas quem digita comandos passa por ela.',
          'Ela protege bem, desde que esteja definida por política de grupo.',
          'Ela protege apenas os scripts que foram baixados da internet.',
          'Ela protege bem, desde que os scripts da empresa sejam assinados.',
        ],
        correctIndex: 0,
        explanation: 'A Microsoft documenta que a política não é uma fronteira de segurança: basta colar o conteúdo no terminal. Definir por política de grupo ou assinar scripts ajuda na organização, mas não impede quem já executa comandos.',
      },
      {
        question: 'Em PowerShell, `Get-Process | Format-Table Name, CPU | Export-Csv p.csv` gera um arquivo inútil. Por quê?',
        options: [
          'O `Export-Csv` só aceita objetos que vieram de um arquivo.',
          'O `Format-Table` ordena as linhas e descarta as repetidas.',
          'O `Get-Process` entrega texto, que não tem campos para exportar.',
          'O `Format-Table` troca os dados por instruções de exibição.',
        ],
        correctIndex: 3,
        explanation: 'Depois do `Format-Table`, restam objetos de formatação, sem os campos originais. Use `Select-Object Name, CPU` antes de exportar. O `Get-Process` entrega objetos completos, e a origem deles não importa para o `Export-Csv`.',
      },
      {
        question: 'A rotina de backup termina com `pg_dump loja | gzip > loja.gz` e, sem `pipefail`, avisa "backup concluído". O banco estava fora do ar. O que falhou?',
        options: [
          'O `gzip` recusou a entrada vazia e escondeu a mensagem de erro.',
          'O resultado veio do `gzip`, que compactou o vazio com sucesso.',
          'O `>` apagou o arquivo anterior antes de o script ser iniciado.',
          'O `pg_dump` devolveu sucesso porque o banco estava desligado.',
        ],
        correctIndex: 1,
        explanation: 'Sem `pipefail`, vale o código da última etapa, e compactar nada funciona. O `gzip` não recusa entrada vazia, e o `pg_dump` devolve erro. Com `pipefail`, a falha dele encerraria o script. Teste também a restauração.',
      },
    ],
    sources: [
      { title: 'Valve: relato nº 3671 do Steam para Linux', url: 'https://github.com/ValveSoftware/steam-for-linux/issues/3671' },
      { title: 'ShellCheck: regra SC2115', url: 'https://www.shellcheck.net/wiki/SC2115' },
      { title: 'BashFAQ 105: os limites do set -e', url: 'https://mywiki.wooledge.org/BashFAQ/105' },
      { title: 'Microsoft: prevenir injeção em scripts do PowerShell', url: 'https://learn.microsoft.com/en-us/powershell/scripting/security/preventing-script-injection' },
      { title: 'Microsoft: políticas de execução do PowerShell', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies' },
    ],
  },
  {
    id: 'l-15-04',
    title: 'Git e IA para Programar: Segredos, Revisão e Pacotes Inventados',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Por que apagar um segredo do código não o apaga do Git, em que ordem responder a um vazamento e como revisar o código e os pacotes sugeridos por uma IA.',
    objectives: [
      'Encontrar um segredo no histórico e responder na ordem certa',
      'Montar barreiras no computador, no servidor e na esteira contra a repetição',
      'Revisar código gerado por IA e conferir um pacote antes de instalá-lo',
    ],
    sections: [
      {
        heading: 'Duzentos mil nomes que não existem',
        body: [
          'Pesquisadores fizeram cerca de 19 mil pedidos de código a cada um de 16 modelos de IA. Depois, conferiram os pacotes que as respostas mandavam instalar.',
          'Encontraram **205.474 nomes diferentes de pacotes que não existiam**. E os erros se repetem: refeita a mesma pergunta, cerca de 45% dos nomes inventados voltavam todas as vezes.',
          'Um nome falso e previsível é uma vaga aberta. Quem o registrar primeiro escolhe o que vai rodar no computador de quem copiar a sugestão.',
        ],
      },
      {
        heading: 'O Git não esquece',
        body: [
          'Cada **commit** é uma fotografia do projeto. Apagar uma senha e fazer outro commit só tira uma foto nova. A antiga continua no álbum, e quem clona o repositório leva o álbum inteiro.',
          'O segredo também se espalha por lugares em que ninguém pensa. Antes de dizer que limpou, percorra a lista:',
        ],
        table: {
          headers: ['Onde o segredo continua', 'Por quê', 'Como procurar'],
          rows: [
            ['Commits antigos', 'O histórico é copiado em todo clone', '`git log --all -S "trecho"`'],
            ['Outros branches e tags', 'A limpeza feita só na `main` não os alcança', '`git branch -a` e `git tag`'],
            ['Objetos soltos no seu clone', 'O Git guarda por um tempo o que foi descartado', '`git reflog`'],
            ['Clones e forks de outras pessoas', 'São cópias independentes', 'Só perguntando a cada uma'],
            ['Logs da esteira e chats', 'Alguém imprimiu ou colou o valor', 'Busca em cada ferramenta'],
          ],
        },
      },
      {
        heading: 'Vazou: a ordem importa',
        body: [
          'O instinto manda limpar o histórico correndo. É o passo errado para começar. Enquanto você reescreve commits, a chave **continua funcionando** na mão de quem já a copiou. Primeiro se tira o valor da chave. Depois se limpa a casa.',
        ],
        diagram: {
          title: 'resposta a uma chave vazada',
          actors: ['Você', 'Serviço', 'Programa', 'Repositório'],
          steps: [
            { from: 0, to: 1, label: 'Cria uma chave nova' },
            { from: 0, to: 2, label: 'Troca a chave e testa' },
            { from: 0, to: 1, label: 'Revoga a antiga', tone: 'defense' },
            { from: 0, to: 1, label: 'Lê o uso da antiga: quem, de onde, desde quando' },
            { from: 0, to: 3, label: 'Limpa o histórico, se valer a pena' },
            { from: 0, to: 3, label: 'Instala a barreira', tone: 'defense' },
          ],
          caption: 'Se o log já mostra uso por estranhos, revogue antes de tudo: é melhor o programa parar por alguns minutos do que o invasor continuar.',
        },
        callout: {
          type: 'danger',
          title: 'Repositório privado não muda a regra',
          text: 'Privado hoje pode ser público amanhã, e cada pessoa com acesso tem uma cópia. Trate como vazada toda chave que entrou em um commit enviado, mesmo que "só por cinco minutos". Você não tem como provar que ninguém a leu.',
        },
      },
      {
        heading: 'Procurar no histórico',
        body: [
          'Duas opções do `git log` fazem quase todo o trabalho. A `-S "texto"` mostra os commits em que a quantidade daquele texto mudou, ou seja, onde ele entrou e onde saiu. A `-G \'padrão\'` faz o mesmo com uma expressão regular. Acrescente sempre `--all`, para incluir branches e tags.',
          'Para uma varredura ampla, use um programa dedicado, que conhece o formato das chaves de centenas de serviços. O Gitleaks é o mais citado, mas seu autor anunciou que ele só receberá correções de segurança e que o trabalho continua em um sucessor, o Betterleaks. Confira a situação antes de adotar.',
          'Nenhum deles acha tudo. Uma senha como `aurora2024` não tem formato reconhecível. E o relatório da busca contém os segredos encontrados: guarde-o como guardaria a própria senha.',
        ],
      },
      {
        heading: 'Reescrever o histórico vale a pena?',
        body: [
          'A documentação do GitHub é direta: depois de revogar, em geral **não é preciso** reescrever. Reescrever muda o identificador de todos os commits seguintes, invalida assinaturas, atrapalha revisões abertas e exige que cada colega refaça o clone. Basta um deles enviar o histórico antigo para o segredo voltar.',
          'Reescreva quando o dado não puder ser trocado, como informações pessoais, ou quando uma regra exigir. Use o `git filter-repo`, em vez do antigo `git filter-branch`, que o próprio projeto do Git desaconselha. Avise todos antes, combine o horário e confira branches e tags depois.',
          'No serviço de hospedagem, o commit antigo ainda pode ser aberto por quem tiver o identificador, e os forks não mudam. A limpeza reduz a exposição. Quem encerra o vazamento é a revogação.',
        ],
      },
      {
        heading: 'Três barreiras, porque cada uma falha',
        body: [
          'Impedir é mais barato do que limpar. Coloque uma verificação em cada ponto do caminho.',
        ],
        bullets: [
          '**No seu computador**: um **hook** de `pre-commit`, programa que o Git roda antes de cada commit e que pode recusá-lo. Ele deve examinar o que vai **entrar no commit**, com `git diff --cached`, e não o arquivo no disco, que pode já ter mudado. Tem um limite: `git commit --no-verify` o ignora, e ele não vem junto no clone.',
          '**No servidor**: a proteção de envio do GitHub recusa o `push` com formatos conhecidos. Para a sua conta, em repositórios públicos, ela já vem ligada. Para os repositórios da organização, alguém precisa ativar.',
          '**Na esteira**: a mesma busca roda em cada pedido de revisão. É a única que ninguém pula, mas chega tarde: o segredo já foi enviado.',
        ],
      },
      {
        heading: 'Programar com IA: o que entra na conversa',
        body: [
          'Um assistente de código lê o que você mostra e, se integrado ao editor, também arquivos abertos e a saída do terminal. Um `.env` na pasta do projeto pode ir junto. Tire os segredos da pasta, use dados fictícios nos exemplos e descubra o que a sua empresa autoriza e o que o fornecedor guarda.',
          'O volume também pesa. A GitGuardian contou 28,6 milhões de segredos novos em commits públicos em 2025, 34% a mais do que no ano anterior, e estimou que commits assistidos por IA vazam cerca de duas vezes mais. É a medição de uma empresa que vende proteção contra isso, mas o sentido é claro: quem produz código mais rápido precisa de uma barreira automática, porque a atenção não acelera junto.',
        ],
      },
      {
        heading: 'Revisar o que a IA escreveu',
        body: [
          'Código gerado parece pronto: compila, tem comentários e nomes bons. Isso engana, porque estamos acostumados a desconfiar de código feio. Você responde pelo que entrega, tenha digitado ou não. Aplique as cinco perguntas da aula B3.1 e acrescente estas:',
        ],
        bullets: [
          '**Consigo explicar cada linha?** Se não, peça uma versão mais simples ou estude. Código que ninguém entende não pode ser consertado às três da manhã.',
          '**Ele desligou alguma proteção para funcionar?** Procure `verify=False`, `shell=True`, permissão `777`, `except: pass` e regras com `*`.',
          '**O teste testa?** Um teste escrito junto com o código tende a repetir o mesmo engano. Escreva você o caso do atacante e o do dado inválido.',
          '**Mudou só o que foi pedido?** Leia a diferença inteira com `git diff`, inclusive os arquivos de configuração e de dependências.',
        ],
      },
      {
        heading: 'Antes de instalar um pacote',
        body: [
          'O ataque de registrar nomes inventados se chama **slopsquatting**. Você o viu como um dos riscos da cadeia de suprimentos na aula 05.1. Agora, a parte prática. "O pacote existe" não é garantia: se o golpista chegou antes, ele existe, instala e tem até uma documentação bonita.',
          'Confirme por outro caminho: a documentação oficial da biblioteca cita esse nome exato? O repositório de código tem história, ou nasceu na semana passada? Ela faz falta mesmo, ou vinte linhas suas resolvem?',
          'Depois, instale com freio. **Fixe versões e resumos criptográficos**: no Python, `pip install --require-hashes -r requirements.txt`; no Node, `npm ci`, que segue o arquivo de travamento sem alterá-lo. **Espere alguns dias** antes de aceitar uma versão recém-publicada: há a opção `--uploaded-prior-to` no pip e `min-release-age` no npm. Muitos pacotes maliciosos são descobertos em pouco tempo, e a espera deixa outros descobrirem por você. A exceção é a correção urgente de uma falha.',
          'Lembre-se de que instalar pode **executar** código, antes de você importar qualquer coisa. No npm, `ignore-scripts` desliga os scripts de instalação. No pip, `--only-binary :all:` recusa pacotes que precisam ser construídos na sua máquina.',
        ],
      },
    ],
    workedExample: {
      title: 'triagem automática de código gerado',
      intro: 'Este programa lê um código **sem executá-lo**, com o módulo `ast`, e aponta pacotes não aprovados e construções perigosas. Ele não substitui a revisão. Serve para dizer por onde começar.',
      steps: [
        {
          text: 'Guarde o código sob análise como texto. O exemplo imita a resposta de um assistente: um pacote desconhecido e três más ideias.',
          code: `import ast, sys

GERADO = '''
import json
import requests
from yaml import safe_load
import aurora_log_utils
import subprocess

def reiniciar(servico):
    subprocess.run("systemctl restart " + servico, shell=True)

def carregar(texto):
    try:
        return eval(texto)
    except:
        pass
'''`,
        },
        {
          text: 'Extraia os pacotes e descarte os que já vêm com o Python. O nome usado no `import` pode ser diferente do nome do pacote, como `yaml` e PyYAML. Por isso, a lista de aprovados é um mapa.',
          code: `APROVADOS = {"requests": "requests", "yaml": "PyYAML"}   # nome no import -> nome do pacote

def pacotes(codigo):
    nomes = set()
    for no in ast.walk(ast.parse(codigo)):
        if isinstance(no, ast.Import):
            nomes |= {a.name.split(".")[0] for a in no.names}
        elif isinstance(no, ast.ImportFrom) and no.level == 0:
            nomes.add(no.module.split(".")[0])
    return nomes - sys.stdlib_module_names

for nome in sorted(pacotes(GERADO)):
    print(f"{nome}: {APROVADOS.get(nome, 'NÃO APROVADO, pesquisar antes de instalar')}")`,
        },
        {
          text: 'Procure construções que pedem atenção. O programa olha a estrutura do código, e por isso não se confunde com um comentário que cite `eval`.',
          code: `def suspeitas(codigo):
    for no in ast.walk(ast.parse(codigo)):
        if isinstance(no, ast.ExceptHandler) and no.type is None:
            yield no.lineno, "except sem tipo: esconde qualquer erro"
        if isinstance(no, ast.Call):
            if isinstance(no.func, ast.Name) and no.func.id in ("eval", "exec"):
                yield no.lineno, f"{no.func.id}: executa o texto recebido"
            for k in no.keywords:
                if (k.arg == "shell" and getattr(k.value, "value", None) is True):
                    yield no.lineno, "shell=True: confira de onde vem o comando"
                if (k.arg == "verify" and getattr(k.value, "value", None) is False):
                    yield no.lineno, "verify=False: desliga a conferência do certificado"

for linha, motivo in sorted(suspeitas(GERADO)):
    print(f"linha {linha}: {motivo}")`,
        },
        { text: 'A saída marca `aurora_log_utils` como não aprovado e aponta as linhas 9 (`shell=True`), 13 (`eval`) e 14 (`except` sem tipo).' },
      ],
      conclusion: 'A lista de aprovados é o que dá força ao programa. Consultar se o pacote existe não resolveria: um nome registrado pelo golpista existe. Quem aprova é uma pessoa, uma vez, com calma.',
    },
    commonErrors: [
      {
        error: 'Apagar o segredo em um novo commit e considerar resolvido',
        consequence: 'O valor continua no histórico de todos os clones, e a chave continua válida.',
        detection: 'Rode `git log --all -S "trecho-da-chave" --oneline`. Se aparecer algum commit, o segredo ainda está ali.',
      },
      {
        error: 'Confiar só no hook local',
        consequence: 'Quem clona de novo, usa outro computador ou passa `--no-verify` envia o segredo sem obstáculo.',
        detection: 'Clone o repositório em outra pasta e tente gravar uma chave falsa. Se o commit passar, falta barreira no servidor.',
      },
      {
        error: 'Copiar o comando de instalação sugerido pela IA direto no terminal',
        consequence: 'Um pacote malicioso roda com a sua conta e procura as chaves guardadas na sua máquina.',
        detection: 'Para cada dependência do projeto, mostre a página oficial que cita o nome dela. A que não tiver merece investigação.',
      },
    ],
    realWorldCase: {
      title: 'Shai-Hulud: o verme que usava as chaves dos programadores',
      year: '2025',
      target: 'Desenvolvedores que usam pacotes do npm',
      cveOrRef: 'Alerta da CISA de 23/09/2025',
      impact: 'Mais de 500 pacotes foram comprometidos. A CISA recomendou trocar imediatamente todas as credenciais de desenvolvedores e fixar versões anteriores a 16 de setembro.',
      attackVector: 'Um pacote adulterado procurava tokens do GitHub e chaves de nuvem na máquina de quem o instalava. Enviava o que achava ao atacante e a um repositório público. Com as credenciais do npm, publicava versões adulteradas de outros pacotes da vítima, e assim se espalhava sozinho.',
      lesson: 'Cada chave guardada em um computador de desenvolvimento é combustível. Tenha poucas, com prazo curto e permissão mínima, use MFA resistente a phishing e trave as versões do que instala.',
    },
    lab: {
      id: 'B3B',
      title: 'A chave que ficou no Git',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/programacao/segredo-git',
      safety: 'o serviço, o servidor Git e as chaves são fictícios e existem só dentro do container, que roda sem rede. Só procure segredos em repositórios seus ou com autorização.',
      goal: 'Alguém gravou a chave da API no código da Loja Aurora e a apagou no commit seguinte. O painel mostra um acesso de madrugada, vindo de um endereço desconhecido. Você vai achar a chave, trocá-la sem parar o programa, limpar o histórico e criar um hook que impeça a repetição.',
      steps: [
        {
          text: 'Baixe o repositório, suba o laboratório e entre no container.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/programacao/segredo-git
docker compose up --build -d --wait
docker exec -it -u aluno sentinela-segredo bash`,
        },
        { text: 'Veja a situação inicial: 2 de 10 verificações.', code: 'python3 /lab/verificar.py' },
        { text: 'Procure a chave em todo o histórico. Ela começa com `aurora_live_`. Anote em que commits, branches e tags aparece.' },
        { text: 'Descubra no painel qual é ela e quem a usou. O comando mostra só o final de cada chave.', code: 'chaves listar' },
        { text: 'Crie uma chave nova, configure o programa em `~/.config/loja.env` e confirme que ele funciona. Só então revogue a antiga.' },
        { text: 'Limpe o histórico no clone e no servidor, sem perder os outros commits. Antes de enviar, confira também os branches e as tags.' },
        { text: 'Escreva o hook de `pre-commit`. Ele deve barrar uma chave completa, deixar passar o texto de exemplo do `README.md` e olhar o que está preparado para o commit. Verifique até chegar a 10 de 10.' },
        { text: 'Saia do container com `exit` e encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'a saída com 10 de 10, o hook comentado e um relato de meia página: quando a chave vazou, quem a usou, o que foi feito, em que ordem, e o que ainda pode estar exposto.',
    },
    quickCheck: {
      question: 'Uma chave de produção foi enviada a um repositório há uma hora. Não há sinal de uso por estranhos. O que fazer primeiro?',
      options: [
        'Reescrever o histórico e forçar o envio, para reduzir a exposição.',
        'Tornar o repositório privado e avisar a equipe por mensagem.',
        'Trocar a chave no programa e revogar a que foi enviada.',
        'Apagar o arquivo em um novo commit e observar os logs por um dia.',
      ],
      correctIndex: 2,
      explanation: 'Só a revogação tira o valor da cópia que alguém já possa ter. Reescrever, esconder o repositório ou apagar o arquivo mexe no lugar em que a chave está escrita, e ela continua abrindo a porta.',
    },
    extraChecks: [
      {
        question: 'Seu hook roda `grep -r "aurora_live_" .` na pasta do projeto. Uma pessoa prepara o arquivo com a chave (`git add`), apaga a chave no editor e faz o commit. O que acontece?',
        options: [
          'O commit é barrado, porque o `grep` lê também a área de preparação.',
          'O commit passa sem a chave, porque o Git usa a versão do disco.',
          'O commit é barrado, porque o Git compara as duas versões do arquivo.',
          'O commit passa com a chave, porque o hook leu a versão do disco.',
        ],
        correctIndex: 3,
        explanation: 'O commit usa a versão preparada, que ainda contém a chave, enquanto o `grep` examina o disco, já limpo. O hook precisa ler o que está preparado, com `git diff --cached`.',
      },
      {
        question: 'A IA sugeriu `pip install aurora-json-tools`. O pacote existe no PyPI, foi criado há nove dias e tem um README caprichado. O que fazer?',
        options: [
          'Não instalar e procurar a necessidade na documentação oficial.',
          'Instalar, porque a existência no PyPI descarta um nome inventado.',
          'Instalar em um ambiente virtual, que isola o código do sistema.',
          'Perguntar à mesma IA se o pacote é seguro e seguir a resposta.',
        ],
        correctIndex: 0,
        explanation: 'Um nome inventado pode ter sido registrado por um golpista, com texto convincente. O ambiente virtual separa bibliotecas, mas o código roda com a sua conta. E quem errou o nome não é uma segunda fonte.',
      },
      {
        question: 'Você limpou a `main` com o `git filter-repo` e enviou. Um colega afirma que ainda vê a chave no servidor. Qual é a causa mais provável?',
        options: [
          'O `git filter-repo` só altera a mensagem dos commits antigos.',
          'A chave continua em uma tag ou em outro branch.',
          'O servidor recria os commits antigos a cada novo envio.',
          'O navegador do colega guardou a página e nada mais restou.',
        ],
        correctIndex: 1,
        explanation: 'A limpeza feita em um só branch não alcança os outros nem as tags, que continuam apontando para os commits velhos. O `filter-repo` altera o conteúdo, e o servidor não recria nada. O navegador é possível, mas verifique as referências primeiro.',
      },
      {
        question: 'Um assistente gerou uma função e também os testes dela, e todos passam. O que isso garante?',
        options: [
          'Que a função está correta, pois foi verificada de forma automática.',
          'Que a função é segura, desde que a cobertura passe de 90%.',
          'Que a função faz o que os testes descrevem, com o mesmo ponto cego.',
          'Que a função pode ser entregue sem revisão, se for pequena.',
        ],
        correctIndex: 2,
        explanation: 'Quem entendeu mal o pedido escreve o teste com o mesmo engano. A cobertura mede as linhas executadas, e não se a regra está certa. Acrescente casos seus: entrada hostil, dado ausente e limite.',
      },
    ],
    sources: [
      { title: 'GitHub Docs: remover dados sensíveis de um repositório', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository' },
      { title: 'USENIX ;login:: alucinações de pacotes', url: 'https://www.usenix.org/publications/loginonline/we-have-package-you-comprehensive-analysis-package-hallucinations-code' },
      { title: 'CISA: comprometimento do ecossistema npm', url: 'https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem' },
      { title: 'pip: instalações seguras', url: 'https://pip.pypa.io/en/stable/topics/secure-installs/' },
      { title: 'GitGuardian: segredos espalhados, edição 2026', url: 'https://www.gitguardian.com/state-of-secrets-sprawl-report-2026' },
    ],
  },
];

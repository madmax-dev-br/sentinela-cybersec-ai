import { TerminalLab } from '../types/course';
import { getNode, ShellNode } from '../utils/miniShell';

const file = (text: string, mode = 0o644, owner = 'root'): ShellNode => ({ text, mode, owner });
const dir = (children: Record<string, ShellNode>, mode = 0o755, owner = 'root'): ShellNode => ({ dir: children, mode, owner });

/** Registro fictício e sempre igual: 203.0.113.0/24 e 198.51.100.0/24 são faixas reservadas para documentação. */
function authLog(): string {
  const out: string[] = [];
  const stamp = (n: number) =>
    `Dec 10 ${String(2 + Math.floor(n / 3600)).padStart(2, '0')}:${String(Math.floor(n / 60) % 60).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  const add = (t: number, msg: string) => out.push(`${stamp(t)} web01 sshd[${2000 + out.length}]: ${msg}`);
  const names = ['root', 'admin', 'oracle', 'teste', 'ubuntu', 'marina'];
  for (let i = 0; i < 97; i++) {
    const t = i * 41;
    if (i % 12 === 5) add(t, `Accepted publickey for deploy from 10.0.0.12 port ${41000 + i} ssh2`);
    else if (i % 9 === 4) add(t, `Failed password for marina from 10.0.0.31 port ${42000 + i} ssh2`);
    else if (i % 5 === 2) add(t, `Failed password for invalid user ${names[i % 5]} from 198.51.100.23 port ${43000 + i} ssh2`);
    else if (i % 7 === 3) add(t, `Connection closed by 198.51.100.77 port ${44000 + i} [preauth]`);
    else add(t, `Failed password for ${names[i % 6]} from 203.0.113.58 port ${45000 + i} ssh2`);
  }
  add(3990, 'Accepted password for marina from 203.0.113.58 port 45991 ssh2');
  add(4020, 'Accepted publickey for deploy from 10.0.0.12 port 41990 ssh2');
  add(4100, 'Accepted password for marina from 10.0.0.31 port 42990 ssh2');
  return out.join('\n') + '\n';
}

const root = dir({
  etc: dir({
    loja: dir({
      'app.conf': file('porta=8080\nambiente=producao\nlog=/var/log/loja.log\n'),
      'banco.conf': file('host=10.0.0.20\nusuario=loja_app\nsenha=Ipe-Roxo-4471\n'),
      'cache.conf': file('host=10.0.0.21\nttl=300\n# a senha do cache fica no cofre\n'),
    }),
    passwd: file(
      'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\naluno:x:1000:1000:Aluno:/home/aluno:/bin/bash\nmarina:x:1001:1001:Marina:/home/marina:/bin/bash\ndeploy:x:1002:1002:Deploy:/home/deploy:/bin/bash\n'
    ),
    shadow: file('root:*:20000:0:99999:7:::\n', 0o600),
  }),
  home: dir({
    aluno: dir(
      {
        '.recado': file('A palavra é: jatoba\n', 0o600, 'aluno'),
        'LEIAME.txt': file('Bem-vindo ao servidor web01.\nNem tudo aparece em um ls simples.\n', 0o644, 'aluno'),
        'plano de voo.txt': file('Primeiro olhe, depois mexa.\nCodigo: 7318\n', 0o644, 'aluno'),
      },
      0o755,
      'aluno'
    ),
    marina: dir({ 'notas.txt': file('ferias em janeiro\n', 0o600, 'marina') }, 0o755, 'marina'),
  }),
  opt: dir({
    rotinas: dir({
      'copiar.sh': file('#!/bin/bash\ncp -r /var/www /backup\n', 0o755, 'aluno'),
      'limpar.sh': file('#!/bin/bash\n# executado pelo root, todo dia, às 3h\nrm -f /tmp/loja-*.tmp\n', 0o777, 'aluno'),
      'testar.sh': file('#!/bin/bash\necho ok\n', 0o750, 'aluno'),
    }),
  }),
  var: dir({
    log: dir({
      'auth.log': file(authLog()),
      'loja.log': file('2026-12-10 02:00:01 INFO loja iniciada\n2026-12-10 03:07:12 WARN resposta lenta do banco\n2026-12-10 04:00:00 INFO limpeza concluida\n'),
    }),
  }),
});

export const linuxLab: TerminalLab = {
  id: 'lab-b1a',
  label: 'B1A',
  title: 'Oito desafios no terminal',
  minutes: 50,
  goal: 'Você recebeu acesso ao servidor fictício `web01`. Descubra a resposta de cada desafio usando o terminal e digite-a no campo. Não há botão que revele a resposta. A dica aponta o caminho, e o resto é com você. Tudo roda no seu navegador, e nenhum sistema real é tocado.',
  root,
  challenges: [
    {
      title: 'O que não aparece',
      prompt: 'Há um arquivo oculto na sua pasta pessoal. Qual é a palavra dentro dele?',
      hint: 'No Linux, nomes que começam com ponto ficam ocultos. O `ls` tem uma opção para mostrar todos.',
      answer: 'jatoba',
    },
    {
      title: 'Nome com espaços',
      prompt: 'Qual é o código dentro do arquivo do plano de voo?',
      hint: 'O shell separa as palavras nos espaços. Aspas em volta do nome mantêm tudo junto.',
      answer: '7318',
    },
    {
      title: 'Senha em arquivo de configuração',
      prompt: 'Um dos arquivos em `/etc/loja` guarda uma senha em texto claro. Qual é a senha?',
      hint: 'O `grep` procura em uma pasta inteira com a opção de busca recursiva.',
      answer: 'Ipe-Roxo-4471',
    },
    {
      title: 'Contar falhas',
      prompt: 'Quantas linhas de `/var/log/auth.log` registram `Failed password`?',
      hint: 'O `grep` sabe contar. Outra opção é passar o resultado para o `wc`.',
      answer: '80',
    },
    {
      title: 'Quem mais tentou',
      prompt: 'Qual endereço IP tem mais falhas de senha nesse registro?',
      hint: 'Isole os endereços, ordene, conte os repetidos e ordene de novo pelo número. O `uniq` só junta linhas vizinhas.',
      answer: '203.0.113.58',
    },
    {
      title: 'Alguém entrou',
      prompt: 'Esse mesmo endereço conseguiu entrar uma vez. Com qual usuário?',
      hint: 'Um acesso com sucesso começa com `Accepted`. Use dois filtros em sequência.',
      answer: 'marina',
    },
    {
      title: 'Porta aberta',
      prompt: 'Um arquivo em `/opt` pode ser alterado por qualquer usuário. Qual é o caminho completo?',
      hint: 'O `find` filtra por permissão. Se preferir, liste com detalhes e procure um `w` no último grupo de três letras.',
      answer: '/opt/rotinas/limpar.sh',
    },
    {
      title: 'Feche a porta',
      prompt: 'O root executa esse arquivo toda madrugada. Tire a permissão de escrita dos outros usuários e do grupo, sem impedir que o dono o edite e o execute. (Em um servidor real, o dono também deveria ser o root.)',
      hint: 'O `chmod` aceita letras, como `o-w`, e números. Confira depois com o `ls` detalhado.',
      check: (r) => {
        const mode = getNode(r, '/opt/rotinas/limpar.sh')?.mode ?? 0o777;
        return (mode & 0o022) === 0 && (mode & 0o700) === 0o700;
      },
    },
  ],
};

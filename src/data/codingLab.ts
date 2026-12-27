import { BrowserLab } from '../types/course';

export const logAnalyzerLab: BrowserLab = {
  id: 'lab-b3a',
  label: 'B3A',
  title: 'Monte o analisador de força bruta',
  minutes: 60,
  goal: 'O log central da Loja Aurora, uma empresa fictícia, junta os acessos SSH de dois servidores. Falta um programa que aponte quem está adivinhando senhas. Ele está quase pronto: complete as 12 linhas que faltam, na ordem em que aparecem. As opções erradas foram executadas e dão um resultado errado: algumas quebram na hora, e outras mentem em silêncio. Antes de responder, diga em voz alta o que cada linha faria com o log.',
  passCount: 10,
  items: [
    {
      title: 'Abrir o log',
      prompt: 'Dentro de `def ler(caminho):`, o programa abre o arquivo. Um atacante tentou entrar com um nome de usuário que contém um byte inválido em UTF-8. A linha seguinte é `for linha in f:`. Qual abertura serve?',
      options: [
        '`with open(caminho, "w", encoding="utf-8") as f:`',
        '`with open(caminho, encoding="utf-8", errors="replace") as f:`',
        '`with open(caminho, encoding="utf-8", errors="strict") as f:`',
      ],
      correctIndex: 1,
      explanation: 'O `errors="replace"` troca o byte inválido por um símbolo de substituição e segue. No modo `strict`, um único nome malformado derruba a análise inteira, e o atacante escolhe esse nome. O modo `"w"` é pior: apaga o log, que é a sua evidência.',
    },
    {
      title: 'Reconhecer o evento',
      prompt: 'A expressão já captura a hora e a palavra `Failed` ou `Accepted`. Falta o final, que extrai o usuário e o endereço. O log tem linhas como `Failed password for invalid user admin from 203.0.113.9 port 51514 ssh2`. Tem também um atacante que usa, como nome de usuário, o texto `root from 192.0.2.10 port 22 ssh2`. Qual trecho lê os dois casos?',
      options: [
        '`r"for (?:invalid user )?(.*) from (\\S+) port \\d+ ssh2"`',
        '`r"for (?:invalid user )?(.*?) from (\\S+) port \\d+ ssh2"`',
        '`r"for (\\S+) from (\\S+) port \\d+ ssh2"`',
      ],
      correctIndex: 0,
      explanation: 'O `(.*)` avança o máximo possível e para no último `from`, que foi escrito pelo servidor. O `(.*?)` para no primeiro, escrito pelo atacante, e acusa o endereço 192.0.2.10, que é inocente. Sem a parte opcional `invalid user`, todas as tentativas com contas inexistentes somem.',
    },
    {
      title: 'Linhas que não interessam',
      prompt: 'O log também traz mensagens do `cron`, de desconexão e de outros programas. Depois de `m = EVENTO.search(linha)`, o que fazer quando não há correspondência?',
      options: [
        '`if not m: break`',
        '`if not m: raise ValueError(linha)`',
        '`if not m: continue`',
      ],
      correctIndex: 2,
      explanation: 'O `continue` pula só aquela linha. O `break` encerra a leitura na primeira mensagem do `cron`, e o relatório sai quase vazio, sem erro algum. O `raise` interrompe o programa por causa de uma linha normal.',
    },
    {
      title: 'Converter a hora',
      prompt: 'Um servidor grava `2026-12-10T02:10:00-03:00`. O outro grava em UTC, `2026-12-10T05:10:00+00:00`. É o mesmo instante. A hora está em `m[1]`. Como guardá-la?',
      options: [
        '`quando = m[1]`',
        '`quando = datetime.fromisoformat(m[1])`',
        '`quando = datetime.fromisoformat(m[1][:19])`',
      ],
      correctIndex: 1,
      explanation: 'Com o fuso, o Python compara instantes de verdade. Cortar os 19 primeiros caracteres joga o fuso fora, separa em três horas o que aconteceu junto e esconde um dos ataques. O texto puro não permite subtrair, e a janela de cinco minutos falha.',
    },
    {
      title: 'Guardar a falha',
      prompt: 'O dicionário foi criado com `falhas = defaultdict(list)`: cada chave nova começa com uma lista vazia. A pergunta do programa é "que endereço está atacando?". Como registrar uma falha?',
      options: [
        '`falhas[usuario].append((quando, ip))`',
        '`falhas[ip] = [(quando, usuario)]`',
        '`falhas[ip].append((quando, usuario))`',
      ],
      correctIndex: 2,
      explanation: 'A chave precisa ser aquilo que se quer contar. Agrupar por usuário esconde quem tenta uma vez em cada conta. O sinal de igual substitui a lista a cada falha, e todo endereço termina com uma só.',
    },
    {
      title: 'Pôr em ordem',
      prompt: 'O log central recebe mensagens atrasadas, e as linhas não chegam em ordem. Em `analisar`, para cada `ip`, como preparar a lista antes de percorrê-la?',
      options: [
        '`t = sorted(falhas[ip])`',
        '`t = sorted(set(falhas[ip]))`',
        '`t = list(falhas[ip])`',
      ],
      correctIndex: 0,
      explanation: 'A janela só funciona com os horários em ordem crescente, e a lista crua não garante isso: a hora do alerta sai errada. O `set` parece uma limpeza, mas elimina tentativas verdadeiras feitas no mesmo segundo contra a mesma conta, algo comum em ataques automáticos.',
    },
    {
      title: 'Mover a janela',
      prompt: 'O programa percorre `t` com `i` e `quando`. A variável `inicio` marca a primeira falha que ainda está dentro dos últimos cinco minutos. Em seguida vem `n = i - inicio + 1`. Qual linha mantém a janela certa?',
      options: [
        '`if quando - t[inicio][0] > JANELA: break`',
        '`while quando - t[inicio][0] > JANELA: inicio += 1`',
        '`if quando - t[0][0] > JANELA: inicio = i`',
      ],
      correctIndex: 1,
      explanation: 'O `while` descarta quantas falhas antigas forem necessárias. O `break` desiste no primeiro intervalo longo: um erro isolado na véspera esconde o ataque da madrugada. A terceira linha compara sempre com a primeira falha do dia e, passados cinco minutos, conta cada tentativa como se fosse a única.',
    },
    {
      title: 'Decidir o alerta',
      prompt: 'O limite combinado é: "dez falhas em cinco minutos já é alerta", com `LIMITE = 10`. O escritório da loja, atrás de um único endereço, soma doze erros de digitação ao longo do dia. Qual linha segue a regra?',
      options: [
        '`if estouro is None and n > LIMITE: estouro = quando`',
        '`if estouro is None and len(t) >= LIMITE: estouro = quando`',
        '`if estouro is None and n >= LIMITE: estouro = quando`',
      ],
      correctIndex: 2,
      explanation: 'O `n` conta só a janela, e o `>=` inclui a décima falha. Com `>`, quem faz exatamente dez tentativas passa. Com `len(t)`, conta-se o dia inteiro, e o escritório vira um falso alerta.',
    },
    {
      title: 'Contar as contas',
      prompt: 'Muitas falhas em poucas contas indicam força bruta. Uma ou duas falhas em cada uma de muitas contas indicam pulverização. O programa usa `len(contas)` para decidir. Cada item de `t` é um par `(quando, usuario)`. Como montar `contas`?',
      options: [
        '`contas = {usuario for _, usuario in t}`',
        '`contas = [usuario for _, usuario in t]`',
        '`contas = {quando for quando, _ in t}`',
      ],
      correctIndex: 0,
      explanation: 'As chaves criam um conjunto, sem repetição. Com colchetes, 24 tentativas contra a mesma conta parecem 24 contas, e toda força bruta vira pulverização. A última linha conta horários diferentes e cai no mesmo erro.',
    },
    {
      title: 'Saber se entrou',
      prompt: 'A pergunta mais importante: depois do ataque, alguém conseguiu entrar daquele endereço? A Ana entrou de manhã, pelo endereço de um parceiro. À noite, uma máquina infectada desse mesmo parceiro atacou e não conseguiu nada. Qual linha responde certo?',
      options: [
        '`entrou = [u for q, u in sucessos[ip] if u in contas]`',
        '`entrou = [u for q, u in sucessos[ip] if q > estouro]`',
        '`entrou = [u for q, u in sucessos[ip]]`',
      ],
      correctIndex: 1,
      explanation: 'Um sucesso só preocupa se vier depois do ataque. As outras linhas incluem o acesso normal da Ana, feito horas antes, e abrem um incidente que não existiu. Um alerta que erra assim logo deixa de ser lido.',
    },
    {
      title: 'Desconfiar do silêncio',
      prompt: 'Uma atualização mudou o formato do log, e a expressão deixou de reconhecer as linhas. A variável `reconhecidas` guarda quantos eventos o programa entendeu. Combinado: a saída 2 significa "não consegui analisar". Que linha entra antes da análise?',
      options: [
        '`if reconhecidas == 0: sys.exit(0)`',
        '`if not falhas: sys.exit(2)`',
        '`if reconhecidas == 0: sys.exit(2)`',
      ],
      correctIndex: 2,
      explanation: 'Zero eventos reconhecidos é um defeito, e precisa ser dito. Sair com 0 significa "tudo em paz" justamente quando o programa ficou cego. Testar `falhas` reclama de um dia bom, em que todos acertaram a senha.',
    },
    {
      title: 'Gravar o relatório',
      prompt: 'Outra ferramenta vai ler o resultado como JSON. A lista `alertas` contém textos com acento, números e listas, e o arquivo já está aberto em `f`. Como gravar?',
      options: [
        '`json.dump(alertas, f, ensure_ascii=False, indent=2)`',
        '`f.write(str(alertas))`',
        '`json.dump(str(alertas), f, ensure_ascii=False)`',
      ],
      correctIndex: 0,
      explanation: 'O `json.dump` escreve JSON de verdade. O `str` gera texto no estilo do Python, com aspas simples, que outros programas rejeitam. A terceira opção produz um JSON válido com um único texto dentro, e quem procurar o campo `ip` não acha nada.',
    },
  ],
};

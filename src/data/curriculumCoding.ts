import { CourseModule, Lesson } from '../types/course';
import { logAnalyzerLab } from './codingLab';
import { codingLessonsPart2 } from './curriculumCodingPart2';

const lessons: Lesson[] = [
  {
    id: 'l-15-01',
    title: 'Python Essencial: Programas que Não Confiam na Entrada',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Ler arquivos, JSON e respostas da rede sem supor que venham certos, e tratar erros de modo que uma falha nunca pareça sucesso.',
    objectives: [
      'Ler arquivos e JSON e validar cada campo antes de usá-lo',
      'Fazer uma requisição HTTP com prazo, token protegido e limite de tamanho',
      'Decidir quais erros tratar, quais registrar e quais devem parar o programa',
    ],
    sections: [
      {
        heading: 'Vinte valores e um pedido pelo vigésimo primeiro',
        body: [
          '19 de julho de 2024, 04:09 UTC. A CrowdStrike envia a seus clientes um arquivo de configuração. Ele pede ao programa que compare o **21º** valor de uma lista. O programa só entrega **20**.',
          'Ninguém confere o tamanho da lista. O programa lê além do fim, e o Windows inteiro cai, porque o código roda dentro do núcleo do sistema.',
          'O envio é desfeito às 05:27. Quem já recebeu o arquivo fica com a tela azul. Não houve ataque: houve um dado inesperado e nenhuma pergunta antes de usá-lo.',
        ],
      },
      {
        heading: 'O mínimo da linguagem, com as armadilhas',
        body: [
          'Quem trabalha com segurança programa para repetir: ler dez mil linhas, consultar duzentos endereços, comparar duas listas todo dia. O Python serve bem porque se lê quase como um texto. Não é preciso dominar a linguagem inteira. Cinco estruturas resolvem a maior parte do trabalho, e cada uma tem uma armadilha que produz resposta errada sem avisar.',
        ],
        table: {
          headers: ['Estrutura', 'Serve para', 'Exemplo', 'Armadilha'],
          rows: [
            ['Texto (`str`)', 'Nomes, linhas, endereços', '`"10.0.0.9"`', 'Como texto, `"10" < "9"` é verdadeiro. Converta antes de comparar números'],
            ['Lista (`list`)', 'Sequência que aceita repetição', '`falhas.append(hora)`', 'Pedir uma posição que não existe gera `IndexError`'],
            ['Dicionário (`dict`)', 'Achar um valor pela chave', '`dono["10.0.0.9"]`', 'Chave ausente gera `KeyError`. Com `.get()`, vem `None`, e o erro aparece longe dali'],
            ['Conjunto (`set`)', 'Valores únicos, comparar listas', '`hoje - ontem`', 'Perde a ordem e a quantidade'],
            ['Função (`def`)', 'Dar nome a uma etapa e testá-la', '`def validar(regra):`', 'Função que faz três coisas não dá para testar em separado'],
          ],
        },
      },
      {
        heading: 'Um ambiente para cada projeto',
        body: [
          'Antes de instalar qualquer coisa, crie um **ambiente virtual**: `python3 -m venv .venv` e depois `. .venv/bin/activate`. Ele separa as bibliotecas do projeto das bibliotecas do sistema. Quando algo der errado, você apaga uma pasta e recomeça.',
          'Ele não é uma jaula. O código que roda ali dentro tem as suas permissões, lê seus arquivos e fala com a rede. Para executar algo em que você não confia, use uma máquina virtual ou um container sem rede.',
          'Prefira a biblioteca que já vem com o Python enquanto ela bastar. Todo pacote instalado é código de outra pessoa rodando com a sua conta. A aula B3.4 mostra como isso termina mal. Todos os exemplos deste módulo usam só o que já vem instalado.',
        ],
      },
      {
        heading: 'Arquivos: abrir, ler e não sair da pasta',
        body: [
          'O bloco `with open(caminho, encoding="utf-8") as f:` abre o arquivo e garante que ele seja fechado, mesmo se houver erro no meio. Dentro dele, `for linha in f:` lê uma linha por vez, e um log de 20 GB cabe na memória de um notebook. Já o `f.read()` carrega tudo de uma vez.',
          'O modo importa. `"r"` lê e é o padrão. `"a"` acrescenta no fim. O `"w"` **apaga o conteúdo no instante em que abre**, antes de você escrever qualquer coisa. Trocar uma letra destrói uma evidência. Trabalhe sempre em uma cópia.',
          'Cuidado quando o nome do arquivo vem de fora. Se o programa junta a pasta `/dados` com um nome enviado pelo usuário, `../etc/passwd` sai da pasta, e `/etc/passwd` a ignora por completo. A defesa tem dois passos: resolver o caminho final com `.resolve()` e conferir com `.is_relative_to(pasta)` se ele continua dentro da pasta permitida. Procurar por `..` no texto não basta.',
        ],
      },
      {
        heading: 'JSON: ler não é validar',
        body: [
          'JSON é o formato em que quase toda ferramenta de segurança conversa. O `json.loads` transforma o texto em listas e dicionários. Se o texto estiver quebrado, ele reclama. Se estiver bem escrito e com o conteúdo errado, ele aceita sem dizer nada.',
          'O arquivo da abertura era assim: válido na forma, errado no conteúdo. Por isso, a leitura tem três etapas: o texto é JSON? O formato é o combinado? Os valores fazem sentido?',
          'A segunda pergunta cobre campo ausente, tipo trocado e campo a mais. A terceira, os limites: gravidade de 1 a 5, porta de 1 a 65535, data que não esteja no futuro. Faça isso **uma vez, na entrada**. Dali em diante, o resto do programa pode confiar no dado.',
        ],
        callout: {
          type: 'warning',
          title: 'Teste o valor que ninguém usa',
          text: 'Os testes da CrowdStrike usavam, no 21º campo, um curinga que aceita tudo. Com ele, o programa nunca chegava a ler o valor, e a falha ficou escondida por meses. Se todos os seus testes usam o caso fácil, eles provam só que o caso fácil funciona.',
        },
      },
      {
        heading: 'Requisições: o outro lado pode demorar, mentir ou exagerar',
        body: [
          'O módulo `urllib.request` já vem com o Python e basta para consultar uma API. Três cuidados separam um script de teste de um programa que roda sozinho de madrugada.',
        ],
        bullets: [
          '**Prazo**: passe sempre `timeout=10`. Sem ele, um servidor que aceita a conexão e se cala deixa o programa parado para sempre, sem erro nem aviso.',
          '**Tamanho**: leia com um limite, como `resposta.read(1_000_001)`, e recuse se vier mais do que um milhão de bytes. Uma resposta gigante esgota a memória.',
          '**Token**: pegue de uma variável de ambiente ou de um cofre e envie no cabeçalho. Na URL, ele fica em logs. No código, vai para o Git.',
        ],
        diagram: {
          title: 'uma consulta com freios',
          actors: ['Programa', 'Ambiente', 'API', 'Resto do código'],
          steps: [
            { from: 0, to: 1, label: 'Lê o token', tone: 'defense' },
            { from: 0, to: 2, label: 'Pedido, prazo de 10 s' },
            { from: 2, to: 0, label: 'Código 200 e um corpo' },
            { from: 0, to: 0, label: 'Tamanho dentro do limite?', tone: 'defense' },
            { from: 0, to: 0, label: 'Campos, tipos e valores certos?', tone: 'defense' },
            { from: 0, to: 3, label: 'Só o dado validado' },
          ],
          caption: 'Um código 200 diz que o servidor respondeu. Quem decide se a resposta presta é o seu programa.',
        },
      },
      {
        heading: 'Erros: o silêncio é o pior resultado',
        body: [
          'Quando algo falha, o Python lança uma **exceção**, que interrompe tudo até alguém tratá-la. O bloco `try` / `except` trata. A tentação do iniciante é escrever `except: pass` e fazer a mensagem vermelha sumir. O programa continua, o relatório sai vazio, e todos concluem que está tudo bem.',
          'Trate só o erro que você sabe resolver, pelo nome. `except FileNotFoundError` diz exatamente o que se espera. Um `except` sem nome captura até o seu erro de digitação e o Ctrl+C de quem tenta parar o programa.',
          'Depois, decida o que cada falha significa:',
        ],
        bullets: [
          '**Um registro ruim entre mil**: separe, conte, registre o motivo e siga. No fim, mostre o total recusado.',
          '**O arquivo inteiro ilegível**: pare e diga por quê. Continue usando a última versão boa, se houver.',
          '**Uma falha passageira, como a rede**: tente de novo algumas vezes, com espera crescente, e depois desista em voz alta.',
          '**Uma decisão de segurança que não pôde ser tomada**: negue. Se o programa não conseguiu verificar a permissão, a resposta é não.',
        ],
      },
      {
        heading: 'Chamar outro programa sem abrir uma porta',
        body: [
          'Às vezes, o Python precisa rodar um comando do sistema. Há duas formas, e uma delas é perigosa. Imagine que `nome` vale `x; echo invadido`.',
          'Com `subprocess.run("echo " + nome, shell=True)`, o texto vai para um interpretador de comandos, que entende o ponto e vírgula e executa **dois** comandos. Com `subprocess.run(["echo", nome])`, a lista vai direto para o programa, e o nome inteiro é só um argumento. A saída é `x; echo invadido`, sem efeito nenhum.',
          'Use a lista e acrescente `check=True`, que transforma a falha do comando em exceção, e `timeout`. Se precisar mesmo do interpretador, nada que venha de fora pode entrar no texto.',
        ],
      },
      {
        heading: 'Ler o código dos outros',
        body: [
          'Você vai ler muito mais código do que escrever: a ferramenta baixada da internet, o script que o colega deixou, a sugestão de uma IA. Não comece pela primeira linha. Faça cinco perguntas, nesta ordem:',
        ],
        bullets: [
          '**O que entra?** Procure `open`, `input`, `sys.argv`, `environ` e requisições. É por ali que chega o dado que alguém pode controlar.',
          '**O que sai?** Procure escrita em arquivo, envio pela rede e comandos. É ali que está o estrago possível.',
          '**O dado percorre o caminho entre os dois sem validação?** Siga a variável. É assim que se acha uma vulnerabilidade.',
          '**O que acontece quando falha?** Um `except: pass` ou um `verify=False` contam mais do que os comentários.',
          '**Ele combina com o que promete?** Um conversor de datas não precisa de rede.',
        ],
      },
    ],
    workedExample: {
      title: 'carregar regras sem derrubar o detector',
      intro: 'Um detector recebe regras em JSON, como no caso da abertura. O carregador abaixo aceita as boas, separa as ruins com o motivo e recusa o arquivo se nada servir.',
      steps: [
        {
          text: 'Valide uma regra: campos, tipos e limites. O `type(...) is not` é proposital, porque, para o Python, `True` também passa como número inteiro no `isinstance`.',
          code: `import json, os, tempfile
from pathlib import Path

CAMPOS = {"id": str, "campo": str, "valor": str, "gravidade": int}

def validar(regra):
    if not isinstance(regra, dict):
        raise ValueError("a regra não é um objeto")
    for nome, tipo in CAMPOS.items():
        if nome not in regra:
            raise ValueError(f"falta o campo {nome}")
        if type(regra[nome]) is not tipo:
            raise ValueError(f"{nome} deveria ser {tipo.__name__}")
    if sobra := sorted(regra.keys() - CAMPOS.keys()):
        raise ValueError(f"campos desconhecidos: {sobra}")
    if not 1 <= regra["gravidade"] <= 5:
        raise ValueError("gravidade fora de 1 a 5")
    return regra`,
        },
        {
          text: 'Carregue a lista. Uma regra ruim não derruba as outras, mas nenhuma regra válida é um erro, e não uma lista vazia.',
          code: `def carregar(caminho):
    lista = json.loads(Path(caminho).read_text(encoding="utf-8"))
    if not isinstance(lista, list):
        raise ValueError("o arquivo deveria conter uma lista")
    boas, recusadas = [], []
    for posicao, regra in enumerate(lista):
        try:
            boas.append(validar(regra))
        except ValueError as erro:
            recusadas.append((posicao, str(erro)))
    if not boas:
        raise ValueError("nenhuma regra válida")
    return boas, recusadas`,
        },
        {
          text: 'Grave sem deixar um arquivo pela metade: escreva ao lado e troque de uma vez. O `os.replace` substitui o nome em um único passo, e quem estiver lendo vê a versão antiga ou a nova, nunca a mistura.',
          code: `def gravar(caminho, dados):
    caminho = Path(caminho)
    with tempfile.NamedTemporaryFile("w", dir=caminho.parent, delete=False, encoding="utf-8") as f:
        json.dump(dados, f, ensure_ascii=False, indent=2)
    os.replace(f.name, caminho)`,
        },
        {
          text: 'Teste com uma regra boa, três ruins, um arquivo cortado e um que não existe.',
          code: `pasta = Path(tempfile.mkdtemp())
certa = {"id": "r1", "campo": "processo", "valor": "mimikatz", "gravidade": 5}
gravar(pasta / "novas.json", [certa, {**certa, "id": "r2", "gravidade": "alta"},
                              {"id": "r3", "campo": "porta"}, {**certa, "id": "r4", "gravidade": 9}])
boas, recusadas = carregar(pasta / "novas.json")
print("aceitas:", [r["id"] for r in boas])
for posicao, motivo in recusadas:
    print(f"recusada na posição {posicao}: {motivo}")

(pasta / "cortado.json").write_text('[{"id": "r1", "cam')
for nome in ("cortado.json", "nao-existe.json"):
    try:
        carregar(pasta / nome)
    except (OSError, ValueError) as erro:
        print(nome, "->", type(erro).__name__)`,
        },
        { text: 'A saída mostra `aceitas: [\'r1\']` e três recusas: `gravidade deveria ser int`, `falta o campo valor` e `gravidade fora de 1 a 5`. Os dois arquivos terminam em `JSONDecodeError` e `FileNotFoundError`, tratados pelo nome.' },
      ],
      conclusion: 'Repare no que o programa **não** faz: adivinhar. Ele não converte `"alta"` em 5 nem completa o campo que falta. Quem produziu o arquivo recebe a posição e o motivo e corrige na origem.',
    },
    commonErrors: [
      {
        error: 'Usar `except: pass` para o programa "não quebrar"',
        consequence: 'O controle para de funcionar e continua dizendo que está tudo bem. Ninguém procura um defeito que não apareceu.',
        detection: 'Renomeie o arquivo de entrada e rode. Se o programa terminar sem reclamar, ele esconde falhas.',
      },
      {
        error: 'Fazer requisições sem `timeout`',
        consequence: 'Um servidor lento congela a tarefa agendada, e as próximas execuções se acumulam atrás dela.',
        detection: 'Rode `nc -l 8099` em um terminal e aponte o programa para `http://127.0.0.1:8099`. Ele precisa desistir sozinho.',
      },
      {
        error: 'Validar com `if regra.get("gravidade"):`',
        consequence: 'O valor `0` conta como ausente, e o texto `"alta"` conta como presente. O erro só aparece bem depois, em outra função.',
        detection: 'Teste cada campo com quatro valores: ausente, zero, tipo errado e fora do limite.',
      },
    ],
    realWorldCase: {
      title: 'CrowdStrike: o arquivo que ninguém conferiu',
      year: '2024',
      target: 'Computadores Windows com o sensor Falcon',
      cveOrRef: 'Análise de causa: Channel File 291',
      impact: 'Máquinas Windows que estavam ligadas entre 04:09 e 05:27 UTC e receberam o arquivo entraram em tela azul. Desfazer o envio não bastou para quem já tinha caído.',
      attackVector: 'Não houve ataque. O validador do fabricante esperava 21 valores, o programa fornecia 20, e faltava conferir o limite da lista no momento da leitura. Os testes usavam um curinga justamente no campo com defeito, e o arquivo foi enviado a todos de uma vez.',
      lesson: 'Confira o dado no ponto em que ele é usado, mesmo que outro sistema já tenha conferido. Teste cada campo com um valor real. E distribua mudanças em etapas, inclusive as que parecem ser "só configuração".',
    },
    quickCheck: {
      question: 'Um script noturno compara contas ativas com a lista do RH. Uma noite, o arquivo do RH chega vazio. O que ele deve fazer?',
      options: [
        'Tratar a lista como vazia e desativar as contas sem correspondência.',
        'Parar sem alterar nada e avisar que o arquivo recebido está vazio.',
        'Capturar a exceção, seguir adiante e registrar que não havia mudanças.',
        'Repetir a leitura sem limite de vezes, até o arquivo ter conteúdo.',
      ],
      correctIndex: 1,
      explanation: 'Uma lista vazia do RH é quase certamente um defeito. Levá-la ao pé da letra desativa a empresa inteira, seguir em silêncio esconde a falha, e repetir sem limite prende a tarefa. Parar com aviso preserva o estado bom.',
    },
    extraChecks: [
      {
        question: 'Qual destas chamadas é segura quando `host` vem de um formulário?',
        options: [
          '`subprocess.run(f"ping -c1 {host}", shell=True, timeout=5)`',
          '`subprocess.run("ping -c1 \'" + host + "\'", shell=True, timeout=5)`',
          '`os.system("ping -c1 " + host.replace(";", "").strip())`',
          '`subprocess.run(["ping", "-c1", "--", host], timeout=5)`',
        ],
        correctIndex: 3,
        explanation: 'Na lista, o valor chega ao `ping` como um único argumento, e o `--` impede que ele seja lido como opção. Aspas simples são fechadas por outra aspa dentro do valor, e retirar o ponto e vírgula deixa passar `|`, `&&` e `$( )`.',
      },
      {
        question: 'O programa lê `{"porta": "443; rm -rf /"}` com `json.loads`, sem erro. O que isso prova?',
        options: [
          'Que o texto está em formato JSON, e nada sobre o valor.',
          'Que o valor é inofensivo, porque o JSON não executa comandos.',
          'Que a porta é válida, já que o campo com esse nome existe.',
          'Que a origem é confiável, pois o texto chegou sem ser alterado.',
        ],
        correctIndex: 0,
        explanation: 'O `json.loads` só confere a escrita. O tipo está errado, e o conteúdo vira um problema se for parar em um comando. Forma, valor e origem são três verificações diferentes.',
      },
      {
        question: 'Um serviço recebe o nome de um relatório e devolve o arquivo da pasta `/dados`. Qual verificação impede a leitura de outros arquivos?',
        options: [
          'Recusar os nomes que contenham o texto `../` em qualquer posição.',
          'Conferir se o nome recebido termina com a extensão `.pdf`.',
          'Resolver o caminho final e exigir que ele esteja dentro de `/dados`.',
          'Juntar a pasta ao nome com `Path`, que descarta trechos perigosos.',
        ],
        correctIndex: 2,
        explanation: 'O que importa é o destino depois de resolvido. Um caminho absoluto dispensa `../`, um atalho com extensão `.pdf` pode apontar para fora, e o `Path` não descarta nada: juntar `/dados` com `/etc/passwd` resulta em `/etc/passwd`.',
      },
      {
        question: 'Você revisa um script que "só formata datas" e encontra uma requisição para um endereço desconhecido. Qual é o próximo passo?',
        options: [
          'Rodar uma vez no seu computador para observar o que ele envia.',
          'Descobrir, lendo o código, que dados chegam até ela.',
          'Apagar a linha da requisição e usar o restante normalmente.',
          'Aceitar, porque muitos programas enviam estatísticas de uso.',
        ],
        correctIndex: 1,
        explanation: 'O comportamento não combina com a promessa, e seguir o dado mostra o que está em risco. Rodar com a sua conta já entrega o que ele procura. Apagar a linha pressupõe que ela era o único problema.',
      },
    ],
    sources: [
      { title: 'CrowdStrike: análise de causa do Channel File 291 (PDF)', url: 'https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf' },
      { title: 'CrowdStrike: revisão preliminar do incidente', url: 'https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/' },
      { title: 'Tutorial de Python: erros e exceções', url: 'https://docs.python.org/3/tutorial/errors.html' },
      { title: 'Python: subprocess e considerações de segurança', url: 'https://docs.python.org/3/library/subprocess.html' },
      { title: 'Python: urllib.request', url: 'https://docs.python.org/3/library/urllib.request.html' },
    ],
  },
  {
    id: 'l-15-02',
    title: 'Python Aplicado: Do Log ao Relatório que Alguém Lê',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Transformar uma pergunta em um detector testado: extrair campos, contar dentro de uma janela de tempo, consultar uma API e entregar um relatório seguro.',
    objectives: [
      'Escrever um detector com janela de tempo que não se engane com fuso e ordem',
      'Consultar uma API com páginas, limites e novas tentativas',
      'Provar com testes que o detector acha o ataque e se cala em um dia normal',
    ],
    sections: [
      {
        heading: 'Um alerta chamado Big Yellow Taxi',
        body: [
          '15 de junho de 2023. O centro de segurança do Departamento de Estado americano nota algo estranho no acesso aos e-mails. No dia seguinte, disparam vários alertas de uma regra que a própria equipe tinha escrito e apelidado de **Big Yellow Taxi**.',
          'Ela lia um log que poucas organizações analisavam e procurava desvios do uso normal. Já tinha dado alarmes falsos. Mesmo assim, investigaram.',
          'Era uma invasão que atingia 22 organizações. A Microsoft soube por esse aviso. O que fez diferença foi uma pergunta bem escrita.',
        ],
      },
      {
        heading: 'Comece pela pergunta, e não pelo código',
        body: [
          '"Analisar o log" não é uma tarefa. "Que endereço errou a senha dez vezes ou mais em cinco minutos, e algum deles entrou depois?" é. Uma boa pergunta traz **o que** se conta, **agrupado por quê**, **em quanto tempo** e **a partir de que número** alguém deve agir.',
          'Escreva essa frase no topo do arquivo antes da primeira linha de código. Ela vira o teste: se você não sabe dizer qual seria a resposta certa para um log pequeno, ainda não sabe o que está programando.',
          'Na aula B1.2, você respondeu a perguntas assim com `grep` e `awk`. Continue usando-os para olhar. Passe para o Python quando precisar de memória entre as linhas, como em uma janela de tempo, ou quando a pergunta for repetida todo dia.',
        ],
      },
      {
        heading: 'Três partes que não se misturam',
        body: [
          'Quase todo script de análise fica melhor dividido em três: **ler**, **analisar** e **relatar**. A leitura conhece o formato do log e mais nada. A análise recebe dados prontos e não sabe de que arquivo vieram. O relatório só apresenta.',
          'A vantagem aparece na primeira mudança. Se o formato do log mudar, você mexe em uma função. E a análise pode ser testada com uma lista de cinco itens escrita à mão, sem arquivo nenhum.',
        ],
        diagram: {
          title: 'do log ao plantão',
          actors: ['Log', 'Ler', 'Analisar', 'API de reputação', 'Relatório'],
          steps: [
            { from: 0, to: 1, label: 'Linhas de texto' },
            { from: 1, to: 1, label: 'Conta o que não entendeu', tone: 'defense' },
            { from: 1, to: 2, label: 'Hora, conta, endereço' },
            { from: 2, to: 2, label: 'Janela, limite, exceções' },
            { from: 2, to: 3, label: 'Só os endereços suspeitos' },
            { from: 3, to: 2, label: 'Dono e nota' },
            { from: 2, to: 4, label: 'Alertas ordenados' },
          ],
          caption: 'A API é consultada no fim, com poucos endereços. Consultar cada linha do log esgotaria a cota e revelaria a terceiros o seu tráfego.',
        },
      },
      {
        heading: 'Extrair campos de um texto que o atacante escreve',
        body: [
          'O módulo `re` aplica expressões regulares. Compile o padrão uma vez, fora do laço, e use parênteses para capturar os campos. Prenda o começo com `^`, para não casar com um trecho no meio da mensagem.',
          'Lembre-se de quem escreve cada parte. A hora e o programa vêm do servidor. O nome do usuário vem de quem tenta entrar, e pode conter espaços, a palavra `from` e um endereço falso. Um padrão descuidado atribui o ataque a um inocente. É um dos pontos do laboratório desta aula.',
          'Conte também as linhas **que deveriam casar e não casaram**. Atualizações mudam textos: nas versões recentes do OpenSSH, por exemplo, as mensagens de login passaram a sair de um programa chamado `sshd-session`. Um padrão que só aceita `sshd[` fica cego de um dia para o outro, sem erro algum.',
        ],
      },
      {
        heading: 'Tempo: fuso, ordem e janela',
        body: [
          'Guarde horários como `datetime` com fuso, e não como texto. Dois servidores podem registrar o mesmo instante como `02:10-03:00` e `05:10+00:00`. Com o fuso, o Python sabe que são iguais. Sem ele, o ataque parece durar três horas, e nenhuma janela de cinco minutos o enxerga.',
          'Logs centralizados chegam fora de ordem, porque uma máquina atrasa o envio. Ordene por hora antes de contar.',
          'A **janela deslizante** é a técnica central. Imagine uma moldura de cinco minutos que corre sobre a lista de falhas. A cada falha nova, a borda da direita avança, e a da esquerda solta tudo que ficou velho. O que está dentro da moldura é a contagem atual. Contar por hora cheia parece mais simples, mas um ataque que começa às 02:58 e termina às 03:02 é dividido em dois e passa.',
        ],
      },
      {
        heading: 'Três ataques, três contagens',
        body: [
          'Adivinhar senhas tem formas diferentes, e cada uma aparece quando se agrupa por uma coluna diferente. Um único limite não cobre todas.',
        ],
        table: {
          headers: ['Ataque', 'Como aparece', 'Agrupar por', 'O que escapa'],
          rows: [
            ['Força bruta', 'Muitas senhas em uma conta', 'Endereço, e também conta', 'Uma tentativa por hora, durante semanas'],
            ['Pulverização', 'Uma senha comum em muitas contas', 'Endereço, contando contas únicas', 'Um endereço diferente para cada tentativa'],
            ['Credenciais vazadas', 'Pares de conta e senha de outro site', 'Taxa de falha do serviço inteiro', 'Acertos na primeira tentativa'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Procure o sucesso depois das falhas',
          text: 'Um endereço que errou 500 vezes e desistiu é ruído de todo dia na internet. Um que errou 20 e **entrou** é um incidente. Ponha os dois em listas separadas e comece sempre pela segunda.',
        },
      },
      {
        heading: 'Perguntar a uma API sem ser mal-educado',
        body: [
          'O log diz qual endereço atacou. Uma API de reputação diz de quem ele é e se outros reclamaram. Fora do exemplo da documentação, três coisas acontecem: a resposta vem em **páginas**, o serviço impõe uma **cota** e, de vez em quando, falha.',
          'Siga as páginas até o fim e ponha um teto. Quem lê só a primeira página trabalha com uma lista incompleta e não percebe. Diante do código 429, "pedidos demais", espere o que o cabeçalho `Retry-After` mandar. Para erros 500, tente de novo com espera crescente. Para 401, 403 e 404, pare: repetir não muda a resposta e pode bloquear a sua conta.',
          'Pense no que você conta ao perguntar. Uma consulta sobre um endereço externo revela pouco. Enviar um documento a um serviço público de análise pode publicá-lo para outros assinantes. Consulte o resumo criptográfico (hash) do arquivo antes de enviar o arquivo, e nunca mande nomes de funcionários ou endereços internos.',
        ],
      },
      {
        heading: 'O relatório também recebe dado hostil',
        body: [
          'O relatório tem dois leitores. A máquina quer JSON, com campos estáveis. A pessoa quer saber, na primeira linha, se precisa agir. Comece pelo que exige ação, diga o período analisado, quantos eventos foram lidos e quantos não foram entendidos.',
          'Muita gente entrega CSV para abrir no Excel. Ali mora uma injeção conhecida: uma célula que começa com `=`, `+`, `-` ou `@` pode ser lida como **fórmula**. Se o atacante escolheu o nome do usuário, ele escolheu a fórmula que o analista vai abrir. A OWASP recomenda neutralizar esses inícios e avisa que o Excel pode desfazer a proteção quando o arquivo é salvo e reaberto.',
          'Se o relatório for em HTML, vale o mesmo raciocínio: passe cada campo por `html.escape`. Em qualquer formato, dado de log entra como texto, nunca como instrução.',
        ],
      },
      {
        heading: 'Provar que o detector funciona',
        body: [
          'Um detector que nunca disparou pode ser excelente ou estar quebrado. Só um teste separa os dois casos. Monte quatro logs pequenos:',
        ],
        bullets: [
          '**Um ataque conhecido**: precisa gerar o alerta, com o endereço certo.',
          '**Um dia normal**: precisa gerar zero alertas, inclusive com o escritório inteiro saindo por um só endereço.',
          '**O caso no limite**: exatamente dez falhas em cinco minutos. É onde `>` e `>=` se separam.',
          '**Um log em formato desconhecido**: precisa terminar em erro, e não em "nenhum alerta".',
        ],
      },
      {
        heading: 'Do script à rotina',
        body: [
          'Quando a tarefa for agendada, ninguém vai ver a tela. O **código de saída** passa a ser a voz do programa. Combine os valores: 0 para nada encontrado, um número para alerta e outro para "não consegui analisar". Evite o 1 para os alertas: é o valor que o Python usa quando o programa quebra, e as duas coisas ficariam iguais.',
          'Dê à rotina uma conta própria, que leia o log e escreva em uma única pasta. E monitore o monitor: se o relatório das 6h não apareceu, alguém precisa ser avisado. Por fim, revise as exceções. Aquela lista de endereços ignorados "por enquanto" é o primeiro lugar em que um invasor gostaria de estar.',
        ],
      },
    ],
    workedExample: {
      title: 'enriquecer alertas com uma API que falha',
      intro: 'O laboratório cuida do detector. Aqui, vamos à etapa seguinte: consultar a reputação dos endereços e gerar o CSV. A API é falsa e roda no seu computador. Ela recusa o primeiro pedido, tem duas páginas e devolve um nome malicioso.',
      steps: [
        {
          text: 'Crie a API de teste. Um servidor de mentira permite ensaiar as falhas sem gastar cota nem incomodar ninguém.',
          code: `import json, threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse

PAGINAS = {"1": {"itens": [{"ip": "203.0.113.9", "dono": "Hospedagem Norte", "nota": 92}], "proxima": "2"},
           "2": {"itens": [{"ip": "198.51.100.23", "dono": "=SOMA(A1:A9)", "nota": 88}], "proxima": None}}
visitas = []

class Falsa(BaseHTTPRequestHandler):
    def do_GET(self):
        visitas.append(self.path)
        pagina = parse_qs(urlparse(self.path).query)["pagina"][0]
        self.send_response(429 if len(visitas) == 1 else 200)
        self.send_header("Retry-After", "1")
        self.end_headers()
        self.wfile.write(json.dumps(PAGINAS[pagina]).encode())
    def log_message(self, *args):
        pass

servidor = HTTPServer(("127.0.0.1", 0), Falsa)
threading.Thread(target=servidor.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{servidor.server_port}/reputacao"`,
        },
        {
          text: 'Escreva a consulta. Ela respeita o `Retry-After`, limita a espera a 60 segundos e desiste na hora quando insistir não adianta.',
          code: `import time
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

LIMITE_BYTES = 1_000_000

def buscar(pagina, token, tentativas=4):
    pedido = Request(f"{BASE}?{urlencode({'pagina': pagina})}", headers={"Authorization": f"Bearer {token}"})
    for n in range(tentativas):
        try:
            with urlopen(pedido, timeout=10) as resposta:
                corpo = resposta.read(LIMITE_BYTES + 1)
        except HTTPError as erro:
            if erro.code != 429 and erro.code < 500:
                raise                      # 401, 403, 404: insistir não resolve
            espera = erro.headers.get("Retry-After", "")
            time.sleep(min(int(espera) if espera.isdigit() else 2 ** n, 60))
            continue
        if len(corpo) > LIMITE_BYTES:
            raise ValueError("resposta grande demais")
        return json.loads(corpo)
    raise RuntimeError(f"página {pagina}: sem resposta após {tentativas} tentativas")`,
        },
        {
          text: 'Percorra as páginas com um teto. Chegar ao teto é erro, porque a lista estaria incompleta.',
          code: `def todas(token, maximo=100):
    itens, pagina = [], "1"
    for _ in range(maximo):
        resposta = buscar(pagina, token)
        itens += resposta["itens"]
        pagina = resposta["proxima"]
        if pagina is None:
            return itens
    raise RuntimeError("páginas demais: lista incompleta")`,
        },
        {
          text: 'Gere o CSV, ordenado pelo número de falhas e com as células neutralizadas. Um endereço sem registro aparece como "sem dados", que é diferente de "limpo".',
          code: `import csv, sys

def celula(valor):
    texto = str(valor)
    return "'" + texto if texto[:1] in "=+-@\\t\\r\\n" and texto else texto

alertas = {"203.0.113.9": 26, "198.51.100.23": 12, "192.0.2.80": 15}
reputacao = {i["ip"]: i for i in todas(token="chave-de-teste")}
saida = csv.writer(sys.stdout, quoting=csv.QUOTE_ALL, lineterminator="\\n")
saida.writerow(["ip", "falhas", "nota", "dono"])
for ip, falhas in sorted(alertas.items(), key=lambda a: -a[1]):
    r = reputacao.get(ip, {"nota": "sem dados", "dono": "sem dados"})
    saida.writerow([celula(v) for v in (ip, falhas, r["nota"], r["dono"])])
print("pedidos feitos:", len(visitas))`,
        },
        { text: 'A última linha do CSV sai como `"198.51.100.23","12","88","\'=SOMA(A1:A9)"`: a fórmula virou texto. O total de pedidos é 3, e não 2, por causa da recusa inicial.' },
      ],
      conclusion: 'Troque o 429 por 401 no servidor falso e rode de novo: o programa deve parar no primeiro pedido. Depois, troque por 503 em todas as respostas e confirme que ele desiste após quatro tentativas, com uma mensagem clara.',
    },
    commonErrors: [
      {
        error: 'Retirar o fuso para "simplificar" a data',
        consequence: 'Eventos simultâneos de dois servidores ficam horas distantes, e a janela não os junta.',
        detection: 'Pegue um evento que passou por duas máquinas e compare as horas que o seu programa mostra.',
      },
      {
        error: 'Pôr na lista de exceções o endereço que gera muitos alertas',
        consequence: 'O detector fica cego justamente para o endereço compartilhado por mais gente, dentro ou fora da empresa.',
        detection: 'Para cada exceção, procure o motivo, o responsável e a data de revisão. Sem os três, retire.',
      },
      {
        error: 'Relatar "nenhum alerta" sem dizer quantas linhas foram lidas',
        consequence: 'Um log vazio, um formato novo e um dia tranquilo produzem a mesma mensagem.',
        detection: 'Rode o programa com um arquivo vazio. A saída precisa ser diferente da de um dia normal.',
      },
    ],
    realWorldCase: {
      title: 'Storm-0558: a regra caseira que achou a invasão',
      year: '2023',
      target: 'Caixas de e-mail do Exchange Online em 22 organizações',
      cveOrRef: 'Relatório do Cyber Safety Review Board (CSRB)',
      impact: 'Invasores leram e-mails de 22 organizações e de mais de 500 pessoas. Só do Departamento de Estado, foram baixadas cerca de 60 mil mensagens.',
      attackVector: 'O grupo tinha uma chave de assinatura da Microsoft e criava as próprias credenciais de acesso, que pareciam legítimas. O Departamento de Estado percebeu porque pagava por um log mais detalhado, que poucas vítimas tinham, e porque escreveu uma regra que comparava o uso das caixas com o padrão normal.',
      lesson: 'Comprar o log foi só metade: alguém precisou transformá-lo em pergunta e investigar um alerta que parecia rotina. Saiba quais logs você tem, por quanto tempo os guarda e quem os lê.',
    },
    browserLab: logAnalyzerLab,
    quickCheck: {
      question: 'Seu detector conta falhas por hora cheia: 02:00 a 02:59, 03:00 a 03:59. O limite é 10. Um ataque fez 16 tentativas entre 02:57 e 03:03, metade em cada hora. O que acontece?',
      options: [
        'O alerta sai com atraso, no fechamento da segunda hora.',
        'O alerta sai duas vezes, uma para cada hora atingida.',
        'O alerta sai com o endereço certo e a contagem dobrada.',
        'O alerta não sai, porque cada hora registra 8 falhas.',
      ],
      correctIndex: 3,
      explanation: 'O corte fixo divide a rajada em dois grupos de 8, abaixo do limite. Não há atraso nem repetição: nenhum dos grupos chega a 10. Uma janela deslizante contaria as 16.',
    },
    extraChecks: [
      {
        question: 'Um endereço teve 40 falhas, uma em cada uma de 40 contas, em três minutos. Qual medida mostra o tipo de ataque?',
        options: [
          'O número de contas diferentes atingidas.',
          'O total de falhas registradas pelo endereço no dia.',
          'O maior número de falhas em uma mesma conta.',
          'O intervalo médio entre uma falha e a seguinte.',
        ],
        correctIndex: 0,
        explanation: 'Quarenta contas únicas com uma falha cada indicam pulverização. O total de 40 seria igual em uma força bruta, o máximo por conta é 1 e parece inofensivo, e o ritmo só sugere que há automação.',
      },
      {
        question: 'A API de reputação respondeu 403 ao seu script. Qual é a reação correta do programa?',
        options: [
          'Esperar dois segundos e repetir, dobrando a espera a cada vez.',
          'Seguir e marcar todos os endereços restantes como limpos.',
          'Parar as consultas e informar que o acesso foi recusado.',
          'Trocar de endereço de saída e repetir o mesmo pedido.',
        ],
        correctIndex: 2,
        explanation: 'O 403 é uma negativa, e não uma falha passageira. Insistir pode bloquear a conta, contornar a recusa viola as regras do serviço, e marcar como limpo inventa um resultado que ninguém verificou.',
      },
      {
        question: 'Depois de uma atualização do servidor, o relatório diário passou a dizer "0 alertas". O que verificar primeiro?',
        options: [
          'Se a atualização corrigiu a falha que os invasores exploravam.',
          'Se o programa ainda reconhece as linhas de login do novo log.',
          'Se o limite de falhas está alto demais para o novo servidor.',
          'Se os endereços dos ataques entraram na lista de exceções.',
        ],
        correctIndex: 1,
        explanation: 'A mudança coincidiu com a atualização, que pode ter alterado o texto do log. Compare o número de eventos reconhecidos antes e depois. As outras hipóteses só fazem sentido se o programa ainda estiver lendo os eventos.',
      },
      {
        question: 'Por que neutralizar uma célula que começa com `=` em um CSV de alertas?',
        options: [
          'Porque o sinal de igual quebra o CSV e desloca as colunas.',
          'Porque o módulo `csv` do Python recusa textos com esse sinal.',
          'Porque a planilha pode executar como fórmula um texto do atacante.',
          'Porque o sinal impede a ordenação correta das linhas do arquivo.',
        ],
        correctIndex: 2,
        explanation: 'O arquivo é um CSV perfeito, e o Python o grava sem reclamar. O risco aparece quando o analista abre a planilha, que interpreta a célula como fórmula.',
      },
    ],
    sources: [
      { title: 'CSRB: revisão da invasão do Exchange Online em 2023 (PDF)', url: 'https://www.cisa.gov/sites/default/files/2025-03/CSRBReviewOfTheSummer2023MEOIntrusion508.pdf' },
      { title: 'MITRE ATT&CK: força bruta', url: 'https://attack.mitre.org/techniques/T1110/' },
      { title: 'MITRE ATT&CK: pulverização de senhas', url: 'https://attack.mitre.org/techniques/T1110/003/' },
      { title: 'OWASP: injeção em CSV', url: 'https://owasp.org/www-community/attacks/CSV_Injection' },
      { title: 'Python: datetime', url: 'https://docs.python.org/3/library/datetime.html' },
    ],
  },
  ...codingLessonsPart2,
];

export const codingModule: CourseModule = {
  id: 'mod-15',
  number: 'B3',
  title: 'Base: Programação para Segurança',
  subtitle: 'Automatize o trabalho repetitivo e leia código com olhar crítico: Python, Bash, PowerShell e Git, com um detector de força bruta e um vazamento para resolver.',
  category: 'fundamentos',
  aiFocus: false,
  icon: 'Code',
  accentColor: 'emerald',
  estimatedHours: 190 / 60,
  tags: ['Python', 'JSON', 'APIs', 'Bash', 'PowerShell', 'Git', 'Código gerado por IA'],
  lessons,
};

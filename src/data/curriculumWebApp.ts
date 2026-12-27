import { CourseModule, Lesson } from '../types/course';
import { webAppLessonsPart2 } from './curriculumWebAppPart2';
import { webAppLessonsPart3 } from './curriculumWebAppPart3';

const lessons: Lesson[] = [
  {
    id: 'l-26-01',
    title: 'Navegador e Proxy: O Mapa Antes do Teste',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que o navegador protege sozinho, o que CORS realmente libera e como montar um mapa de rotas que inclui as que ninguém lembra.',
    objectives: [
      'Prever se uma página consegue enviar um pedido e se consegue ler a resposta',
      'Configurar CORS com uma lista exata de origens e provar que ela funciona',
      'Montar um mapa da aplicação com rotas, dados e quem pode usar cada uma',
    ],
    sections: [
      {
        heading: 'O conserto que parou no site principal',
        body: [
          'Setembro de 2022. A operadora australiana Optus descobre que dados de cerca de 9,5 milhões de clientes foram copiados por uma API.',
          'Segundo a acusação do órgão regulador, uma mudança de código, feita anos antes, enfraqueceu o controle de acesso. Em agosto de 2021, a empresa percebeu o erro e o corrigiu no site principal. A mesma falha continuou em uma API de um **subdomínio** sem uso, aberta à internet.',
          'Ninguém protege a porta que não está no mapa. Esta aula começa por ele.',
        ],
      },
      {
        heading: 'Tudo o que chega pode ter sido escrito à mão',
        body: [
          'Um pedido HTTP é texto: método, caminho, cabeçalhos e corpo. O navegador monta esse texto por você, mas qualquer programa consegue montar outro. O limite de caracteres do formulário, o botão desativado e o campo escondido existem só na tela.',
          'Por isso, a primeira pergunta diante de um valor é: **quem o escreveu?** Se veio do cliente, é uma sugestão. A decisão precisa ser refeita no servidor.',
        ],
        table: {
          headers: ['Parte do pedido', 'Quem controla', 'Erro comum'],
          rows: [
            ['Caminho e parâmetros', 'O cliente', 'Tratar o número do pedido como prova de posse'],
            ['Campos ocultos e corpo JSON', 'O cliente', 'Aceitar o preço enviado pela página'],
            ['`User-Agent` e `Referer`', 'O cliente', 'Liberar acesso só para "o nosso aplicativo"'],
            ['`X-Forwarded-For`', 'O cliente, se o proxy não o reescrever', 'Confiar no endereço para liberar o painel'],
            ['`Origin` e `Sec-Fetch-Site`', 'O navegador; outro programa pode inventar', 'Usá-los como login'],
          ],
        },
      },
      {
        heading: 'Origem e site são coisas diferentes',
        body: [
          'O navegador abre muitos sites ao mesmo tempo, com os cookies de todos. O que impede uma aba de ler a outra é a **política de mesma origem**. Uma origem é a soma de esquema, nome e porta. Mudou qualquer um dos três, mudou a origem.',
          'Já o **site** é mais largo: vale o esquema mais o domínio registrado. `loja.example` e `blog.loja.example` são origens diferentes no mesmo site. Isso importa porque os cookies com `SameSite`, vistos na aula 19.4, usam a medida larga. Um subdomínio esquecido e invadido já está do lado de dentro.',
        ],
        table: {
          headers: ['Comparado com `https://loja.example`', 'Mesma origem?', 'Mesmo site?'],
          rows: [
            ['`https://loja.example/conta`', 'Sim', 'Sim'],
            ['`http://loja.example`', 'Não, muda o esquema', 'Não, muda o esquema'],
            ['`https://loja.example:8443`', 'Não, muda a porta', 'Sim'],
            ['`https://blog.loja.example`', 'Não, muda o nome', 'Sim'],
            ['`https://falsaloja.example`', 'Não', 'Não'],
          ],
        },
      },
      {
        heading: 'Enviar é livre, ler é controlado',
        body: [
          'A política de mesma origem costuma ser mal compreendida. Ela impede uma página de **ler** a resposta de outra origem. Ela não impede, em geral, que o pedido **saia**. Um formulário em `golpe.example` pode ser enviado para `loja.example`.',
          'Daí nascem dois problemas distintos. Se o pedido enviado já causa um efeito, temos CSRF, assunto da aula 19.4. Se a resposta pode ser lida por quem não devia, temos um erro de CORS, assunto desta.',
        ],
      },
      {
        heading: 'CORS abre uma exceção, e só isso',
        body: [
          'Às vezes, a leitura entre origens é necessária: o painel em um nome, a API em outro. O **CORS** é a forma de o servidor dizer ao navegador "esta origem pode ler". Ele **afrouxa** uma proteção. Ligar CORS nunca deixa uma API mais segura.',
          'Pedidos fora do comum, como um `DELETE` ou um corpo em JSON, passam antes por uma consulta com o método `OPTIONS`. Se o servidor não autorizar, o pedido de verdade não sai. Pedidos simples vão direto, e só a leitura é barrada.',
        ],
        diagram: {
          title: 'uma página de outra origem tenta ler o saldo',
          actors: ['Página golpe.example', 'Navegador', 'API da loja'],
          steps: [
            { from: 0, to: 1, label: 'Busque o saldo, com cookies', tone: 'attack' },
            { from: 1, to: 2, label: 'GET /saldo, Origin: golpe' },
            { from: 2, to: 1, label: '200 e o saldo, sem liberar golpe' },
            { from: 1, to: 1, label: 'Confere o cabeçalho de CORS', tone: 'defense' },
            { from: 1, to: 0, label: 'Erro, sem mostrar a resposta', tone: 'defense' },
          ],
          caption: 'A API respondeu. Quem barrou a leitura foi o navegador. Um programa fora dele receberia o saldo, se tivesse o cookie.',
        },
      },
      {
        heading: 'Quatro configurações de CORS que vazam dados',
        body: [
          'O navegador recusa a combinação de `*` com cookies. Para contornar o erro, muita gente copia de volta a origem recebida. Funciona com a página certa e também com todas as erradas.',
        ],
        bullets: [
          '**Refletir a origem**: devolver o que veio em `Origin`, com credenciais liberadas, equivale a não ter política.',
          '**Comparar um pedaço**: `termina com loja.example` aceita `falsaloja.example`. Compare o texto inteiro com uma lista.',
          '**Aceitar `null`**: páginas em quadros isolados enviam essa origem, e um atacante consegue produzi-la.',
          '**Esquecer o `Vary: Origin`**: um cache pode guardar a resposta liberada para uma origem e entregá-la a outra.',
        ],
        callout: {
          type: 'warning',
          title: 'CORS não substitui autorização',
          text: 'Uma API com CORS perfeito continua aberta para `curl`, scripts e aplicativos. A checagem de quem pode ver o dado, tema da aula 19.2, é feita no servidor em todo pedido.',
        },
      },
      {
        heading: 'O proxy mostra a conversa inteira',
        body: [
          'Para ver o que a página realmente envia, coloca-se um **proxy de interceptação** entre o navegador e o servidor. O ZAP é gratuito e aberto. O Burp Suite tem uma edição gratuita e versões pagas. Os dois gravam pedidos, permitem alterá-los e repeti-los.',
          'O proxy lê o HTTPS porque você instala o certificado dele no navegador de teste. Use um perfil separado e remova o certificado no fim: quem tiver a chave dele lê o seu tráfego.',
          'Navegar com o proxy ligado é observar. Já a **varredura ativa** dispara ataques de verdade e pode gravar lixo, enviar e-mails ou derrubar o serviço. Só a use em sistema próprio ou com autorização escrita, como nas aulas do módulo 00.',
        ],
      },
      {
        heading: 'Um mapa que serve para testar',
        body: [
          'Percorra a aplicação como cada tipo de pessoa: visitante, cliente, atendente, administrador. O proxy anota as rotas. Você completa a ficha de cada uma. Uma lista de endereços sem essas colunas não ajuda a decidir nada.',
        ],
        bullets: [
          '**Rota e método**: `POST /pedidos/{id}/cancelar`. O mesmo caminho com outro método é outra porta.',
          '**Quem deveria usar**: escreva a regra em uma frase. Se ninguém souber responder, você achou o primeiro problema.',
          '**O que identifica o objeto**: número, código, nome de arquivo ou endereço que o cliente escolhe.',
          '**Dados e efeito**: o que a resposta entrega e o que o pedido muda.',
          '**Destino interno**: banco, fila, outro serviço, disco. É onde a entrada pode virar comando.',
        ],
      },
      {
        heading: 'Onde moram as rotas que faltam',
        body: [
          'O que aparece na tela é só uma parte. A lista da OWASP para APIs tem um item próprio para isso, o **API9:2023**, sobre inventário malfeito: versões velhas, ambientes de teste e hosts sem dono.',
          'Procure em cinco lugares: a documentação e o arquivo OpenAPI; o JavaScript entregue ao navegador, que cita rotas de telas que você não vê; o tráfego do aplicativo de celular; os logs do balanceador, que mostram o que é usado de verdade; e o código, onde cada rota é declarada. Compare as listas. Rota no código e fora da documentação precisa de dono. Rota sem uso há meses precisa ser desligada.',
          'E toda correção ganha uma pergunta: **onde mais este código ou esta regra existe?** Era o que faltava na história da abertura.',
        ],
      },
    ],
    workedExample: {
      title: 'três regras de CORS diante das mesmas origens',
      intro: 'Vamos subir uma API no próprio computador e trocar só a regra que decide a liberação. Uma função faz o papel do navegador e diz se a página conseguiria ler o saldo.',
      steps: [
        { text: 'Escreva as três regras. A primeira devolve o que recebeu. A segunda compara o final do texto. A terceira exige um valor da lista.', code: `import threading, urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

PERMITIDAS = {"https://loja.example", "https://painel.example"}

def reflete(origem):
    return origem

def pelo_final(origem):
    return origem if origem.endswith("loja.example") else None

def lista_exata(origem):
    return origem if origem in PERMITIDAS else None` },
        { text: 'Monte a API e o papel do navegador. O pedido sempre recebe resposta 200: o que muda é o cabeçalho.', code: `regra = None

class Api(BaseHTTPRequestHandler):
    def do_GET(self):
        origem = self.headers.get("Origin", "")
        self.send_response(200)
        self.send_header("Vary", "Origin")
        if liberada := regra(origem):
            self.send_header("Access-Control-Allow-Origin", liberada)
            self.send_header("Access-Control-Allow-Credentials", "true")
        self.end_headers()
        self.wfile.write(b'{"saldo": 120}')

    def log_message(self, *a):
        pass

servidor = HTTPServer(("127.0.0.1", 0), Api)
threading.Thread(target=servidor.serve_forever, daemon=True).start()

def pagina_consegue_ler(origem):
    """Faz o papel do navegador: a resposta chega, e o cabeçalho decide se a página a vê."""
    pedido = urllib.request.Request(f"http://127.0.0.1:{servidor.server_port}/", headers={"Origin": origem})
    with urllib.request.urlopen(pedido) as r:
        return (r.headers.get("Access-Control-Allow-Origin") == origem
                and r.headers.get("Access-Control-Allow-Credentials") == "true")` },
        { text: 'Teste cinco origens, inclusive `null` e uma com nome parecido.', code: `origens = ["https://loja.example", "https://painel.example", "https://golpe.example",
           "https://falsaloja.example", "null"]
for regra in (reflete, pelo_final, lista_exata):
    print(regra.__name__)
    for o in origens:
        print("  ", "lê     " if pagina_consegue_ler(o) else "não lê ", o)
servidor.shutdown()` },
        { text: 'A regra `reflete` liberou as cinco origens. A `pelo_final` aceitou `falsaloja.example` e ainda barrou o painel verdadeiro. Só a `lista_exata` liberou as duas certas e nenhuma outra.' },
      ],
      conclusion: 'O teste útil tem origens que deveriam falhar. Quem confere apenas se o painel funciona aprova as três regras ou, pior, escolhe a primeira.',
    },
    commonErrors: [
      {
        error: 'Corrigir uma falha só no endereço em que ela foi relatada',
        consequence: 'A mesma regra errada continua em outra versão, outro subdomínio ou no aplicativo.',
        detection: 'Depois de cada correção, procure no código e nos hosts expostos quem usa a mesma função e repita o teste em todos.',
      },
      {
        error: 'Achar que o erro de CORS no console protege a API',
        consequence: 'O dado é entregue a qualquer programa que não seja um navegador.',
        detection: 'Repita o pedido com `curl`, sem login. Se vier dado que deveria ser restrito, falta autorização.',
      },
      {
        error: 'Rodar a varredura ativa na produção sem combinar',
        consequence: 'Pedidos falsos entram no sistema, clientes recebem mensagens, e o teste pode ser tratado como ataque.',
        detection: 'Antes de iniciar, confirme o alvo, a janela e o contato no documento de autorização. Sem os três, não inicie.',
      },
    ],
    realWorldCase: {
      title: 'Optus: a API esquecida no subdomínio',
      year: '2022',
      target: 'Clientes atuais e antigos da operadora Optus, na Austrália',
      cveOrRef: 'Ação da ACMA na Justiça Federal australiana, 2024',
      impact: 'Dados pessoais de cerca de 9,5 milhões de pessoas foram acessados. A empresa reembolsou mais de 20 mil clientes pela troca de documentos de identidade.',
      attackVector: 'Segundo o regulador, um erro de código permitia pular o controle de acesso. Ele foi corrigido no site principal em 2021, mas não na API de um subdomínio parado e exposto. A Optus confirmou o erro de código e disse que o atacante alternou entre dezenas de milhares de endereços IP. Até a revisão desta aula, não encontramos sentença: os detalhes são alegações do processo.',
      lesson: 'Desligue o que não tem uso e procure a mesma falha em todos os lugares onde o código existe. Bloquear por endereço IP não detém quem usa milhares deles.',
    },
    quickCheck: {
      question: 'Uma página em `https://golpe.example` faz um GET com cookies para a API da loja, que não envia cabeçalho de CORS. O que acontece?',
      options: [
        'O navegador nem chega a enviar o pedido, porque a origem é outra.',
        'A API recusa o pedido sozinha, porque percebe a origem diferente.',
        'O pedido pode chegar à API, mas a página não consegue ler a resposta.',
        'A página lê a resposta, porque o GET é considerado um método seguro.',
      ],
      correctIndex: 2,
      explanation: 'Um GET simples sai sem consulta prévia, e o navegador esconde a resposta. A API não recusa nada por conta própria. Método seguro quer dizer que ele não deveria mudar dados, e isso não libera a leitura.',
    },
    extraChecks: [
      {
        question: 'Para o painel ler a API com cookies, um colega propõe devolver no cabeçalho a mesma origem recebida. Qual é a resposta certa?',
        options: [
          'Comparar a origem com uma lista exata e devolver só as conhecidas.',
          'Aceitar, porque o navegador já bloqueia as origens maliciosas.',
          'Trocar por um asterisco, que o navegador aceita junto com cookies.',
          'Aceitar só as origens que terminam com o domínio da empresa.',
        ],
        correctIndex: 0,
        explanation: 'Refletir a origem libera todas. O navegador apenas obedece ao que a API declara, recusa o asterisco com credenciais, e a comparação pelo final aceita domínios parecidos.',
      },
      {
        question: 'O painel interno libera acesso quando `X-Forwarded-For` traz o IP do escritório. Que teste mostra o problema?',
        options: [
          'Abrir o painel de casa e conferir se a página de login aparece.',
          'Verificar se o endereço do escritório mudou desde a instalação.',
          'Conferir se o certificado do painel é válido para aquele endereço.',
          'Enviar esse cabeçalho à mão, de fora, e ver se o painel abre.',
        ],
        correctIndex: 3,
        explanation: 'O cabeçalho pode ser escrito por quem faz o pedido. Se o proxy não o substituir, basta copiá-lo. Os outros testes verificam funcionamento, e não se a regra pode ser enganada.',
      },
      {
        question: 'A rota `/v1/clientes` está no código, fora da documentação e sem uso há oito meses. O que fazer?',
        options: [
          'Acrescentar a rota à documentação e deixá-la como está, por garantia.',
          'Achar o dono, confirmar que ninguém depende dela e desligá-la.',
          'Trocar o nome da rota por um código que não possa ser adivinhado.',
          'Colocar um aviso no topo do código dizendo que ela está obsoleta.',
        ],
        correctIndex: 1,
        explanation: 'Uma rota sem uso só traz risco. Documentar não a protege, o nome estranho continua acessível a quem o descobrir, e o aviso no código não muda o que está no ar.',
      },
      {
        question: 'Que informação do mapa mais ajuda a planejar testes de autorização?',
        options: [
          'O tempo médio de resposta de cada rota durante o horário comercial.',
          'A linguagem usada em cada serviço e a versão da biblioteca principal.',
          'Quem deveria usar cada rota e o que identifica o objeto no pedido.',
          'A quantidade de telas que chamam cada rota na versão atual do site.',
        ],
        correctIndex: 2,
        explanation: 'O teste compara a regra esperada com o que acontece ao trocar a pessoa ou o objeto. Desempenho, linguagem e número de telas servem a outras decisões.',
      },
    ],
    sources: [
      { title: 'MDN: política de mesma origem', url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy' },
      { title: 'MDN: CORS', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS' },
      { title: 'ZAP: primeiros passos', url: 'https://www.zaproxy.org/getting-started/' },
      { title: 'OWASP API Security Top 10 2023', url: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' },
      { title: 'iTnews: a acusação da ACMA contra a Optus', url: 'https://www.itnews.com.au/news/optus-breach-allegedly-enabled-by-access-control-coding-error-608985' },
    ],
  },
  {
    id: 'l-26-02',
    title: 'Controle de Acesso: De Quem É Este Objeto?',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Checar função, objeto e campo em toda rota, impedir que o servidor busque endereços em nome do atacante e provar tudo com uma matriz de testes.',
    objectives: [
      'Separar autorização por função, por objeto e por campo e achar a que falta',
      'Projetar uma busca de endereço externo que resista a SSRF',
      'Escrever uma matriz que testa cada papel contra cada ação',
    ],
    sections: [
      {
        heading: 'Some um ao número do documento',
        body: [
          'Maio de 2019. Um jornalista avisa a seguradora americana First American: quem recebe o link de um documento pode trocar o número no endereço e abrir o de outra pessoa. Sem login. Segundo ele, 885 milhões de documentos estavam expostos, alguns com contas bancárias e números de seguridade social.',
          'A empresa já sabia. Um teste interno, em dezembro de 2018, tinha descrito a mesma falha e pedido correção rápida.',
          'Trocar um número não exige talento. Impedir que isso funcione exige método.',
        ],
      },
      {
        heading: 'A falha número um, e o que ela inclui agora',
        body: [
          'O controle de acesso quebrado continua em primeiro lugar no **OWASP Top 10:2025**, a edição vigente. Em média, 3,73% das aplicações testadas tinham alguma das fraquezas do grupo. A novidade é que o **SSRF**, antes uma categoria própria, passou a fazer parte dele. Faz sentido: nos dois casos, alguém alcança o que não devia.',
          'A aula 03.1 apresentou o BOLA, em que a API confere o login e esquece de conferir a posse. Aqui vamos além: três níveis de checagem, o lugar certo para cada um e a prova de que funcionam.',
        ],
      },
      {
        heading: 'Três níveis, três perguntas',
        body: [
          'Uma rota pode acertar um nível e errar outro. A lista da OWASP para APIs, na edição de 2023, dá um nome a cada caso.',
        ],
        table: {
          headers: ['Nível', 'Pergunta', 'Falha típica', 'Nome na lista de APIs'],
          rows: [
            ['Função', 'Este papel pode executar esta ação?', 'Cliente chama a rota do administrador', 'API5, BFLA'],
            ['Objeto', 'Este objeto pertence a quem pede?', 'Cliente abre o pedido do vizinho', 'API1, BOLA'],
            ['Campo', 'Esta pessoa pode ler ou mudar este campo?', 'Cliente envia `papel: admin` no perfil', 'API3, BOPLA'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Leia a rota ao lado',
          text: 'Quando a leitura está protegida, teste a alteração, o cancelamento, a exportação e o anexo. É comum corrigir a rota do relatório e esquecer as irmãs.',
        },
      },
      {
        heading: 'Ponha a regra no caminho, e não na lembrança',
        body: [
          'Se cada rota precisa lembrar de chamar a checagem, uma hora alguém esquece. O desenho mais seguro torna o esquecimento impossível: só existe **um caminho** para carregar o objeto, e ele já recebe quem está pedindo.',
          'Uma forma comum é incluir a pessoa ou a empresa cliente na própria consulta ao banco. O objeto alheio simplesmente não é encontrado. Em sistemas com vários clientes, alguns bancos aplicam esse filtro por linha, como segunda barreira.',
          'A identidade usada na decisão vem da **sessão**. Se o pedido traz `cliente=1` no corpo ou no endereço, esse valor é escolha de quem pede, e não prova.',
        ],
        diagram: {
          title: 'a mesma troca de número, com a regra no lugar certo',
          actors: ['Ana', 'API', 'Regra de acesso', 'Banco'],
          steps: [
            { from: 0, to: 1, label: 'GET /notas/901 (é do Bruno)', tone: 'attack' },
            { from: 1, to: 2, label: 'Ana quer ler a nota 901' },
            { from: 2, to: 3, label: 'Busca a nota e o dono' },
            { from: 3, to: 2, label: 'Dono: Bruno' },
            { from: 2, to: 1, label: 'Negado e registrado', tone: 'defense' },
            { from: 1, to: 0, label: '404, como se não existisse', tone: 'defense' },
          ],
          caption: 'Responder 404 para "não existe" e para "não é seu" evita confirmar quais números são válidos.',
        },
      },
      {
        heading: 'Código difícil de adivinhar ajuda, mas não autoriza',
        body: [
          'Trocar números em sequência por identificadores aleatórios dificulta varrer tudo. É uma boa segunda camada. Só que identificadores vazam: ficam no histórico, em prints, em logs, em respostas de outras rotas. Quem tem o código ainda precisa ter o direito.',
          'Existe uma exceção legítima: o link que **é** a permissão, como o de compartilhar um arquivo. Trate-o como uma senha. Ele deve ser longo e sorteado, valer para um único objeto, vencer, poder ser cancelado e ficar fora dos buscadores. O link da abertura não vencia e servia de ponto de partida para todos os outros documentos.',
        ],
      },
      {
        heading: 'O campo que ninguém esperava receber',
        body: [
          'Muitas bibliotecas copiam o JSON recebido direto para o objeto do banco. Se a tela envia nome e telefone, mas o objeto também tem `papel` e `saldo`, basta acrescentar esses campos ao pedido. O nome disso é **atribuição em massa**.',
          'Na saída, o erro é o espelho: a rota devolve o registro completo, e a tela mostra só três campos. Os outros estão na resposta, para quem abrir as ferramentas do navegador.',
          'A defesa é declarar, por papel, a lista de campos que entram e a que sai. Campo desconhecido deve gerar erro ou ser descartado de propósito. No teste, envie um campo a mais e leia o objeto de volta.',
        ],
      },
      {
        heading: 'SSRF: quando a API empresta a própria posição',
        body: [
          'Uma função que recebe um endereço e vai buscá-lo, como prévia de link, foto por URL ou aviso para outro sistema, faz o pedido **de dentro** da rede. O atacante não alcança o serviço interno. A sua API alcança. Na aula 03.1, isso levou a credenciais de nuvem.',
          'Comece pela pergunta de negócio: a função precisa mesmo aceitar **qualquer** endereço?',
        ],
        table: {
          headers: ['Necessidade', 'Desenho', 'O que ainda pode dar errado'],
          rows: [
            ['Parceiros conhecidos', 'Lista fechada de esquema, nome e porta', 'O parceiro redirecionar para dentro'],
            ['Um código do parceiro basta', 'Receber só o código e montar o endereço', 'O código conter `../` ou `@`'],
            ['Endereços livres, como webhooks', 'Serviço separado, sem rota para a rede interna', 'Nome que muda de IP entre a checagem e o uso'],
          ],
        },
      },
      {
        heading: 'Por que filtrar endereços é tão traiçoeiro',
        body: [
          'O mesmo destino pode ser escrito de muitas formas. Uma lista de proibidos com `127.0.0.1` e `localhost` esquece as outras. Uma comparação com o começo do texto aceita `http://parceiro.example@10.0.0.5/`, em que o parceiro é apenas o nome de usuário.',
          'Três regras evitam a maior parte dos desvios. Separe o endereço em partes com a biblioteca da linguagem e compare **partes**, nunca pedaços de texto. Não siga redirecionamentos ou repita toda a checagem a cada salto. E limite na rede: o serviço que busca endereços não deveria ter caminho até o banco nem até os metadados da nuvem.',
          'Esconder a resposta não resolve. O pedido interno já aconteceu, e o tempo de resposta conta se a porta existe.',
        ],
      },
      {
        heading: 'Prove com uma matriz',
        body: [
          'Autorização tem poucas regras e muitas combinações. Escreva os papéis nas linhas e as ações nas colunas e marque o que é permitido. Todo o resto deve falhar. Depois, transforme a tabela em um teste que roda a cada mudança de código.',
          'Inclua sempre quatro personagens: a pessoa dona, outra pessoa **com o mesmo papel**, alguém de outra empresa ou filial e quem não fez login. A segunda é a mais esquecida, e é ela que encontra o BOLA.',
        ],
      },
    ],
    workedExample: {
      title: 'quinze casos contra duas versões da regra',
      intro: 'Uma nota fiscal da filial sul pode ser lida e editada pela dona e lida por atendentes da mesma filial. Vamos testar uma regra com cara de pronta e a versão corrigida.',
      steps: [
        { text: 'Defina os cinco personagens, a nota e as ações.', code: `PESSOAS = {
    "dona":      {"id": 1, "papel": "cliente",   "loja": "sul"},
    "estranha":  {"id": 2, "papel": "cliente",   "loja": "sul"},
    "atendente": {"id": 3, "papel": "atendente", "loja": "sul"},
    "at. norte": {"id": 4, "papel": "atendente", "loja": "norte"},
    "sem login": None,
}
NOTA = {"id": 900, "dono": 1, "loja": "sul"}
ACOES = ["ler", "editar", "apagar"]` },
        { text: 'Escreva o que é permitido, a partir da regra de negócio, **antes** de olhar o código. São só três combinações.', code: `ESPERADO = {
    ("dona", "ler"), ("dona", "editar"),
    ("atendente", "ler"),
}` },
        { text: 'Compare as duas versões. A primeira confia que a tela esconde o botão. A segunda nega tudo o que não foi citado.', code: `def rota_original(pessoa, acao, nota):
    if pessoa is None:
        return False
    if acao == "ler":
        return pessoa["id"] == nota["dono"] or pessoa["papel"] == "atendente"
    return True  # "o botão de editar só aparece para a dona"

def pode(pessoa, acao, nota):
    if pessoa is None or pessoa["loja"] != nota["loja"]:
        return False
    if pessoa["id"] == nota["dono"]:
        return acao in ("ler", "editar")
    if pessoa["papel"] == "atendente":
        return acao == "ler"
    return False` },
        { text: 'Cruze os personagens com as ações e mostre só as diferenças.', code: `def testar(regra):
    erros = 0
    for nome, pessoa in PESSOAS.items():
        for acao in ACOES:
            obtido, certo = regra(pessoa, acao, NOTA), (nome, acao) in ESPERADO
            if obtido != certo:
                erros += 1
                print(f"  {nome} / {acao}: {'passou, e não devia' if obtido else 'foi barrada, e não devia'}")
    print(f"{regra.__name__}: {len(PESSOAS) * len(ACOES)} casos, {erros} erros")

testar(rota_original)
testar(pode)` },
        { text: 'A versão original errou 8 dos 15 casos. Repare que a leitura entre clientes estava certa. Um teste que só tentasse "ler a nota alheia" teria aprovado a rota.' },
      ],
      conclusion: 'A tabela de permissões vale mais do que o código dela: é o documento que a área de negócio consegue conferir. O teste garante que os dois continuem iguais.',
    },
    commonErrors: [
      {
        error: 'Esconder o botão e considerar a função protegida',
        consequence: 'Qualquer pessoa logada chama a rota direto e executa a ação.',
        detection: 'Capture o pedido como administrador, troque a sessão pela de um cliente e repita. O esperado é 403 ou 404, sem efeito no banco.',
      },
      {
        error: 'Pegar o identificador do cliente no corpo do pedido',
        consequence: 'A checagem compara o que o atacante escreveu com o que o atacante escreveu.',
        detection: 'Procure no código decisões que usam `cliente_id` vindo de parâmetro. O valor deve sair da sessão.',
      },
      {
        error: 'Validar a URL e depois seguir o redirecionamento',
        consequence: 'O endereço aprovado responde "vá para lá", e o servidor vai até a rede interna.',
        detection: 'Aponte a função para um servidor seu, que redirecione para outra porta sua. Se o segundo pedido chegar, a regra foi pulada.',
      },
    ],
    realWorldCase: {
      title: 'First American: o alerta que ficou na fila',
      year: '2019',
      target: 'Pessoas em transações imobiliárias atendidas pela First American, nos Estados Unidos',
      cveOrRef: 'Termo de ajuste do regulador financeiro de Nova York, 2023',
      impact: 'Segundo o jornalista que relatou o caso, 885 milhões de documentos ficaram acessíveis. A empresa fechou um acordo de 1 milhão de dólares com o regulador.',
      attackVector: 'Os links de documentos funcionavam sem login e sem prazo. O número do documento era sequencial, e trocá-lo abria arquivos de outras transações. O sistema havia sido classificado, por engano, como livre de dados pessoais.',
      lesson: 'A falha de acesso custou pouco para achar e já constava em um relatório. Classifique o sistema pelo que ele alcança, e não pelo que as pessoas foram orientadas a colocar nele.',
    },
    quickCheck: {
      question: 'A rota `GET /exames/{id}` confere o login e o papel "paciente". Uma paciente logada troca o número e vê o exame de outra. O que faltou?',
      options: [
        'Um identificador aleatório, para que o número não seja adivinhado.',
        'A checagem de objeto, que liga o exame à pessoa que está logada.',
        'A checagem de função, que separa pacientes de administradores.',
        'Um limite de pedidos, para impedir a troca rápida dos números.',
      ],
      correctIndex: 1,
      explanation: 'Login e papel estavam certos. Ninguém perguntou de quem era o exame. O código aleatório e o limite dificultam a varredura, mas quem tiver um código válido continua entrando.',
    },
    extraChecks: [
      {
        question: 'O perfil aceita `PATCH` com nome e telefone. Qual teste procura atribuição em massa?',
        options: [
          'Enviar um nome com duas mil letras e observar o código de resposta.',
          'Enviar o mesmo pedido cem vezes e observar se há algum limite.',
          'Enviar o telefone com letras e observar a mensagem de validação.',
          'Enviar também um campo `papel` e ler o perfil de volta depois.',
        ],
        correctIndex: 3,
        explanation: 'O que se quer saber é se um campo fora da tela é aceito e gravado. Os demais testes verificam validação de formato e limite de uso.',
      },
      {
        question: 'Uma loja importa fotos de um único fornecedor, a partir de um endereço digitado. Qual desenho é o mais seguro?',
        options: [
          'Receber só o código da foto e montar o endereço no servidor.',
          'Recusar endereços que contenham os textos localhost ou 127.0.0.1.',
          'Aceitar qualquer endereço e não mostrar a resposta para a pessoa.',
          'Aceitar endereços que comecem com o nome do fornecedor contratado.',
        ],
        correctIndex: 0,
        explanation: 'Com um código validado, o destino deixa de ser escolha do cliente. Listas de proibidos têm lacunas, esconder a resposta não impede o pedido, e o começo do texto pode ser só um nome de usuário.',
      },
      {
        question: 'Qual personagem não pode faltar na matriz de testes de uma API com muitos clientes comuns?',
        options: [
          'Um administrador com todas as permissões ligadas ao mesmo tempo.',
          'Um cliente que esqueceu a senha e pediu a troca duas vezes seguidas.',
          'Um segundo cliente, com o mesmo papel, que não é dono do objeto.',
          'Um cliente novo, cadastrado no dia, que ainda não tem nenhum objeto.',
        ],
        correctIndex: 2,
        explanation: 'Papéis iguais e donos diferentes isolam a checagem de objeto. O administrador passaria de qualquer forma, e os outros dois testam situações que não envolvem o objeto alheio.',
      },
      {
        question: 'Por que responder 404, e não 403, quando o documento existe mas pertence a outra pessoa?',
        options: [
          'Porque o 403 faz o navegador guardar a resposta e exibi-la depois.',
          'Porque o 404 impede que o mesmo cliente tente outros números depois.',
          'Porque o 403 só pode ser usado quando a pessoa não fez nenhum login.',
          'Porque o 404 não confirma ao curioso que aquele número é válido.',
        ],
        correctIndex: 3,
        explanation: 'Respostas iguais para "não existe" e "não é seu" escondem quais números são reais. O 404 não limita tentativas, e quem não fez login deve receber 401.',
      },
    ],
    sources: [
      { title: 'OWASP Top 10:2025, A01', url: 'https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/' },
      { title: 'OWASP API1:2023, BOLA', url: 'https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/' },
      { title: 'OWASP API3:2023, autorização por campo', url: 'https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/' },
      { title: 'OWASP: prevenção de SSRF', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html' },
      { title: 'NYDFS: acordo com a First American (PDF)', url: 'https://www.dfs.ny.gov/system/files/documents/2024/10/ea20231127_co_first_american.pdf' },
    ],
  },
  {
    id: 'l-26-03',
    title: 'Injeção: Quando o Dado Vira Instrução',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'SQL, comandos, modelos de texto e filtros NoSQL falham do mesmo jeito. A correção também é a mesma: a estrutura fica no código, e o dado viaja separado.',
    objectives: [
      'Reconhecer o ponto em que um texto passa a ser interpretado de novo',
      'Escolher a correção para valores, nomes de coluna, comandos e modelos',
      'Testar uma correção com ataques e também com dados legítimos difíceis',
    ],
    sections: [
      {
        heading: 'O texto escapado que escapou',
        body: [
          'Janeiro de 2025. A Rapid7 estuda um ataque real contra um produto de acesso remoto da BeyondTrust e percebe algo estranho. O programa **limpava** o texto recebido com as funções oficiais do PostgreSQL. Mesmo assim, a injeção funcionava.',
          'O truque era um caractere quebrado, com bytes que não formam uma letra válida. A função de limpeza e o programa que lia o comando discordavam sobre onde a letra terminava. No espaço entre as duas leituras cabia um ataque.',
          'Limpar é frágil. Vamos ver o que funciona melhor.',
        ],
      },
      {
        heading: 'Uma falha, muitos intérpretes',
        body: [
          'Injeção acontece quando um programa monta uma frase com dados de fora e a entrega a alguém que **interpreta** frases: o banco, o shell, o motor de páginas. O dado passa a fazer parte da gramática.',
          'No OWASP Top 10:2025, a injeção está em quinto lugar, com o maior número de CVEs entre as categorias. O XSS, em que o intérprete é o navegador da vítima, também entra ali e fica para a aula 19.4.',
        ],
        table: {
          headers: ['Intérprete', 'Sinal no código', 'Correção principal'],
          rows: [
            ['Banco SQL', 'Texto da consulta montado com `+` ou `f"..."`', 'Parâmetros para valores, lista fechada para nomes'],
            ['Shell', '`shell=True`, `system()`, crases', 'Lista de argumentos ou biblioteca, sem shell'],
            ['Motor de modelos', 'Modelo escrito ou alterado pelo usuário', 'Modelo no código; o usuário só envia valores'],
            ['Banco NoSQL', 'Objeto JSON do pedido usado como filtro', 'Conferir o tipo de cada campo antes de usar'],
            ['ORM', 'Consulta crua ou nome de filtro vindo do pedido', 'Filtros declarados um a um'],
          ],
        },
      },
      {
        heading: 'Por que o parâmetro resolve',
        body: [
          'Em uma consulta com parâmetros, o programa envia duas coisas. A primeira é a consulta com marcadores no lugar dos valores. O banco analisa essa estrutura. Depois chegam os valores, que já não podem mudá-la. Um apóstrofo é só um apóstrofo, e o cliente Sant\'Anna consegue se cadastrar.',
          'A diferença para a limpeza é de natureza. Limpar tenta prever tudo o que o intérprete entende. Separar tira a pergunta da mesa.',
        ],
        diagram: {
          title: 'estrutura e dado em caminhos separados',
          actors: ['Cliente', 'API', 'Banco'],
          steps: [
            { from: 0, to: 1, label: 'nome = x\' OR 1=1 --', tone: 'attack' },
            { from: 1, to: 2, label: 'Estrutura: nome = ?', tone: 'defense' },
            { from: 2, to: 2, label: 'Analisa e fixa o plano', tone: 'defense' },
            { from: 1, to: 2, label: 'Valor: o texto inteiro' },
            { from: 2, to: 1, label: 'Ninguém tem esse nome' },
            { from: 1, to: 0, label: 'Lista vazia' },
          ],
          caption: 'O ataque chegou ao banco e foi comparado como um nome. Nenhuma lista de palavras proibidas foi necessária.',
        },
      },
      {
        heading: 'O que o parâmetro não cobre',
        body: [
          'Marcadores aceitam **valores**. Nome de tabela, nome de coluna e sentido da ordenação fazem parte da estrutura. É por isso que telas com "ordenar por" e relatórios configuráveis continuam vulneráveis em sistemas que usam parâmetros em todo o resto.',
          'Para essas partes, o pedido escolhe entre opções que **já estão no código**. O valor recebido serve de chave para achar a opção e nunca entra na consulta.',
          'Procure também a injeção de segunda ordem: o texto entra com segurança no banco e, meses depois, um relatório o lê e o cola em outra consulta. O dado que veio do seu próprio banco continua sendo de quem o digitou.',
        ],
        callout: {
          type: 'warning',
          title: 'Usar ORM não encerra o assunto',
          text: 'Quase todo ORM tem uma saída para SQL cru, e muitos aceitam filtros com nome dinâmico. Procure por `raw`, `text`, `extra` e por filtros montados a partir do JSON recebido.',
        },
      },
      {
        heading: 'Comandos do sistema',
        body: [
          'A aula B3.1 mostrou a diferença entre passar uma lista de argumentos e uma linha de texto. Em aplicações web, há um segundo degrau: mesmo sem shell, um valor que começa com hífen pode virar uma **opção** do programa chamado. Se a pessoa informa `--output=...` como nome de arquivo, o programa obedece.',
          'Prefira uma biblioteca que faça a tarefa. Se for preciso chamar um programa, use a lista de argumentos, valide o formato do valor e coloque `--` antes dele, quando o programa aceitar esse separador.',
        ],
      },
      {
        heading: 'Modelos de texto também executam',
        body: [
          'Motores de modelos trocam marcadores por valores. Alguns permitem acessar propriedades, chamar funções e fazer contas. Se o usuário fornece um **valor**, tudo bem. Se ele fornece ou altera o **modelo**, escreve código para o servidor. O nome é SSTI, injeção de modelo no lado do servidor.',
          'O caso clássico é o e-mail de marketing que o cliente personaliza. O teste inofensivo é escrever uma conta no formato do motor e ver se volta o resultado em vez do texto. Se a personalização é um requisito, use um formato que só troca nomes conhecidos e não tem lógica.',
        ],
      },
      {
        heading: 'NoSQL: o tipo inesperado',
        body: [
          'Bancos de documentos recebem objetos como filtro. Se a API repassa o JSON do pedido, a pessoa pode mandar um **objeto** no lugar da senha, com um operador como "diferente de vazio". A comparação passa a ser verdadeira para qualquer conta.',
          'Não há aspas nem palavra suspeita para filtrar. A correção é validar o tipo: texto é texto, número é número, e o que fugir do formato declarado recebe erro 400. Um esquema de validação na entrada da rota resolve de uma vez para todos os campos.',
        ],
      },
      {
        heading: 'Camadas para o dia em que uma falhar',
        body: [
          'A separação é a correção. As outras medidas reduzem o estrago e ajudam a perceber o ataque.',
        ],
        bullets: [
          '**Menor privilégio no banco**: a conta da vitrine lê produtos. Ela não precisa ler clientes nem alterar tabelas.',
          '**Erro sem detalhes para fora**: a mensagem do banco ensina o atacante. Registre-a no servidor e devolva um código.',
          '**Validação de entrada**: um CEP tem oito dígitos. Isso reduz a superfície e não substitui o parâmetro, porque nomes e comentários aceitam quase tudo.',
          '**Firewall de aplicação**: ganha tempo em uma emergência. Quem ataca treina para passar por ele.',
        ],
      },
      {
        heading: 'Como testar sem se enganar',
        body: [
          'Um bom conjunto tem três grupos. **Ataques**, inclusive os que não mostram dados na tela: uma condição verdadeira e outra falsa que mudam a ordem ou o tamanho da resposta já provam a injeção. **Dados legítimos difíceis**, como apóstrofo, porcentagem, acento e texto vazio. E **funções vizinhas**, para garantir que a busca e a ordenação continuam certas.',
          'O segundo grupo pega a correção preguiçosa. Quem apaga aspas do texto barra alguns ataques e também estraga o nome dos clientes.',
        ],
      },
    ],
    workedExample: {
      title: 'um recibo que conta segredos e um PIN que aceita objetos',
      intro: 'Dois exemplos de injeção sem SQL, com dados fictícios e tudo no próprio computador. No primeiro, a loja deixa o vendedor escrever o texto do recibo.',
      steps: [
        { text: 'O método `format` do Python parece inofensivo. Ele aceita caminhos dentro do marcador, e um caminho chega às variáveis do programa.', code: `from string import Template

CHAVE_DO_PAGAMENTO = "FICTICIA-4410"

class Cliente:
    def __init__(self, nome):
        self.nome = nome

def recibo_perigoso(modelo, cliente):
    return modelo.format(cliente=cliente)

ana = Cliente("Ana")
print(recibo_perigoso("Obrigado, {cliente.nome}!", ana))
print(recibo_perigoso("{cliente.__init__.__globals__[CHAVE_DO_PAGAMENTO]}", ana))` },
        { text: 'Troque por `Template`, que só conhece os nomes que você entrega. O mesmo ataque vira texto comum.', code: `def recibo_seguro(modelo, cliente):
    return Template(modelo).substitute(nome=cliente.nome)

print(recibo_seguro("Obrigado, $nome!", ana))
print(recibo_seguro("{cliente.__init__.__globals__[CHAVE_DO_PAGAMENTO]}", ana))` },
        { text: 'Agora, um filtro no estilo NoSQL. A função `combina` entende o operador `$ne`, "diferente de". A versão segura exige que os dois campos sejam texto.', code: `CONTAS = [{"usuario": "ana", "pin": "8315"}, {"usuario": "bruno", "pin": "0427"}]

def combina(valor, condicao):
    if isinstance(condicao, dict) and "$ne" in condicao:
        return valor != condicao["$ne"]
    return valor == condicao

def procurar(filtro):
    return [c["usuario"] for c in CONTAS if all(combina(c[k], v) for k, v in filtro.items())]

def entrar_perigoso(corpo):
    return procurar({"usuario": corpo["usuario"], "pin": corpo["pin"]})

def entrar_seguro(corpo):
    if not all(isinstance(corpo.get(k), str) for k in ("usuario", "pin")):
        return "400: tipo inválido"
    return procurar({"usuario": corpo["usuario"], "pin": corpo["pin"]})` },
        { text: 'Compare um PIN errado com um operador no lugar do PIN.', code: `errado = {"usuario": "ana", "pin": "0000"}
operador = {"usuario": "ana", "pin": {"$ne": ""}}
for entrar in (entrar_perigoso, entrar_seguro):
    print(entrar.__name__, "|", entrar(errado), "|", entrar(operador))` },
        { text: 'As duas versões recusaram o PIN errado. A perigosa, porém, encontrou a conta de Ana quando recebeu o operador. A segura respondeu erro 400 antes de consultar qualquer coisa.' },
      ],
      conclusion: 'Nenhum dos ataques tinha aspas. Quem procura injeção só com apóstrofos perde estes dois. Pergunte sempre quem interpreta o texto e o que essa linguagem permite.',
    },
    commonErrors: [
      {
        error: 'Apagar aspas e palavras como SELECT',
        consequence: 'Ataques sem aspas continuam passando, e clientes com apóstrofo no nome não conseguem se cadastrar.',
        detection: 'Teste a busca por `Sant\'Anna` e uma ordenação com uma expressão no lugar do nome da coluna.',
      },
      {
        error: 'Usar parâmetros no filtro e colar o nome da coluna',
        consequence: 'O campo de ordenação aceita expressões, que respondem perguntas sobre o banco pela ordem das linhas.',
        detection: 'Envie duas expressões, uma verdadeira e outra falsa. Se a ordem mudar, o banco está executando o que você escreveu.',
      },
      {
        error: 'Considerar a falha corrigida porque a tela não mostra mais o erro',
        consequence: 'A injeção continua, agora às cegas, com o atacante medindo tempo e tamanho das respostas.',
        detection: 'Leia a consulta no código. Se o valor recebido ainda faz parte do texto dela, nada foi corrigido.',
      },
    ],
    lab: {
      id: '19A',
      title: 'A loja que confiava demais',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/aplicacoes/loja-aurora',
      safety: 'a loja, o parceiro e o serviço interno são fictícios e rodam em um container sem rede. Use estas técnicas só aqui ou em sistemas com autorização por escrito.',
      goal: 'A API da Loja Aurora funciona e tem falhas de acesso, injeção e SSRF em um único arquivo. Você vai corrigir `app/loja.py` até que 12 grupos de ataque falhem e as 10 funções legítimas continuem de pé.',
      steps: [
        {
          text: 'Baixe o repositório, guarde uma cópia do código original e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/aplicacoes/loja-aurora
cp app/loja.py loja.original.py
docker compose up --build -d --wait`,
        },
        { text: 'Leia no `README.md` quem pode fazer o quê e quais são as regras do negócio. Monte a matriz da aula 19.2 no papel, antes de abrir o código.' },
        {
          text: 'Veja o ponto de partida: 9 de 22. Depois, reproduza uma falha à mão.',
          code: `docker exec sentinela-loja python3 /lab/verificar.py
docker exec sentinela-loja pedir ana GET /api/pedidos/202`,
        },
        { text: 'Corrija o acesso aos pedidos. Trate leitura e cancelamento, e lembre que o atendente tem uma permissão e não a outra.' },
        { text: 'Corrija a busca e a ordenação. Confira que "Copo d\'água" é encontrado: na versão inicial, ele causa um erro.' },
        { text: 'Corrija a importação de foto. Use as três regras de SSRF da aula 19.2 e rode o verificador depois de cada uma, para ver o que ainda passa.' },
        { text: 'Trate as mensagens de erro e chegue a 22 de 22. Compare o resultado com a sua cópia e explique cada linha alterada.', code: 'diff loja.original.py app/loja.py' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o arquivo corrigido, a saída com 22 de 22 e um parágrafo para cada falha: causa, correção e o teste que a comprova.',
    },
    realWorldCase: {
      title: 'PostgreSQL e BeyondTrust: a limpeza que não limpava',
      year: '2024–2025',
      target: 'Produtos de acesso remoto da BeyondTrust e programas que montavam comandos para o `psql`',
      cveOrRef: 'CVE-2024-12356 e CVE-2025-1094',
      impact: 'A falha no produto permitia executar comandos sem login e foi explorada em ataques reais. A do PostgreSQL recebeu nota 8,1 e foi corrigida em fevereiro de 2025.',
      attackVector: 'O texto recebido passava pelas funções de escape do PostgreSQL e era entregue ao terminal `psql`. Com bytes inválidos em UTF-8, o escape falhava, e o `psql` ainda aceita um comando que abre o shell. Nos testes da Rapid7, explorar a primeira falha sempre exigiu a segunda.',
      lesson: 'Escapar depende de dois programas lerem o texto do mesmo jeito. Envie dados por um canal que não os interprete e evite montar comandos para ferramentas de terminal.',
    },
    quickCheck: {
      question: 'Uma listagem usa parâmetro no filtro e cola no SQL o campo `ordenar`, vindo da URL. Qual é a correção?',
      options: [
        'Usar o valor recebido para escolher uma opção de ordenação já escrita no código.',
        'Passar também o nome da coluna como parâmetro, com o mesmo marcador do filtro.',
        'Remover aspas, espaços e ponto e vírgula do campo antes de montar a consulta.',
        'Limitar o campo a trinta letras, para que não caiba uma expressão completa ali.',
      ],
      correctIndex: 0,
      explanation: 'Nome de coluna é estrutura, e o marcador só aceita valores: o banco ordenaria por um texto fixo. Remover sinais e limitar o tamanho deixa passar expressões curtas.',
    },
    extraChecks: [
      {
        question: 'Um login recebe JSON e repassa os campos ao filtro de um banco de documentos. Qual pedido testa o risco específico?',
        options: [
          'Uma senha com apóstrofo seguido de dois hifens no fim do texto.',
          'Uma senha correta com o nome de usuário em letras maiúsculas.',
          'Uma senha com um objeto contendo um operador de comparação.',
          'Uma senha vazia, com o campo de usuário também em branco.',
        ],
        correctIndex: 2,
        explanation: 'O risco está em o filtro aceitar um objeto onde se esperava texto. Apóstrofo e hifens pertencem ao SQL, e os outros testes verificam regras comuns de login.',
      },
      {
        question: 'Depois da correção, a busca por `Sant\'Anna` devolve erro 400. O que isso sugere?',
        options: [
          'A correção está certa, porque apóstrofos não devem ser aceitos em buscas.',
          'A equipe pode ter bloqueado caracteres em vez de separar dado e consulta.',
          'O banco não aceita acentos nem apóstrofos quando recebe parâmetros.',
          'O cliente deve ser orientado a digitar o nome sem sinais especiais.',
        ],
        correctIndex: 1,
        explanation: 'Com parâmetros, o apóstrofo é um caractere comum. Recusá-lo indica uma lista de proibidos, que atrapalha pessoas reais e costuma ter lacunas. O banco lida bem com esses sinais.',
      },
      {
        question: 'Um sistema deixa o cliente editar o modelo do e-mail, em um motor que faz contas e chama funções. Qual é a melhor decisão?',
        options: [
          'Bloquear no texto as palavras que dão acesso a arquivos e a comandos.',
          'Manter o motor e avisar nos termos de uso que o abuso é proibido.',
          'Manter o motor e revisar à mão os modelos enviados a cada semana.',
          'Trocar por um formato sem lógica, que só substitui nomes conhecidos.',
        ],
        correctIndex: 3,
        explanation: 'Sem lógica no formato, não há código para executar. Listas de palavras são contornadas, um aviso não impede nada, e a revisão semanal chega depois do ataque.',
      },
      {
        question: 'A resposta da busca tem 40 linhas com uma condição verdadeira no campo e nenhuma com uma falsa. Não aparece erro. O que concluir?',
        options: [
          'Há injeção: o banco avaliou a condição, mesmo sem exibir dados.',
          'Não há injeção, porque nenhuma mensagem do banco foi mostrada.',
          'É preciso achar um dado sigiloso antes de afirmar que há falha.',
          'É um problema de desempenho, causado pelo tamanho da resposta.',
        ],
        correctIndex: 0,
        explanation: 'A diferença entre as respostas mostra que a condição foi executada. Isso basta para relatar e corrigir. Extrair dados reais só aumentaria o dano de um teste.',
      },
    ],
    sources: [
      { title: 'OWASP Top 10:2025, A05', url: 'https://owasp.org/Top10/2025/A05_2025-Injection/' },
      { title: 'OWASP: prevenção de injeção de SQL', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html' },
      { title: 'PortSwigger: injeção de modelos no servidor', url: 'https://portswigger.net/web-security/server-side-template-injection' },
      { title: 'Rapid7: CVE-2025-1094', url: 'https://www.rapid7.com/blog/post/2025/02/13/cve-2025-1094-postgresql-psql-sql-injection-fixed/' },
      { title: 'PostgreSQL: CVE-2025-1094', url: 'https://www.postgresql.org/support/security/CVE-2025-1094/' },
    ],
  },
  ...webAppLessonsPart2,
  ...webAppLessonsPart3,
];

export const webAppModule: CourseModule = {
  id: 'mod-26',
  number: '19',
  title: 'Segurança de Aplicações Web & APIs',
  subtitle: 'Mapear, testar e corrigir falhas de acesso, injeção, sessão, arquivos e lógica de negócio, com uma loja vulnerável em Docker e uma revisão de API no navegador.',
  category: 'appsec',
  aiFocus: false,
  icon: 'Globe',
  accentColor: 'rose',
  estimatedHours: 385 / 60,
  tags: ['OWASP Top 10:2025', 'APIs', 'Controle de acesso', 'Injeção', 'XSS', 'CSP', 'SSRF', 'ASVS 5.0'],
  lessons,
};

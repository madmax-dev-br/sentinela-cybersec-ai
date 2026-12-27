import { Lesson } from '../types/course';
import { apiReviewLab } from './webAppLab';

export const webAppLessonsPart3: Lesson[] = [
  {
    id: 'l-26-07',
    title: 'APIs e Lógica de Negócio: Tudo Válido, Tudo Errado',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Falhas em que cada pedido é correto e o conjunto causa prejuízo: abuso de fluxo, corrida, consumo sem limite e os cuidados próprios do GraphQL.',
    objectives: [
      'Transformar regras de negócio em casos de abuso que podem ser testados',
      'Reproduzir uma corrida e corrigi-la com uma operação indivisível',
      'Definir limites de custo para APIs REST e GraphQL',
    ],
    sections: [
      {
        heading: 'O recurso funcionou como projetado',
        body: [
          'Você acabou de instalar um aplicativo e quer achar amigos. Ele lê sua agenda e mostra quem já tem conta. Útil.',
          'Agora troque a agenda por **milhões de números em sequência**. O recurso passa a dizer de quem é cada telefone. Foi o que aconteceu com o importador de contatos do Facebook até setembro de 2019. Em abril de 2021, dados de mais de 530 milhões de pessoas circulavam na internet.',
          'Ninguém invadiu servidor. Nenhum pedido era malformado. A pergunta que faltou foi: e se alguém usar isto mil vezes por segundo?',
        ],
      },
      {
        heading: 'Falhas que o scanner não enxerga',
        body: [
          'Uma ferramenta reconhece um erro de banco na tela. Ela não sabe que um cupom vale uma vez, que ninguém compra quantidade negativa ou que o reembolso exige a devolução do produto. Essas regras existem na cabeça das pessoas do negócio.',
          'Por isso, esta parte começa com uma conversa. Para cada fluxo importante, peça a regra em uma frase e escreva o abuso correspondente.',
        ],
        table: {
          headers: ['Regra', 'Abuso a testar', 'Onde a checagem fica'],
          rows: [
            ['O preço é o da vitrine', 'Enviar outro preço no pedido', 'Servidor busca o preço no banco'],
            ['De 1 a 20 unidades', 'Enviar 0, -1, 1.5 e um número enorme', 'Validação de tipo e de faixa'],
            ['Pagar antes de enviar', 'Chamar a última etapa direto', 'Estado do pedido, guardado no servidor'],
            ['Um cupom por pessoa', 'Dez pedidos ao mesmo tempo', 'Operação indivisível no banco'],
            ['Trocar pontos por valor', 'Cancelar depois de usar os pontos', 'Estorno que considera o que já foi gasto'],
          ],
        },
      },
      {
        heading: 'A ordem das etapas mora no servidor',
        body: [
          'Telas em sequência dão a impressão de que a pessoa seguirá a sequência. A API vê apenas pedidos soltos. Quem pula do carrinho para "pedido concluído" encontra o erro se cada etapa confiar que a anterior aconteceu.',
          'Guarde o **estado** no servidor e aceite só as passagens previstas: de "criado" para "pago", de "pago" para "enviado". Tudo o que não está na lista é recusado. O ASVS 5.0 traz esse requisito com o número 2.3.1, no primeiro nível, porque ele vale para qualquer aplicação.',
          'Cuidado também com avisos vindos de fora. O sistema de pagamento avisa "foi pago" por um webhook. Confira a assinatura do aviso, o valor, a moeda e se aquele aviso já foi processado.',
        ],
      },
      {
        heading: 'Corrida: dois pedidos no mesmo instante',
        body: [
          'O código lê "resta 1 cupom", decide que pode e grava "restam 0". Entre ler e gravar passa um tempo curto. Se dez pedidos lerem antes de qualquer um gravar, os dez decidem que podem. O nome é **condição de corrida**.',
        ],
        diagram: {
          title: 'um cupom, dois descontos',
          actors: ['Pedido A', 'Banco', 'Pedido B'],
          steps: [
            { from: 0, to: 1, label: 'Quantos restam?' },
            { from: 2, to: 1, label: 'Quantos restam?' },
            { from: 1, to: 0, label: 'Resta 1' },
            { from: 1, to: 2, label: 'Resta 1' },
            { from: 0, to: 1, label: 'Usa o cupom' },
            { from: 2, to: 1, label: 'Usa o mesmo cupom', tone: 'attack' },
          ],
          caption: 'Cada pedido, sozinho, está certo. A falha está no intervalo entre a pergunta e a gravação.',
        },
      },
      {
        heading: 'Fechar o intervalo',
        body: [
          'Conferir duas vezes no código não resolve, porque o outro pedido pode passar entre as duas. A decisão e a gravação precisam acontecer juntas, no lugar que todos os pedidos dividem: o banco.',
        ],
        bullets: [
          '**Atualização com condição**: subtrair só onde ainda resta e verificar quantas linhas mudaram.',
          '**Restrição de unicidade**: uma linha por pessoa e cupom. A segunda gravação falha sozinha.',
          '**Transação com trava**: para regras que envolvem várias tabelas, como saldo e estoque.',
          '**Chave de idempotência**: o cliente envia um código por operação, e a repetição devolve o primeiro resultado, sem cobrar de novo.',
        ],
        callout: {
          type: 'info',
          title: 'Trava na memória não basta',
          text: 'Uma trava dentro do programa só vale para aquela cópia. Com duas cópias atrás de um balanceador, a corrida volta. Teste com mais de uma no ar.',
        },
      },
      {
        heading: 'Abuso de fluxo: o cliente que não é cliente',
        body: [
          'A lista de APIs da OWASP dedica o item **API6:2023** a fluxos sensíveis sem proteção contra uso automatizado: comprar todos os ingressos, reservar horários e não aparecer, criar mil contas para ganhar o bônus.',
          'Comece pelo dano: o que alguém ganha repetindo isto? Depois, escolha o freio proporcional. Limite por conta, por aparelho e por meio de pagamento. Espera maior a cada repetição. Confirmação extra só quando o padrão foge do normal. E reduza o que a resposta entrega: a busca de amigos podia sugerir pessoas sem confirmar o dono de um número qualquer.',
          'O desafio visual do tipo "clique nas bicicletas" atrasa programas simples e incomoda todo mundo, inclusive quem não enxerga bem. Trate-o como uma camada fraca.',
        ],
      },
      {
        heading: 'Consumo tem preço',
        body: [
          'Todo pedido gasta processador, memória, banco ou dinheiro. Um envio de SMS custa centavos, e um laço de pedidos vira uma fatura. É o item **API4:2023**, consumo sem restrição.',
          'Defina para cada rota: tamanho máximo do corpo, quantidade máxima de itens por página, tempo máximo de execução e pedidos por minuto por conta. Se o cliente pede `limite=1000000`, a API usa o teto dela. Quando o teto for atingido, responda 429 e diga quando tentar de novo. Em serviços pagos por uso, configure um alerta de gasto e um limite de corte.',
        ],
      },
      {
        heading: 'GraphQL: uma rota, muitas perguntas',
        body: [
          'No **GraphQL**, o cliente escreve a consulta e escolhe os campos. Há um só endereço, e por isso contar pedidos por rota diz pouco. Um único pedido pode trazer cem operações ou mergulhar em relações: autor, livros, autores, livros.',
        ],
        table: {
          headers: ['Risco', 'Exemplo', 'Controle'],
          rows: [
            ['Profundidade', 'Consulta com 30 níveis', 'Limite de níveis e de custo estimado'],
            ['Repetição no mesmo pedido', '100 tentativas de código com apelidos', 'Contar operações, e não pedidos'],
            ['Autorização', 'Chegar ao pedido pelo caminho do produto', 'Regra no objeto, e não na consulta de entrada'],
            ['Exposição do esquema', 'Consulta que lista tipos e campos', 'Desligar se a API for só interna'],
          ],
        },
      },
      {
        heading: 'Esconder o esquema não protege',
        body: [
          'Desligar a introspecção, que é a consulta ao próprio esquema, reduz informação para curiosos. O ASVS pede isso em produção quando a API não é pública. Mas os campos aparecem no código da página e em mensagens de erro do tipo "você quis dizer...". A regra de acesso continua sendo a proteção.',
          'Se só o seu próprio aplicativo consome a API, há uma opção mais forte: aceitar apenas consultas registradas de antemão. O cliente envia o código da consulta e os valores. Pergunta fora da lista é recusada, e quase todos os riscos da tabela somem.',
        ],
      },
      {
        heading: 'Quando a API confia em outra API',
        body: [
          'O último item da lista de 2023 trata do consumo de APIs de terceiros. A resposta do parceiro é entrada externa como qualquer outra: valide tipos e tamanhos, use parâmetros ao gravar, limite o tempo de espera e não siga redirecionamentos sem conferir. Um parceiro invadido fala com a sua API usando a credencial certa.',
        ],
      },
    ],
    workedExample: {
      title: 'dez pessoas e um cupom',
      intro: 'O exemplo cria um banco temporário com um cupom de uso único e dez pedidos simultâneos. Uma barreira faz todos chegarem juntos, para que o resultado não dependa de sorte.',
      steps: [
        { text: 'Prepare o banco. Cada linha de execução abre a própria conexão, como fariam cópias diferentes do serviço.', code: `import sqlite3, tempfile, threading
from pathlib import Path

arquivo = Path(tempfile.mkdtemp()) / "loja.db"

def conectar():
    return sqlite3.connect(arquivo, timeout=10, isolation_level=None)

def preparar():
    c = conectar()
    c.executescript("DROP TABLE IF EXISTS cupons; CREATE TABLE cupons (codigo TEXT, restantes INTEGER);"
                    "INSERT INTO cupons VALUES ('BEMVINDO', 1);")
    c.close()` },
        { text: 'Escreva as duas versões. A primeira pergunta e depois grava. A segunda grava com a condição e confere se alguma linha mudou.', code: `def usar_em_dois_passos(barreira):
    c = conectar()
    restantes = c.execute("SELECT restantes FROM cupons WHERE codigo = 'BEMVINDO'").fetchone()[0]
    barreira.wait()  # os dez pedidos leem antes de qualquer um gravar
    if restantes < 1:
        return False
    c.execute("UPDATE cupons SET restantes = restantes - 1 WHERE codigo = 'BEMVINDO'")
    return True

def usar_em_um_passo(barreira):
    c = conectar()
    barreira.wait()
    r = c.execute("UPDATE cupons SET restantes = restantes - 1 WHERE codigo = 'BEMVINDO' AND restantes > 0")
    return r.rowcount == 1` },
        { text: 'Dispare os dez pedidos contra cada versão.', code: `def disputar(usar, pessoas=10):
    preparar()
    barreira, aceitos = threading.Barrier(pessoas), []
    grupo = [threading.Thread(target=lambda: aceitos.append(usar(barreira))) for _ in range(pessoas)]
    for t in grupo: t.start()
    for t in grupo: t.join()
    sobra = conectar().execute("SELECT restantes FROM cupons").fetchone()[0]
    print(f"{usar.__name__}: {sum(aceitos)} descontos, restantes = {sobra}")

disputar(usar_em_dois_passos)
disputar(usar_em_um_passo)` },
        { text: 'Aproveite para testar outra regra: o preço vem da loja, e a quantidade tem faixa.', code: `PRECOS = {"caneca": 3900, "prato": 5200}

def total(itens, limite=20):
    soma = 0
    for item in itens:
        qtd = item.get("quantidade")
        if item.get("produto") not in PRECOS or type(qtd) is not int or not 1 <= qtd <= limite:
            raise ValueError("item inválido")
        soma += PRECOS[item["produto"]] * qtd  # o preço vem da loja, e nunca do pedido
    return soma

print(total([{"produto": "caneca", "quantidade": 2, "preco": 1}]))
try:
    print(total([{"produto": "prato", "quantidade": 1}, {"produto": "caneca", "quantidade": -1}]))
except ValueError as erro:
    print("recusado:", erro)` },
        { text: 'A versão em dois passos deu 10 descontos e deixou o cupom em -9. A de um passo deu 1. No total, o preço `1` enviado foi ignorado, e a quantidade negativa foi recusada.' },
      ],
      conclusion: 'Sem a barreira, a versão errada acertaria quase sempre no seu computador e falharia no dia da promoção. Teste de corrida precisa forçar o encontro.',
    },
    commonErrors: [
      {
        error: 'Confiar no botão desativado para evitar a compra dupla',
        consequence: 'Dois cliques rápidos ou uma repetição da rede geram duas cobranças.',
        detection: 'Envie o mesmo pedido duas vezes ao mesmo tempo, com um script, em ambiente de teste. Conte as cobranças.',
      },
      {
        error: 'Somar valores sem conferir sinal e faixa',
        consequence: 'Um item com quantidade negativa diminui o total e pode gerar crédito.',
        detection: 'Teste 0, -1, 1.5, texto e um número muito grande em todo campo numérico que entra em uma conta.',
      },
      {
        error: 'Limitar o GraphQL por número de pedidos',
        consequence: 'Um pedido com cem operações passa como se fosse uma.',
        detection: 'Envie a mesma operação repetida com apelidos em um só pedido e veja se o limite a conta cem vezes.',
      },
    ],
    realWorldCase: {
      title: 'Facebook: a agenda de 530 milhões de pessoas',
      year: '2019, com desfecho em 2022',
      target: 'Usuários do Facebook com telefone cadastrado',
      cveOrRef: 'Decisão da autoridade irlandesa de proteção de dados, novembro de 2022',
      impact: 'Dados de mais de 530 milhões de pessoas foram publicados. A empresa recebeu multas que somam 265 milhões de euros e uma ordem para corrigir o tratamento.',
      attackVector: 'Programas imitavam o aplicativo e enviavam grandes listas de números ao importador de contatos. O serviço respondia quais correspondiam a usuários e entregava dados do perfil público. A Meta afirma que não houve invasão, e que mudou o recurso em 2019.',
      lesson: 'A decisão se baseou na falta de proteção de dados **desde o projeto e por padrão**. Um recurso legítimo precisa ser pensado também na mão de quem o usa em massa.',
    },
    quickCheck: {
      question: 'Uma rota confere o saldo, desconta e grava, em três comandos. Cem testes em sequência passam. Que teste falta?',
      options: [
        'Repetir os cem testes com valores que têm mais casas decimais.',
        'Enviar vários pedidos ao mesmo tempo para a mesma conta.',
        'Medir o tempo médio da rota com o banco cheio de registros.',
        'Repetir os cem testes com um usuário que é administrador.',
      ],
      correctIndex: 1,
      explanation: 'Testes em sequência nunca se encontram no intervalo entre ler e gravar. Só pedidos simultâneos mostram a corrida. Os demais verificam arredondamento, desempenho e permissão.',
    },
    extraChecks: [
      {
        question: 'Qual correção impede de verdade que um cupom único seja usado por dois pedidos simultâneos?',
        options: [
          'Conferir a quantidade restante uma segunda vez, logo antes de gravar.',
          'Usar uma trava na memória de cada cópia do serviço que está no ar.',
          'Desativar o botão da página depois que a pessoa clicar uma vez.',
          'Subtrair com a condição no próprio comando e ver se a linha mudou.',
        ],
        correctIndex: 3,
        explanation: 'O banco decide e grava em um passo só, e apenas um pedido encontra a condição verdadeira. A segunda conferência deixa um intervalo, a trava não vale entre cópias, e o botão não detém um script.',
      },
      {
        question: 'Um aplicativo confirma se cada telefone da agenda tem conta. Que mudança mais reduz o abuso em massa?',
        options: [
          'Limitar consultas por conta e não confirmar números avulsos.',
          'Cifrar os números durante o envio do celular até o servidor.',
          'Exigir senhas mais longas de quem usa a busca por contatos.',
          'Avisar nos termos de uso que a coleta de dados é proibida.',
        ],
        correctIndex: 0,
        explanation: 'O dano vem do volume e do que a resposta confirma. A cifra protege o caminho, a senha protege a conta de quem pergunta, e os termos não impedem um programa.',
      },
      {
        question: 'Em uma API GraphQL, a regra "só o dono vê o pedido" está na consulta `pedido(id)`. O que pode dar errado?',
        options: [
          'A consulta ficar lenta quando houver muitos pedidos no banco.',
          'O esquema aparecer para quem consultar a lista de tipos da API.',
          'O pedido ser alcançado por outro caminho, como `produto.pedidos`.',
          'O cliente pedir menos campos do que a tela precisa para funcionar.',
        ],
        correctIndex: 2,
        explanation: 'No grafo, há vários caminhos até o mesmo objeto. A regra precisa estar no objeto. Lentidão e exposição do esquema são outros assuntos, e pedir menos campos é o uso normal.',
      },
      {
        question: 'O webhook do sistema de pagamento avisa que o pedido 88 foi pago. O que conferir antes de liberar o envio?',
        options: [
          'Se o aviso chegou em horário comercial e em formato JSON válido.',
          'Assinatura, valor, moeda e se o aviso já foi processado antes.',
          'Se o pedido 88 foi feito por um cliente com cadastro completo.',
          'Se o endereço IP de origem é o mesmo do último aviso recebido.',
        ],
        correctIndex: 1,
        explanation: 'Qualquer um pode escrever um JSON válido. A assinatura prova a origem, o valor evita pagar menos, e o registro evita repetição. O IP muda, e o cadastro não prova pagamento.',
      },
    ],
    sources: [
      { title: 'OWASP API6:2023, fluxos de negócio sensíveis', url: 'https://owasp.org/API-Security/editions/2023/en/0xa6-unrestricted-access-to-sensitive-business-flows/' },
      { title: 'OWASP: GraphQL', url: 'https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html' },
      { title: 'PortSwigger: condições de corrida', url: 'https://portswigger.net/web-security/race-conditions' },
      { title: 'DPC da Irlanda: decisão sobre a coleta de dados', url: 'https://www.dataprotection.ie/en/news-media/press-releases/data-protection-commission-announces-decision-in-facebook-data-scraping-inquiry' },
      { title: 'Meta: os fatos sobre os dados publicados', url: 'https://about.fb.com/news/2021/04/facts-on-news-reports-about-facebook-data/' },
    ],
  },
  {
    id: 'l-26-08',
    title: 'Projeto Seguro: Falhar Fechado e Revisar com Método',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Requisitos do ASVS que viram testes, padrões que protegem quem esquece, erros que negam em vez de liberar e uma revisão de código que acha o que importa.',
    objectives: [
      'Escolher requisitos do ASVS 5.0 e transformá-los em testes automáticos',
      'Projetar erros e padrões que negam o acesso quando algo falha',
      'Revisar uma mudança de código seguindo o dado e escrever um achado útil',
    ],
    sections: [
      {
        heading: 'Estava escrito no manual',
        body: [
          'Maio de 2021. Um analista da UpGuard abre um endereço de dados em um portal feito com o Microsoft Power Apps e recebe uma lista de pessoas. Sem login. Ele procura outros portais e avisa 47 organizações. Ao todo, 38 milhões de registros: agendamentos de vacina, documentos, e-mails. Entre os donos estava a própria Microsoft.',
          'O manual avisava que, sem ligar a opção de permissões, a lista ficava pública. Ela vinha **desligada**.',
          'Quarenta e sete equipes erraram do mesmo jeito. Quando isso acontece, o erro é do projeto.',
        ],
      },
      {
        heading: 'O padrão decide por quem esqueceu',
        body: [
          'Ninguém lê todas as opções. O que vale para a maioria é o que já vem ligado. Projetar com segurança é fazer o caminho mais curto ser o protegido e deixar o perigoso mais trabalhoso, visível e registrado.',
          'No código, isso tem forma concreta: rota nova exige login, a menos que alguém a marque como pública; o motor de páginas escapa o texto; o cookie nasce com os atributos de proteção; o objeto só pode ser carregado junto com quem pede. A exceção precisa de um nome que chame atenção na revisão, como `rota_publica` ou `html_sem_escape`.',
          'A Microsoft mudou o padrão depois do relatório. Uma decisão de projeto protegeu mais gente do que qualquer aviso no manual.',
        ],
      },
      {
        heading: 'ASVS: a lista de conferência que se pode testar',
        body: [
          'O OWASP Top 10 serve para conscientizar. Ele mostra grupos de risco e não diz quando você terminou. Para isso existe o **ASVS**, o padrão de verificação de aplicações. A versão estável é a 5.0.0, de maio de 2025, com cerca de 350 requisitos em 17 capítulos e três níveis.',
        ],
        table: {
          headers: ['Nível', 'O que reúne', 'Para quem'],
          rows: [
            ['1', 'Cerca de 20% dos requisitos: a primeira camada contra ataques comuns', 'Ponto de partida de qualquer aplicação'],
            ['2', 'Somado ao 1, cerca de 70%', 'A maioria das aplicações deveria buscar'],
            ['3', 'Todos, com defesas mais difíceis de implantar', 'Quem precisa demonstrar o maior grau de proteção'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Cite a versão junto do número',
          text: 'Os números mudam entre versões. Escreva `v5.0.0-8.2.2`, e não só `8.2.2`. Um requisito citado sem versão pode apontar para outra coisa daqui a um ano.',
        },
      },
      {
        heading: 'Do requisito ao teste',
        body: [
          'Não tente adotar 350 itens de uma vez. Comece pelos do nível 1 que tocam o que você está construindo, reescreva cada um com os nomes do seu sistema e crie um teste. Na tabela, os três primeiros são do nível 1, e os dois de erros são do nível 2.',
        ],
        table: {
          headers: ['Requisito', 'Na loja, isso quer dizer', 'Teste'],
          rows: [
            ['v5.0.0-8.2.2', 'Um cliente só acessa os próprios pedidos', 'Matriz da aula 19.2'],
            ['v5.0.0-2.3.1', 'Não se envia um pedido que não foi pago', 'Chamar a última etapa direto'],
            ['v5.0.0-5.3.2', 'O nome enviado não define o caminho do arquivo', 'Enviar um nome com `../`'],
            ['v5.0.0-16.5.1', 'O erro não mostra consulta nem caminho', 'Provocar um erro e ler a resposta'],
            ['v5.0.0-16.5.3', 'Falha na checagem nunca aprova', 'Desligar o serviço de checagem'],
          ],
        },
      },
      {
        heading: 'Exceções: a categoria nova do Top 10',
        body: [
          'O Top 10 de 2025 estreou o **A10, tratamento incorreto de condições excepcionais**. Ele junta o que acontece quando algo sai do previsto: o parâmetro que não veio, o serviço que não respondeu, a transação interrompida no meio.',
          'O pior caso é **falhar aberto**. O antifraude caiu, o código capturou o erro e seguiu como se tudo estivesse bem. A partir daí, derrubar o antifraude vira parte do ataque.',
        ],
        diagram: {
          title: 'o antifraude não respondeu',
          actors: ['Cliente', 'API de pagamento', 'Antifraude', 'Registro'],
          steps: [
            { from: 0, to: 1, label: 'Comprar, valor alto' },
            { from: 1, to: 2, label: 'Posso aprovar?' },
            { from: 2, to: 1, label: 'Tempo esgotado' },
            { from: 1, to: 1, label: 'Desfaz o que já gravou', tone: 'defense' },
            { from: 1, to: 3, label: 'Detalhe completo e código 7c1e', tone: 'defense' },
            { from: 1, to: 0, label: '503, tente de novo (7c1e)', tone: 'defense' },
          ],
          caption: 'O cliente recebe um código para citar no atendimento. O endereço interno e a causa ficam no registro.',
        },
      },
      {
        heading: 'Quatro regras para erros',
        body: [
          'Falhar fechado tem custo: vendas param quando o antifraude para. Essa escolha é do negócio e deve ser feita antes, por escrito. Uma saída comum é um modo reduzido, que aprova só valores baixos de clientes antigos e tem prazo para acabar.',
        ],
        bullets: [
          '**Só o "sim" explícito aprova.** Nulo, vazio, erro e valor estranho são "não".',
          '**Trate perto da causa** e tenha um tratador geral para o que escapar. Ele responde de forma genérica e registra o detalhe.',
          '**Desfaça por inteiro.** Se a cobrança foi feita e o pedido falhou, a transação volta ao início.',
          '**Conte os erros.** Cem falhas de acesso em um minuto, na mesma conta, são um alerta para o SOC do módulo 14, e não um número no painel de desempenho.',
        ],
      },
      {
        heading: 'Revisar código seguindo o dado',
        body: [
          'Ler do primeiro arquivo ao último cansa e rende pouco. Escolha um dado que veio de fora e siga-o até o fim. Em cada parada, faça uma pergunta.',
        ],
        bullets: [
          '**Entrada**: quem pode chamar esta rota? Está no mapa?',
          '**Identidade**: a pessoa vem da sessão ou de um campo do pedido?',
          '**Decisão**: quem confere função, objeto e campo? O que acontece se a checagem falhar?',
          '**Destino**: o dado chega a um intérprete, a um caminho, a um endereço ou a uma conta?',
          '**Saída**: a resposta leva campos a mais? O erro conta demais?',
          '**Ausência**: que linha deveria existir aqui e não existe? Falhas de acesso são linhas que faltam, e por isso nenhuma cor do editor as destaca.',
        ],
      },
      {
        heading: 'Pessoas, ferramentas e IA na revisão',
        body: [
          'Analisadores de código, vistos na aula 04.2, acham bem padrões conhecidos, como uma consulta concatenada. Acham mal a regra de negócio ausente. Assistentes de IA ajudam a resumir uma mudança grande e a sugerir casos de teste, mas também apontam falhas que não existem e aprovam as que existem. Trate cada achado como hipótese e confirme com um teste.',
          'Mudanças pequenas são revisadas com atenção. Mudanças de duas mil linhas são aprovadas por cansaço. Peça revisão obrigatória de alguém de segurança só onde importa: login, permissões, pagamento, upload e criptografia.',
        ],
      },
      {
        heading: 'Um achado que alguém consegue corrigir',
        body: [
          'O bom relato tem cinco partes: **onde** está, **o que** um atacante consegue, **como reproduzir** com dados de teste, **correção** sugerida e **gravidade** com o motivo. A gravidade junta impacto e facilidade: exige login? Exige ação da vítima? Atinge uma pessoa ou todas?',
          'A nota do módulo 13 ajuda a comparar, e o contexto decide. Um erro que mostra a versão do servidor é baixo. O mesmo erro mostrando uma senha do banco é outra conversa. Termine com o teste que passará quando a correção estiver pronta. Ele impede que a falha volte daqui a seis meses.',
        ],
      },
    ],
    workedExample: {
      title: 'requisitos do ASVS contra um pagamento',
      intro: 'Duas versões de uma aprovação consultam um antifraude fictício, que às vezes cai. Cinco requisitos, escritos como testes, dizem qual pode ir para produção.',
      steps: [
        { text: 'Simule o serviço externo e as duas formas de tratar a falha dele.', code: `import secrets

class ServicoFora(Exception):
    pass

def antifraude(pedido):
    if pedido["cartao"] == "instavel":
        raise ServicoFora("tempo esgotado em 10.0.4.12:8443")
    return pedido["valor"] <= 1000

def aprovar_aberto(pedido):
    try:
        return antifraude(pedido)
    except Exception:
        return True  # "não vamos perder a venda"

def aprovar_fechado(pedido):
    return antifraude(pedido) is True` },
        { text: 'Escreva o tratador geral: detalhe no diário, código e mensagem genérica para o cliente.', code: `diario = []

def responder(funcao, pedido):
    try:
        return (200, "aprovado") if funcao(pedido) else (403, "recusado")
    except ServicoFora as erro:
        codigo = secrets.token_hex(4)
        diario.append(f"{codigo} antifraude fora: {erro}")
        return 503, f"tente de novo em instantes (código {codigo})"
    except Exception as erro:
        codigo = secrets.token_hex(4)
        diario.append(f"{codigo} inesperado: {erro!r}")
        return 500, f"erro interno (código {codigo})"` },
        { text: 'Transforme requisitos em testes. O pedido `torto` não traz o cartão e simula um parâmetro que faltou.', code: `def requisitos(funcao):
    comum = responder(funcao, {"cartao": "ok", "valor": 50})
    alto = responder(funcao, {"cartao": "ok", "valor": 9000})
    fora = responder(funcao, {"cartao": "instavel", "valor": 9000})
    torto = responder(funcao, {"valor": 50})
    return {
        "compra comum passa": comum[0] == 200,
        "valor alto é recusado": alto[0] == 403,
        "v5.0.0-16.5.3 não aprova com erro": fora[0] != 200 and torto[0] != 200,
        "v5.0.0-16.5.1 mensagem genérica": not any(s in fora[1] + torto[1] for s in ("10.0.4", "KeyError")),
        "v5.0.0-16.3.4 falha registrada": len(diario) >= 2,
    }

for funcao in (aprovar_aberto, aprovar_fechado):
    diario.clear()
    print(funcao.__name__)
    for nome, ok in requisitos(funcao).items():
        print("  ", "ok   " if ok else "FALHA", nome)` },
        { text: 'A versão aberta passou na compra comum e no valor alto, os testes que todo mundo escreve. Reprovou quando o serviço caiu: aprovou uma compra de 9.000 e não deixou registro nenhum.' },
      ],
      conclusion: 'O `except` que devolve `True` tem uma linha e boa intenção. Ele só aparece quando alguém testa a queda. Inclua a queda no plano de testes de toda dependência que decide algo.',
    },
    commonErrors: [
      {
        error: 'Usar o Top 10 como lista de requisitos',
        consequence: 'A equipe declara conformidade com dez títulos amplos, que ninguém consegue testar.',
        detection: 'Peça o teste que comprova um item qualquer. Se a resposta for uma opinião, troque o item por requisitos do ASVS.',
      },
      {
        error: 'Capturar toda exceção e continuar',
        consequence: 'Uma checagem que falhou passa a valer como aprovada, em silêncio.',
        detection: 'Procure `except` e `catch` que devolvem verdadeiro, vazio ou nada. Desligue a dependência no ambiente de teste e refaça o fluxo.',
      },
      {
        error: 'Documentar o perigo em vez de mudar o padrão',
        consequence: 'O mesmo erro se repete em cada equipe que usa o componente.',
        detection: 'Crie um projeto novo só com os valores padrão e tente acessá-lo sem login. O que abrir está aberto em todos.',
      },
    ],
    browserLab: apiReviewLab,
    realWorldCase: {
      title: 'Power Apps: 38 milhões de registros por padrão',
      year: '2021',
      target: 'Portais de governos e empresas criados com o Microsoft Power Apps',
      cveOrRef: 'Relatório da UpGuard, agosto de 2021',
      impact: 'Dados de 47 organizações ficaram acessíveis, entre eles informações de rastreio e vacinação da COVID-19 e números de seguridade social. O total foi de 38 milhões de registros.',
      attackVector: 'Ao ligar a API de dados de uma lista, era preciso ligar também, em outra aba, as permissões da tabela. Sem isso, a lista ignorava as permissões existentes e respondia a qualquer um. Vários órgãos tinham feito revisões de segurança sem notar.',
      lesson: 'A Microsoft passou a ligar as permissões por padrão. Um comportamento documentado também pode ser uma falha de projeto quando quase todos o usam errado.',
    },
    quickCheck: {
      question: 'O serviço que confere permissões fica fora do ar. O que a API deve fazer com os pedidos que dependem dele?',
      options: [
        'Liberar os pedidos de quem já tinha feito login antes da queda.',
        'Liberar todos os pedidos e revisar os registros no dia seguinte.',
        'Negar, registrar a falha e devolver uma mensagem sem detalhes.',
        'Negar e mostrar ao cliente o endereço do serviço que está fora.',
      ],
      correctIndex: 2,
      explanation: 'Sem resposta, não há autorização. O login prova quem é a pessoa, e não o que ela pode. Revisar depois não desfaz o acesso, e o endereço interno ajuda quem ataca.',
    },
    extraChecks: [
      {
        question: 'Um contrato pede "aplicação segura conforme o OWASP Top 10". Como tornar isso verificável?',
        options: [
          'Trocar pelo nível 2 do ASVS 5.0.0, com evidência por requisito.',
          'Pedir uma declaração assinada de que as dez categorias foram lidas.',
          'Acrescentar as edições anteriores do Top 10 ao texto do contrato.',
          'Exigir uma varredura automática sem nenhum alerta de nível alto.',
        ],
        correctIndex: 0,
        explanation: 'O ASVS traz requisitos que podem ser testados um a um, com versão e nível. A declaração não prova nada, outras edições continuam amplas, e a varredura não enxerga regras de acesso e de negócio.',
      },
      {
        question: 'Na revisão, a rota nova carrega o contrato pelo `id` e o devolve. Não há nenhuma linha errada. O que perguntar primeiro?',
        options: [
          'Se o nome da função segue o padrão usado no restante do projeto.',
          'Se a consulta ao banco usa um índice para a coluna do código.',
          'Se o contrato poderia ser guardado em cache para responder antes.',
          'Onde se confere que o contrato pertence a quem está pedindo.',
        ],
        correctIndex: 3,
        explanation: 'Falhas de acesso costumam ser linhas ausentes. Nome, índice e cache melhoram o código e não respondem se outra pessoa consegue abrir o contrato. O cache, aliás, pioraria o problema.',
      },
      {
        question: 'Quarenta equipes deixaram a mesma opção perigosa ligada em uma plataforma interna. Qual ação resolve melhor?',
        options: [
          'Enviar um comunicado com o passo a passo para desligar a opção.',
          'Mudar o padrão para desligado e exigir pedido para ligá-la.',
          'Incluir o assunto no treinamento anual de todas as equipes.',
          'Publicar o nome das equipes que ainda não desligaram a opção.',
        ],
        correctIndex: 1,
        explanation: 'O padrão seguro protege também quem não leu o aviso e quem ainda vai criar um projeto. Comunicado, treinamento e exposição dependem de cada pessoa lembrar.',
      },
      {
        question: 'Qual destes achados está pronto para ser corrigido por outra pessoa?',
        options: [
          '"A API de notas tem problemas graves de segurança e deve ser refeita."',
          '"A ferramenta apontou o risco A01 na API. Favor verificar com urgência."',
          '"GET /notas/{id} não confere o dono: com a conta B, abri a nota 7 da A."',
          '"Recomendo adotar as boas práticas do mercado para controle de acesso."',
        ],
        correctIndex: 2,
        explanation: 'Ele diz onde, o que acontece e como reproduzir com contas de teste. Os outros são opinião, repasse de ferramenta e conselho geral, e quem os recebe ainda teria de achar o problema.',
      },
    ],
    sources: [
      { title: 'OWASP ASVS', url: 'https://asvs.owasp.org/' },
      { title: 'OWASP ASVS: página do projeto', url: 'https://owasp.org/www-project-application-security-verification-standard/' },
      { title: 'OWASP Top 10:2025, A10', url: 'https://owasp.org/Top10/2025/A10_2025-Mishandling_of_Exceptional_Conditions/' },
      { title: 'OWASP: revisão de código segura', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html' },
      { title: 'UpGuard: dados expostos por padrão no Power Apps', url: 'https://www.upguard.com/breaches/power-apps' },
    ],
  },
];

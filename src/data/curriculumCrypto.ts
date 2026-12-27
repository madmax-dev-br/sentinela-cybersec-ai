import { CourseModule, Lesson } from '../types/course';
import { cryptoLab } from './cryptoLab';
import { cryptoLessonsPart2 } from './curriculumCryptoPart2';

const lessons: Lesson[] = [
  {
    id: 'l-16-01',
    title: 'Os Blocos Básicos: Qual Peça Resolve Qual Problema',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Hash, MAC, cifra e assinatura: o que cada peça garante, o que ela não garante e como escolher sem inventar uma combinação própria.',
    objectives: [
      'Escolher entre hash, MAC, cifra e assinatura a partir do problema',
      'Explicar por que juntar um segredo a um hash não produz um MAC seguro',
      'Dizer quem consegue criar e quem consegue conferir cada tipo de prova',
    ],
    sections: [
      {
        heading: 'A assinatura que qualquer um completava',
        body: [
          'Setembro de 2009. O Flickr guarda bilhões de fotos, e programas de terceiros falam com ele por uma API. Cada pedido leva uma assinatura: um segredo colado aos parâmetros, tudo passado pelo **MD5**.',
          'Dois pesquisadores, Thai Duong e Juliano Rizzo, mostram que dá para criar assinaturas válidas **sem conhecer o segredo**. Eles não quebraram o segredo. Usaram uma propriedade conhecida do hash desde 1992.',
          'A peça certa existia e estava em qualquer biblioteca. O Flickr tinha usado a peça vizinha.',
        ],
      },
      {
        heading: 'Quatro perguntas antes do algoritmo',
        body: [
          'Quem começa pelo nome do algoritmo costuma errar. Comece pelo problema: o que precisa ser verdade depois que a mensagem chegar? Existem quatro respostas comuns, e cada uma pede uma peça.',
        ],
        table: {
          headers: ['O que você precisa', 'Peça', 'Chaves', 'Escolha atual'],
          rows: [
            ['Notar que um arquivo mudou', 'Hash', 'Nenhuma', 'SHA-256, SHA-3, BLAKE2'],
            ['Provar que veio de quem tem o segredo', 'MAC', 'Uma, compartilhada', 'HMAC-SHA-256'],
            ['Esconder e proteger o conteúdo', 'Cifra autenticada', 'Uma, compartilhada', 'AES-256-GCM, ChaCha20-Poly1305'],
            ['Provar a autoria para qualquer pessoa', 'Assinatura', 'Um par: privada e pública', 'Ed25519, ECDSA P-256, ML-DSA'],
            ['Combinar uma chave com um desconhecido', 'Troca de chaves', 'Um par temporário de cada lado', 'X25519 com ML-KEM-768'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'A pergunta que decide',
          text: 'Pergunte **quem pode conferir**. Se só o seu servidor confere, um MAC basta e é muito mais rápido. Se um cliente, um auditor ou um juiz precisa conferir, você precisa de assinatura.',
        },
      },
      {
        heading: 'Hash: a impressão digital',
        body: [
          'Uma função de **hash** recebe qualquer quantidade de dados e devolve um valor curto, de tamanho fixo. O mesmo arquivo dá sempre o mesmo resultado. Mudar uma vírgula muda cerca de metade dos bits.',
          'Três propriedades importam. Dado o resultado, ninguém deve achar a entrada. Dada uma entrada, ninguém deve achar outra com o mesmo resultado. E ninguém deve achar **duas entradas quaisquer** que coincidam, o que se chama colisão.',
          'O MD5 e o SHA-1 já perderam a terceira. Em 2017, pesquisadores publicaram dois PDFs diferentes com o mesmo SHA-1. Quem aprova o primeiro documento pode ter aprovado, sem saber, o segundo. O NIST planeja proibir o SHA-1 nos módulos que certifica depois de 2030.',
          'Um hash sozinho não prova origem. Se o site oferece o arquivo e o hash na mesma página, quem invadiu a página trocou os dois. O hash precisa chegar por um caminho que o atacante não controle, ou vir assinado.',
        ],
      },
      {
        heading: 'MAC: um hash com dono',
        body: [
          'Um **MAC**, código de autenticação de mensagem, mistura uma chave secreta ao cálculo. Só quem tem a chave produz o valor, e só quem tem a chave o confere. Serve para webhooks, cookies assinados e comunicação entre dois sistemas seus.',
          'A tentação é escrever `hash(segredo + mensagem)`. No MD5, no SHA-1 e no SHA-256, o resultado final é o **estado interno** da função. Quem o recebe pode continuar o cálculo de onde ele parou e acrescentar dados ao fim da mensagem, com um resultado válido. É o ataque de extensão, um dos dois usados contra o Flickr.',
          'O **HMAC** passa a chave em duas camadas e fecha essa porta. Está na biblioteca padrão de quase toda linguagem. Use-o, e não uma montagem própria.',
        ],
        diagram: {
          title: 'um webhook conferido com HMAC',
          actors: ['Loja', 'Atacante', 'Seu servidor'],
          steps: [
            { from: 0, to: 2, label: 'Combinam uma chave, uma vez, por canal seguro' },
            { from: 0, to: 2, label: 'Pedido 17, hora e HMAC' },
            { from: 2, to: 2, label: 'Recalcula e compara: confere', tone: 'defense' },
            { from: 1, to: 2, label: 'Pedido 17 com valor trocado', tone: 'attack' },
            { from: 2, to: 1, label: 'HMAC não confere: recusado', tone: 'defense' },
            { from: 1, to: 2, label: 'Cópia exata do primeiro pedido', tone: 'attack' },
            { from: 2, to: 1, label: 'Hora antiga ou pedido repetido: recusado', tone: 'defense' },
          ],
          caption: 'O HMAC garante que o conteúdo não mudou. A repetição é outro problema: por isso, a hora e um identificador entram na mensagem autenticada.',
        },
      },
      {
        heading: 'Cifra simétrica: uma chave, dois lados',
        body: [
          'Na cifra **simétrica**, a mesma chave fecha e abre. É rápida: processadores comuns têm instruções próprias para o **AES**. Toda conversa HTTPS e todo disco cifrado usam uma cifra dessas para o volume de dados.',
          'Cifrar não impede alterações. Em vários modos, trocar um bit do texto cifrado troca o mesmo bit do texto original, e ninguém percebe. Por isso, use sempre uma cifra **autenticada**, conhecida pela sigla AEAD. Ela entrega o conteúdo cifrado e uma **etiqueta**. Se algo mudar, a etiqueta não confere, e o programa deve descartar tudo.',
          'As cifras autenticadas aceitam ainda dados que viajam em claro, mas que não podem mudar. Um exemplo é o número do cliente ao lado do registro cifrado. Inclua-o como **dado associado**, e ninguém conseguirá mover o registro de um cliente para outro.',
        ],
      },
      {
        heading: 'Chaves assimétricas: conversar com quem você não conhece',
        body: [
          'A cifra simétrica tem um problema de partida: como entregar a chave ao outro lado? As chaves **assimétricas** resolvem com um par. A pública pode ir para um outdoor. A privada nunca sai do dono.',
          'O par serve para duas tarefas diferentes. Na **troca de chaves**, cada lado usa a própria privada e a pública do outro, e os dois chegam ao mesmo segredo, que ninguém no caminho conhece. Na **assinatura**, a privada cria a prova e a pública a confere.',
          'Essas operações são lentas e lidam com dados pequenos. Na prática, elas aparecem no começo da conversa, para combinar uma chave simétrica. O resto do tráfego usa AES ou ChaCha20. A aula B2.3 mostra essa combinação dentro do TLS.',
        ],
        bullets: [
          'Assine o **hash** do documento, como as bibliotecas já fazem, e não o documento inteiro.',
          'Use um par para cada finalidade. A chave que assina programas não deve assinar logins.',
          'Uma assinatura prova que **a chave** foi usada. Se a chave foi roubada, a prova continua válida e aponta para a pessoa errada.',
        ],
      },
      {
        heading: 'MAC ou assinatura?',
        body: [
          'As duas peças detectam alteração, e a diferença está em quem consegue criar a prova. Com um MAC, os dois lados têm a mesma chave. Se a loja diz que você mandou o pedido e você nega, o MAC não resolve: a loja também poderia tê-lo criado.',
          'Com a assinatura, só você tem a privada. Isso permite que terceiros confiram e dificulta negar a autoria. O custo é administrar chaves públicas: alguém precisa garantir que aquela chave é mesmo sua. É o assunto da aula B4.4.',
          'Um erro clássico mistura as duas. Um servidor aceita tokens com assinatura, mas também aceita MAC, e usa a chave **pública** como se fosse o segredo do MAC. Como a pública é conhecida, qualquer pessoa cria tokens. Fixe no servidor o algoritmo esperado, em vez de ler essa informação do próprio token.',
        ],
      },
      {
        heading: 'Codificar não é proteger',
        body: [
          'Base64, hexadecimal e compactação mudam a aparência dos dados e não usam chave nenhuma. Qualquer pessoa desfaz. Mesmo assim, "está em Base64" aparece em relatórios como se fosse uma proteção.',
          'O teste é simples: **qual é a chave, e onde ela está?** Se não houver resposta, é uma codificação. Se a resposta for "no mesmo servidor, no mesmo arquivo", há cifra, mas quem leva o servidor leva tudo.',
        ],
      },
      {
        heading: 'Regras para não se arrepender',
        body: [
          'Quase nenhuma falha vem de alguém ter quebrado o AES. Elas nascem na montagem. Algumas regras evitam a maioria:',
        ],
        bullets: [
          'Prefira bibliotecas de **alto nível**, que recebem a chave e a mensagem e escolhem o resto. Exemplos são libsodium e Tink.',
          'Guarde junto do dado um número de **versão** do formato. Sem ele, trocar de algoritmo exige adivinhar como cada registro foi gravado.',
          'Compare etiquetas e MACs com a função de tempo constante da linguagem.',
          'Quando a conferência falhar, descarte e responda com um erro genérico. Nunca use "só a parte que deu certo".',
          'Desconfie de quem anuncia algoritmo próprio e secreto. O AES é público há mais de vinte anos, e é por isso que confiamos nele.',
        ],
      },
    ],
    workedExample: {
      title: 'a mesma assinatura para dois pedidos',
      intro: 'O Flickr juntava nomes e valores sem separador. Vamos reproduzir esse defeito, ver dois pedidos diferentes com a mesma assinatura e corrigir com HMAC. O exemplo usa só a biblioteca padrão do Python.',
      steps: [
        {
          text: 'Escreva a versão com defeito: segredo, nomes e valores colados, tudo no MD5.',
          code: `import hashlib, hmac, json, secrets

segredo = b"chave-do-parceiro"

def assinar_errado(params):
    texto = "".join(k + v for k, v in sorted(params.items()))
    return hashlib.md5(segredo + texto.encode()).hexdigest()`,
        },
        {
          text: 'Compare dois pedidos. O segundo tem um único parâmetro, com um valor estranho. Colados, os dois viram o mesmo texto: `pedido17valor1000`.',
          code: `pago = {"pedido": "17", "valor": "1000"}
forjado = {"pedido": "17valor1000"}
print(assinar_errado(pago) == assinar_errado(forjado))  # True`,
        },
        {
          text: 'Corrija os dois problemas: HMAC no lugar do hash e um formato que preserva a fronteira entre os campos. O JSON com chaves ordenadas serve para este exemplo.',
          code: `chave = secrets.token_bytes(32)

def assinar(params):
    texto = json.dumps(params, sort_keys=True, separators=(",", ":"))
    return hmac.new(chave, texto.encode(), hashlib.sha256).hexdigest()

def conferir(params, recebida):
    return hmac.compare_digest(assinar(params), recebida)

print(conferir(pago, assinar(pago)))     # True
print(conferir(forjado, assinar(pago)))  # False`,
        },
        {
          text: 'Mude o valor em um real e conte os bits diferentes. O número varia a cada execução, porque a chave é sorteada, mas fica perto de 128, a metade.',
          code: `alterado = pago | {"valor": "1001"}
a, b = (int(assinar(p), 16) for p in (pago, alterado))
print(f"{(a ^ b).bit_count()} de 256 bits mudaram")`,
        },
      ],
      conclusion: 'O MD5 nem precisou falhar para a primeira assinatura cair. O defeito estava em **o que** foi assinado. Trocar MD5 por SHA-256 na função errada manteria o mesmo resultado: `True`.',
    },
    commonErrors: [
      {
        error: 'Usar um hash com segredo colado no lugar de um MAC',
        consequence: 'Um terceiro acrescenta dados à mensagem e obtém um valor válido, sem conhecer o segredo.',
        detection: 'Procure no código por `md5(` e `sha256(` com uma variável de segredo dentro. Cada ocorrência deveria ser um HMAC.',
      },
      {
        error: 'Publicar o hash ao lado do arquivo e chamar isso de prova de origem',
        consequence: 'Quem altera o arquivo no servidor altera também o hash, e a conferência dá certo.',
        detection: 'Pergunte: se este servidor for invadido, o que impede a troca dos dois? Se a resposta for "nada", falta uma assinatura feita em outro lugar.',
      },
      {
        error: 'Cifrar sem autenticar',
        consequence: 'O atacante altera o conteúdo sem conseguir lê-lo, e o sistema aceita o resultado.',
        detection: 'Em um ambiente de teste, troque um byte do dado cifrado e tente abrir. O programa deve recusar, e não devolver um texto estranho.',
      },
    ],
    realWorldCase: {
      title: 'Flickr: a API que aceitava assinaturas forjadas',
      year: '2009',
      target: 'API do Flickr e aplicativos que a usavam',
      cveOrRef: 'MOCB-01, Thai Duong e Juliano Rizzo',
      impact: 'Um atacante podia enviar pedidos válidos em nome de qualquer aplicativo e, combinando com outras falhas, chegar a contas de usuários. Os autores listaram outros sites que documentavam o mesmo esquema, sem tê-los testado.',
      attackVector: 'A assinatura era o MD5 do segredo seguido dos parâmetros. A falta de separadores permitia trocar a fronteira entre nome e valor, e a extensão do MD5 permitia acrescentar parâmetros sem conhecer o segredo.',
      lesson: 'Use HMAC e assine uma forma sem ambiguidade da mensagem. Um dos sites avisados tentou corrigir verificando só a ordem dos parâmetros, e os pesquisadores mostraram que o ataque continuava possível.',
    },
    quickCheck: {
      question: 'Uma loja envia avisos de pagamento ao seu servidor. Só os dois sistemas precisam conferir a origem. Qual peça usar?',
      options: [
        'SHA-256 do aviso, enviado em um cabeçalho separado do corpo do pedido.',
        'HMAC-SHA-256 do aviso, com uma chave combinada entre os dois.',
        'AES em modo CTR no corpo do aviso, com chave combinada antes.',
        'Base64 do aviso, com o nome da loja no começo da mensagem.',
      ],
      correctIndex: 1,
      explanation: 'O HMAC prova que o aviso veio de quem tem a chave e que não mudou. O hash puro qualquer um calcula. O modo CTR esconde, mas aceita alterações sem avisar. Base64 não usa chave.',
    },
    extraChecks: [
      {
        question: 'Um contrato precisa ser conferido por um cartório que não participa do seu sistema. Por que um MAC não serve?',
        options: [
          'Porque quem confere um MAC também tem a chave e poderia criá-lo.',
          'Porque um MAC só funciona com mensagens curtas, e não com PDFs.',
          'Porque um MAC esconde o texto, e o cartório não conseguiria lê-lo.',
          'Porque um MAC perde a validade quando a mensagem é copiada.',
        ],
        correctIndex: 0,
        explanation: 'A chave do MAC é compartilhada, então o cartório teria o poder de forjar. A assinatura separa quem cria de quem confere. O MAC aceita qualquer tamanho e não esconde nem expira.',
      },
      {
        question: 'Um site publica o instalador e o SHA-256 na mesma página. O que esse hash garante a quem baixa?',
        options: [
          'Que o instalador foi feito pelo fabricante, e não por um invasor.',
          'Que o servidor não foi invadido desde a publicação do arquivo.',
          'Que o instalador está livre de falhas conhecidas pelo fabricante.',
          'Que o arquivo recebido é igual ao que gerou o valor publicado.',
        ],
        correctIndex: 3,
        explanation: 'O hash detecta download corrompido. Quem controla a página troca o arquivo e o valor juntos. Para provar a origem, o fabricante precisa assinar com uma chave que não esteja nesse servidor.',
      },
      {
        question: 'Um sistema cifra o saldo com AES em um modo sem autenticação. Um atacante grava no banco, mas não tem a chave. Qual é o risco?',
        options: [
          'Nenhum, porque sem a chave ele não consegue produzir texto cifrado.',
          'Ele descobre a chave comparando vários saldos cifrados do banco.',
          'Ele altera bytes cifrados, e o sistema aceita outro saldo sem notar.',
          'Ele lê o saldo, porque o AES sem etiqueta não esconde o conteúdo.',
        ],
        correctIndex: 2,
        explanation: 'Sem etiqueta, o sistema decifra qualquer coisa que esteja ali. O sigilo e a chave seguem protegidos, mas a integridade não existe. Uma cifra autenticada recusaria o registro alterado.',
      },
      {
        question: 'Um relatório diz: "os CPFs são protegidos com Base64 antes de ir ao banco". Qual é a avaliação correta?',
        options: [
          'Adequado para dados internos, mas insuficiente para dados de cartão.',
          'Os CPFs estão em claro, porque desfazer a codificação não exige chave.',
          'Adequado, desde que o banco também exija senha para cada consulta.',
          'Os CPFs estão cifrados, mas com um algoritmo antigo que precisa ser trocado.',
        ],
        correctIndex: 1,
        explanation: 'Base64 é uma forma de escrever bytes como texto. Não há chave nem segredo, então não é uma cifra forte nem fraca. A senha do banco é outro controle e não muda esse fato.',
      },
    ],
    sources: [
      { title: 'Duong e Rizzo: falsificação de assinatura na API do Flickr', url: 'https://vnhacker.blogspot.com/2009/09/flickrs-api-signature-forgery.html' },
      { title: 'RFC 2104: HMAC', url: 'https://www.rfc-editor.org/rfc/rfc2104' },
      { title: 'RFC 5116: cifras autenticadas (AEAD)', url: 'https://www.rfc-editor.org/rfc/rfc5116' },
      { title: 'Google: a primeira colisão do SHA-1', url: 'https://security.googleblog.com/2017/02/announcing-first-sha1-collision.html' },
      { title: 'OWASP: armazenamento criptográfico', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html' },
    ],
  },
  {
    id: 'l-16-02',
    title: 'Erros que Quebram Tudo: O Algoritmo Certo, Usado Errado',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'ECB, nonce repetido, sorteio previsível, chave no código e comparação que vaza tempo: como reconhecer cada erro e o que pôr no lugar.',
    objectives: [
      'Reconhecer em código os cinco erros mais comuns de uso de criptografia',
      'Demonstrar o que se perde quando um nonce se repete',
      'Escolher a fonte de aleatoriedade e o lugar da chave em um projeto novo',
    ],
    sections: [
      {
        heading: 'O número sorteado que nunca mudava',
        body: [
          '29 de dezembro de 2010, um congresso de segurança em Berlim. O grupo fail0verflow mostra a conta com que obteve a **chave privada** usada para assinar programas do PlayStation 3.',
          'O algoritmo era o ECDSA, usado até hoje. Cada assinatura exige um número secreto, novo e imprevisível. A Sony usava **sempre o mesmo**.',
          'Com duas assinaturas e álgebra de escola, a chave aparece. Quem a tem assina qualquer programa, e o aparelho aceita como oficial. A matemática do algoritmo continuava perfeita.',
        ],
      },
      {
        heading: 'Cinco erros, um mapa',
        body: [
          'Os erros desta aula têm algo em comum: o programa funciona. Cifra, decifra, passa nos testes. Nada na tela indica o problema. Por isso, é preciso saber procurar.',
        ],
        table: {
          headers: ['Erro', 'O que se vê no código', 'O que se perde', 'O que usar'],
          rows: [
            ['Modo ECB', '`AES/ECB/...`, ou só `AES` em algumas bibliotecas', 'O padrão dos dados aparece', 'GCM ou ChaCha20-Poly1305'],
            ['Nonce repetido', '`nonce = 0`, ou fixo no código', 'O conteúdo e a autenticidade', 'Sorteio ou contador que não volta'],
            ['Sorteio previsível', '`random`, hora do sistema', 'O atacante refaz a chave ou o token', '`secrets`, `/dev/urandom`'],
            ['Chave no código', '`KEY = "..."`', 'Quem lê o código abre tudo', 'Cofre de segredos'],
            ['Comparação comum', '`if mac == recebido`', 'O tempo de resposta dá pistas', '`hmac.compare_digest`'],
          ],
        },
      },
      {
        heading: 'ECB: a mesma entrada, a mesma saída',
        body: [
          'O AES trabalha com blocos de 16 bytes. O modo **ECB** cifra cada bloco sozinho, sem ligação com os outros. Blocos iguais produzem resultados iguais. O conteúdo está escondido, mas a repetição fica à vista.',
          'Em uma imagem, as áreas de cor lisa continuam formando o desenho. Em um banco de dados, duas pessoas com o mesmo salário têm o mesmo valor cifrado, e quem conhece um conhece o outro. No exemplo desta aula, você verá um desenho cifrado que ainda se reconhece.',
          'Modos modernos misturam em cada mensagem um valor que não se repete, o **nonce**, de "número usado uma vez". Assim, o mesmo texto cifrado duas vezes dá resultados diferentes.',
        ],
      },
      {
        heading: 'Nonce repetido: a cifra se desfaz',
        body: [
          'O modo GCM usa o AES para gerar uma sequência de bytes a partir da chave e do nonce. Depois, combina essa sequência com o texto por **XOR**, uma soma bit a bit que se desfaz quando repetida. Mesma chave e mesmo nonce dão a mesma sequência.',
          'Quem combina duas mensagens assim elimina a sequência e fica com a mistura dos dois textos originais. Se conhecer um deles, tem o outro. No GCM há um dano extra: a repetição permite calcular a chave da **etiqueta**, e o atacante passa a forjar mensagens válidas.',
        ],
        diagram: {
          title: 'duas mensagens com o mesmo nonce',
          actors: ['Sistema', 'Rede', 'Atacante'],
          steps: [
            { from: 0, to: 1, label: 'Texto 1 cifrado, nonce 7' },
            { from: 0, to: 1, label: 'Texto 2 cifrado, nonce 7', tone: 'attack' },
            { from: 1, to: 2, label: 'Copia as duas mensagens', tone: 'attack' },
            { from: 2, to: 2, label: 'XOR das duas: a chave some da conta', tone: 'attack' },
            { from: 2, to: 2, label: 'Conhece o texto 1: obtém o texto 2', tone: 'attack' },
          ],
          caption: 'O atacante não descobriu a chave do AES. Não precisou. O nonce não é segredo e pode viajar em claro, mas não pode se repetir com a mesma chave.',
        },
        callout: {
          type: 'warning',
          title: 'O sorteio também tem limite',
          text: 'No GCM, o nonce usual tem 96 bits. Se ele for sorteado, o NIST limita o uso a 2³² mensagens por chave, pouco mais de 4 bilhões. Parece muito, mas um serviço grande chega lá. Troque a chave bem antes, ou use um contador que sobreviva a reinícios.',
        },
      },
      {
        heading: 'De onde vêm as repetições',
        body: [
          'Ninguém escreve "vou repetir o nonce". A repetição chega por caminhos indiretos:',
        ],
        bullets: [
          '**Contador na memória**: o serviço reinicia, e a contagem volta a zero com a mesma chave.',
          '**Máquina virtual copiada**: duas cópias partem do mesmo estado e geram a mesma sequência.',
          '**Dois servidores, uma chave**: cada um conta a partir de um, sem saber do outro.',
          '**Valor derivado do dado**: usar o número do cliente como nonce repete a cada atualização do cadastro.',
          '**Exemplo da internet**: o vetor de zeros do tutorial foi para produção.',
        ],
      },
      {
        heading: 'Aleatório para jogo e aleatório para segurança',
        body: [
          'A função `random` do Python, o `Math.random` do JavaScript e o `java.util.Random` foram feitos para simulação e jogos. Eles calculam uma sequência a partir de uma **semente**. Quem observa saídas suficientes, ou adivinha a semente, prevê as próximas.',
          'Para senha temporária, token de sessão, link de recuperação, chave e nonce, use o gerador do sistema operacional. No Python, é o módulo `secrets`. No JavaScript, `crypto.getRandomValues`. No Java, `SecureRandom`.',
          'O perigo maior é um gerador bom alimentado por pouca coisa. Um token feito com o SHA-256 da hora atual tem aparência perfeita, 64 caracteres sem padrão visível. Mas há só 86.400 segundos em um dia. O atacante testa todos.',
        ],
      },
      {
        heading: 'A chave que mora com o dado',
        body: [
          'Uma chave escrita no código vai para o repositório, para o computador de cada desenvolvedor, para a cópia de segurança e para o aplicativo instalado no celular do cliente. Apagar a linha não resolve: ela continua no **histórico** do Git.',
          'Se uma chave apareceu ali, trate-a como pública. Gere outra, recifre o que ela protegia e só então limpe o histórico. A ordem importa: enquanto a chave velha funcionar, a limpeza é cosmética.',
          'Variável de ambiente é melhor do que código, mas ainda aparece em relatórios de erro e em telas de diagnóstico. A próxima aula mostra o caminho com um cofre.',
        ],
      },
      {
        heading: 'O relógio que entrega o segredo',
        body: [
          'Uma comparação comum de textos para no primeiro caractere diferente. Se o começo estiver certo, ela demora um pouco mais. Com muitas medições, um atacante pode descobrir um MAC válido byte a byte, em vez de testar todas as combinações.',
          'A diferença é minúscula, e a rede atrapalha a medição. Ainda assim, a correção custa uma linha: uma função que percorre tudo, sempre, e só responde no fim.',
          'A mesma ideia vale para mensagens de erro. Se o sistema responde "formato inválido" em um caso e "etiqueta inválida" em outro, ele conta ao atacante até onde chegou. Uma resposta só, para todas as falhas, resolve.',
        ],
      },
      {
        heading: 'Como revisar um projeto em uma hora',
        body: [
          'Você não precisa ser criptógrafo para achar esses erros. Precisa de uma lista e de um buscador de texto.',
        ],
        bullets: [
          'Busque `ECB`, `DES`, `MD5`, `RC4` e `SHA1`. Para cada resultado, pergunte se protege algo ou se é só uma soma de verificação.',
          'Busque `iv`, `nonce` e `salt`. Siga cada um até a origem. Se for constante, é um achado.',
          'Busque `random` e `rand(` perto de `token`, `senha`, `codigo` e `chave`.',
          'Rode uma ferramenta de busca de segredos no histórico inteiro, e não só na versão atual.',
          'Cifre o mesmo texto duas vezes, em teste. Resultados iguais indicam ECB ou nonce fixo.',
        ],
      },
    ],
    workedExample: {
      title: 'um desenho cifrado que ainda se vê',
      intro: 'Vamos cifrar um desenho com ECB e com um nonce sorteado, e depois quebrar um nonce repetido. O programa usa Python e o comando `openssl`, e funciona com OpenSSL e com o LibreSSL do macOS. O comando `openssl enc` não oferece GCM. Usamos o modo CTR, que é a parte do GCM que cifra, sem a etiqueta.',
      steps: [
        {
          text: 'Prepare a função que cifra e um desenho em que cada ponto ocupa um bloco inteiro do AES, com 16 bytes.',
          code: `import secrets, subprocess

chave = secrets.token_hex(32)

def aes(modo, dados, iv=None):
    cmd = ["openssl", "enc", f"-aes-256-{modo}", "-K", chave, "-nopad"]
    if iv:
        cmd += ["-iv", iv]
    return subprocess.run(cmd, input=dados, capture_output=True, check=True).stdout

desenho = """
................
..############..
..#..........#..
..#..##..##..#..
..#..........#..
..#..#....#..#..
..#...####...#..
..############..
................
""".split()
imagem = "".join(desenho).encode()
pixels = b"".join(bytes([p]) * 16 for p in imagem)   # um bloco de AES por ponto`,
        },
        {
          text: 'Mostre o resultado cifrado dando uma letra a cada bloco diferente. Blocos iguais recebem a mesma letra.',
          code: `def mostrar(cifrado, largura=16):
    blocos = [cifrado[i:i + 16] for i in range(0, len(cifrado), 16)]
    nomes = {}
    letras = [nomes.setdefault(b, chr(65 + len(nomes) % 26)) for b in blocos]
    for i in range(0, len(letras), largura):
        print("".join(letras[i:i + largura]))
    print(len(nomes), "blocos diferentes em", len(blocos))

mostrar(aes("ecb", pixels))
# AAAAAAAAAAAAAAAA
# AABBBBBBBBBBBBAA
# AABAAAAAAAAAABAA
# AABAABBAABBAABAA
# AABAAAAAAAAAABAA
# AABAABAAAABAABAA
# AABAAABBBBAAABAA
# AABBBBBBBBBBBBAA
# AAAAAAAAAAAAAAAA
# 2 blocos diferentes em 144`,
        },
        {
          text: 'Repita com um nonce sorteado. Todos os 144 blocos ficam diferentes, e o rosto some.',
          code: `nonce = secrets.token_hex(16)
mostrar(aes("ctr", pixels, nonce))  # termina com: 144 blocos diferentes em 144`,
        },
        {
          text: 'Agora erre de propósito: cifre duas ordens com o mesmo nonce. Quem tem os dois textos cifrados e conhece a primeira ordem lê a segunda, sem a chave.',
          code: `m1 = b"PAGAR 0100 REAIS A JOANA"
m2 = b"PAGAR 9000 REAIS A PEDRO"
c1, c2 = aes("ctr", m1, nonce), aes("ctr", m2, nonce)
xor = lambda a, b: bytes(x ^ y for x, y in zip(a, b))
print(xor(xor(c1, c2), m1))  # b'PAGAR 9000 REAIS A PEDRO'`,
        },
        {
          text: 'Por fim, altere a primeira ordem sem a chave. Falta uma etiqueta, e o destinatário decifra um valor que ninguém enviou.',
          code: `adulterado = xor(c1, xor(b"PAGAR 0100", b"PAGAR 9100") + bytes(14))
print(aes("ctr", adulterado, nonce))  # b'PAGAR 9100 REAIS A JOANA'`,
        },
      ],
      conclusion: 'Foram três falhas com a mesma cifra e uma chave perfeita de 256 bits. O GCM corrige a terceira, porque a etiqueta denuncia a alteração. A segunda continua existindo no GCM: se o nonce se repetir, até a etiqueta deixa de proteger.',
    },
    commonErrors: [
      {
        error: 'Usar nonce fixo "porque o teste compara a saída"',
        consequence: 'O valor de teste vai para produção, e todas as mensagens passam a dividir a mesma sequência.',
        detection: 'Cifre o mesmo texto duas vezes no ambiente de produção. Se a saída for igual, o nonce é constante.',
      },
      {
        error: 'Atualizar a biblioteca e manter as chaves antigas',
        consequence: 'As chaves geradas durante a falha continuam previsíveis, mesmo com o programa corrigido.',
        detection: 'Depois de uma falha de geração, compare a data de criação de cada chave com o período afetado. Troque todas as que estiverem dentro.',
      },
      {
        error: 'Gerar códigos de recuperação com a função de sorteio comum',
        consequence: 'O atacante pede alguns códigos para a própria conta, deduz a sequência e prevê o código da vítima.',
        detection: 'Procure `random.` e `Math.random` nos arquivos de login. Peça dez códigos seguidos e confira também quantos valores possíveis existem.',
      },
    ],
    browserLab: cryptoLab,
    realWorldCase: {
      title: 'OpenSSL no Debian: 32.768 chaves possíveis',
      year: '2008',
      target: 'Sistemas Debian, Ubuntu e derivados',
      cveOrRef: 'CVE-2008-0166',
      impact: 'Chaves de SSH, certificados e chaves de VPN geradas entre setembro de 2006 e 13 de maio de 2008 eram previsíveis. Máquinas com outros sistemas também foram afetadas, quando aceitavam uma chave criada em um Debian.',
      attackVector: 'Uma mudança feita só no pacote do Debian retirou linhas que ferramentas de análise apontavam como suspeitas. Uma delas misturava dados aleatórios ao gerador. Sobrou como semente o número do processo, que ia no máximo a 32.768. Dava para gerar todas as chaves com antecedência.',
      lesson: 'Atualizar o pacote não bastava: cada chave precisou ser trocada. O caso mostra também que nenhum teste comum acusa um gerador fraco, porque as chaves funcionam normalmente. Mudança em código criptográfico pede revisão de quem conhece o assunto.',
    },
    quickCheck: {
      question: 'Um serviço usa AES-GCM com um contador como nonce, guardado só na memória. A chave é fixa. O que acontece quando ele reinicia?',
      options: [
        'As mensagens antigas ficam ilegíveis, porque o contador foi perdido.',
        'Nada, porque o GCM detecta a repetição e recusa a operação.',
        'Os nonces se repetem, e o sigilo e a autenticidade ficam em risco.',
        'A chave muda sozinha, e os clientes precisam se conectar de novo.',
      ],
      correctIndex: 2,
      explanation: 'A contagem volta ao início com a mesma chave. O GCM não guarda histórico, então aceita a repetição sem aviso. As mensagens antigas ainda abrem, porque o nonce viaja com elas.',
    },
    extraChecks: [
      {
        question: 'Uma tabela tem 5.000 funcionários e a coluna de cargo cifrada. Só existem 12 valores diferentes na coluna. O que isso indica?',
        options: [
          'Uma cifra determinística, como o ECB, que revela quem tem o mesmo cargo.',
          'Uma cifra correta, já que poucos cargos geram poucos textos cifrados.',
          'Uma falha do banco de dados, que compactou a coluna depois de cifrar os valores.',
          'Uma chave curta demais, que só consegue produzir 12 saídas possíveis.',
        ],
        correctIndex: 0,
        explanation: 'Com um nonce por registro, haveria 5.000 valores diferentes. A repetição mostra quem tem cargo igual e permite deduzir o resto. O número de saídas não depende do tamanho da chave.',
      },
      {
        question: 'Um link de recuperação usa `sha256(hora em segundos)`. O resultado tem 64 caracteres. Qual é a força real?',
        options: [
          'Alta, porque o SHA-256 não pode ser invertido por nenhum atacante.',
          'Alta, porque 64 caracteres hexadecimais somam 256 bits de sorteio.',
          'Média, porque o atacante precisaria conhecer o endereço da vítima.',
          'Baixa, porque o atacante testa os poucos segundos em que foi criado.',
        ],
        correctIndex: 3,
        explanation: 'Ninguém precisa inverter o hash. Basta calcular o valor para cada segundo provável e comparar. O tamanho da saída esconde quão pouco entrou no cálculo. O e-mail da vítima o atacante já tem.',
      },
      {
        question: 'Uma chave de cifra foi enviada por engano ao repositório há três meses. Qual é a primeira medida eficaz?',
        options: [
          'Apagar a linha e registrar uma nova versão com a correção.',
          'Gerar outra chave e recifrar os dados que a antiga protegia.',
          'Reescrever o histórico do Git e avisar toda a equipe da mudança.',
          'Tornar o repositório privado e revisar a lista de acessos.',
        ],
        correctIndex: 1,
        explanation: 'Alguém pode ter copiado a chave, e só a troca a torna inútil. Limpar o histórico e fechar o acesso ajudam depois, mas não alcançam as cópias que já existem.',
      },
      {
        question: 'Qual foi o erro que expôs a chave de assinatura do PlayStation 3?',
        options: [
          'Uma chave privada curta, descoberta por testes em computadores comuns.',
          'Um hash com colisões, que aceitava dois programas com a mesma assinatura.',
          'Um valor que devia ser novo a cada assinatura e era sempre o mesmo.',
          'Uma cópia da chave privada, esquecida dentro da memória do aparelho.',
        ],
        correctIndex: 2,
        explanation: 'Com o valor repetido, duas assinaturas formam um sistema de equações que se resolve à mão. A chave não estava no aparelho nem era curta, e o hash não teve colisão.',
      },
    ],
    sources: [
      { title: 'fail0verflow no 27C3: slides sobre consoles (PDF)', url: 'https://fahrplan.events.ccc.de/congress/2010/Fahrplan/attachments/1780_27c3_console_hacking_2010.pdf' },
      { title: 'HD Moore: a falha do OpenSSL no Debian', url: 'https://hdm.io/tools/debian-openssl/' },
      { title: 'LWN: aviso do Debian sobre chaves do OpenSSH', url: 'https://lwn.net/Articles/282287/' },
      { title: 'NIST SP 800-38D: o modo GCM', url: 'https://csrc.nist.gov/pubs/sp/800/38/d/final' },
      { title: 'Cryptopals: exercícios de criptografia', url: 'https://cryptopals.com/' },
    ],
  },
  ...cryptoLessonsPart2,
];

export const cryptoModule: CourseModule = {
  id: 'mod-16',
  number: 'B4',
  title: 'Base: Criptografia, Certificados & Pós-Quântica',
  subtitle: 'Escolher a peça certa, reconhecer o uso errado, guardar senhas, operar uma autoridade certificadora e planejar a troca de algoritmos, com dois laboratórios.',
  category: 'fundamentos',
  aiFocus: false,
  icon: 'Lock',
  accentColor: 'emerald',
  estimatedHours: 240 / 60,
  tags: ['AES-GCM', 'HMAC', 'Argon2id', 'PKI', 'mTLS', 'ACME', 'ML-KEM', 'ML-DSA'],
  lessons,
};

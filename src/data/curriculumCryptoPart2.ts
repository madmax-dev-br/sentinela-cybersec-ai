import { Lesson } from '../types/course';

export const cryptoLessonsPart2: Lesson[] = [
  {
    id: 'l-16-03',
    title: 'Senhas e Segredos: Guardar o que não Pode Vazar',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como guardar senhas de usuários para que o vazamento do banco não entregue as contas, e como administrar os segredos que os sistemas usam entre si.',
    objectives: [
      'Configurar uma função de senha com sal e custo adequados e aumentá-los com o tempo',
      'Separar o que deve ser conferido do que deve ser recuperado',
      'Trocar um segredo em produção sem parar o serviço',
    ],
    sections: [
      {
        heading: 'A dica entregava a senha',
        body: [
          'Outubro de 2013. A Adobe confirma o roubo de dados de pelo menos 38 milhões de usuários ativos. O arquivo que circula na internet tem mais de 150 milhões de registros.',
          'As senhas estavam **cifradas**, sem sal e com a mesma chave. Quem tinha a mesma senha tinha o mesmo texto cifrado. Ao lado dele, em claro, ficava a dica escrita pelo usuário.',
          'Ninguém precisou da chave. Bastou agrupar os valores iguais e ler as dicas, presentes em mais de 109 milhões de registros.',
        ],
      },
      {
        heading: 'Conferir ou recuperar?',
        body: [
          'Antes de guardar qualquer segredo, faça uma pergunta: o sistema precisa **ler** esse valor de novo? A resposta divide tudo em dois grupos.',
          'A senha de um usuário só precisa ser conferida. Guarde o resultado de uma função sem volta. A senha com que seu programa entra no banco de dados precisa ser lida, porque será enviada. Essa vai cifrada, em um cofre.',
        ],
        table: {
          headers: ['Segredo', 'O sistema precisa ler?', 'Como guardar'],
          rows: [
            ['Senha de usuário', 'Não', 'Argon2id, com sal por usuário'],
            ['Token de API que você emite', 'Não', 'SHA-256 de um valor sorteado longo'],
            ['Código de recuperação de MFA', 'Não', 'Função de senha, e uso único'],
            ['Senha do banco de dados', 'Sim', 'Cofre de segredos'],
            ['Chave de um fornecedor', 'Sim', 'Cofre de segredos, com troca programada'],
            ['Semente do aplicativo autenticador', 'Sim', 'Cifrada, com a chave fora do banco'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Por que o token pode usar SHA-256',
          text: 'Um token sorteado com 32 bytes tem combinações demais para qualquer lista. A função lenta existe para compensar a fraqueza das **senhas escolhidas por pessoas**. Sem essa fraqueza, o hash rápido basta e poupa o servidor.',
        },
      },
      {
        heading: 'Três ingredientes: sal, custo e memória',
        body: [
          'O **sal** é um valor sorteado para cada usuário e guardado ao lado do resultado. Ele não é secreto. Com sal, duas senhas iguais dão resultados diferentes, e o atacante precisa atacar cada conta separadamente. Tabelas prontas deixam de servir.',
          'O **custo** é a lentidão proposital. Um décimo de segundo a mais não incomoda quem faz login. Para quem testa bilhões de senhas, vira anos.',
          'A **memória** ataca o equipamento do adversário. Placas de vídeo têm milhares de núcleos, mas pouca memória para cada um. Uma função que exige megabytes por tentativa ocupa a placa com poucas tentativas ao mesmo tempo. O **Argon2id** foi desenhado com essa ideia.',
        ],
        diagram: {
          title: 'login com função de senha',
          actors: ['Usuário', 'Servidor', 'Banco', 'Quem roubou o banco'],
          steps: [
            { from: 0, to: 1, label: 'Senha, por TLS' },
            { from: 1, to: 2, label: 'Busca sal e parâmetros' },
            { from: 2, to: 1, label: 'Sal, custo e resultado guardado' },
            { from: 1, to: 1, label: 'Recalcula uma vez e compara', tone: 'defense' },
            { from: 2, to: 3, label: 'Cópia de todos os registros', tone: 'attack' },
            { from: 3, to: 3, label: 'Repete o custo a cada palpite, por conta', tone: 'attack' },
          ],
          caption: 'O servidor paga o custo uma vez por login. O atacante paga por palpite e por usuário. Senhas muito comuns ainda caem, porque estão no começo de qualquer lista.',
        },
      },
      {
        heading: 'Quais números usar',
        body: [
          'A OWASP publica valores mínimos e os revisa. Em dezembro de 2026, eles são os da tabela. Trate-os como piso: meça no seu servidor e suba até o login levar o tempo que você aceita.',
        ],
        table: {
          headers: ['Função', 'Mínimo da OWASP', 'Quando usar'],
          rows: [
            ['Argon2id', '19 MiB de memória, 2 passagens, paralelismo 1', 'Primeira escolha em sistemas novos'],
            ['scrypt', 'Custo 2¹⁷, blocos de 8, paralelismo 1', 'Quando não há Argon2id'],
            ['bcrypt', 'Fator 10, senha de até 72 bytes', 'Sistemas antigos que já o usam'],
            ['PBKDF2-HMAC-SHA-256', '600.000 repetições', 'Quando a certificação FIPS 140 é exigida'],
          ],
        },
      },
      {
        heading: 'Custo alto também é uma porta',
        body: [
          'Uma função que consome 100 MiB por login permite que alguém derrube o servidor pedindo mil logins ao mesmo tempo. Limite as tentativas por conta e por origem **antes** do cálculo e controle quantos cálculos rodam juntos.',
          'Cuidado também com o bcrypt, que ignora em silêncio o que passa de 72 bytes na maioria das implementações. Uma frase-senha longa em acentos chega lá mais rápido do que parece, porque um caractere acentuado ocupa dois bytes.',
        ],
      },
      {
        heading: 'Pimenta: um segredo fora do banco',
        body: [
          'A **pimenta** é uma chave única, usada junto da função de senha e guardada **fora** do banco, em um cofre. Quem leva só o banco não consegue testar nem a senha "123456", porque falta um pedaço do cálculo.',
          'Ela complementa o sal e não o substitui. E traz uma obrigação: se vazar, você precisa trocar as senhas de todos, porque o servidor não consegue refazer o cálculo sem a senha original. Guarde um número de versão da pimenta em cada registro desde o começo.',
        ],
      },
      {
        heading: 'Regras de senha que ajudam',
        body: [
          'A melhor função do mundo não salva "senha123". O NIST, na revisão 4 da SP 800-63B, mudou o que se deve exigir das pessoas:',
        ],
        bullets: [
          'Mínimo de **15 caracteres** quando a senha é o único fator, e de 8 quando há um segundo.',
          'Nada de exigir maiúscula, número e símbolo. A regra gera `Senha@2026`.',
          'Nada de troca periódica. Troque quando houver sinal de vazamento.',
          'Compare com uma **lista de senhas vazadas e comuns** e recuse, explicando o motivo.',
          'Aceite colar, para que gerenciadores de senhas funcionem.',
          'Nunca peça dica. A da Adobe entregava a resposta.',
        ],
      },
      {
        heading: 'Segredos de sistemas: o cofre',
        body: [
          'Um **cofre de segredos** guarda valores cifrados, controla quem lê cada um e registra cada leitura. O programa se identifica ao cofre e recebe só o que precisa, quando precisa. AWS, Azure e Google Cloud têm o seu, e há opções que você mesmo opera.',
          'Fica a pergunta: com que credencial o programa se identifica ao cofre? Se for outra senha em um arquivo, o problema mudou de lugar. A saída é a **identidade da própria plataforma**: a máquina virtual, o container ou a função recebe do provedor uma identidade temporária, e ninguém digita nada.',
          'O passo seguinte é não ter segredo fixo. Vários cofres criam uma conta de banco de dados na hora, válida por uma hora, para cada programa. Um vazamento de ontem já não vale hoje. O módulo 11 aprofunda essas contas de máquina.',
        ],
      },
      {
        heading: 'Rotação sem queda',
        body: [
          'Trocar um segredo dá medo quando ninguém sabe quem o usa. O medo adia a troca, e a chave completa cinco anos. A técnica é aceitar **duas chaves ao mesmo tempo** por um período curto:',
        ],
        bullets: [
          '**Crie** a chave nova e faça o serviço aceitar as duas.',
          '**Distribua** a nova aos programas que a usam, pelo cofre.',
          '**Observe** os registros até que ninguém mais use a antiga.',
          '**Desative** a antiga, sem apagar, e espere um ciclo completo, incluindo o fechamento do mês.',
          '**Apague** e anote a data. Na próxima vez, será rotina.',
        ],
      },
      {
        heading: 'No dia do vazamento',
        body: [
          'Se o banco de usuários vazou, a função de senha compra **tempo**, e não imunidade. Use esse tempo: invalide as sessões, exija senha nova no próximo acesso, avise os usuários com clareza e vigie tentativas de login com senhas corretas vindas de lugares novos.',
          'Diga às pessoas para trocarem a senha também em outros sites, se a repetiam. É ali que a maior parte do dano acontece.',
        ],
      },
    ],
    workedExample: {
      title: 'guardar, conferir e fortalecer senhas antigas',
      intro: 'A biblioteca padrão do Python não traz Argon2id. Ela traz o `scrypt`, a segunda opção da OWASP, quando o Python usa o OpenSSL. O Python que vem com o macOS usa o LibreSSL e não tem essa função; instale o de python.org ou do Homebrew. Em um projeto real, prefira a biblioteca `argon2-cffi`.',
      steps: [
        {
          text: 'Calcule com os parâmetros recomendados: custo 2¹⁷, blocos de 8 e paralelismo 1. São cerca de 128 MiB por cálculo. O `maxmem` autoriza esse uso.',
          code: `import base64, hashlib, hmac, secrets, time

ATUAL = (17, 8, 1)  # custo 2**17, blocos de 8, paralelismo 1

def derivar(senha, sal, custo, r, p):
    n = 2 ** custo
    return hashlib.scrypt(senha.encode(), salt=sal, n=n, r=r, p=p,
                          maxmem=256 * n * r, dklen=32)`,
        },
        {
          text: 'Grave os parâmetros e o sal junto do resultado. É isso que permite aumentar o custo no futuro sem invalidar ninguém.',
          code: `def guardar(senha, params=ATUAL):
    sal = secrets.token_bytes(16)
    b64 = lambda b: base64.b64encode(b).decode()
    return "$".join(["scrypt", *map(str, params), b64(sal), b64(derivar(senha, sal, *params))])

def entrar(senha, registro):
    """Devolve (senha certa?, registro novo se os parâmetros envelheceram)."""
    _, *params, sal, esperado = registro.split("$")
    params = tuple(map(int, params))
    calculado = derivar(senha, base64.b64decode(sal), *params)
    if not hmac.compare_digest(calculado, base64.b64decode(esperado)):
        return False, None
    return True, guardar(senha) if params != ATUAL else None`,
        },
        {
          text: 'Confira: a mesma senha gera dois registros diferentes, e um caractere a menos é recusado.',
          code: `a, b = guardar("tres-tigres"), guardar("tres-tigres")
print(a[:14], a != b)              # scrypt$17$8$1$ True
print(entrar("tres-tigres", a))    # (True, None)
print(entrar("tres-tigre", a))     # (False, None)`,
        },
        {
          text: 'Simule um registro antigo, com custo 2¹⁴. O login funciona e devolve um registro mais forte para gravar no lugar. O momento do login é o único em que o servidor tem a senha em mãos.',
          code: `antigo = guardar("tres-tigres", (14, 8, 1))
certa, novo = entrar("tres-tigres", antigo)
print(certa, novo[:14])            # True scrypt$17$8$1$`,
        },
        {
          text: 'Meça a diferença para um hash comum.',
          code: `def por_segundo(f, vezes):
    t = time.perf_counter()
    for _ in range(vezes):
        f()
    return vezes / (time.perf_counter() - t)

sal = secrets.token_bytes(16)
rapido = por_segundo(lambda: hashlib.sha256(sal + b"tres-tigres").digest(), 200_000)
lento = por_segundo(lambda: derivar("tres-tigres", sal, *ATUAL), 5)
print(f"SHA-256: {rapido:,.0f} por segundo; scrypt: {lento:.1f} por segundo")`,
        },
        { text: 'No computador em que o exemplo foi escrito, com um núcleo: milhões de SHA-256 por segundo contra cerca de quatro cálculos de scrypt. O seu resultado será outro, mas a distância será parecida.' },
      ],
      conclusion: 'Quem nunca mais faz login fica com o registro fraco para sempre. Defina um prazo: depois dele, apague o registro antigo e peça uma redefinição de senha.',
    },
    commonErrors: [
      {
        error: 'Cifrar senhas de usuários em vez de aplicar uma função sem volta',
        consequence: 'Uma única chave abre todas as contas, e o administrador consegue ler a senha de qualquer pessoa.',
        detection: 'Peça a recuperação da sua própria senha. Se o sistema a enviar por e-mail, ela está guardada de forma reversível.',
      },
      {
        error: 'Fixar os parâmetros no código e nunca revisá-los',
        consequence: 'O custo escolhido em 2015 protege contra os computadores de 2015.',
        detection: 'Leia um registro do banco e veja o custo gravado. Compare com a tabela atual da OWASP e meça o tempo de um login.',
      },
      {
        error: 'Usar o mesmo segredo em desenvolvimento, teste e produção',
        consequence: 'O vazamento do ambiente mais descuidado abre o mais importante.',
        detection: 'Compare os hashes dos segredos de cada ambiente, sem exibir os valores. Dois iguais são um problema para hoje.',
      },
    ],
    realWorldCase: {
      title: 'Adobe: a cifra que agrupava as senhas',
      year: '2013',
      target: 'Contas de clientes da Adobe',
      impact: 'A empresa confirmou cerca de 38 milhões de usuários ativos com senhas cifradas expostas. Um pesquisador importou quase 153 milhões de registros do arquivo publicado. Mais de 109 milhões deles tinham dica de senha.',
      attackVector: 'Depois da invasão, o arquivo com identificador, e-mail, senha cifrada e dica se tornou público. Como senhas iguais davam o mesmo resultado, as dicas de milhares de pessoas descreviam a mesma senha. Para a dica "color", os três valores mais comuns correspondiam, com boa segurança, a vermelho, verde e azul.',
      lesson: 'Senha não se cifra: usa-se uma função lenta, com sal por usuário. E tudo o que descreve a senha, como a dica, merece a mesma proteção dela. O melhor é não guardar.',
    },
    quickCheck: {
      question: 'Seu sistema guarda senhas com bcrypt de custo 8. Você quer passar para Argon2id sem incomodar os usuários. O que fazer?',
      options: [
        'Converter todos os registros à noite, a partir dos resultados do bcrypt.',
        'Decifrar as senhas com a chave do bcrypt e gravá-las com Argon2id.',
        'Manter o bcrypt para todos, já que trocar a função exige senhas novas.',
        'Recalcular com Argon2id no próximo login de cada um, com prazo final.',
      ],
      correctIndex: 3,
      explanation: 'No login, o servidor recebe a senha e pode calcular o novo registro. O bcrypt não tem chave nem volta, então não há como converter ou decifrar o que está guardado. Manter o custo 8 deixa a proteção abaixo do mínimo.',
    },
    extraChecks: [
      {
        question: 'O banco vazou com senhas em Argon2id e sal por usuário. O que o atacante ainda consegue?',
        options: [
          'Usar uma tabela pronta, que resolve todas as contas de uma vez.',
          'Testar palpites em cada conta e achar as senhas mais comuns.',
          'Reverter o cálculo, porque o sal foi roubado junto com o banco.',
          'Nada, porque o resultado do Argon2id não contém a senha original.',
        ],
        correctIndex: 1,
        explanation: 'O sal obriga a trabalhar conta por conta e inutiliza tabelas, mas "123456" cai no primeiro palpite. O sal é público por projeto e não permite inverter nada. A função ganha tempo, sem eliminar o risco.',
      },
      {
        question: 'Você emite tokens de API sorteados com 32 bytes. Como guardá-los no banco?',
        options: [
          'O SHA-256 do token, porque ele já tem sorteio suficiente.',
          'O token em texto claro, porque ele não é uma senha de pessoa.',
          'O token cifrado, com a chave gravada em outra tabela do banco.',
          'O token em Base64, para que não apareça direto nas consultas.',
        ],
        correctIndex: 0,
        explanation: 'Um valor sorteado desse tamanho não está em lista alguma, e o hash rápido basta para conferir. Em claro ou em Base64, quem lê o banco usa o token. A chave no mesmo banco vaza junto.',
      },
      {
        question: 'Uma chave de fornecedor é usada por oito sistemas e nunca foi trocada. Qual sequência evita a parada?',
        options: [
          'Apagar a antiga, criar a nova e corrigir os sistemas que falharem.',
          'Trocar em um domingo, nos oito sistemas ao mesmo tempo, sem aviso.',
          'Criar a nova, aceitar as duas, migrar, observar e desativar a antiga.',
          'Criar uma chave por sistema e manter a antiga como reserva permanente.',
        ],
        correctIndex: 2,
        explanation: 'O período com duas chaves separa a troca da migração, e o registro mostra quem ainda usa a antiga. Uma chave por sistema é uma boa ideia, mas manter a antiga ativa conserva o risco inteiro.',
      },
      {
        question: 'O programa lê a senha do banco em um cofre, e a senha do cofre está em um arquivo de configuração. Como melhorar?',
        options: [
          'Cifrar o arquivo de configuração com uma chave guardada ao lado.',
          'Trocar a senha do cofre por uma mais longa, com símbolos e números.',
          'Mover a senha do cofre para uma variável de ambiente do servidor.',
          'Usar a identidade que a plataforma dá à máquina para abrir o cofre.',
        ],
        correctIndex: 3,
        explanation: 'A identidade da plataforma é temporária e não precisa ser gravada. As outras opções mantêm um segredo fixo no servidor, em outro lugar ou com outro formato.',
      },
    ],
    sources: [
      { title: 'OWASP: armazenamento de senhas', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
      { title: 'OWASP: gestão de segredos', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
      { title: 'NIST SP 800-63B, revisão 4', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
      { title: 'Troy Hunt: as dicas de senha da Adobe', url: 'https://www.troyhunt.com/adobe-credentials-and-serious/' },
      { title: 'Krebs: o vazamento da Adobe', url: 'https://krebsonsecurity.com/2013/10/adobe-breach-impacted-at-least-38-million-users/' },
    ],
  },
  {
    id: 'l-16-04',
    title: 'Certificados e PKI: Quem Garante que a Chave é Sua',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como a confiança passa de uma raiz até um servidor, por que revogar funciona mal, como os prazos curtos mudam a operação e quando criar a sua própria autoridade.',
    objectives: [
      'Seguir uma cadeia de certificados e localizar o ponto em que ela quebra',
      'Escolher entre autoridade pública e interna para cada uso',
      'Planejar a renovação automática com margem para falhas',
    ],
    sections: [
      {
        heading: 'O certificado do Google que o Google não pediu',
        body: [
          '28 de agosto de 2011. Um usuário do Gmail conta em um fórum que o Chrome bloqueou a página. O certificado valia para `*.google.com` e vinha da **DigiNotar**, uma autoridade holandesa.',
          'O Google nunca o pediu. Um invasor tinha entrado na DigiNotar em junho e emitido centenas de certificados falsos. A empresa descobriu em julho, revogou os que encontrou e deu o caso por contido.',
          'Aquele escapou. Foi usado por semanas para interceptar cerca de 300 mil usuários, quase todos no Irã.',
        ],
      },
      {
        heading: 'A corrente de assinaturas',
        body: [
          'Um **certificado** é uma frase assinada: "esta chave pública pertence a este nome, até esta data, para este uso". Quem assina é uma **autoridade certificadora**. O conjunto de autoridades, regras e certificados se chama **PKI**, infraestrutura de chaves públicas.',
          'Seu sistema já vem com uma lista de autoridades **raiz**. A chave delas fica desligada da rede e quase nunca é usada. Ela assina autoridades **intermediárias**, que trabalham todos os dias e assinam os certificados dos sites. Se uma intermediária cair, a raiz a revoga e cria outra, sem que bilhões de aparelhos precisem mudar.',
        ],
        diagram: {
          title: 'um navegador segue a corrente',
          actors: ['Servidor', 'Navegador', 'Lista de raízes'],
          steps: [
            { from: 0, to: 1, label: 'Certificado do site e da intermediária' },
            { from: 1, to: 1, label: 'O nome e a data conferem?', tone: 'defense' },
            { from: 1, to: 1, label: 'A intermediária assinou o do site?', tone: 'defense' },
            { from: 1, to: 2, label: 'Quem assinou a intermediária está aqui?' },
            { from: 2, to: 1, label: 'Sim: raiz conhecida' },
            { from: 0, to: 1, label: 'Prova que tem a chave privada', tone: 'defense' },
          ],
          caption: 'O certificado é público e pode ser copiado. O último passo é o que separa o dono do certificado de quem só tem uma cópia.',
        },
      },
      {
        heading: 'Ler um certificado',
        body: [
          'O comando `openssl x509 -in arquivo.crt -noout -text` mostra tudo. Cinco campos resolvem a maioria dos problemas.',
        ],
        table: {
          headers: ['Campo', 'O que diz', 'Erro que ele explica'],
          rows: [
            ['Subject Alternative Name', 'Os nomes para os quais vale', 'O nome acessado não está na lista'],
            ['Validity', 'Início e fim', 'Vencido, ou relógio do computador errado'],
            ['Issuer', 'Quem assinou', 'Falta a intermediária no servidor'],
            ['Basic Constraints', 'Se pode assinar outros', 'Certificado comum usado como autoridade'],
            ['Extended Key Usage', 'Servidor, cliente, código ou e-mail', 'Certificado certo, usado no papel errado'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Funciona no navegador e falha no programa',
          text: 'Esse sintoma quase sempre indica que o servidor não envia a **intermediária**. Navegadores costumam ter uma cópia guardada ou saber buscá-la, e muitos programas não fazem isso. Configure o servidor com a cadeia completa, em geral o arquivo `fullchain.pem`.',
        },
      },
      {
        heading: 'Revogar é difícil',
        body: [
          'Se a chave privada vaza, o certificado precisa morrer antes do prazo. A autoridade publica uma **CRL**, uma lista de números revogados. Também existe o **OCSP**, em que o cliente pergunta por um certificado específico.',
          'Os dois decepcionam. A pergunta do OCSP conta à autoridade qual site cada pessoa visita. Se a resposta não chega, a maioria dos navegadores segue em frente, e basta ao atacante bloquear a consulta. O Chrome não faz essas consultas no uso comum: recebe do Google uma lista própria com revogações de emergência.',
          'A Let\'s Encrypt desligou o OCSP em 6 de agosto de 2025 e hoje publica só CRLs. Se algum sistema seu exige resposta de OCSP para aceitar um certificado, verifique isso já.',
          'A saída que a indústria escolheu é encurtar a vida do certificado. Um que vence em dias quase não precisa ser revogado.',
        ],
      },
      {
        heading: 'Prazos: o calendário até 2029',
        body: [
          'A aula B2.3 apresentou a redução. Para planejar, você precisa também da segunda coluna: por quanto tempo a autoridade pode **reaproveitar a prova** de que o domínio é seu. Em 2029, quase toda renovação exigirá provar de novo.',
        ],
        table: {
          headers: ['Emitido a partir de', 'Validade máxima', 'Reuso da prova de domínio'],
          rows: [
            ['15 de março de 2026', '200 dias', '200 dias'],
            ['15 de março de 2027', '100 dias', '100 dias'],
            ['15 de março de 2029', '47 dias', '10 dias'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'A Let\'s Encrypt vai mais rápido',
          text: 'O perfil padrão passa de 90 para 64 dias em 10 de fevereiro de 2027 e para 45 dias em 16 de fevereiro de 2028. Uma tarefa agendada para renovar "a cada 60 dias" vai parar de funcionar. Desde janeiro de 2026, também há certificados de cerca de seis dias, para quem pedir.',
        },
      },
      {
        heading: 'Renovar sem ninguém por perto',
        body: [
          'O **ACME** é o protocolo dessa automação. Seu servidor pede um certificado, a autoridade lança um desafio, como publicar um arquivo no site ou um registro no DNS, confere o resultado e emite. O programa instala o certificado e recarrega o serviço.',
          'Prefira a renovação por **fração da validade**, tentando todo dia a partir de dois terços do prazo. O ACME ganhou ainda uma extensão, a **ARI**, em que a autoridade diz qual é a melhor janela. Isso ajuda quando ela precisa revogar muitos certificados de uma vez e quer que você troque antes.',
        ],
        bullets: [
          'O desafio por DNS exige uma credencial que altera o domínio. Limite-a a um único registro ou delegue esse nome a uma zona separada.',
          'Recarregar o serviço faz parte da renovação. O arquivo novo no disco não ajuda se o programa continua com o antigo na memória.',
          'Crie um alerta que independa do renovador, como o da aula B2.3.',
        ],
      },
      {
        heading: 'mTLS: o cliente também se identifica',
        body: [
          'No TLS comum, só o servidor prova quem é. No **mTLS**, visto na aula 02.1, o cliente também apresenta um certificado. É uma boa opção entre sistemas: não há senha para vazar em um log, e a chave privada nunca é enviada.',
          'Aqui há uma mudança recente. As autoridades públicas estão deixando de emitir certificados para clientes. A Let\'s Encrypt encerrou esse uso em 8 de julho de 2026, por exigência do programa de raízes do Chrome. Para mTLS, use uma autoridade **sua**.',
          'E faz sentido. Se o seu servidor aceitasse clientes de uma autoridade pública, qualquer pessoa com um domínio teria um certificado aceito. Com uma autoridade própria, só entra quem você emitiu.',
          'Falta um cuidado: certificado válido não significa permissão. Depois de validar, confira **qual** sistema está do outro lado e o que ele pode fazer.',
        ],
      },
      {
        heading: 'Operar a própria autoridade',
        body: [
          'Criar uma autoridade leva um minuto. Cuidar dela é o trabalho. Quem tem a chave da raiz se passa por qualquer sistema da empresa.',
        ],
        bullets: [
          'Guarde a raiz **fora da rede**, em um módulo de hardware ou em um serviço de cofre. O dia a dia fica com uma intermediária.',
          'Emita por poucos dias ou semanas, de forma automática. Assim, a revogação vira exceção.',
          'Restrinja cada certificado ao seu uso: servidor **ou** cliente.',
          'Registre cada emissão em um lugar que a autoridade não consiga apagar, e compare com os pedidos.',
          'Não instale a raiz interna em computadores que não precisam dela. Ela vale para qualquer site.',
          'Escreva o plano para trocar a raiz antes de precisar dele.',
        ],
      },
      {
        heading: 'Assinar programas e documentos',
        body: [
          'A mesma corrente serve para código e documentos. Um programa assinado mostra de qual organização veio e que não mudou no caminho. Como a assinatura precisa valer depois do vencimento do certificado, usa-se um **carimbo de tempo**: um terceiro atesta que ela já existia naquela data.',
          'No Brasil, a **ICP-Brasil** é a cadeia oficial, com raiz operada pelo ITI. É ela que sustenta os certificados e-CPF e e-CNPJ e as assinaturas qualificadas previstas em lei.',
        ],
      },
    ],
    workedExample: {
      title: 'a tarefa de 60 dias que vai quebrar',
      intro: 'Vamos simular dois anos de renovações e contar os dias com o certificado vencido. Primeiro, com intervalo fixo; depois, com a regra dos dois terços e uma sequência de falhas.',
      steps: [
        {
          text: 'Simule a tarefa que renova a cada tantos dias, sem olhar a validade. Teste com 60 dias de intervalo e as três validades da Let\'s Encrypt.',
          code: `from datetime import date, timedelta

def dias_no_escuro(validade, intervalo, total=730):
    vence = validade
    parado = 0
    for dia in range(1, total + 1):
        if dia % intervalo == 0:
            vence = dia + validade
        parado += dia >= vence
    return parado

for validade in (90, 64, 45):
    print(validade, dias_no_escuro(validade, 60))
# 90 0
# 64 0
# 45 180`,
        },
        {
          text: 'Com 64 dias, a tarefa ainda passa, com quatro dias de folga. Com 45, o site fica fora do ar 180 dias em dois anos. Agora tente todo dia, a partir de dois terços da validade, e simule cinco tentativas seguidas que falham.',
          code: `def por_fracao(validade, falhas=(), total=730):
    """Devolve (dias vencido, tentativas feitas)."""
    vence, parado, tentativas = validade, 0, 0
    for dia in range(1, total + 1):
        if vence - dia <= validade / 3:
            tentativas += 1
            if tentativas not in falhas:
                vence = dia + validade
        parado += dia >= vence
    return parado, tentativas

for validade in (90, 45, 6):
    print(validade, por_fracao(validade), por_fracao(validade, falhas=range(5, 10)))
# 90 (0, 12) (0, 17)
# 45 (0, 24) (0, 29)
# 6 (0, 182) (3, 186)`,
        },
        {
          text: 'Descubra o prazo máximo para uma data de emissão, segundo a regra do CA/Browser Forum.',
          code: `def limite(emissao):
    regras = [(date(2029, 3, 15), 47), (date(2027, 3, 15), 100), (date(2026, 3, 15), 200)]
    return next((dias for inicio, dias in regras if emissao >= inicio), 398)

for d in (date(2026, 12, 27), date(2027, 3, 15), date(2029, 3, 15)):
    print(d, limite(d))
# 2026-12-27 200
# 2027-03-15 100
# 2029-03-15 47`,
        },
      ],
      conclusion: 'A regra dos dois terços aguenta cinco dias de falha com 90 e com 45 dias de validade. Com seis dias, a mesma falha derruba o serviço por três. Certificados muito curtos exigem tentativas de hora em hora e alguém avisado no primeiro erro.',
    },
    commonErrors: [
      {
        error: 'Instalar só o certificado do site, sem a intermediária',
        consequence: 'O navegador do desenvolvedor abre, e os programas dos clientes recusam a conexão.',
        detection: 'Rode `openssl s_client -connect loja.example:443 -servername loja.example` e veja a seção da cadeia. Ela deve mostrar pelo menos dois certificados.',
      },
      {
        error: 'Aceitar no mTLS qualquer certificado da autoridade, para qualquer função',
        consequence: 'O sistema de relatórios, invadido, usa o próprio certificado para mexer nos pagamentos.',
        detection: 'Conecte-se com o certificado de outro sistema interno. Se a resposta trouxer dados, falta a verificação de permissão.',
      },
      {
        error: 'Guardar a chave da autoridade no servidor que emite os certificados, sem proteção',
        consequence: 'Quem invade esse servidor emite certificados para qualquer nome, como na DigiNotar.',
        detection: 'Procure arquivos `ca.key` em servidores, repositórios e cópias de segurança. Cada um encontrado é uma autoridade inteira exposta.',
      },
    ],
    lab: {
      id: 'B4B',
      title: 'Sua autoridade e um servidor que exige certificado',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/criptografia/ac-mtls',
      safety: 'tudo roda dentro de um container sem rede, com nomes fictícios. As chaves são descartadas a cada verificação. Não instale a autoridade do laboratório no seu computador.',
      goal: 'A API de estoque de uma loja fictícia responde a qualquer um. Você vai criar uma autoridade certificadora, emitir certificados para o servidor e para o cliente, e fazer o nginx recusar quem chega sem certificado, com um de outra autoridade ou com um vencido.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/criptografia/ac-mtls
docker compose up --build -d --wait`,
        },
        { text: 'Veja a situação inicial: nenhum dos 11 itens está certo, e um cliente sem certificado recebe os dados.', code: 'docker exec sentinela-mtls python3 /lab/verificar.py' },
        { text: 'Leia no `README.md` a lista de arquivos e as três regras. Desenhe quem assina o quê antes de escrever qualquer comando.' },
        { text: 'Complete `trabalho/emitir.sh`. Comece pela autoridade, depois o servidor, depois o cliente. A verificação executa o script do zero, em uma pasta vazia, e por isso ele não pode depender de nada feito à mão.' },
        { text: 'Quando os quatro itens de certificados passarem, ajuste `trabalho/nginx.conf` para exigir o certificado do cliente. A documentação do módulo de SSL do nginx está no comentário do arquivo.' },
        { text: 'Falta o item mais sutil: um certificado válido, da sua autoridade, mas de outro sistema. Ele deve receber o código 403.' },
        { text: 'Teste uma hipótese: o certificado falso traz o **mesmo nome** da sua autoridade. Por que o servidor não se engana?' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'os dois arquivos, a saída com 11 de 11 e um parágrafo explicando, para cada uma das cinco tentativas recusadas, qual verificação a barrou.',
    },
    realWorldCase: {
      title: 'DigiNotar: uma autoridade perde a confiança',
      year: '2011',
      target: 'DigiNotar, autoridade certificadora dos Países Baixos',
      cveOrRef: 'Fox-IT, relatório "Black Tulip"',
      impact: 'A investigação identificou 531 certificados falsos, sem garantia de que a lista fosse completa. Cerca de 300 mil usuários foram interceptados. A DigiNotar saiu das listas de confiança, afetou serviços do governo holandês que dependiam dela e teve a falência decretada em 20 de setembro.',
      attackVector: 'O invasor entrou em 17 de junho por servidores web com software desatualizado e atravessou a rede até as oito máquinas que emitiam certificados. Os registros ficavam nesses mesmos servidores, sob controle do invasor. A empresa notou certificados sem pedido em 19 de julho e julgou o caso contido.',
      lesson: 'Uma autoridade vale pela confiança. A invasão era conhecida desde julho, e muitos interessados só foram avisados no fim de agosto. Guarde os registros fora do sistema que eles vigiam e avise os afetados assim que souber. Hoje, a transparência de certificados torna uma emissão assim visível a todos.',
    },
    quickCheck: {
      question: 'Seu servidor exige certificado de cliente. Um visitante apresenta um certificado válido, emitido por uma autoridade pública conhecida. O que deve acontecer?',
      options: [
        'A conexão é recusada, porque o servidor só confia na autoridade interna.',
        'A conexão é aceita, porque a autoridade está na lista do sistema.',
        'A conexão é aceita, mas só para leitura, até alguém confirmar o nome.',
        'A conexão é recusada, porque certificados públicos não têm chave privada.',
      ],
      correctIndex: 0,
      explanation: 'Para clientes, o servidor deve ter uma lista própria, com a autoridade da empresa. Aceitar as públicas abriria a porta a quem tem um domínio qualquer. Todo certificado tem uma chave privada correspondente, e o TLS não tem um modo "só leitura".',
    },
    extraChecks: [
      {
        question: 'O site abre no navegador, mas o programa de um parceiro diz "emissor desconhecido". O certificado é público e está no prazo. O que verificar primeiro?',
        options: [
          'Se o parceiro usa uma versão do programa compatível com HTTP/2.',
          'Se a chave privada do servidor tem o tamanho exigido pelo parceiro.',
          'Se o servidor envia o certificado da autoridade intermediária.',
          'Se o nome do site aparece no campo Subject, além do SAN.',
        ],
        correctIndex: 2,
        explanation: 'O programa não achou o caminho até uma raiz conhecida. O navegador completou a cadeia por conta própria. Tamanho de chave, HTTP/2 e nome gerariam outros erros, e o nome válido é o do SAN.',
      },
      {
        question: 'A chave privada de um site vazou, e o certificado foi revogado. Ele vence em 60 dias. Qual é a situação real dos visitantes?',
        options: [
          'Protegidos, porque todo navegador consulta a autoridade em cada acesso.',
          'Parte segue exposta, porque muitos clientes não verificam a revogação.',
          'Protegidos, porque a revogação apaga o certificado de todos os servidores.',
          'Todos expostos, porque a revogação só vale depois do vencimento original.',
        ],
        correctIndex: 1,
        explanation: 'A revogação depende de cada cliente verificar uma lista, e muitos não o fazem ou ignoram falhas na consulta. O atacante continua com uma cópia do certificado e da chave. É a razão para os prazos curtos.',
      },
      {
        question: 'Uma equipe usa a mesma autoridade interna para 30 sistemas com mTLS. O que falta para o sistema de relatórios não alterar pagamentos?',
        options: [
          'Usar uma chave privada maior no certificado do sistema de relatórios.',
          'Emitir os certificados dos dois sistemas com prazos de validade diferentes.',
          'Renovar o certificado do sistema de pagamentos com maior frequência.',
          'Conferir o nome no certificado e o que esse sistema pode fazer.',
        ],
        correctIndex: 3,
        explanation: 'O mTLS responde "quem é". A decisão "pode ou não pode" vem depois e depende do nome. Tamanho de chave, prazo e renovação não separam um sistema válido de outro.',
      },
      {
        question: 'Por que a autoridade raiz fica fora da rede e quem assina no dia a dia é uma intermediária?',
        options: [
          'Porque a intermediária pode ser trocada sem mexer em cada aparelho.',
          'Porque a raiz não consegue assinar certificados para nomes de sites.',
          'Porque a intermediária usa algoritmos mais rápidos do que os da raiz.',
          'Porque os navegadores recusam cadeias com menos de três certificados.',
        ],
        correctIndex: 0,
        explanation: 'A raiz está gravada em todos os aparelhos, e perdê-la obriga a atualizar cada um. A intermediária limita o dano. Tecnicamente, a raiz poderia assinar tudo, e não existe um número mínimo de elos.',
      },
    ],
    sources: [
      { title: 'Fox-IT: relatório final sobre a DigiNotar (PDF)', url: 'https://zoek.officielebekendmakingen.nl/blg-191225.pdf' },
      { title: 'CA/Browser Forum: requisitos para certificados TLS', url: 'https://cabforum.org/working-groups/server/baseline-requirements/requirements/' },
      { title: 'Let\'s Encrypt: de 90 para 45 dias', url: 'https://letsencrypt.org/2025/12/02/from-90-to-45' },
      { title: 'Let\'s Encrypt: fim dos certificados de cliente', url: 'https://letsencrypt.org/2025/05/14/ending-tls-client-authentication' },
      { title: 'RFC 8555: ACME', url: 'https://www.rfc-editor.org/rfc/rfc8555' },
    ],
  },
  {
    id: 'l-16-05',
    title: 'Migração Pós-Quântica: Trocar o Motor com o Carro Andando',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'O que o computador quântico ameaça, o que já dá para ligar hoje, os prazos publicados em 2026 e como montar um inventário que oriente a troca.',
    objectives: [
      'Separar o que precisa migrar agora do que pode esperar a próxima renovação',
      'Explicar por que o modo híbrido protege de dois riscos ao mesmo tempo',
      'Montar um inventário criptográfico e ordenar a fila de migração',
    ],
    sections: [
      {
        heading: 'A data de validade do RSA',
        body: [
          '27 de outubro de 2026. O NIST publica a versão final do **IR 8547**. Pela primeira vez, o plano de aposentadoria é definitivo: RSA, Diffie-Hellman e curvas elípticas ficam desaconselhados depois de 2030 e proibidos nas normas americanas depois de 2035.',
          'Nenhum computador quântico atual quebra essas chaves. O prazo existe porque trocas assim levaram de 10 a 20 anos no passado.',
          'E porque um adversário não precisa esperar. Ele pode **gravar hoje** e abrir depois.',
        ],
      },
      {
        heading: 'O que cai e o que fica',
        body: [
          'A aula 02.2 apresentou a ameaça. Em resumo, um computador quântico grande resolveria os problemas matemáticos que sustentam as chaves **assimétricas** de hoje. As cifras simétricas e os hashes sofrem pouco. A tabela diz o que fazer com cada peça.',
        ],
        table: {
          headers: ['Peça', 'Situação', 'O que fazer'],
          rows: [
            ['AES, ChaCha20', 'Resiste', 'Manter; AES-256 onde já houver troca programada'],
            ['SHA-256, SHA-3, HMAC', 'Resiste', 'Manter'],
            ['Argon2id, scrypt', 'Resiste', 'Manter'],
            ['ECDH, X25519, DH, RSA para trocar chaves', 'Cai, inclusive para tráfego já gravado', 'Migrar **primeiro**'],
            ['RSA, ECDSA, Ed25519 para assinar', 'Cai, a partir do dia em que a máquina existir', 'Migrar em seguida, salvo assinatura de vida longa'],
          ],
        },
      },
      {
        heading: 'Dois relógios diferentes',
        body: [
          'O **sigilo** corre para trás. Um prontuário enviado hoje por uma conexão comum pode ser gravado e aberto em 2040. Migrar em 2039 não ajuda: a cópia já foi feita. Quem define a urgência é o tempo pelo qual o dado precisa ficar secreto.',
          'A **assinatura** corre para a frente. Uma assinatura de login de hoje não interessa a ninguém em 2040. O risco começa no dia em que a máquina existir, quando alguém poderá forjar assinaturas novas.',
          'Há uma exceção importante: chaves gravadas em equipamentos. Um medidor de energia instalado em 2027, que só aceita atualizações assinadas com RSA, talvez ainda esteja na parede em 2042. Se a chave não puder ser trocada à distância, o prazo dela é **a data da fabricação**.',
        ],
        callout: {
          type: 'tip',
          title: 'A conta de Mosca',
          text: 'Some os anos em que o dado precisa ficar secreto com os anos que a migração leva. Se a soma passar do tempo até o computador quântico, você já está atrasado. Ninguém sabe o terceiro número. Usar 2035, o ano do NIST, dá uma referência defensável.',
        },
      },
      {
        heading: 'As normas, em dezembro de 2026',
        body: [
          'O NIST publicou as três primeiras normas em agosto de 2024. Outras duas estão a caminho, e há anúncios que confundem escolha com norma pronta.',
        ],
        table: {
          headers: ['Norma', 'Algoritmo', 'Para que serve', 'Situação'],
          rows: [
            ['FIPS 203', 'ML-KEM', 'Combinar chaves', 'Final'],
            ['FIPS 204', 'ML-DSA', 'Assinar, uso geral', 'Final'],
            ['FIPS 205', 'SLH-DSA', 'Assinar, com base só em hash', 'Final'],
            ['FIPS 206', 'FN-DSA', 'Assinar, com assinaturas menores', 'Em elaboração; plano revisto em setembro de 2026'],
            ['A publicar', 'HQC', 'Combinar chaves, com outra matemática', 'Escolhido em março de 2025; sem norma final'],
          ],
        },
      },
      {
        heading: 'Modo híbrido: duas fechaduras',
        body: [
          'O ML-KEM é novo. Se alguém achar uma falha nele, quem confiou só nele perde tudo. O **modo híbrido** combina um algoritmo clássico e um pós-quântico, e a chave final depende dos dois. O atacante precisa quebrar ambos.',
          'No TLS 1.3, a combinação mais usada se chama `X25519MLKEM768`. Segundo a Cloudflare, 73% das conexões HTTPS à sua rede já tinham proteção pós-quântica em dezembro de 2026. É provável que o seu navegador já a use.',
        ],
        diagram: {
          title: 'troca de chaves híbrida no TLS 1.3',
          actors: ['Cliente', 'Gravador', 'Servidor'],
          steps: [
            { from: 0, to: 2, label: 'Chaves públicas X25519 e ML-KEM-768' },
            { from: 2, to: 0, label: 'Parte X25519 e segredo ML-KEM encapsulado' },
            { from: 0, to: 0, label: 'Junta os dois segredos em uma chave', tone: 'defense' },
            { from: 2, to: 2, label: 'Junta os dois segredos em uma chave', tone: 'defense' },
            { from: 1, to: 1, label: 'Guarda tudo para o futuro', tone: 'attack' },
            { from: 1, to: 1, label: 'Quebra só o X25519: não basta', tone: 'defense' },
          ],
          caption: 'O ML-KEM não troca chaves como o Diffie-Hellman. Um lado envia uma chave pública, e o outro devolve um segredo fechado com ela. Por isso se fala em **encapsular**.',
        },
      },
      {
        heading: 'O preço é o tamanho',
        body: [
          'Os algoritmos novos são rápidos. O que cresce é a quantidade de bytes. Uma chave pública ML-KEM-768 tem 1.184 bytes, contra 32 do X25519. Uma assinatura ML-DSA-65 tem 3.309, contra 64 do Ed25519.',
          'Na troca de chaves, o efeito é pequeno, mas a primeira mensagem do TLS pode deixar de caber em um pacote. Equipamentos antigos que esperavam uma só peça travam a conexão. Se um site falhar só em uma rede, suspeite do firewall ou do balanceador e teste com o grupo híbrido desligado.',
          'Nos certificados, o efeito é maior, porque cada conexão leva várias assinaturas. O Chrome anunciou que não pretende, por ora, aceitar certificados comuns com assinatura pós-quântica em sua lista pública. Aposta em um formato novo, os **certificados de árvore de Merkle**, com as primeiras etapas públicas previstas para 2027. Em uma PKI interna, você não precisa esperar por isso.',
        ],
      },
      {
        heading: 'O que dá para ligar hoje',
        body: [
          'Muita coisa vem com a atualização normal do sistema. Comece por aí, porque é barato e reduz a gravação para o futuro.',
        ],
        bullets: [
          '**OpenSSL 3.5**, de abril de 2025, trouxe ML-KEM, ML-DSA e SLH-DSA. É uma versão de suporte longo, até abril de 2030. A série 3.0 perdeu o suporte público em setembro de 2026.',
          '**OpenSSH** usa troca de chaves pós-quântica por padrão desde a versão 9.0. Desde a 10.1, avisa quando a conexão não a tem.',
          '**Servidores web** ligados a um OpenSSL recente negociam o grupo híbrido, em geral sem mudança de configuração. Confira, em vez de supor.',
          '**ICP-Brasil**: em janeiro de 2026, o ITI incluiu ML-DSA e ML-KEM na norma de algoritmos, a DOC-ICP-01.01. A versão 7.0, de dezembro, mantém os dois.',
        ],
      },
      {
        heading: 'Inventário: achar a criptografia escondida',
        body: [
          'Quase nenhuma empresa sabe onde usa RSA. A criptografia está em certificados, bibliotecas, VPNs, bancos, cartões, impressoras e contratos com fornecedores. O inventário é uma tabela viva com seis colunas: **sistema, algoritmo, finalidade, vida do dado, quem mantém e como se troca**.',
        ],
        bullets: [
          '**Rede**: varra seus próprios serviços e anote versão do TLS, grupo negociado e tipo de certificado.',
          '**Código**: busque as bibliotecas e os nomes de algoritmos. O formato CycloneDX tem um modelo para registrar isso, o CBOM.',
          '**Fornecedores**: pergunte em que versão haverá suporte e ponha a exigência no próximo contrato.',
          '**Equipamentos**: liste os que verificam assinaturas e não podem ser atualizados à distância. Eles vão para o topo.',
          '**Dados**: pergunte aos donos por quanto tempo cada informação precisa ficar secreta. A resposta não está na TI.',
        ],
      },
      {
        heading: 'Preparar-se para a próxima troca',
        body: [
          'Esta não será a última migração. **Agilidade criptográfica** é poder trocar um algoritmo sem reescrever o sistema. Na prática, são três hábitos: o algoritmo fica na configuração, e não espalhado pelo código; cada dado guardado traz a versão do formato; e existe um teste que troca o algoritmo e verifica se tudo continua funcionando.',
          'Agilidade não é aceitar qualquer coisa. Um servidor que negocia algoritmos antigos "por compatibilidade" deixa o atacante escolher o pior. Mantenha uma lista curta e retire os itens velhos em datas marcadas.',
          'Desconfie, por fim, de produtos "à prova de computador quântico" que não citam uma norma. Pergunte qual FIPS o produto segue e qual conjunto de parâmetros usa. Uma resposta vaga já é a resposta.',
        ],
      },
    ],
    workedExample: {
      title: 'da lista de sistemas à fila de migração',
      intro: 'Um inventário vale pela ordem que produz. Este programa recebe cinco sistemas fictícios e decide o que vem primeiro, usando os dois relógios da aula.',
      steps: [
        {
          text: 'Descreva cada uso: sistema, algoritmo, finalidade, até que ano o dado ou a assinatura importa e quantos anos a troca leva.',
          code: `QUEBRA_QUANTICA = ("RSA", "ECDH", "X25519", "ECDSA", "ED25519", "DH")
POS_QUANTICO = ("MLKEM", "ML-KEM", "ML-DSA", "SLH-DSA")

INVENTARIO = [
    ("prontuários (VPN entre clínicas)", "ECDH P-256",      "sigilo",     2050, 3),
    ("site da loja (TLS)",               "X25519MLKEM768",  "sigilo",     2028, 1),
    ("cópias de segurança",              "AES-256-GCM",     "sigilo",     2040, 2),
    ("atualização dos medidores",        "RSA-3072",        "assinatura", 2042, 4),
    ("login interno (JWT)",              "ECDSA P-256",     "assinatura", 2027, 1),
]
PRAZO = 2035  # depois deste ano, o NIST proíbe os algoritmos vulneráveis`,
        },
        {
          text: 'Aplique as regras. Um nome híbrido contém as duas partes, então a busca pelo pós-quântico vem antes.',
          code: `def avaliar(algoritmo, uso, importa_ate, anos):
    nome = algoritmo.upper()
    if any(p in nome for p in POS_QUANTICO) or not nome.startswith(QUEBRA_QUANTICA):
        return 0, "em dia"
    if uso == "sigilo" and importa_ate > PRAZO:
        return 3, f"migrar já: o tráfego gravado hoje ainda valerá em {PRAZO}"
    if uso == "assinatura" and importa_ate > PRAZO:
        return 2, f"planejar: começar até {PRAZO - anos}, antes de fabricar mais aparelhos"
    return 1, "trocar na próxima renovação"`,
        },
        {
          text: 'Ordene e mostre a fila.',
          code: `fila = sorted(((*avaliar(a, u, i, n), s, a) for s, a, u, i, n in INVENTARIO), reverse=True)
for nota, acao, sistema, algoritmo in fila:
    print(f"[{nota}] {sistema}: {algoritmo} -> {acao}")
# [3] prontuários (VPN entre clínicas): ECDH P-256 -> migrar já: o tráfego gravado hoje ainda valerá em 2035
# [2] atualização dos medidores: RSA-3072 -> planejar: começar até 2031, antes de fabricar mais aparelhos
# [1] login interno (JWT): ECDSA P-256 -> trocar na próxima renovação
# [0] site da loja (TLS): X25519MLKEM768 -> em dia
# [0] cópias de segurança: AES-256-GCM -> em dia`,
        },
        { text: 'Para preencher a coluna do algoritmo, pergunte ao serviço. Com OpenSSL 3.5 ou mais novo, rode `openssl s_client -connect loja.example:443 -servername loja.example </dev/null` e procure a linha `Negotiated TLS1.3 group`. Em um servidor de teste local, com as versões 3.5 e 4.1, ela mostrou `X25519MLKEM768` sem nenhuma opção extra. O LibreSSL do macOS não serve para esse teste.' },
      ],
      conclusion: 'As cópias de segurança parecem o item mais assustador, por durarem até 2040, e não exigem nada: o AES-256 resiste. Confira só como a **chave** delas é guardada. Se estiver fechada com RSA, o item volta para o topo da fila.',
    },
    commonErrors: [
      {
        error: 'Começar pelos certificados, que aparecem mais',
        consequence: 'A troca de chaves continua clássica, e o tráfego de hoje segue gravável para o futuro.',
        detection: 'Veja o grupo negociado nos seus serviços mais sensíveis. Se for só `X25519` ou `secp256r1`, a prioridade está invertida.',
      },
      {
        error: 'Trocar o AES-256 "porque a criptografia vai cair"',
        consequence: 'Tempo e risco gastos na peça que resiste, enquanto a vulnerável continua no lugar.',
        detection: 'Para cada item do plano, pergunte se o algoritmo é assimétrico. Se não for, ele não deveria estar no começo da fila.',
      },
      {
        error: 'Ligar o grupo novo no servidor e não testar o caminho',
        consequence: 'Um equipamento antigo no meio derruba conexões, e alguém desliga a proteção sem registrar.',
        detection: 'Teste a partir de cada rede da empresa, com o grupo híbrido ligado e desligado. Se só o híbrido falhar, há um intermediário a corrigir.',
      },
    ],
    realWorldCase: {
      title: 'SIKE: o candidato que caiu em dez minutos',
      year: '2022',
      target: 'SIKE, candidato no processo de normas pós-quânticas do NIST',
      cveOrRef: 'Castryck e Decru, ePrint 2022/975',
      impact: 'O programa dos pesquisadores quebrou o SIKEp434, o menor conjunto de parâmetros, em cerca de dez minutos, com um único núcleo de um processador comum. Os autores do SIKE passaram a declarar o algoritmo inseguro e a pedir que não seja usado.',
      attackVector: 'O ataque usou um resultado matemático conhecido sobre curvas elípticas e informações extras que o protocolo precisava publicar. Nenhum computador quântico participou. O SIKE tinha acabado de avançar para a quarta rodada, depois de anos de análise pública.',
      lesson: 'Um algoritmo novo pode cair para um computador comum. Quem usasse o SIKE em modo híbrido continuaria com a proteção clássica. É o motivo para combinar os dois durante a transição e para manter a capacidade de trocar de algoritmo rápido.',
    },
    quickCheck: {
      question: 'Uma clínica troca prontuários por uma VPN com ECDH. Os dados precisam ficar secretos por 25 anos. Por que não esperar até 2034?',
      options: [
        'Porque o ECDH já é quebrado hoje por computadores quânticos de pequeno porte.',
        'Porque o tráfego gravado agora poderá ser aberto quando a máquina existir.',
        'Porque o AES da VPN deixará de funcionar antes da troca de chaves.',
        'Porque as normas americanas já proíbem o ECDH desde outubro de 2026.',
      ],
      correctIndex: 1,
      explanation: 'O dado vive mais do que o prazo de migração, e a cópia feita hoje não é protegida por uma troca futura. Nenhuma máquina atual quebra o ECDH, o AES resiste, e a proibição do NIST vale depois de 2035.',
    },
    extraChecks: [
      {
        question: 'Uma falha grave é descoberta no ML-KEM em 2028. O que acontece com quem usa `X25519MLKEM768`?',
        options: [
          'Perde a proteção por completo, porque a chave final vem do ML-KEM.',
          'Precisa trocar os certificados, que usam o mesmo algoritmo de chave.',
          'Mantém a proteção clássica, porque a chave depende também do X25519.',
          'Nada muda, porque o X25519 também resiste a computadores quânticos.',
        ],
        correctIndex: 2,
        explanation: 'No híbrido, é preciso quebrar as duas partes. Sobra a segurança de hoje, sem a proteção contra a máquina futura. O certificado usa assinatura, que é outra peça, e o X25519 sozinho não resiste ao ataque quântico.',
      },
      {
        question: 'Qual item deve vir primeiro em um plano de migração?',
        options: [
          'A cifra AES-256 dos discos dos notebooks, usada por toda a empresa.',
          'O HMAC-SHA-256 dos webhooks, que protege pagamentos em tempo real.',
          'A assinatura ECDSA dos tokens de login, que valem por dez minutos.',
          'A troca de chaves da conexão que leva contratos sigilosos por 20 anos.',
        ],
        correctIndex: 3,
        explanation: 'É a única em que uma cópia feita hoje causa dano no futuro. AES e HMAC resistem. O token de dez minutos já terá vencido muito antes de alguém conseguir forjá-lo.',
      },
      {
        question: 'Um fabricante instalará sensores que aceitam atualizações assinadas com RSA e duram 15 anos. Qual decisão reduz mais o risco?',
        options: [
          'Permitir a troca da chave e do algoritmo antes de fabricar o lote.',
          'Aumentar a chave RSA de 3.072 para 4.096 bits em todos os sensores.',
          'Cifrar as atualizações com AES-256 antes de enviá-las aos sensores.',
          'Esperar a norma do FN-DSA e recolher os aparelhos para atualização.',
        ],
        correctIndex: 0,
        explanation: 'Se a verificação puder ser trocada à distância, o aparelho acompanha a migração. Uma chave RSA maior cai para a mesma máquina, a cifra não prova origem, e recolher milhares de sensores raramente acontece.',
      },
      {
        question: 'Depois de ligar o grupo híbrido, os clientes de um único escritório não conseguem conectar. Qual é a hipótese mais provável?',
        options: [
          'Os computadores do escritório são lentos demais para calcular o ML-KEM a tempo.',
          'O certificado do servidor precisa ser trocado por um com ML-DSA.',
          'Um equipamento da rede não lida com a primeira mensagem, que ficou maior.',
          'O horário dos computadores está errado, e o grupo híbrido o verifica.',
        ],
        correctIndex: 2,
        explanation: 'A mensagem inicial pode ocupar mais de um pacote, e alguns intermediários antigos falham com isso. O cálculo é rápido, a troca de chaves independe do certificado, e o relógio afeta a validade, em qualquer grupo.',
      },
    ],
    sources: [
      { title: 'NIST IR 8547: transição para a criptografia pós-quântica', url: 'https://csrc.nist.gov/pubs/ir/8547/final' },
      { title: 'Cloudflare: retrospectiva de 2026', url: 'https://blog.cloudflare.com/radar-2026-year-in-review/' },
      { title: 'Chrome: plano para HTTPS pós-quântico', url: 'https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/' },
      { title: 'Castryck e Decru: o ataque ao SIDH', url: 'https://eprint.iacr.org/2022/975' },
      { title: 'ITI: padrões e algoritmos da ICP-Brasil', url: 'https://repositorio.iti.gov.br/instrucoes-normativas/IN2026_39_DOC-ICP-01.01.htm' },
    ],
  },
];

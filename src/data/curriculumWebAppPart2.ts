import { Lesson } from '../types/course';

export const webAppLessonsPart2: Lesson[] = [
  {
    id: 'l-26-04',
    title: 'XSS e CSRF: O Navegador da Vítima Trabalha para Outro',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Como um texto vira código na página, como um site alheio dispara ações com o seu login e que camadas dos navegadores atuais seguram os dois.',
    objectives: [
      'Escolher a proteção certa para cada lugar da página em que um dado aparece',
      'Montar uma CSP com nonce e explicar o que Trusted Types acrescenta',
      'Combinar SameSite, checagem de origem e token contra CSRF',
    ],
    sections: [
      {
        heading: 'Bastava abrir o e-mail',
        body: [
          '11 de outubro de 2023. Órgãos de governo na Europa recebem um e-mail com o assunto "Comece no seu Outlook". Nenhum anexo, nada para clicar. Ao abrir a mensagem no webmail Roundcube, um código escondido em uma imagem SVG passa a rodar **dentro da sessão** da pessoa.',
          'O código lista as pastas, lê as mensagens e as envia para fora. O servidor estava com todas as atualizações: a falha ainda era desconhecida.',
          'A senha não foi roubada. Não foi preciso. O navegador já estava logado.',
        ],
      },
      {
        heading: 'Três caminhos para o mesmo XSS',
        body: [
          'No **XSS**, o atacante consegue que a página execute um código dele. A partir daí, o código tem a mesma origem do site: lê o que a pessoa lê e faz o que ela pode fazer. O cookie `HttpOnly` não pode ser copiado, mas isso pouco importa, porque as ações saem do próprio navegador.',
        ],
        table: {
          headers: ['Tipo', 'Onde o texto fica', 'Exemplo'],
          rows: [
            ['Armazenado', 'No banco, e aparece para outras pessoas', 'Comentário, nome de perfil, e-mail'],
            ['Refletido', 'No próprio pedido, devolvido na resposta', 'Termo de busca exibido na página'],
            ['No DOM', 'Só no navegador, manipulado pelo JavaScript', 'Trecho da URL colocado em `innerHTML`'],
          ],
        },
        callout: {
          type: 'info',
          title: 'O teste não precisa ser um alerta',
          text: 'Para provar um XSS, use uma marca inofensiva, como um título que muda, em uma conta sua. Em teste autorizado, nunca plante código em página que outras pessoas vão abrir.',
        },
      },
      {
        heading: 'O lugar decide a proteção',
        body: [
          'Escapar é trocar os sinais que o intérprete entende por equivalentes que só aparecem na tela. O conjunto de sinais muda conforme o lugar. Um texto seguro dentro de um parágrafo pode ser perigoso em um link.',
        ],
        table: {
          headers: ['Onde o dado entra', 'Proteção', 'Erro comum'],
          rows: [
            ['Texto entre etiquetas', 'Escape automático do framework ou `textContent`', 'Usar `innerHTML` por hábito'],
            ['Atributo comum', 'Escape com o valor sempre entre aspas', 'Atributo sem aspas'],
            ['`href` e `src`', 'Aceitar só `http` e `https`, e depois escapar', 'Escapar e liberar `javascript:`'],
            ['Dentro de `<script>`', 'Evitar; passar dados em um atributo ou em JSON seguro', 'Colar o valor em uma variável'],
            ['HTML escrito pela pessoa', 'Limpeza com biblioteca mantida', 'Expressão regular caseira'],
          ],
        },
      },
      {
        heading: 'As saídas de emergência dos frameworks',
        body: [
          'React, Angular e Vue escapam textos por padrão, e isso eliminou muito XSS. O que sobra mora nas exceções: `dangerouslySetInnerHTML`, `v-html`, `bypassSecurityTrustHtml` e os links com endereço vindo do usuário. Pesquise esses nomes no código. Cada uso precisa de um motivo e de uma limpeza.',
          'Quando a pessoa pode formatar o texto, use uma biblioteca dedicada, como o DOMPurify, e mantenha-a atualizada. O caso da abertura foi justamente uma falha na limpeza caseira do webmail, que não previa um SVG dentro de outro. Os navegadores começaram a trazer uma função própria, `setHTML()`. Em dezembro de 2026, ela ainda não funciona em todos os principais, então não a use sozinha.',
        ],
      },
      {
        heading: 'CSP: a lista de quem pode executar',
        body: [
          'A **Política de Segurança de Conteúdo**, ou CSP, é um cabeçalho que diz ao navegador que scripts ele pode rodar. Ela é a segunda camada: quando um XSS passa, a CSP tenta impedir a execução.',
          'As primeiras políticas listavam domínios confiáveis e quase sempre tinham brechas, porque um domínio grande hospeda de tudo. A forma recomendada hoje usa um **nonce**: um valor sorteado a cada resposta, que aparece no cabeçalho e nos scripts legítimos. O script injetado não conhece o valor.',
          'O modelo mínimo é `script-src \'nonce-VALOR\'; object-src \'none\'; base-uri \'none\'`. O `strict-dynamic` permite que um script aprovado carregue outros, o que ajuda com terceiros e também amplia a confiança. Já o `unsafe-inline` sem nonce desfaz a proteção. O nível 3 da especificação ainda é um rascunho de trabalho do W3C, embora os navegadores já usem boa parte dele.',
          'Comece com o cabeçalho em modo de relatório, `Content-Security-Policy-Report-Only`. Ele registra o que seria bloqueado sem quebrar a página.',
        ],
      },
      {
        heading: 'Trusted Types: fechar as torneiras do DOM',
        body: [
          'O XSS no DOM nasce quando um texto chega a funções como `innerHTML`. O **Trusted Types** faz o navegador recusar textos comuns nesses pontos. Só entra um valor criado por uma política que você escreveu, em um lugar só do código.',
          'Ele é ligado pela própria CSP, com `require-trusted-types-for \'script\'`. Desde fevereiro de 2026, funciona nas versões atuais dos principais navegadores. Os antigos ignoram a regra, então ela soma à limpeza e não a substitui. Há um ganho extra: a revisão deixa de procurar cem usos de `innerHTML` e passa a olhar uma política.',
        ],
      },
      {
        heading: 'CSRF: o pedido certo, da pessoa errada',
        body: [
          'No **CSRF**, nenhum código entra no site. Uma página alheia faz o navegador da vítima **enviar** um pedido ao site em que ela está logada. O cookie vai junto, e o servidor vê um pedido normal.',
        ],
        diagram: {
          title: 'uma troca de e-mail que a pessoa não pediu',
          actors: ['Página golpe.example', 'Navegador da vítima', 'Loja'],
          steps: [
            { from: 1, to: 0, label: 'Abre a página' },
            { from: 0, to: 1, label: 'Formulário que se envia sozinho', tone: 'attack' },
            { from: 1, to: 2, label: 'POST /conta/email' },
            { from: 2, to: 2, label: 'Sec-Fetch-Site: cross-site', tone: 'defense' },
            { from: 2, to: 1, label: '403, nada mudou', tone: 'defense' },
          ],
          caption: 'O navegador informa de onde o pedido partiu, e uma página não consegue falsificar esse cabeçalho. A loja recusa ações vindas de outro site.',
        },
      },
      {
        heading: 'SameSite ajuda, com três ressalvas',
        body: [
          'O atributo `SameSite` do cookie limita o envio em pedidos vindos de outro site. Com `Strict`, o cookie nunca vai. Com `Lax`, vai apenas quando a pessoa navega até o site por um método seguro, como clicar em um link. Com `None`, vai sempre e exige `Secure`.',
        ],
        bullets: [
          '**O padrão varia**: alguns navegadores tratam o cookie sem atributo como `Lax`. Segundo a OWASP, Firefox e Safari não fazem isso. Escreva o valor sempre.',
          '**O padrão é mais frouxo que o declarado**: quando o `Lax` é presumido, um cookie criado há menos de dois minutos ainda pode acompanhar um POST.',
          '**Site não é origem**: um subdomínio invadido é do mesmo site. E um GET que muda dados passa pelo `Lax`.',
        ],
      },
      {
        heading: 'A combinação que se sustenta',
        body: [
          'Primeiro, nenhuma ação que muda dados usa GET. Depois, some três barreiras: `SameSite` declarado no cookie; checagem de `Sec-Fetch-Site`, com `Origin` como alternativa para navegadores antigos; e um **token anti-CSRF** do framework, sorteado e ligado à sessão, nos formulários.',
          'APIs que recebem o token de acesso em um cabeçalho `Authorization`, e não em cookie, não sofrem CSRF clássico, porque o navegador não o envia sozinho. Em troca, o token fica ao alcance de um XSS. E um XSS vence todas as proteções de CSRF, já que o pedido sai da própria página. Por isso, ele vem antes na fila.',
        ],
      },
    ],
    workedExample: {
      title: 'escapar tudo e ainda assim perder',
      intro: 'Três versões de um perfil com nome e site. Um leitor de HTML faz o papel do navegador e aponta o que poderia executar. O exemplo gera texto e não abre nenhuma página.',
      steps: [
        { text: 'Escreva as versões: crua, com escape e com escape mais checagem do esquema do link.', code: `import html, secrets
from html.parser import HTMLParser
from urllib.parse import urlsplit

def pagina_crua(nome, site):
    return f'<p>{nome}</p><a href="{site}">site</a>'

def pagina_escapada(nome, site):
    return f'<p>{html.escape(nome)}</p><a href="{html.escape(site)}">site</a>'

def pagina_correta(nome, site):
    seguro = site if urlsplit(site).scheme in ("http", "https") else "#"
    return f'<p>{html.escape(nome)}</p><a href="{html.escape(seguro)}">site</a>'` },
        { text: 'Crie o fiscal. Ele procura `<script>`, atributos de evento e links com `javascript:`.', code: `class Fiscal(HTMLParser):
    """Lê a página como o navegador leria e anota o que poderia executar."""
    def __init__(self):
        super().__init__()
        self.achados = []

    def handle_starttag(self, tag, attrs):
        if tag == "script":
            self.achados.append("<script>")
        for nome, valor in attrs:
            if nome.startswith("on"):
                self.achados.append(f"{tag} {nome}")
            if nome == "href" and (valor or "").strip().lower().startswith("javascript:"):
                self.achados.append("href javascript:")

def fiscalizar(texto):
    f = Fiscal()
    f.feed(texto)
    return f.achados or "nada executa"` },
        { text: 'Teste um caso legítimo e três ataques, cada um em um lugar da página.', code: `casos = [
    ("Ana & Bia", "https://ana.example"),
    ("<img src=x onerror=alert(1)>", "https://ana.example"),
    ("Ana", '"><script>alert(1)</script>'),
    ("Ana", "javascript:alert(1)"),
]
for montar in (pagina_crua, pagina_escapada, pagina_correta):
    print(montar.__name__)
    for nome, site in casos:
        print("  ", fiscalizar(montar(nome, site)))` },
        { text: 'Gere uma CSP com nonce. O valor tem de mudar a cada resposta.', code: `def politica():
    nonce = secrets.token_urlsafe(16)
    return nonce, f"script-src 'nonce-{nonce}'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"

(n1, csp), (n2, _) = politica(), politica()
print(csp.replace(n1, "..."))
print("muda a cada resposta:", n1 != n2)` },
        { text: 'A versão com escape barrou dois ataques e deixou passar o `javascript:`, que não tem nenhum sinal para escapar. A terceira versão barrou todos e manteve "Ana & Bia" legível.' },
      ],
      conclusion: 'O fiscal deste exemplo é didático e não cobre todos os truques. O que fica é o método: um caso para cada lugar da página, e não vários ataques no mesmo campo.',
    },
    commonErrors: [
      {
        error: 'Limpar o texto na entrada e confiar nele para sempre',
        consequence: 'O dado limpo para um parágrafo é usado depois em um link, em um e-mail ou em um PDF, onde a regra é outra.',
        detection: 'Procure onde cada campo é exibido. A proteção precisa estar na saída, de acordo com o lugar.',
      },
      {
        error: 'CSP com `unsafe-inline` e um domínio de CDN inteiro',
        consequence: 'O cabeçalho existe, a auditoria aprova, e o script injetado roda.',
        detection: 'Leia o `script-src` em produção. Sem nonce ou hash, ou com o mesmo nonce em duas respostas, a política não segura XSS.',
      },
      {
        error: 'Mudar dados com GET',
        consequence: 'Um link ou uma imagem em outro site executa a ação, mesmo com `SameSite=Lax`.',
        detection: 'No mapa da aula 19.1, filtre as rotas GET e procure verbos como apagar, aprovar e sair.',
      },
    ],
    realWorldCase: {
      title: 'Winter Vivern e o webmail Roundcube',
      year: '2023',
      target: 'Órgãos de governo e um centro de estudos, na Europa',
      cveOrRef: 'CVE-2023-5631',
      impact: 'O código listava pastas e copiava mensagens das contas de quem abrisse o e-mail.',
      attackVector: 'Um XSS armazenado. A mensagem trazia um SVG com outro SVG codificado dentro. A limpeza do servidor não o tratava direito, e o evento de erro de uma imagem carregava o código do grupo. A ESET avisou os desenvolvedores em 12 de outubro. A correção foi escrita em dois dias e publicada no dia 16.',
      lesson: 'Limpar HTML de terceiros é difícil e exige biblioteca dedicada. Uma CSP que proibisse scripts fora da lista daria uma segunda chance contra uma falha desconhecida.',
    },
    quickCheck: {
      question: 'O nome do perfil é exibido com escape. O site do perfil vai para um `href`, também com escape. Que valor ainda é perigoso?',
      options: [
        'Um endereço que começa com `javascript:` no campo do site.',
        'Um nome com os sinais de menor e maior em volta da palavra b.',
        'Um endereço `https` bem longo, com acentos e muitos parâmetros.',
        'Um nome com aspas duplas, seguido de um atributo de evento.',
      ],
      correctIndex: 0,
      explanation: 'O esquema do link não contém sinais que o escape troque. É preciso aceitar só http e https. Etiquetas e aspas viram texto com o escape, e um endereço longo é só um endereço.',
    },
    extraChecks: [
      {
        question: 'A equipe adotou `SameSite=Lax` e quer retirar o token anti-CSRF. Qual argumento pesa contra?',
        options: [
          'O `Lax` impede que a pessoa continue logada ao voltar por um link.',
          'O `Lax` só vale para cookies que não usam os atributos de segurança.',
          'Um subdomínio invadido é do mesmo site, e o cookie vai junto.',
          'O token também protege a página contra a execução de scripts.',
        ],
        correctIndex: 2,
        explanation: 'SameSite compara sites, e não origens. Com Lax, o clique em um link leva o cookie, e o atributo convive com os demais. O token não tem relação com impedir scripts.',
      },
      {
        question: 'O mesmo nonce aparece em todas as respostas do site há meses. Qual é a consequência?',
        options: [
          'Nenhuma, porque o nonce só precisa ser diferente para cada domínio.',
          'O atacante lê o valor na página e o coloca no script que injetar.',
          'O navegador recusa os scripts, porque o valor já foi usado antes.',
          'A política passa a funcionar em modo de relatório, sem bloquear.',
        ],
        correctIndex: 1,
        explanation: 'O valor só funciona se for imprevisível, e fixo ele está visível no HTML. O navegador não guarda os nonces anteriores nem muda a política de modo.',
      },
      {
        question: 'Um XSS foi encontrado em um site cujo cookie de sessão é `HttpOnly`. O gerente quer baixar a prioridade. O que responder?',
        options: [
          'Concordar, porque sem ler o cookie o código não consegue agir.',
          'Concordar, desde que o cookie também tenha o atributo `Secure`.',
          'Discordar, porque qualquer script consegue apagar esse atributo.',
          'Discordar, porque o código age de dentro da sessão já aberta.',
        ],
        correctIndex: 3,
        explanation: 'O código faz pedidos a partir da própria página, com o cookie enviado pelo navegador, como no caso do webmail. O script não lê nem remove a proteção do cookie, e nem precisa.',
      },
      {
        question: 'O que o Trusted Types muda no trabalho de quem revisa o código da página?',
        options: [
          'Dispensa o escape no servidor, porque o navegador limpa a página toda.',
          'Bloqueia pedidos de outros sites que chegam com os cookies da pessoa.',
          'Concentra a revisão na política que cria os valores aceitos no DOM.',
          'Garante que as bibliotecas de terceiros estejam livres de falhas.',
        ],
        correctIndex: 2,
        explanation: 'Pontos como innerHTML passam a recusar textos comuns, e só a política pode criar os aceitos. Ele não limpa a página sozinho, não trata CSRF e não audita bibliotecas.',
      },
    ],
    sources: [
      { title: 'MDN: política de segurança de conteúdo', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP' },
      { title: 'MDN: Trusted Types', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API' },
      { title: 'MDN: Set-Cookie e SameSite', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie' },
      { title: 'OWASP: prevenção de CSRF', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html' },
      { title: 'ESET: Winter Vivern explora falha no Roundcube', url: 'https://www.welivesecurity.com/en/eset-research/winter-vivern-exploits-zero-day-vulnerability-roundcube-webmail-servers/' },
    ],
  },
  {
    id: 'l-26-05',
    title: 'Login e Sessão: As Portas ao Lado da Senha',
    durationMin: 45,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Redefinição de senha, limite de tentativas, sessão que não morre e login social: os fluxos em volta do login, por onde as contas realmente caem.',
    objectives: [
      'Escrever um fluxo de redefinição que resista a troca de destinatário, reuso e adivinhação',
      'Limitar tentativas sem dar ao atacante o poder de bloquear clientes',
      'Testar se uma sessão ou um token para de valer quando deveria',
    ],
    sections: [
      {
        heading: 'Dois endereços no mesmo campo',
        body: [
          'Janeiro de 2024. O GitLab publica uma correção com a nota máxima de gravidade, 10. O problema está na tela "esqueci minha senha".',
          'Uma novidade de maio de 2023 permitia usar um e-mail secundário. O campo, que deveria trazer **um** endereço, também aceitava uma **lista**. O atacante informava o e-mail da vítima e o próprio. O link de troca seguia para os dois.',
          'A senha era forte. O login estava correto. A conta caiu pela porta ao lado.',
        ],
      },
      {
        heading: 'O login é um conjunto de portas',
        body: [
          'As aulas 11.1 a 11.3 trataram de senhas, passkeys e login único, e a 03.2, das armadilhas do JWT. Aqui, o foco é o código em volta. Toda conta tem vários caminhos de entrada, e o mais fraco define a segurança de todos.',
        ],
        table: {
          headers: ['Porta', 'O que prova quem é', 'Pergunta de teste'],
          rows: [
            ['Login', 'Senha, passkey, segundo fator', 'Há limite por conta e por origem?'],
            ['Esqueci a senha', 'Posse do e-mail cadastrado', 'O destino vem do banco ou do pedido?'],
            ['Trocar e-mail ou telefone', 'Só a sessão, muitas vezes', 'Pede a senha de novo e avisa o contato antigo?'],
            ['Lembrar este aparelho', 'Um token de longa duração', 'Aparece na lista e pode ser cancelado?'],
            ['Entrar com outra conta', 'Um token de outro sistema', 'A ligação usa e-mail ou identificador estável?'],
            ['Suporte', 'O que a pessoa conta ao telefone', 'O atendente consegue trocar tudo sozinho?'],
          ],
        },
      },
      {
        heading: 'Redefinir a senha sem entregar a conta',
        body: [
          'O fluxo parece simples: pede o e-mail, envia um link, troca a senha. Cada seta esconde uma decisão.',
        ],
        diagram: {
          title: 'redefinição com as decisões certas',
          actors: ['Pessoa', 'Aplicação', 'Banco', 'E-mail cadastrado'],
          steps: [
            { from: 0, to: 1, label: 'Esqueci: ana@loja.example' },
            { from: 1, to: 0, label: 'Mesma resposta para todos', tone: 'defense' },
            { from: 1, to: 2, label: 'Guarda o resumo do código e o prazo', tone: 'defense' },
            { from: 1, to: 3, label: 'Link, só para o endereço do banco', tone: 'defense' },
            { from: 0, to: 1, label: 'Código e senha nova' },
            { from: 1, to: 2, label: 'Gasta o código e encerra sessões', tone: 'defense' },
          ],
          caption: 'O endereço digitado serve para procurar a conta. O e-mail parte para o endereço que já estava no banco.',
        },
      },
      {
        heading: 'Os sete detalhes do código de troca',
        body: [
          'Um código de redefinição vale tanto quanto a senha. Trate-o assim.',
        ],
        bullets: [
          '**Sorteado** com um gerador criptográfico e longo o bastante para não ser adivinhado.',
          '**Guardado em resumo**, como uma senha. Quem ler o banco não consegue usar os códigos abertos.',
          '**De uso único** e com prazo curto, em minutos.',
          '**Ligado a uma conta**: a página final não aceita outro usuário no pedido.',
          '**Link com endereço fixo**: montar o link com o cabeçalho `Host` recebido permite que o atacante aponte a vítima para o site dele.',
          '**Sem vazar pela página**: use `Referrer-Policy: no-referrer` e evite scripts de terceiros nessa tela.',
          '**Fim com aviso**: encerre as sessões abertas e notifique a pessoa. Não a deixe logada automaticamente.',
        ],
      },
      {
        heading: 'Não conte quem é cliente',
        body: [
          'Se o login responde "senha errada" para uns e "usuário inexistente" para outros, qualquer lista de e-mails vira uma lista de clientes. Em um site de saúde, só saber que a conta existe já é um dado sensível.',
          'Iguale a mensagem, o código HTTP e o **tempo**. É comum a resposta ser mais rápida quando a conta não existe, porque o sistema pula o cálculo da senha. Faça o mesmo cálculo com um valor fictício. No envio de e-mails, coloque a tarefa em uma fila e responda na hora. No cadastro, mande a explicação para o endereço informado, em vez de mostrá-la na tela.',
        ],
      },
      {
        heading: 'Limitar tentativas sem criar uma arma',
        body: [
          'O NIST manda limitar as falhas seguidas em uma conta a, no máximo, 100, para cada autenticador. Um número só, porém, não cobre os ataques. Quem testa uma senha comum em mil contas erra uma vez em cada. E quem bloqueia a conta após cinco erros dá a qualquer um o poder de trancar os clientes.',
        ],
        table: {
          headers: ['Contar por', 'Pega', 'Não pega'],
          rows: [
            ['Conta', 'Muitas senhas em uma conta', 'Uma senha em muitas contas'],
            ['Endereço IP', 'Um computador insistente', 'Milhares de endereços alugados'],
            ['Senha tentada, em resumo com chave', 'A mesma senha espalhada', 'Senhas vazadas, uma por conta'],
            ['Sistema inteiro', 'Uma onda fora do padrão', 'Ataques lentos'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Atrase antes de trancar',
          text: 'Aumente a espera a cada erro, peça um segundo fator e avise a pessoa. O bloqueio total fica para o caso extremo. E o contador não pode zerar quando alguém pede um código novo.',
        },
      },
      {
        heading: 'Sessão que sabe morrer',
        body: [
          'Teste o fim, e não só o começo. Copie o cookie, saia da conta e repita um pedido com a cópia. Se funcionar, o botão "sair" apenas apagou o cookie do navegador. Repita depois de trocar a senha e de remover o acesso da pessoa.',
          'Tokens autocontidos, como o JWT, complicam essa parte: o servidor os aceita sem consultar ninguém até o vencimento. As saídas são prazo curto com renovação, uma versão da sessão guardada no banco ou uma lista de cancelados. Para um site comum, um identificador sorteado com a sessão no servidor costuma ser mais simples e mais fácil de cancelar.',
        ],
      },
      {
        heading: 'Entrar com outra conta',
        body: [
          'O login social transfere a prova para outro sistema. A validação do token está na aula 11.3. No código da aplicação, sobram dois erros frequentes.',
          'O primeiro é ligar contas pelo **e-mail**. Se o provedor não garante que o endereço foi confirmado, o atacante cria lá uma conta com o e-mail da vítima e entra aqui na conta dela. Use o par emissor e identificador do usuário, e peça login na conta antiga antes de unir as duas.',
          'O segundo é aceitar endereços de retorno parecidos. O `redirect_uri` deve ser comparado por inteiro com o cadastrado. Um caractere curinga entrega o código de acesso a outra página.',
        ],
      },
      {
        heading: 'Confirme de novo nas ações graves',
        body: [
          'Uma sessão roubada não deveria bastar para tomar a conta de vez. Peça a senha ou a passkey outra vez para trocar e-mail, desligar o segundo fator, criar chave de API ou mudar a conta de recebimento. Avise o contato **antigo**, com um caminho para desfazer.',
          'Registre essas ações com horário, origem e o que mudou. Quando alguém disser "não fui eu", esse registro decide se foi engano ou invasão.',
        ],
      },
    ],
    workedExample: {
      title: 'a lista que recebeu o código da vítima',
      intro: 'Vamos reproduzir a classe de erro da abertura em uma loja fictícia, sem enviar e-mails: a caixa de saída é uma lista em memória. Depois, a correção e os testes.',
      steps: [
        { text: 'A versão perigosa aceita um texto ou uma lista. Basta um dos endereços existir para o código ir a todos.', code: `import hashlib, secrets

contas = {"ana@loja.example": {"id": 1}, "bruno@loja.example": {"id": 2}}
caixa_de_saida, pedidos = [], {}

def pedir_perigoso(corpo):
    enderecos = corpo["email"] if isinstance(corpo["email"], list) else [corpo["email"]]
    conta = next((contas[e] for e in enderecos if e in contas), None)
    if conta:
        ficha = secrets.token_urlsafe(32)
        for e in enderecos:
            caixa_de_saida.append((e, ficha))
    return "Se a conta existir, você receberá um e-mail."` },
        { text: 'A versão segura exige um texto, envia só ao endereço cadastrado e guarda o resumo do código com um prazo de 15 minutos.', code: `def resumo(ficha):
    return hashlib.sha256(ficha.encode()).hexdigest()

def pedir_seguro(corpo, agora):
    email = corpo.get("email")
    if isinstance(email, str) and email in contas:
        ficha = secrets.token_urlsafe(32)
        cadastrado = next(e for e in contas if e == email)
        pedidos[contas[cadastrado]["id"]] = {"resumo": resumo(ficha), "vence": agora + 900}
        caixa_de_saida.append((cadastrado, ficha))
    return "Se a conta existir, você receberá um e-mail."

def trocar_senha(ficha, agora):
    for conta, p in pedidos.items():
        if secrets.compare_digest(p["resumo"], resumo(ficha)):
            del pedidos[conta]  # uso único, mesmo se estiver vencida
            return f"senha da conta {conta} trocada" if agora < p["vence"] else "vencida"
    return "inválida"` },
        { text: 'Repita o mesmo pedido nas duas.', code: `golpe = {"email": ["ana@loja.example", "golpe@fora.example"]}
pedir_perigoso(golpe)
print("perigoso:", [para for para, _ in caixa_de_saida])
caixa_de_saida.clear()
pedir_seguro(golpe, agora=0)
print("seguro:  ", [para for para, _ in caixa_de_saida])` },
        { text: 'Agora teste o que não deveria funcionar: chute, segundo uso e código vencido.', code: `pedir_seguro({"email": "ana@loja.example"}, agora=0)
ficha = caixa_de_saida[-1][1]
print(trocar_senha("chute", agora=10))
print(trocar_senha(ficha, agora=10))
print(trocar_senha(ficha, agora=11))
pedir_seguro({"email": "ana@loja.example"}, agora=0)
print(trocar_senha(caixa_de_saida[-1][1], agora=901))` },
        { text: 'Na versão perigosa, `golpe@fora.example` recebeu o código da Ana. Na segura, ninguém recebeu. O código certo funcionou uma vez, falhou na segunda, e o vencido foi recusado.' },
      ],
      conclusion: 'As duas funções dão a mesma resposta na tela. Quem testa só a mensagem aprova as duas. O teste que importa olha **para quem** o código foi.',
    },
    commonErrors: [
      {
        error: 'Testar a redefinição só com o fluxo feliz',
        consequence: 'Listas, contas trocadas e códigos reutilizados passam sem ninguém ver.',
        detection: 'Escreva testes para dois e-mails no mesmo campo, código usado duas vezes, código vencido e código de outra conta.',
      },
      {
        error: 'Bloquear a conta por horas depois de poucos erros',
        consequence: 'Um atacante tranca clientes de propósito, e o suporte passa a desbloquear sem conferir.',
        detection: 'Erre a senha de uma conta sua até o limite e tente entrar com a senha certa. Veja quanto tempo a pessoa legítima ficaria de fora.',
      },
      {
        error: 'Trocar a senha e manter as sessões abertas',
        consequence: 'A vítima troca a senha, acredita que resolveu, e o invasor continua lá dentro.',
        detection: 'Abra a conta em dois navegadores, troque a senha em um e atualize o outro. Ele deve pedir login.',
      },
    ],
    realWorldCase: {
      title: 'GitLab: o código de troca com dois destinos',
      year: '2024',
      target: 'Servidores GitLab instalados pelas próprias organizações',
      cveOrRef: 'CVE-2023-7028, nota 10 segundo o GitLab',
      impact: 'Permitia tomar contas sem nenhuma ação da vítima. A CISA incluiu a falha no catálogo de exploradas em 1º de maio de 2024. O GitLab não detectou abuso nos serviços que ele próprio opera.',
      attackVector: 'O pedido de redefinição trazia uma lista de e-mails em JSON, e o link chegava a um endereço não verificado. Contas com segundo fator podiam ter a senha trocada, mas não invadidas.',
      lesson: 'O GitLab respondeu com testes do fluxo completo, do e-mail recebido ao conteúdo enviado. O aviso também ensinou a procurar o abuso: listas de e-mails nos registros da rota de senha.',
    },
    quickCheck: {
      question: 'Qual decisão impede que um código de redefinição seja enviado ao atacante, seja qual for o formato do pedido?',
      options: [
        'Mostrar a mesma mensagem para contas que existem e que não existem.',
        'Exigir que o endereço digitado tenha o formato de um e-mail válido.',
        'Limitar os pedidos de redefinição a três por hora para cada conta.',
        'Enviar sempre ao endereço guardado no banco, e nunca ao recebido.',
      ],
      correctIndex: 3,
      explanation: 'O valor digitado só serve para achar a conta. A mensagem igual esconde clientes, o limite reduz abuso, e o endereço do atacante também tem formato válido.',
    },
    extraChecks: [
      {
        question: 'Os registros mostram mil contas com uma única falha de login cada, todas em dez minutos. O limite por conta não disparou. O que falta?',
        options: [
          'Reduzir o limite por conta de cinco para duas tentativas erradas.',
          'Contar falhas por outras dimensões, como origem e sistema inteiro.',
          'Trocar a mensagem de erro por uma que não cite o nome do usuário.',
          'Exigir senhas com símbolos, para dificultar que sejam adivinhadas.',
        ],
        correctIndex: 1,
        explanation: 'O ataque espalha uma tentativa por conta, abaixo de qualquer limite individual. Reduzir o número só atinge pessoas distraídas. Mensagem e regra de composição não detectam a onda.',
      },
      {
        question: 'Depois de clicar em "sair", o pedido repetido com o cookie copiado ainda funciona. O que está errado?',
        options: [
          'A sessão não foi encerrada no servidor, só apagada no navegador.',
          'O cookie deveria ter o atributo que impede a leitura por script.',
          'O cookie deveria ter um prazo de validade menor no navegador.',
          'O site deveria usar um JWT, que é cancelado assim que se sai.',
        ],
        correctIndex: 0,
        explanation: 'Sair precisa invalidar a sessão onde ela é conferida. HttpOnly e prazo no navegador não afetam uma cópia. O JWT é ainda mais difícil de cancelar antes do vencimento.',
      },
      {
        question: 'O site une a conta local à do login social quando os e-mails são iguais. Qual é o risco?',
        options: [
          'A pessoa perder o acesso se um dia trocar a senha no outro serviço.',
          'O provedor passar a conhecer a senha que a pessoa usa neste site.',
          'Alguém criar no provedor uma conta com o e-mail não confirmado da vítima.',
          'O token do provedor vencer antes de a pessoa terminar o cadastro.',
        ],
        correctIndex: 2,
        explanation: 'Se o provedor não confirma o endereço, o e-mail igual não prova nada. O provedor não recebe a senha local. Os outros dois casos são incômodos, e não uma tomada de conta.',
      },
      {
        question: 'Por que guardar o código de redefinição em resumo, e não o próprio código?',
        options: [
          'Para que o link caiba em uma mensagem curta de celular.',
          'Para que a pessoa possa usar o mesmo código mais de uma vez.',
          'Para que o código funcione também se a conta trocar de e-mail.',
          'Para que quem ler o banco não consiga usar os pedidos em aberto.',
        ],
        correctIndex: 3,
        explanation: 'O código aberto equivale a uma senha. Com o resumo, um vazamento do banco não entrega as contas com troca pendente. O tamanho do link, o reuso e o e-mail não mudam com isso.',
      },
    ],
    sources: [
      { title: 'OWASP: esqueci minha senha', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html' },
      { title: 'OWASP: gestão de sessão', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html' },
      { title: 'NIST SP 800-63B-4', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
      { title: 'RFC 8725: boas práticas para JWT', url: 'https://www.rfc-editor.org/rfc/rfc8725' },
      { title: 'GitLab: versão crítica 16.7.2', url: 'https://docs.gitlab.com/releases/patches/patch-release-gitlab-16-7-2-released/' },
    ],
  },
  {
    id: 'l-26-06',
    title: 'Arquivos e Objetos: O Perigo de Abrir o que Chega',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Receber fotos, pacotes, XML e objetos serializados sem deixar que o conteúdo escolha onde é gravado, quanto consome ou o que executa.',
    objectives: [
      'Projetar um recebimento de arquivos em que o nome enviado não decide nada',
      'Conferir um pacote compactado antes de abri-lo',
      'Reconhecer desserialização perigosa e trocá-la por dados com formato declarado',
    ],
    sections: [
      {
        heading: 'De um pedido a um servidor inteiro',
        body: [
          '3 de dezembro de 2025. A equipe do React publica uma correção de nota 10. O React Server Components recebia dados do navegador e os transformava em objetos no servidor. Um pedido malicioso, **sem login**, conseguia executar código ali.',
          'Horas depois, a Amazon já registrava tentativas de grupos ligados à China. Dois dias depois, a falha entrou no catálogo de exploradas da CISA. Ela ganhou o apelido React2Shell.',
          'O problema não era um campo de texto mal filtrado. Era o ato de **reconstruir** objetos a partir do que chega.',
        ],
      },
      {
        heading: 'Abrir é processar',
        body: [
          'Um arquivo parece passivo. Só que alguém vai interpretá-lo: o leitor de imagens, o descompactador, o leitor de XML, o navegador de quem baixa. Cada um é um programa complexo diante de uma entrada escolhida por estranhos.',
        ],
        table: {
          headers: ['O que chega', 'O que pode dar errado', 'Primeira defesa'],
          rows: [
            ['Nome do arquivo', 'Gravar fora da pasta, sobrescrever', 'Nome sorteado pelo servidor'],
            ['Conteúdo', 'Página HTML ou SVG com script', 'Lista de tipos e outro domínio para entregar'],
            ['Pacote `.zip` ou `.tar`', 'Caminho com `../`, expansão enorme', 'Conferir a lista antes de extrair'],
            ['XML, inclusive em `.docx` e `.svg`', 'Ler arquivos do servidor, fazer pedidos', 'Desligar DTD e entidades externas'],
            ['Objeto serializado', 'Executar código ao ser lido', 'Trocar por JSON com formato declarado'],
          ],
        },
      },
      {
        heading: 'O caminho seguro de um upload',
        body: [
          'A extensão, o tipo informado no pedido e o nome são **palpites do cliente**. Os primeiros bytes ajudam a conferir, mas também podem ser forjados. Nenhuma checagem isolada resolve. O desenho em volta resolve quase tudo.',
        ],
        diagram: {
          title: 'uma foto de perfil, do envio à exibição',
          actors: ['Pessoa', 'API', 'Área isolada', 'Domínio de arquivos'],
          steps: [
            { from: 0, to: 1, label: 'foto.png, 3 MB' },
            { from: 1, to: 1, label: 'Login, tamanho e tipo na lista', tone: 'defense' },
            { from: 1, to: 2, label: 'Nome sorteado, fora do site' },
            { from: 2, to: 2, label: 'Refaz a imagem, sem rede', tone: 'defense' },
            { from: 2, to: 3, label: 'Só a versão refeita' },
            { from: 3, to: 0, label: 'nosniff, sem cookies do site', tone: 'defense' },
          ],
          caption: 'Refazer a imagem descarta o que veio escondido nela. O domínio separado impede que um arquivo rode com a sessão do site.',
        },
      },
      {
        heading: 'Travessia de caminho',
        body: [
          'Se o servidor junta a pasta com o nome recebido, `../` sobe um nível. Na gravação, isso sobrescreve arquivos do sistema. Na leitura, uma rota como `/baixar?arquivo=` entrega configurações e chaves.',
          'Apagar `../` do texto falha com variações: `....//` vira `../` depois da limpeza, e existem codificações na URL. A correção em duas partes já apareceu na aula B3.1: resolver o caminho final e conferir se ele ainda está **dentro** da pasta permitida. Melhor ainda é não usar o nome. O cliente envia um identificador, o servidor confere se a pessoa pode ver aquele objeto e busca o caminho no banco. Assim, a mesma checagem da aula 19.2 protege os arquivos.',
        ],
        callout: {
          type: 'warning',
          title: 'Arquivo também tem dono',
          text: 'É comum proteger a tela do contrato e deixar o PDF em um endereço público. Peça o arquivo sem login e com a conta de outra pessoa. Se abrir, a tela protegida não protege nada.',
        },
      },
      {
        heading: 'Pacotes que crescem e pacotes que fogem',
        body: [
          'Dados repetidos comprimem muito. Um arquivo de poucos kilobytes pode ocupar gigabytes ao ser aberto e derrubar o serviço. Limite o tamanho **depois** de aberto, a quantidade de itens e a profundidade de pacotes dentro de pacotes. Como o tamanho declarado pode mentir, conte também os bytes durante a extração.',
          'Os nomes dentro do pacote são outra entrada do atacante. Um item chamado `../../app/config` tenta sair da pasta. Atalhos apontam para fora dela. Algumas bibliotecas já tratam disso, outras não. A documentação do Python avisa para nunca extrair pacotes de fontes desconhecidas sem inspeção, inclusive com o filtro `data`, padrão do `tarfile` desde a versão 3.14.',
        ],
      },
      {
        heading: 'XXE: o XML que busca arquivos',
        body: [
          'O XML permite declarar **entidades**, apelidos que o leitor troca por um conteúdo. Uma entidade externa aponta para um endereço ou para um arquivo do servidor. Se o leitor a resolver, o conteúdo aparece na resposta, ou o servidor faz um pedido por você, o que devolve ao SSRF.',
          'O comportamento padrão varia. O leitor embutido no Python não busca entidades externas por conta própria. Vários leitores em Java precisam ser configurados para recusar. A regra portátil é proibir a declaração DTD inteira, que quase nenhuma integração usa. E lembre que `.docx`, `.xlsx` e `.svg` são XML por dentro: a tela de upload pode ser a porta.',
        ],
      },
      {
        heading: 'Desserialização: o objeto que age ao nascer',
        body: [
          'Serializar é transformar um objeto em bytes, para guardar ou enviar. O caminho de volta pode ser perigoso. Formatos como o `pickle` do Python e a serialização nativa do Java descrevem **qual classe criar** e com que dados. Quem controla os bytes escolhe o que será montado, e a montagem pode chamar funções.',
          'Repare no momento: o código roda **durante a leitura**. Conferir o objeto depois é tarde.',
        ],
        bullets: [
          '**Troque o formato**: JSON, com campos, tipos e limites declarados. JSON traz dados, e não classes.',
          '**Desconfie de JSON com tipo**: opções que leem um campo `@type` ou `$type` para escolher a classe recriam o problema.',
          '**Assinatura ajuda se a chave for bem guardada**: ela prova que o dado saiu daqui. Confira antes de ler. Se a chave vazar, a execução volta.',
          '**Procure os lugares discretos**: cookies, filas, caches, arquivos de modelo de IA e parâmetros com texto em Base64.',
        ],
      },
      {
        heading: 'Quando a falha é do framework',
        body: [
          'No React2Shell, a aplicação podia não ter nenhum erro próprio. Usar os pacotes afetados bastava. Isso muda o trabalho: saber em minutos quais sistemas usam aquele componente, com o inventário da aula 13.1, e corrigir pela ordem da 13.3.',
          'Duas lições dos dias seguintes. As regras de firewall deram tempo, mas o React avisou para não depender delas. E a primeira correção não encerrou o assunto: novas falhas apareceram nos mesmos pacotes em dezembro de 2025 e em janeiro de 2026, o que exigiu atualizar de novo. Depois de um caso assim, acompanhe o componente por semanas.',
        ],
      },
      {
        heading: 'Processe longe do que importa',
        body: [
          'Alguma biblioteca vai falhar um dia. Prepare o lugar onde isso acontece: um processo separado para converter e abrir arquivos, com usuário sem privilégios, sem rede, sem as chaves da aplicação, com limite de memória e de tempo. Se o conversor for tomado, o atacante fica em uma sala vazia.',
          'Um antivírus no fluxo ajuda contra arquivos conhecidos, que seriam entregues a outros clientes. Ele não substitui nenhum dos passos anteriores.',
        ],
      },
    ],
    workedExample: {
      title: 'quatro recebimentos, em pastas temporárias',
      intro: 'O exemplo grava só em uma pasta temporária, cria um pacote exagerado de 50 MB em memória e usa um objeto serializado que apenas imprime uma frase.',
      steps: [
        { text: 'Junte a pasta com o nome recebido e veja onde o arquivo foi parar.', code: `import io, json, pickle, secrets, tempfile, zipfile
from pathlib import Path

base = Path(tempfile.mkdtemp()).resolve()
publica = base / "fotos"
publica.mkdir()

def guardar_perigoso(nome, dados):
    destino = publica / nome
    destino.write_bytes(dados)
    return destino

destino = guardar_perigoso("../config.ini", b"admin=sim")
print("saiu da pasta:", publica not in destino.resolve().parents, "|", (base / "config.ini").exists())` },
        { text: 'Agora, sem usar o nome: tamanho, assinatura do conteúdo e nome sorteado.', code: `ASSINATURAS = {b"\\x89PNG\\r\\n\\x1a\\n": ".png", b"\\xff\\xd8\\xff": ".jpg"}

def guardar_seguro(nome, dados):
    if len(dados) > 2_000_000:
        return "recusado: tamanho"
    tipo = next((ext for inicio, ext in ASSINATURAS.items() if dados.startswith(inicio)), None)
    if tipo is None:
        return "recusado: conteúdo"
    destino = publica / (secrets.token_hex(16) + tipo)  # o nome recebido não entra no caminho
    destino.write_bytes(dados)
    return "guardado como " + destino.suffix

print(guardar_seguro("../config.ini", b"admin=sim"))
print(guardar_seguro("../../foto.php", b"\\x89PNG\\r\\n\\x1a\\n..."))` },
        { text: 'Confira um pacote pela lista de itens, antes de extrair.', code: `def conferir_zip(dados, max_itens=100, max_total=10_000_000):
    with zipfile.ZipFile(io.BytesIO(dados)) as z:
        itens = z.infolist()
        if len(itens) > max_itens:
            return "recusado: itens demais"
        if sum(i.file_size for i in itens) > max_total:
            return "recusado: grande demais ao abrir"
        if any(i.filename.startswith("/") or ".." in Path(i.filename).parts for i in itens):
            return "recusado: caminho"
    return "aceito"

def montar_zip(nome, dados):
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr(nome, dados)
    return b.getvalue()

bomba = montar_zip("a.txt", b"0" * 50_000_000)
print(len(bomba), "bytes:", conferir_zip(bomba))
print(conferir_zip(montar_zip("../fora.txt", b"x")), "|", conferir_zip(montar_zip("ok.txt", b"x")))` },
        { text: 'Leia um objeto serializado com `pickle`. A classe pede que uma função seja chamada na leitura. Depois, compare com JSON conferido campo a campo.', code: `class Carrinho:
    def __reduce__(self):
        return (print, ("uma função rodou durante a leitura",))

recebido = pickle.dumps(Carrinho())
objeto = pickle.loads(recebido)
print("o que voltou:", objeto)

def ler_carrinho(texto):
    dados = json.loads(texto)
    if not (isinstance(dados, dict) and set(dados) == {"produto", "quantidade"}
            and type(dados["quantidade"]) is int and 1 <= dados["quantidade"] <= 10):
        raise ValueError("carrinho inválido")
    return dados

print(ler_carrinho('{"produto": 7, "quantidade": 2}'))` },
        { text: 'O nome com `../` saiu da pasta de fotos. O pacote de menos de 50 KB declarava 50 MB e foi recusado. E a leitura do `pickle` executou a função antes de devolver qualquer coisa: o que voltou foi `None`.' },
      ],
      conclusion: 'Aqui, a função só imprimiu uma frase. Ela poderia ser qualquer outra do sistema. Por isso, a documentação do Python avisa para ler com `pickle` apenas dados em que você confia.',
    },
    commonErrors: [
      {
        error: 'Conferir só a extensão ou o tipo enviado',
        consequence: 'Um HTML com nome de imagem é guardado e aberto no domínio do site, com a sessão da vítima.',
        detection: 'Envie um arquivo de texto chamado `foto.png`. Se for aceito, peça-o de volta e veja o `Content-Type` e o cabeçalho `nosniff`.',
      },
      {
        error: 'Validar o objeto depois de desserializar',
        consequence: 'O código do atacante já rodou quando a validação começa.',
        detection: 'Procure `pickle.loads`, `readObject`, `unserialize` e `yaml.load` e descubra de onde vêm os bytes de cada um.',
      },
      {
        error: 'Aplicar a regra no firewall e adiar a atualização',
        consequence: 'Uma variação do ataque passa, e a equipe acredita que está protegida.',
        detection: 'Confira a versão que está **rodando**, e não a do arquivo de dependências. Registre a mitigação com data para acabar.',
      },
    ],
    realWorldCase: {
      title: 'React2Shell: executar código com um pedido',
      year: '2025',
      target: 'Aplicações com React Server Components, inclusive em Next.js',
      cveOrRef: 'CVE-2025-55182, nota 10',
      impact: 'Execução de código sem login. A CISA registra uso em campanhas de ransomware.',
      attackVector: 'O servidor reconstruía os dados enviados às funções de servidor do React de modo inseguro. A falha estava nos pacotes `react-server-dom`, versões 19.0, 19.1.0, 19.1.1 e 19.2.0. A Amazon viu tentativas poucas horas após o anúncio, com grupos ajustando o ataque ao vivo.',
      lesson: 'Aplicações sem código próprio defeituoso também foram atingidas. Tenha o inventário de componentes pronto, atualize em horas quando a falha não pede login e verifique se alguém entrou antes.',
    },
    quickCheck: {
      question: 'Uma API guarda o carrinho no cookie com `pickle` e, após ler, confere se o objeto é da classe certa. Por que isso não protege?',
      options: [
        'Porque o cookie tem limite de tamanho e corta objetos maiores.',
        'Porque a conferência é lenta e abre espaço para sobrecarga.',
        'Porque o código malicioso roda durante a leitura, antes da conferência.',
        'Porque a classe pode mudar de nome em uma versão futura do sistema.',
      ],
      correctIndex: 2,
      explanation: 'O formato pode pedir que uma função seja chamada enquanto o objeto é montado. Conferir depois é tarde. Tamanho, lentidão e nome da classe não mudam isso.',
    },
    extraChecks: [
      {
        question: 'O site aceita SVG como foto de perfil e o entrega no próprio domínio. Qual é o risco principal?',
        options: [
          'O SVG pode conter script, que roda com a origem do site.',
          'O SVG fica borrado quando aparece em telas muito grandes.',
          'O SVG ocupa mais espaço em disco do que uma foto comum.',
          'O SVG não tem primeiros bytes fixos que possam ser lidos.',
        ],
        correctIndex: 0,
        explanation: 'SVG é um documento XML que aceita scripts. Aberto direto no domínio, ele age como uma página do site. A falta de assinatura fixa atrapalha a checagem, mas o dano vem da execução.',
      },
      {
        question: 'Uma rota apaga `../` do nome antes de abrir o arquivo. Qual teste mostra a fraqueza?',
        options: [
          'Pedir um arquivo que não existe e observar o erro.',
          'Pedir um arquivo com espaços e acentos no nome.',
          'Pedir um arquivo com o nome todo em maiúsculas.',
          'Pedir um nome com `....//`, em pasta de teste.',
        ],
        correctIndex: 3,
        explanation: 'Depois que o trecho do meio é apagado, sobra um `../` novo. A correção é resolver o caminho e conferir a pasta, ou não usar o nome. Os outros pedidos testam nomes comuns.',
      },
      {
        question: 'Um serviço aceita `.zip` de até 10 MB e trava a cada semana. O que verificar antes de extrair?',
        options: [
          'Se a extensão do arquivo está escrita em letras minúsculas.',
          'O tamanho total depois de aberto e a quantidade de itens.',
          'Se o pacote foi criado no mesmo sistema usado no servidor.',
          'A data de criação do pacote e o nome da pessoa que o enviou.',
        ],
        correctIndex: 1,
        explanation: 'Dez megabytes comprimidos podem virar muitos gigabytes. É esse total que derruba o serviço. Extensão, sistema de origem e data não limitam o consumo.',
      },
      {
        question: 'Saiu uma falha sem login em um framework que você usa. O provedor já bloqueia o ataque conhecido. O que fazer?',
        options: [
          'Aguardar a próxima janela mensal, porque o bloqueio já resolve.',
          'Remover do código as funções próprias que usam o framework.',
          'Atualizar logo, conferir a versão no ar e procurar sinais de invasão.',
          'Trocar de framework antes que uma segunda falha seja divulgada.',
        ],
        correctIndex: 2,
        explanation: 'O bloqueio dá tempo e pode ser contornado. A falha está no pacote, mesmo sem uso direto no seu código. Trocar de framework leva meses, e o ataque leva horas.',
      },
    ],
    sources: [
      { title: 'OWASP: upload de arquivos', url: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html' },
      { title: 'OWASP: desserialização', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html' },
      { title: 'OWASP: prevenção de XXE', url: 'https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html' },
      { title: 'React: falha crítica no Server Components', url: 'https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components' },
      { title: 'AWS: exploração da React2Shell', url: 'https://aws.amazon.com/blogs/security/china-nexus-cyber-threat-groups-rapidly-exploit-react2shell-vulnerability-cve-2025-55182/' },
    ],
  },
];

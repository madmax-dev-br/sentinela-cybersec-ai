import { CourseModule, Lesson } from '../types/course';
import { identityLessonsAdvanced } from './curriculumIdentityAdvanced';

const lessons: Lesson[] = [
  {
    id: 'l-11-01',
    title: 'Autenticação, Sessão e Autorização: Três Perguntas Diferentes',
    durationMin: 40,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Quem é você, você ainda é você e o que você pode fazer: como sistemas respondem a cada pergunta e o que acontece quando confundem uma com a outra.',
    objectives: [
      'Separar autenticação, sessão e autorização em qualquer sistema que você analisar',
      'Configurar uma política de senhas e uma sessão web conforme NIST e OWASP',
      'Escolher entre RBAC, ABAC e ReBAC e escrever uma regra que nega por padrão',
    ],
    sections: [
      {
        heading: 'A senha certa na mão errada',
        body: [
          'Segunda-feira, 3h da manhã. Alguém entra no banco de dados analítico de uma empresa com usuário e senha corretos. Não houve exploração de falha, nem alerta de malware. O sistema fez exatamente o que foi configurado para fazer: conferiu a senha e abriu a porta.',
          'A senha tinha sido copiada meses antes do computador pessoal de um prestador, por um programa que rouba credenciais salvas no navegador. Ninguém a trocou, ninguém pediu um segundo fator e a conta podia ler todas as tabelas.',
          'Repare que falharam **três controles diferentes**. A autenticação aceitou uma prova fraca. Nada percebeu que aquela sessão era estranha. E a autorização dava a uma única conta acesso a tudo. Este módulo trata cada um deles, porque consertar só o primeiro deixa os outros dois abertos.',
        ],
      },
      {
        heading: 'Três perguntas, três mecanismos',
        body: [
          'Identidade digital parece um assunto só, mas o sistema responde a três perguntas em momentos diferentes. Quando você analisar um incidente ou revisar um projeto, descubra primeiro qual das três falhou.',
        ],
        table: {
          headers: ['Pergunta', 'Mecanismo', 'Quando acontece', 'Falha típica'],
          rows: [
            ['Quem é você?', 'Autenticação: senha, passkey, certificado', 'No login e em ações sensíveis', 'Senha reutilizada, MFA que aceita phishing'],
            ['Ainda é você?', 'Sessão: cookie ou token emitido após o login', 'Em cada requisição', 'Cookie roubado, sessão que nunca expira'],
            ['Você pode fazer isso?', 'Autorização: papéis, atributos, relações', 'Em cada requisição, no servidor', 'Trocar o número na URL e ver dados de outro cliente'],
          ],
        },
        diagram: {
          title: 'do login ao dado',
          actors: ['Pessoa', 'Aplicação', 'Autorização', 'Dados'],
          steps: [
            { from: 0, to: 1, label: 'Prova quem é (passkey ou senha + fator)' },
            { from: 1, to: 0, label: 'Cookie de sessão novo', tone: 'defense' },
            { from: 0, to: 1, label: 'GET /relatorios/502 + cookie' },
            { from: 1, to: 2, label: 'Esta pessoa pode ler o 502?', tone: 'defense' },
            { from: 2, to: 1, label: 'Só se for dona ou da equipe dona', tone: 'defense' },
            { from: 1, to: 3, label: 'Consulta limitada ao que foi permitido' },
          ],
          caption: 'A autenticação acontece uma vez. A sessão e a autorização são verificadas **em toda requisição**. Em verde, os pontos em que o sistema decide.',
        },
      },
      {
        heading: 'Fatores e senhas: o que o NIST recomenda hoje',
        body: [
          'Os fatores de autenticação são algo que você **sabe** (senha), **tem** (chave física, celular) ou **é** (biometria). Dois fatores do mesmo tipo não contam como MFA: senha mais pergunta de segurança são duas coisas que você sabe, e as duas vazam juntas.',
          'Muitas empresas ainda exigem troca de senha a cada 90 dias e um símbolo especial. A revisão atual da norma NIST SP 800-63B proíbe as duas exigências, porque elas empurram as pessoas para padrões previsíveis: `Verao@2026` vira `Outono@2026`.',
        ],
        table: {
          headers: ['Tema', 'NIST SP 800-63B-4'],
          rows: [
            ['Tamanho', 'Mínimo de 15 caracteres se a senha for o único fator; 8 quando faz parte de MFA'],
            ['Tamanho máximo', 'Aceitar pelo menos 64 caracteres'],
            ['Composição', 'Não exigir mistura de maiúsculas, números e símbolos'],
            ['Troca periódica', 'Não exigir; trocar quando houver sinal de comprometimento'],
            ['Lista de bloqueio', 'Recusar senhas vazadas, palavras comuns e o nome do serviço ou do usuário'],
            ['Perguntas de segurança', 'Não usar'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Na prática',
          text: 'Ao mudar a política, faça as duas coisas juntas: pare de exigir a troca periódica **e** ligue a verificação contra senhas vazadas. Retirar a troca sem a verificação só remove um controle.',
        },
      },
      {
        heading: 'Sessão: o login que continua valendo',
        body: [
          'Depois do login, o servidor entrega um identificador de sessão. A partir daí, **quem tem o identificador é o usuário**, sem senha e sem segundo fator. Por isso o roubo de cookie contorna a MFA: ela já aconteceu.',
          'A defesa começa no próprio cookie. O prefixo `__Host-` faz o navegador recusar o cookie se ele não for seguro, se tiver domínio definido ou se o caminho não for a raiz. `HttpOnly` impede a leitura por JavaScript, e `SameSite` limita o envio a partir de outros sites.',
          'O segundo ponto é gerar **um identificador novo** logo após o login e a cada mudança de privilégio. Sem isso, um atacante pode plantar um identificador conhecido na vítima e esperar que ela entre, ataque chamado de fixação de sessão.',
          'O terceiro é encerrar. Logout, troca de senha e desligamento precisam invalidar a sessão **no servidor**. Apagar o cookie no navegador não desfaz a cópia que está com o atacante.',
        ],
      },
      {
        heading: 'Autorização: RBAC, ABAC e ReBAC',
        body: [
          'Autorizar é decidir se este sujeito pode executar esta ação neste objeto, agora. Os três modelos mais usados mudam a informação que entra na decisão.',
        ],
        bullets: [
          '**RBAC (papéis)**: a permissão vem do cargo ou grupo, como "analista financeiro lê notas". É fácil de auditar. O problema surge quando cada exceção cria um papel novo, até haver mais papéis do que pessoas.',
          '**ABAC (atributos)**: a regra usa atributos do sujeito, do objeto e do ambiente, como "lê notas da própria filial, em dispositivo gerenciado". É flexível, mas exige atributos confiáveis e testes.',
          '**ReBAC (relações)**: a permissão vem do vínculo com o objeto, como "quem é membro do projeto edita os documentos dele". É o modelo natural para compartilhamento e sistemas com vários clientes.',
        ],
        callout: {
          type: 'warning',
          title: 'Negar por padrão',
          text: 'Qualquer que seja o modelo, a resposta para "nenhuma regra se aplica" deve ser **não**. E a checagem precisa estar no servidor: esconder o botão na tela não impede a requisição.',
        },
      },
      {
        heading: 'Menor privilégio que sobrevive ao tempo',
        body: [
          'Quase toda empresa concede o acesso certo no primeiro dia. O problema vem depois: a pessoa muda de área e leva as permissões antigas, o projeto termina e a conta fica, a exceção de uma semana completa três anos. O nome disso é acúmulo de privilégio.',
          'Três rotinas seguram esse acúmulo. **Entrada, mudança e saída** ligadas ao sistema de RH, para que a troca de área remova o acesso anterior. **Revisão periódica**, em que o dono do dado, e não a TI, confirma quem ainda precisa. E **acesso temporário** com validade definida na concessão, em vez de um lembrete para remover depois.',
        ],
      },
    ],
    workedExample: {
      title: 'uma regra de acesso que nega por padrão',
      intro: 'Uma API devolve relatórios pelo número. O código original confere apenas se a pessoa está logada. Vamos corrigir e provar a correção.',
      steps: [
        {
          text: 'Leia o código original e faça a pergunta certa: onde ele verifica se **este** relatório pertence a **esta** pessoa? Em lugar nenhum.',
          code: `def ler_relatorio(usuario, relatorio_id, banco):
    if usuario is None:
        raise PermissionError("faça login")
    return banco[relatorio_id]`,
        },
        {
          text: 'Escreva a decisão em uma função separada. Ela lista o que é permitido e termina em `False`. O relatório inexistente e o proibido geram o mesmo erro, para não revelar quais números existem.',
          code: `def pode_ler(usuario, relatorio):
    if relatorio["dono"] == usuario["id"]:
        return True
    if relatorio["equipe"] in usuario["equipes"]:
        return True
    return False  # nenhuma regra se aplicou

def ler_relatorio(usuario, relatorio_id, banco):
    if usuario is None:
        raise PermissionError("faça login")
    relatorio = banco.get(relatorio_id)
    if relatorio is None or not pode_ler(usuario, relatorio):
        raise LookupError("relatório não encontrado")
    return relatorio`,
        },
        {
          text: 'Teste principalmente a recusa. A maioria das equipes testa só se a pessoa certa consegue entrar.',
          code: `banco = {502: {"dono": "carla", "equipe": "financeiro"}}
ana = {"id": "ana", "equipes": ["suporte"]}
bia = {"id": "bia", "equipes": ["financeiro"]}

assert ler_relatorio(bia, 502, banco)["dono"] == "carla"
for numero in (502, 999):
    try:
        ler_relatorio(ana, numero, banco)
        raise SystemExit("FALHOU: ana leu o relatório")
    except LookupError:
        pass
print("ok")`,
        },
      ],
      conclusion: 'Junte os dois últimos blocos em um arquivo e execute: a saída é `ok`. Remova a linha `return False` e troque por `return True` para ver o teste falhar. Um teste que nunca falha não protege nada.',
    },
    commonErrors: [
      {
        error: 'Conferir permissão só na tela',
        consequence: 'O menu some para quem não é administrador, mas a rota continua respondendo a quem a chama diretamente.',
        detection: 'Repita as requisições de um administrador com o cookie de um usuário comum e procure respostas `200`.',
      },
      {
        error: 'Manter o mesmo identificador de sessão depois do login',
        consequence: 'Um identificador plantado antes do login passa a valer como sessão autenticada.',
        detection: 'Compare o cookie antes e depois do login. Se o valor for igual, há fixação de sessão.',
      },
      {
        error: 'Contas ativas de quem já saiu',
        consequence: 'A credencial continua válida, e ninguém nota o uso porque a pessoa não está lá para estranhar.',
        detection: 'Cruze semanalmente a lista do RH com as contas ativas e com a data do último login.',
      },
    ],
    realWorldCase: {
      title: 'Contas Snowflake invadidas com senhas antigas',
      year: '2024',
      target: 'Clientes da plataforma de dados Snowflake',
      cveOrRef: 'UNC5537 (Mandiant)',
      impact: 'Cerca de 165 organizações foram notificadas de possível exposição. Os dados copiados foram usados para extorsão.',
      attackVector: 'Os atacantes usaram credenciais roubadas por infostealers. As contas invadidas não tinham MFA, algumas senhas não eram trocadas havia até quatro anos e as instâncias não limitavam a rede de origem. Ao menos 79,7% das contas usadas já tinham credenciais expostas antes.',
      lesson: 'Não houve falha na plataforma: MFA, troca após vazamento e restrição de rede teriam barrado o acesso, cada um por si.',
    },
    quickCheck: {
      question: 'Uma pessoa logada troca `/pedidos/801` por `/pedidos/802` e vê o pedido de outro cliente. Qual mecanismo falhou?',
      options: [
        'Autenticação, porque o sistema não confirmou a identidade com um segundo fator.',
        'Sessão, porque o cookie deveria expirar assim que o número do pedido muda.',
        'Autorização, porque o servidor não verificou o vínculo da pessoa com o pedido.',
        'Criptografia, porque o número do pedido deveria estar cifrado dentro da URL.',
      ],
      correctIndex: 2,
      explanation: 'A pessoa é quem diz ser e a sessão é válida. Faltou decidir se ela pode ler **aquele** objeto. Esconder ou cifrar o número só dificulta a tentativa.',
    },
    extraChecks: [
      {
        question: 'Qual política de senhas segue o NIST SP 800-63B-4 para uma conta protegida também por MFA?',
        options: [
          'Mínimo de 8 caracteres, bloqueio de senhas vazadas e troca só com sinal de comprometimento.',
          'Mínimo de 8 caracteres, com símbolo e número, e troca obrigatória a cada 90 dias corridos.',
          'Mínimo de 6 caracteres, com pergunta de segurança para confirmar cada redefinição de senha.',
          'Mínimo de 12 caracteres, com limite máximo de 16 e dica de senha exibida na tela de login.',
        ],
        correctIndex: 0,
        explanation: 'Com MFA, o mínimo é 8. A norma proíbe exigir composição e troca periódica, não aceita perguntas de segurança e pede suporte a pelo menos 64 caracteres.',
      },
      {
        question: 'Por que roubar o cookie de sessão costuma contornar a MFA?',
        options: [
          'Porque o cookie guarda a senha e o código do segundo fator em texto legível.',
          'Porque o cookie representa um login em que a MFA já foi cumprida.',
          'Porque navegadores desativam a MFA quando o site usa apenas HTTPS.',
          'Porque o cookie permite calcular o próximo código do aplicativo.',
        ],
        correctIndex: 1,
        explanation: 'O segundo fator é verificado no login. Depois dele, quem apresenta o identificador de sessão é tratado como a pessoa autenticada.',
      },
      {
        question: 'Um sistema tem 900 papéis para 600 funcionários, quase todos criados para exceções por filial. Qual mudança ataca a causa?',
        options: [
          'Criar um papel único com todas as permissões e revisar o uso a cada semestre.',
          'Renomear os papéis por filial para que a auditoria os encontre mais rápido.',
          'Conceder os papéis direto aos usuários, sem passar por grupos do diretório.',
          'Usar a filial como atributo na regra, em vez de criar um papel para cada uma.',
        ],
        correctIndex: 3,
        explanation: 'A explosão de papéis aparece quando o RBAC tenta expressar contexto. Com a filial como atributo (ABAC), uma regra substitui centenas de papéis.',
      },
      {
        question: 'Um notebook foi roubado com uma sessão aberta. Qual ação encerra o acesso do ladrão?',
        options: [
          'Pedir que a pessoa saia da conta no navegador do computador novo.',
          'Reduzir a validade dos cookies que forem criados a partir de hoje.',
          'Revogar no servidor as sessões ativas da conta e trocar a credencial.',
          'Ativar o atributo `HttpOnly` nos cookies e publicar a nova versão.',
        ],
        correctIndex: 2,
        explanation: 'A cópia roubada só deixa de valer se o servidor a recusar. As outras opções não afetam a sessão que já existe.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-63B-4: autenticação e gestão de autenticadores', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
      { title: 'OWASP: gerenciamento de sessão', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html' },
      { title: 'OWASP: autorização', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' },
      { title: 'Mandiant: campanha UNC5537 contra clientes Snowflake', url: 'https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion' },
    ],
  },
  {
    id: 'l-11-02',
    title: 'Passkeys e MFA Resistente a Phishing',
    durationMin: 40,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Por que um código de seis dígitos não detém o phishing atual, como a passkey se prende ao site verdadeiro e por que o suporte técnico virou alvo.',
    objectives: [
      'Explicar como um site intermediário rouba senha, código e sessão ao mesmo tempo',
      'Descrever por que a assinatura de uma passkey não serve em outro domínio',
      'Planejar a adoção de passkeys sem deixar a recuperação de conta como porta dos fundos',
    ],
    sections: [
      {
        heading: 'O código estava certo',
        body: [
          'Bruno recebe um e-mail do "RH" com um link para o informe de rendimentos. A página é idêntica à da empresa, com cadeado e tudo. Ele digita a senha, recebe o código no aplicativo, digita o código e vê o documento. Nada parece errado.',
          'O site era um intermediário. Cada tecla que Bruno digitou foi repassada, na hora, ao site verdadeiro. O código foi usado dentro dos 30 segundos de validade. E o site verdadeiro devolveu o cookie de sessão ao intermediário, que ficou com uma cópia.',
          'Bruno fez tudo o que o treinamento pediu e usou MFA. O problema não foi falta de atenção: o método permite que uma pessoa entregue a prova a quem não deveria recebê-la.',
        ],
      },
      {
        heading: 'Como o intermediário funciona',
        body: [
          'A técnica se chama adversário no meio, ou AiTM. O atacante não quebra a MFA; ele a retransmite. Ferramentas prontas, como o Evilginx, automatizam a cópia da página e a captura do cookie.',
        ],
        diagram: {
          title: 'phishing com site intermediário',
          actors: ['Vítima', 'Site falso', 'Site verdadeiro'],
          steps: [
            { from: 0, to: 1, label: 'Usuário e senha', tone: 'attack' },
            { from: 1, to: 2, label: 'Repassa usuário e senha', tone: 'attack' },
            { from: 2, to: 1, label: 'Pede o código de MFA' },
            { from: 0, to: 1, label: 'Digita o código de 6 dígitos', tone: 'attack' },
            { from: 1, to: 2, label: 'Repassa o código a tempo', tone: 'attack' },
            { from: 2, to: 1, label: 'Cookie de sessão válido', tone: 'attack' },
            { from: 0, to: 1, label: 'Com passkey: o navegador não acha credencial para este domínio', tone: 'defense' },
          ],
          caption: 'Nos passos 1 a 6 tudo o que a vítima digita pode ser repassado. No passo 7, com passkey, não há o que repassar.',
        },
      },
      {
        heading: 'Nem toda MFA é igual',
        body: [
          'O NIST chama de **resistente a phishing** o método em que o próprio protocolo impede a entrega da prova a um impostor. A pessoa não precisa perceber o golpe. Pela norma, senhas, códigos por SMS e códigos digitados do aplicativo não se qualificam.',
          'Na norma atual, o nível intermediário (AAL2) obriga o serviço a **oferecer** pelo menos uma opção resistente a phishing. No nível mais alto (AAL3), ela é obrigatória e a chave privada não pode ser exportada.',
        ],
        table: {
          headers: ['Método', 'Para o phishing em tempo real?', 'Outros riscos'],
          rows: [
            ['SMS', 'Não', 'Troca de SIM, interceptação'],
            ['Código do aplicativo (TOTP)', 'Não', 'Segredo copiado na configuração'],
            ['Notificação para aprovar', 'Não', 'Fadiga: aprovar para parar de receber'],
            ['Notificação com número', 'Não', 'O site falso mostra o número correto'],
            ['Passkey ou chave FIDO2', 'Sim', 'Recuperação de conta fraca'],
            ['Certificado em cartão', 'Sim', 'Custo e gestão dos certificados'],
          ],
        },
        callout: {
          type: 'info',
          title: 'MFA fraca ainda vale a pena',
          text: 'Um código por aplicativo barra quem tem apenas a senha vazada, que é o ataque mais comum em massa. Trate-o como etapa de transição, não como erro, e comece a troca pelas contas de maior poder.',
        },
      },
      {
        heading: 'O que a passkey assina',
        body: [
          'Uma passkey é um par de chaves criado para **um** site. A chave pública fica no servidor; a privada, no dispositivo ou no gerenciador de senhas. No login, o servidor envia um desafio aleatório e o dispositivo devolve uma assinatura, depois de confirmar a pessoa com biometria ou PIN.',
          'A proteção vem de dois detalhes. Primeiro, o **navegador**, e não a pessoa, informa em qual domínio está. Se a passkey foi criada para `empresa.com.br`, ela nem aparece em `empresa-rh.com`. Segundo, a origem entra nos dados assinados, então o servidor recusa uma assinatura feita em outro endereço.',
          'Um vazamento do banco de dados também rende pouco: só há chaves públicas ali, que não servem para entrar em lugar nenhum. E a biometria nunca sai do aparelho; ela apenas libera o uso da chave.',
        ],
      },
      {
        heading: 'Sincronizada ou presa ao dispositivo',
        body: [
          'Passkeys **sincronizadas** ficam no gerenciador da Apple, do Google, da Microsoft ou em um gerenciador de senhas, e aparecem nos seus outros aparelhos. Resolvem a perda do celular e são a melhor escolha para o público em geral.',
          'Passkeys **presas ao dispositivo**, como as de uma chave física, não podem ser copiadas. O NIST aceita as sincronizadas até o AAL2 e as proíbe no AAL3, porque a chave precisa ser exportável para sincronizar.',
          'Uma divisão que funciona: passkey sincronizada para a maior parte das pessoas e chave física, sempre em par, para administradores e contas de emergência. O par evita que uma chave perdida vire um pedido urgente ao suporte.',
        ],
      },
      {
        heading: 'A recuperação de conta é o novo alvo',
        body: [
          'Quando o login fica forte, o atacante muda de porta. Ele liga para o suporte, diz que trocou de celular, está em viagem e tem uma reunião em dez minutos. Se o atendente redefinir a MFA com base em data de nascimento e matrícula, a passkey não serviu para nada.',
          'A regra é simples de enunciar: **recuperar a conta não pode ser mais fácil do que entrar nela**. Isso se traduz em algumas decisões concretas.',
        ],
        bullets: [
          '**Retorno por canal conhecido**: o suporte encerra a ligação e chama o número que já está no cadastro do RH. Nunca usa o número informado por quem ligou.',
          '**Confirmação por outra pessoa**: o gestor confirma por um canal interno, e o pedido fica registrado.',
          '**Dois autenticadores desde o início**: quem cadastra dois raramente precisa do suporte.',
          '**Código de recuperação guardado**: gerado na adesão, de uso único e fora do computador.',
          '**Espera e aviso**: a troca de fator avisa os canais antigos e, em contas sensíveis, só vale após algumas horas.',
        ],
      },
    ],
    codeComparison: {
      title: 'Verificação da resposta de uma passkey',
      language: 'python',
      vulnerableLabel: 'Confere só a assinatura',
      vulnerableCode: `dados = json.loads(client_data_json)
verificar_assinatura(chave_publica, resposta)
return entrar(usuario)`,
      secureLabel: 'Confere desafio, origem e presença',
      secureCode: `dados = json.loads(client_data_json)
if dados["type"] != "webauthn.get":
    raise Recusado("tipo inesperado")
if not hmac.compare_digest(dados["challenge"], desafio_da_sessao):
    raise Recusado("desafio de outra sessão")
if dados["origin"] != "https://empresa.com.br":
    raise Recusado("origem diferente")
if not usuario_verificado(authenticator_data):
    raise Recusado("sem biometria ou PIN")
verificar_assinatura(chave_publica, resposta)
return entrar(usuario)`,
      explanation: 'O trecho mostra o que precisa ser verificado, não uma implementação para copiar. Em produção, use uma biblioteca WebAuthn mantida e configure nela a origem e o domínio esperados.',
    },
    workedExample: {
      title: 'plano de adoção em 90 dias',
      intro: 'Uma empresa com 400 pessoas usa senha e código por aplicativo. Em 90 dias, ela quer acabar com o risco de phishing nas contas críticas e começar a migração do resto.',
      steps: [
        { text: '**Dias 1 a 15, medir.** Exporte os métodos de MFA por conta. Suponha este resultado: 12 administradores, 38 pessoas de finanças e RH, 350 demais. Separe também os sistemas que ainda aceitam só senha.' },
        { text: '**Dias 15 a 30, administradores.** Entregue duas chaves físicas para cada um dos 12 e exija método resistente a phishing nas contas deles. É o menor grupo e o maior dano possível. Mantenha duas contas de emergência testadas.' },
        { text: '**Dias 30 a 45, suporte.** Antes de expandir, reescreva o procedimento de recuperação e simule três ligações falsas. Expandir com um suporte vulnerável só muda o ponto de entrada.' },
        { text: '**Dias 45 a 75, finanças e RH.** Libere passkeys sincronizadas para as 38 pessoas, com cadastro assistido e dois autenticadores. Depois exija o método para os sistemas de pagamento e folha.' },
        { text: '**Dias 75 a 90, demais.** Ofereça a passkey no login das 350 pessoas e acompanhe a adesão. Só desligue o código por aplicativo quando o número de pedidos ao suporte estabilizar.' },
      ],
      conclusion: 'A ordem segue o dano possível, não a facilidade. Ao fim de 90 dias, 50 das 400 contas (12,5%) estão protegidas por exigência, e são justamente as que o atacante mais quer.',
    },
    commonErrors: [
      {
        error: 'Exigir passkey e manter a senha como alternativa',
        consequence: 'O site falso mostra "não foi possível usar a passkey" e pede a senha e o código. O atacante escolhe o método mais fraco disponível.',
        detection: 'Filtre logins de contas que têm passkey cadastrada, mas entraram com senha e código.',
      },
      {
        error: 'Notificações de MFA sem limite',
        consequence: 'O atacante com a senha envia dezenas de pedidos até a pessoa aprovar por cansaço.',
        detection: 'Alerte quando houver várias recusas ou pedidos sem resposta seguidos de uma aprovação.',
      },
      {
        error: 'Cadastro de novo fator sem reautenticação',
        consequence: 'Uma sessão roubada por minutos vira acesso permanente: o atacante cadastra a própria passkey.',
        detection: 'Alerte sobre todo fator novo logo após login de país, rede ou dispositivo desconhecido.',
      },
    ],
    realWorldCase: {
      title: 'Scattered Spider e a ligação para o suporte',
      year: '2023–2025',
      target: 'Grandes empresas e seus fornecedores de suporte de TI',
      cveOrRef: 'CISA AA23-320A',
      impact: 'O grupo obteve acesso a contas corporativas para roubar dados e extorquir as vítimas.',
      attackVector: 'Segundo a CISA, os atacantes se passam por funcionários e convencem o suporte a redefinir a senha e transferir a MFA para um aparelho deles. Também se passam pelo próprio suporte, enviam pedidos repetidos de MFA e usam troca de SIM.',
      lesson: 'O procedimento do suporte faz parte da autenticação e precisa ser testado como qualquer outro controle.',
    },
    quickCheck: {
      question: 'Por que um site intermediário não consegue usar a passkey da vítima?',
      options: [
        'Porque a passkey troca de chave a cada 30 segundos, antes do repasse.',
        'Porque o navegador vincula a credencial ao domínio em que foi criada.',
        'Porque a biometria da vítima é enviada cifrada e o site não a decifra.',
        'Porque o site verdadeiro bloqueia conexões que passam por outro servidor.',
      ],
      correctIndex: 1,
      explanation: 'O navegador só oferece a passkey ao domínio dela, e a origem entra nos dados assinados. A biometria nunca sai do aparelho.',
    },
    extraChecks: [
      {
        question: 'Qual método é resistente a phishing segundo o NIST SP 800-63B-4?',
        options: [
          'Código de seis dígitos gerado no celular e digitado no site.',
          'Código enviado por SMS para um número já verificado.',
          'Notificação no celular em que a pessoa digita um número.',
          'Chave de segurança FIDO2 usada por WebAuthn no navegador.',
        ],
        correctIndex: 3,
        explanation: 'Métodos em que a pessoa lê e digita ou aprova algo podem ser repassados. No WebAuthn, o protocolo prende a resposta ao verificador correto.',
      },
      {
        question: 'Um sistema precisa atender ao nível AAL3. Qual autenticador serve?',
        options: [
          'Chave física cuja chave privada não pode ser exportada.',
          'Passkey sincronizada entre o celular e o computador.',
          'Senha de 20 caracteres com código por aplicativo.',
          'Passkey guardada em gerenciador de senhas na nuvem.',
        ],
        correctIndex: 0,
        explanation: 'O AAL3 exige resistência a phishing com chave não exportável. Passkeys sincronizadas dependem de exportar a chave e só são aceitas até o AAL2.',
      },
      {
        question: 'Alguém liga ao suporte, sabe matrícula e nascimento e pede para trocar a MFA com urgência. O que o atendente deve fazer?',
        options: [
          'Trocar a MFA, já que dois dados pessoais corretos equivalem a dois fatores.',
          'Pedir uma foto do crachá por e-mail e trocar a MFA se o nome conferir.',
          'Encerrar e ligar para o número do cadastro, com confirmação do gestor.',
          'Trocar a MFA por SMS temporariamente e abrir um chamado para revisar.',
        ],
        correctIndex: 2,
        explanation: 'Dados pessoais são fáceis de obter e não provam identidade. O retorno por um canal que a empresa já conhece tira do atacante o controle da conversa.',
      },
      {
        question: 'A empresa adotou passkeys, mas os ataques continuam com sucesso por senha e código. Qual é a causa mais provável?',
        options: [
          'As passkeys foram criadas com biometria em vez de um PIN numérico longo.',
          'O login antigo continua disponível, e o site falso conduz a vítima até ele.',
          'O servidor guarda a chave pública, que os atacantes copiam no vazamento.',
          'As passkeys sincronizadas perdem o vínculo com o domínio em outro aparelho.',
        ],
        correctIndex: 1,
        explanation: 'A segurança da conta é a do método mais fraco aceito. A chave pública não permite entrar, e o vínculo com o domínio acompanha a passkey.',
      },
    ],
    sources: [
      { title: 'NIST SP 800-63B-4: resistência a phishing e níveis AAL', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
      { title: 'FIDO Alliance: passkeys', url: 'https://fidoalliance.org/passkeys/' },
      { title: 'CISA AA23-320A: Scattered Spider', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a' },
      { title: 'MITRE ATT&CK T1539: roubo de cookie de sessão', url: 'https://attack.mitre.org/techniques/T1539/' },
    ],
  },
  {
    id: 'l-11-03',
    title: 'Login Único: SAML, OAuth 2.1 e OpenID Connect',
    durationMin: 40,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Como uma aplicação confia no login feito em outro lugar, o que cada protocolo resolve e as verificações que separam um token legítimo de um token qualquer.',
    objectives: [
      'Distinguir OAuth (delegação de acesso) de OpenID Connect e SAML (identidade)',
      'Acompanhar o fluxo de código com PKCE e dizer o que `state`, `nonce` e PKCE protegem',
      'Validar um ID Token por completo e reconhecer validações que parecem corretas, mas não são',
    ],
    sections: [
      {
        heading: 'A assinatura era válida',
        body: [
          'Uma empresa tem dois aplicativos que usam o mesmo login corporativo: o cardápio do refeitório e o portal de RH. O cardápio foi feito por um estagiário e registra em log tudo o que recebe, inclusive os tokens de login.',
          'Alguém com acesso a esse log copia um token da diretora e o envia ao portal de RH. O portal confere a assinatura: é do provedor da empresa, legítima. Confere a validade: ainda vale por quatro minutos. E abre a folha de pagamento.',
          'O portal fez a pergunta "este token é verdadeiro?" e esqueceu a outra: **"este token foi feito para mim?"**. Nesta aula você aprende as duas, e no laboratório executa este ataque.',
        ],
      },
      {
        heading: 'Três protocolos, dois problemas',
        body: [
          'Federação significa que uma aplicação aceita a autenticação feita por outro sistema, o provedor de identidade. A pessoa entra uma vez, a empresa controla o acesso em um lugar só, e o desligamento corta tudo junto. Em troca, o provedor vira o alvo mais valioso da casa.',
        ],
        table: {
          headers: ['Protocolo', 'Resolve', 'Formato', 'Onde aparece'],
          rows: [
            ['SAML 2.0', 'Identidade: quem entrou', 'XML assinado', 'Sistemas corporativos e SaaS tradicionais'],
            ['OAuth 2.x', 'Delegação: o que um app pode fazer por você', 'Token de acesso', 'APIs, integrações, "permitir acesso à agenda"'],
            ['OpenID Connect', 'Identidade, construída sobre OAuth', 'ID Token (JWT)', 'Aplicações web e móveis atuais'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O erro mais comum',
          text: 'Um **token de acesso** autoriza uma chamada de API; ele não prova quem está na frente da tela. Para login, use o **ID Token**. Tratar token de acesso como login permite que qualquer aplicativo que o receba entre no seu.',
        },
      },
      {
        heading: 'O fluxo de código com PKCE',
        body: [
          'O fluxo recomendado hoje é o de código de autorização com PKCE. O navegador transporta apenas um código de uso único; o token vem por uma conexão direta entre a aplicação e o provedor.',
        ],
        diagram: {
          title: 'login com OpenID Connect e PKCE',
          actors: ['Navegador', 'Aplicação', 'Provedor'],
          steps: [
            { from: 0, to: 1, label: 'Quero entrar' },
            { from: 1, to: 0, label: 'Vá ao provedor com state, nonce e code_challenge' },
            { from: 0, to: 2, label: 'Login e consentimento' },
            { from: 2, to: 0, label: 'Volte com code e state' },
            { from: 0, to: 1, label: 'code e state' },
            { from: 1, to: 1, label: 'O state é o desta sessão?', tone: 'defense' },
            { from: 1, to: 2, label: 'code + code_verifier' },
            { from: 2, to: 1, label: 'ID Token assinado' },
            { from: 1, to: 1, label: 'Valida o ID Token por completo', tone: 'defense' },
          ],
          caption: 'Os passos em verde são responsabilidade da aplicação. São também os que mais aparecem incompletos em auditorias.',
        },
        bullets: [
          '**`state`** liga a resposta ao navegador que iniciou o login. Sem ele, um atacante faz a vítima concluir o login **dele**.',
          '**`nonce`** liga o ID Token a esta sessão. Sem ele, um token capturado pode ser reapresentado.',
          '**PKCE** liga a troca do código a quem iniciou o pedido. Um código interceptado não serve sem o segredo `code_verifier`.',
        ],
      },
      {
        heading: 'Validar um ID Token de verdade',
        body: [
          'A especificação do OpenID Connect traz uma lista de verificações. Bibliotecas maduras fazem quase todas, **desde que você informe os valores esperados**. Quando o emissor ou o destinatário não são configurados, muitas simplesmente pulam a verificação.',
        ],
        table: {
          headers: ['Campo', 'Verificação', 'Ataque que ela impede'],
          rows: [
            ['Assinatura', 'Chave publicada pelo emissor esperado', 'Token forjado'],
            ['`alg`', 'Algoritmo definido por você, nunca lido do token', 'Token com `alg: none` ou algoritmo trocado'],
            ['`iss`', 'Exatamente o emissor configurado', 'Token de outro emissor ou cliente do provedor'],
            ['`aud`', 'Contém o identificador da sua aplicação', 'Token feito para outro aplicativo'],
            ['`exp`', 'Existe e está no futuro', 'Uso de token antigo'],
            ['`nonce`', 'Igual ao gerado nesta sessão', 'Reapresentação de token capturado'],
          ],
        },
      },
      {
        heading: 'O que mudou no OAuth',
        body: [
          'A RFC 9700, publicada em janeiro de 2025, reúne as práticas de segurança atuais do OAuth 2.0. Ela **proíbe** o fluxo em que o aplicativo recebe a senha da pessoa, desaconselha o fluxo implícito, que devolvia o token na URL, e exige PKCE para clientes públicos, como aplicativos móveis e de página única.',
          'Ela também exige comparação **exata** do endereço de retorno. Aceitar `https://app.empresa.com/*` permite mandar o código para qualquer página do domínio, inclusive uma com redirecionamento aberto. A exceção é a porta em endereços `localhost` de aplicativos nativos.',
          'O OAuth 2.1 consolida essas regras em um só documento. Em dezembro de 2026 ele ainda era um rascunho da IETF, então cite a RFC 9700 quando precisar de uma norma publicada.',
        ],
      },
      {
        heading: 'Cuidados próprios do SAML',
        body: [
          'O SAML continua em muitos sistemas corporativos e faz as mesmas perguntas com outros nomes: `Audience` no lugar de `aud`, `InResponseTo` no lugar de `nonce`, `NotOnOrAfter` no lugar de `exp`. A dificuldade extra é o XML.',
          'Em um ataque de **reempacotamento de assinatura**, o documento traz duas asserções: a original assinada e outra falsa. A biblioteca verifica a primeira, e o código lê a segunda. A defesa é usar somente o elemento cuja assinatura foi verificada, com biblioteca atualizada, e ignorar a chave que vem dentro do documento.',
          'O pior cenário é o **Golden SAML**: com a chave de assinatura do provedor, o atacante fabrica asserções para qualquer pessoa, sem senha e sem MFA. Guarde essa chave em hardware dedicado e trate o servidor de federação com o mesmo rigor de um controlador de domínio.',
        ],
      },
    ],
    codeComparison: {
      title: 'Validação do ID Token',
      language: 'python (PyJWT)',
      vulnerableLabel: 'Confia no que o token diz sobre si',
      vulnerableCode: `cabecalho = jwt.get_unverified_header(token)
claims = jwt.decode(
    token,
    buscar_chave(cabecalho["kid"]),
    algorithms=[cabecalho["alg"]],
    options={"verify_aud": False},
)`,
      secureLabel: 'A aplicação define o que espera',
      secureCode: `cabecalho = jwt.get_unverified_header(token)
claims = jwt.decode(
    token,
    buscar_chave(cabecalho["kid"]),
    algorithms=["RS256"],
    issuer=EMISSOR,
    audience=CLIENTE,
    options={"require": ["iss", "aud", "exp", "iat", "sub", "nonce"]},
)
if not nonce_esperado or not hmac.compare_digest(claims["nonce"], nonce_esperado):
    raise jwt.InvalidTokenError("nonce de outra sessão")`,
      explanation: 'O `kid` do cabeçalho pode ser lido antes da verificação porque só escolhe entre chaves que o emissor já publicou. Todo o resto vem da configuração da aplicação. Este é o código que você escreve no laboratório.',
    },
    workedExample: {
      title: 'ler um token suspeito',
      intro: 'O portal de RH, cujo identificador é `portal-rh`, recebeu este token às 14h52 de 27/12/2026 (1798393920 em segundos). Devemos aceitá-lo?',
      steps: [
        {
          text: 'Decodifique sem confiar. O conteúdo de um JWT é apenas Base64: qualquer pessoa lê, e por isso ele não deve carregar segredos.',
          code: `Cabeçalho: {"alg": "RS256", "kid": "corporativo", "typ": "JWT"}
Claims: {
  "iss": "http://localhost:8470/corporativo",
  "sub": "ana",
  "aud": "cardapio",
  "iat": 1798393845,
  "exp": 1798394145,
  "nonce": "FsbnR39vCOD2..."
}`,
        },
        { text: 'Confira o algoritmo e a chave: `RS256` é o esperado, e `corporativo` é uma chave publicada. A assinatura confere.' },
        { text: 'Confira emissor e validade: `iss` é o provedor da empresa. Faltam 225 segundos para `exp`. Até aqui, tudo certo.' },
        { text: 'Confira o destinatário: `aud` é `cardapio`, e nós somos `portal-rh`. **Recuse.** O token é autêntico, mas foi emitido para outro aplicativo.' },
      ],
      conclusion: 'Quatro verificações passaram e uma falhou, o que basta para recusar. É por isso que "a assinatura confere" nunca é a resposta completa.',
    },
    commonErrors: [
      {
        error: 'Desligar uma verificação para "fazer funcionar"',
        consequence: 'O `verify_aud: False` colocado durante um teste vai para produção e aceita tokens de qualquer aplicativo.',
        detection: 'Procure no código por `verify_aud`, `verify_signature`, `ValidateAudience = false` e equivalentes, e bloqueie no pipeline.',
      },
      {
        error: 'Identificar a pessoa pelo e-mail',
        consequence: 'E-mails mudam e são reaproveitados. Em alguns provedores, a própria pessoa altera o campo sem verificação.',
        detection: 'Verifique qual coluna liga a conta ao login. O correto é o par `iss` e `sub`, que não muda.',
      },
      {
        error: 'Endereço de retorno com curinga',
        consequence: 'O código de autorização pode ser desviado para uma página controlada pelo atacante.',
        detection: 'Liste os endereços cadastrados em cada aplicativo do provedor e procure `*`, `http://` e domínios desativados.',
      },
    ],
    lab: {
      id: '11A',
      title: 'Seis tokens que não deveriam entrar',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/identidade/oidc-validacao',
      safety: 'o provedor e o portal rodam só no seu computador, em `127.0.0.1`. Usar estas técnicas em sistemas de terceiros sem autorização por escrito é crime.',
      goal: 'O Portal RH aceita login por OpenID Connect e valida mal o token. Você vai entrar com seis tokens inválidos, explicar cada um e corrigir o arquivo `app/validar.py`.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/identidade/oidc-validacao
docker compose up --build -d --wait`,
        },
        { text: 'Abra `http://localhost:8471`, entre como Ana e observe as claims do token legítimo.' },
        {
          text: 'Execute os ataques. O primeiro comando lista todos; o segundo reproduz a história do cardápio.',
          code: `docker exec sentinela-oidc python3 /lab/atacar.py
docker exec sentinela-oidc python3 /lab/atacar.py outro-app`,
        },
        { text: 'Para cada ataque aceito, anote o campo que denuncia o token e a verificação que faltou.' },
        {
          text: 'Corrija `app/validar.py`, espere dois segundos e confira. O arquivo original passa em 1 de 7 verificações; o objetivo é 7 de 7.',
          code: 'docker exec sentinela-oidc python3 /lab/verificar.py',
        },
        { text: 'Entre de novo pelo navegador. Uma correção que recusa o login legítimo também está errada.' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o arquivo corrigido, a saída com 7 de 7 e uma tabela com os seis ataques, o campo que denuncia cada um e a verificação que o impede.',
    },
    realWorldCase: {
      title: 'Storm-0558: chave de consumidor, e-mail corporativo',
      year: '2023',
      target: 'Contas de e-mail corporativas na nuvem da Microsoft',
      cveOrRef: 'MSRC, setembro de 2023',
      impact: 'Um grupo de espionagem leu caixas de correio de organizações com tokens que ele mesmo fabricou.',
      attackVector: 'Os atacantes obtiveram uma chave usada para assinar tokens de contas pessoais. O sistema de e-mail corporativo passou a consultar um endpoint com chaves dos dois tipos, e as bibliotecas não validavam automaticamente o emissor. Cada equipe presumiu que a outra verificava.',
      lesson: 'Uma assinatura válida só diz qual chave assinou. É preciso verificar se aquela chave pode falar por aquele emissor. No laboratório, este é o caso `outro-emissor`.',
    },
    quickCheck: {
      question: 'Um ID Token tem assinatura válida, emissor correto e não venceu, mas o `aud` é de outro aplicativo da empresa. O que fazer?',
      options: [
        'Aceitar, porque os dois aplicativos confiam no mesmo provedor de identidade.',
        'Aceitar e registrar um alerta, porque a assinatura garante a autenticidade.',
        'Trocar o `aud` pelo identificador correto e validar o token de novo.',
        'Recusar, porque o token foi emitido para que outro aplicativo o consumisse.',
      ],
      correctIndex: 3,
      explanation: 'Se o aplicativo aceita tokens alheios, qualquer sistema que receba logins da empresa pode se passar pelos usuários dele. Alterar o `aud` invalidaria a assinatura.',
    },
    extraChecks: [
      {
        question: 'Qual parâmetro impede que um código de autorização interceptado seja trocado por tokens?',
        options: [
          '`nonce`, porque muda a cada sessão e aparece dentro do ID Token.',
          'PKCE, porque a troca exige o `code_verifier` de quem iniciou.',
          '`scope`, porque limita as permissões que o token pode receber.',
          '`state`, porque é comparado quando o navegador volta ao site.',
        ],
        correctIndex: 1,
        explanation: 'O provedor compara o `code_verifier` com o `code_challenge` do início. `state` protege o retorno ao navegador, e `nonce` protege contra reuso do ID Token.',
      },
      {
        question: 'Por que o algoritmo de assinatura não deve ser lido do cabeçalho do token?',
        options: [
          'Porque o cabeçalho é cifrado e só pode ser lido depois da verificação.',
          'Porque quem envia o token controla o cabeçalho e pode pedir `none`.',
          'Porque o campo é opcional e a maioria dos provedores não o preenche.',
          'Porque o algoritmo muda a cada rotação de chave feita pelo provedor.',
        ],
        correctIndex: 1,
        explanation: 'Usar o valor do token deixa o atacante escolher como será verificado. A lista de algoritmos aceitos pertence à configuração da aplicação.',
      },
      {
        question: 'Um site usa o token de acesso de uma API de agenda para fazer login. Qual é o risco?',
        options: [
          'Outro aplicativo que recebeu um token da pessoa pode usá-lo para entrar no site.',
          'O token de acesso vence mais rápido e obriga a pessoa a entrar várias vezes por dia.',
          'A API de agenda passa a receber a senha da pessoa em cada chamada feita pelo site.',
          'O provedor bloqueia a conta, pois tokens de acesso só podem ser usados uma vez.',
        ],
        correctIndex: 0,
        explanation: 'O token de acesso é destinado à API, não ao site, e não prova quem está presente. Para login, use o ID Token, que traz o destinatário em `aud`.',
      },
      {
        question: 'Qual prática a RFC 9700 proíbe de forma explícita?',
        options: [
          'Usar fluxo de código com PKCE em aplicações que têm segredo próprio.',
          'Emitir tokens de acesso restritos a uma única API e de curta duração.',
          'Entregar a senha da pessoa ao aplicativo para que ele peça o token.',
          'Vincular tokens ao cliente com mTLS ou DPoP para evitar o reuso.',
        ],
        correctIndex: 2,
        explanation: 'O fluxo por senha expõe a credencial ao aplicativo e não combina com MFA. As outras três são práticas recomendadas pela mesma RFC.',
      },
    ],
    sources: [
      { title: 'OpenID Connect Core 1.0: validação do ID Token (3.1.3.7)', url: 'https://openid.net/specs/openid-connect-core-1_0.html' },
      { title: 'RFC 9700: práticas de segurança do OAuth 2.0', url: 'https://www.rfc-editor.org/rfc/rfc9700.html' },
      { title: 'IETF: rascunho do OAuth 2.1', url: 'https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/' },
      { title: 'OWASP: segurança em SAML', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html' },
      { title: 'MITRE ATT&CK T1606.002: tokens SAML forjados', url: 'https://attack.mitre.org/techniques/T1606/002/' },
      { title: 'Microsoft: investigação do Storm-0558', url: 'https://www.microsoft.com/en-us/msrc/blog/2023/09/results-of-major-technical-investigations-for-storm-0558-key-acquisition/' },
    ],
  },
];

export const identityModule: CourseModule = {
  id: 'mod-11',
  number: '11',
  title: 'Identidade, Acesso & Active Directory',
  subtitle: 'Do login ao controle do domínio: sessões, passkeys, login único, Kerberos, nuvem híbrida e contas de máquina, com dois laboratórios em Docker.',
  category: 'identidade',
  aiFocus: false,
  icon: 'KeyRound',
  accentColor: 'cyan',
  estimatedHours: 240 / 60,
  tags: ['Identidade', 'IAM', 'MFA', 'Passkeys', 'SSO', 'OIDC', 'SAML', 'Active Directory', 'Kerberos', 'Entra ID', 'PAM'],
  lessons: [...lessons, ...identityLessonsAdvanced],
};

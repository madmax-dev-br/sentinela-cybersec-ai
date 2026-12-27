import { Lesson } from '../types/course';

export const agentsLessonsPart2: Lesson[] = [
  {
    id: 'l-32-04',
    title: 'Identidade do Agente: Em Nome de Quem Ele Age',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Dar ao agente um poder que cabe na tarefa, manter pessoa e agente visíveis no registro e pedir aprovação de um jeito que ainda funcione na centésima vez.',
    objectives: [
      'Calcular o poder de um agente a partir da pessoa, do agente e da tarefa',
      'Prender uma aprovação à operação exata, com prazo e uso único',
      'Montar o plano de revogação de uma integração antes de precisar dele',
    ],
    sections: [
      {
        heading: 'O assistente de vendas tinha a chave',
        body: [
          'Agosto de 2025. Muitas empresas usam o Drift, um assistente de conversas com IA da Salesloft, ligado ao Salesforce. Para funcionar, ele guarda um token de cada cliente.',
          'Entre os dias 8 e 18, um grupo usa esses tokens para copiar grandes volumes de dados. Depois procura neles senhas e chaves de nuvem. Ninguém enganou o modelo, e o Salesforce não tinha falha. Bastou a **credencial da integração**, que valia sem senha e sem segundo fator.',
        ],
      },
      {
        heading: 'Três respostas para "quem fez isto?"',
        body: [
          'A aula 11.6 mostrou o básico: identidade própria, escopo por tarefa, credencial curta e registro. Falta uma pergunta que as identidades de máquina comuns quase não têm. O agente costuma agir **em nome de alguém**, e há três modos de representar isso.',
        ],
        table: {
          headers: ['Modo', 'O que o sistema de destino vê', 'Consequência'],
          rows: [
            ['Personificação: o agente usa a sessão da pessoa', '"Ana fechou o chamado"', 'O agente herda tudo o que Ana pode, e o registro culpa Ana'],
            ['Conta de serviço: o agente age só por si', '"O agente fechou o chamado"', 'Quem pede ao agente pode obter mais do que teria sozinho'],
            ['Delegação: o token leva os dois', '"O agente fechou, por ordem de Ana"', 'O poder pode ser cruzado, e o registro conta a história certa'],
          ],
        },
      },
      {
        heading: 'O poder é a parte em comum',
        body: [
          'Na delegação bem-feita, uma ação precisa caber em três conjuntos ao mesmo tempo: o que a **pessoa** pode, o que o **agente** pode e o que a **tarefa** pede. O resultado é a interseção dos três.',
          'Cada conjunto evita um problema. Sem o da pessoa, um estagiário usa o agente para ver a folha de pagamento. Sem o do agente, um assistente de agenda ganha os poderes da diretora que o chamou. Sem o da tarefa, um pedido de resumo carrega a permissão de apagar.',
          'O padrão para essa conversão existe: a **troca de tokens** (RFC 8693). O agente apresenta o token da pessoa e a própria credencial, e recebe um token novo, curto e com destino definido. O campo `sub` diz por quem, e o campo `act` diz quem está agindo.',
        ],
        diagram: {
          title: 'da pessoa à ação, sem emprestar a sessão',
          actors: ['Ana', 'Agente', 'Autorização', 'Chamados'],
          steps: [
            { from: 0, to: 1, label: 'Resolva o chamado 71' },
            { from: 1, to: 2, label: 'Token de Ana + credencial do agente' },
            { from: 2, to: 1, label: 'Token de 10 min, só chamados', tone: 'defense' },
            { from: 1, to: 3, label: 'Ler o chamado 71' },
            { from: 1, to: 3, label: 'Abrir a folha de pagamento', tone: 'attack' },
            { from: 3, to: 1, label: 'Negado: fora do escopo', tone: 'defense' },
          ],
          caption: 'Ana pode ver a folha. O agente, a pedido dela, não pode, porque a tarefa não inclui isso.',
        },
      },
      {
        heading: 'A aprovação que ninguém lê',
        body: [
          'Pedir confirmação parece seguro até o décimo aviso do dia. Depois disso, a mão clica antes de o olho ler. É a **fadiga de aprovação**, e ela transforma o controle em um atraso.',
          'Há um segundo defeito, menos visível. Em muitos sistemas, a tela mostra uma coisa e o código executa outra: a pessoa aprova "enviar o relatório", e o agente muda o destino entre o clique e o envio. A aprovação precisa ficar **presa à operação**.',
        ],
        bullets: [
          '**Mostre os dados da chamada**: destino, valor, quantidade e texto. O resumo escrito pelo agente pode estar contaminado.',
          '**Prenda o "sim" ao conteúdo**: guarde o hash da operação aprovada. Mudou um campo, pede de novo.',
          '**Dê prazo e uso único**: um sim das nove não serve às onze, nem para a segunda execução.',
          '**Peça pouco**: ações reversíveis e de baixo valor seguem com limites automáticos. A pergunta fica para o que não tem volta ou atinge outra pessoa.',
          '**Use um caminho separado**: quando o risco é alto, a confirmação chega por um canal que o agente não controla.',
        ],
        callout: {
          type: 'tip',
          title: 'Meça a qualidade do sim',
          text: 'Registre o tempo entre a pergunta e a resposta, e a proporção de recusas. Se 100% são aprovadas em dois segundos, a pergunta virou enfeite. De vez em quando, inclua uma operação de teste claramente errada e veja se alguém a recusa.',
        },
      },
      {
        heading: 'Confirmar na tela não é autorizar',
        body: [
          'O rascunho da IETF sobre identidade de agentes faz uma distinção útil. Um botão na interface do agente registra um gesto. Quem autoriza é o **servidor de autorização**, que emite o token com aquele poder. Se o agente já tem um token capaz de fazer tudo, o botão pode ser contornado.',
          'O desenho melhor inverte a ordem. O agente trabalha com um token fraco. Ao precisar de mais, pede ao servidor de autorização, que consulta a pessoa por outro canal, como uma notificação no celular. O protocolo CIBA, da OpenID, descreve esse fluxo. Só depois do sim o token mais forte passa a existir.',
        ],
      },
      {
        heading: 'O que já é padrão e o que ainda é rascunho',
        body: [
          'O assunto se move rápido, e fornecedores vendem rascunhos como se fossem normas. Confira a situação antes de escrever um requisito em contrato.',
        ],
        table: {
          headers: ['Peça', 'Situação em dezembro de 2026', 'Para que serve'],
          rows: [
            ['Troca de tokens (RFC 8693)', 'Padrão publicado', 'Obter um token menor, com pessoa e agente'],
            ['Indicador de recurso (RFC 8707)', 'Padrão publicado; exigido na autorização do MCP', 'Dizer para qual serviço o token vale'],
            ['Sistema de identidade para agentes (WIMSE, IETF)', 'Rascunho informativo, de novembro', 'Juntar padrões existentes: agente tratado como carga de trabalho'],
            ['ID-JAG, ou "acesso entre aplicações"', 'Rascunho, de outubro', 'A empresa decide, no login único, qual agente acessa qual aplicação'],
            ['Iniciativa de padrões do NIST', 'Em andamento, desde fevereiro', 'Orientação e pesquisa sobre identidade de agentes'],
          ],
        },
      },
      {
        heading: 'Chave fixa: o ponto em que todos concordam',
        body: [
          'O rascunho da IETF chama a chave de API estática de mau padrão para agentes. Ela funciona nas mãos de qualquer um, costuma durar anos, é difícil de trocar e não diz quem a usa.',
          'Quando o fornecedor só oferece chave fixa, reduza o estrago. Uma chave por agente e por ambiente, com o menor escopo disponível, limite de endereços de origem e troca marcada no calendário. Guarde-a no executor, ou em um intermediário que a acrescente ao pedido. **O modelo nunca precisa vê-la.** O que entra no contexto pode sair em uma resposta.',
        ],
      },
      {
        heading: 'O dia de revogar',
        body: [
          'No caso da abertura, a resposta exigiu revogar os tokens de todos os clientes de uma vez, em 20 de agosto. Depois, cada cliente precisou descobrir o que havia sido lido e trocar os segredos que estavam **dentro** dos dados copiados.',
          'Prepare isso antes, para cada agente e cada integração. Responda em uma página: onde se revoga, quem pode fazê-lo de madrugada, o que para de funcionar e quais dados a credencial alcança. Se a última resposta for "o CRM inteiro", o problema está no escopo.',
        ],
        bullets: [
          'Revogue em um ambiente de teste e meça quanto tempo o token ainda é aceito.',
          'Alerte quando a credencial for usada de um endereço que não é o do agente.',
          'Alerte quando o volume lido passar muito do normal daquela tarefa.',
          'Procure segredos em campos de texto do CRM e dos chamados. Eles viram a segunda etapa do ataque.',
        ],
      },
    ],
    workedExample: {
      title: 'delegar pouco e aprovar uma coisa só',
      intro: 'Ana pede ao agente de suporte que resolva um chamado. O programa calcula o poder delegado e exige aprovação para a ação que muda o chamado. Em um sistema real, a credencial seria um token assinado, como na aula 25.3.',
      steps: [
        { text: 'A função `delegar` cruza três conjuntos. Ana pode ver a folha, o agente pode enviar e-mail, e o pedido inclui as duas coisas. Nenhuma das duas passa.', code: `import hashlib, json, secrets

USUARIOS = {"ana": {"chamado:ler", "chamado:fechar", "folha:ler"}}
AGENTES = {"agente-suporte": {"chamado:ler", "chamado:fechar", "email:enviar"}}
TETO = 600  # segundos

def delegar(usuario, agente, tarefa, agora):
    """O poder é a interseção: o usuário pode, o agente pode e a tarefa precisa."""
    pode = USUARIOS[usuario] & AGENTES[agente] & set(tarefa)
    return {"sub": usuario, "act": agente, "escopos": sorted(pode), "exp": agora + TETO}

c = delegar("ana", "agente-suporte", ["chamado:ler", "chamado:fechar", "folha:ler", "email:enviar"], agora=0)
print(c)` },
        { text: 'A aprovação guarda o hash da operação, dura dois minutos e é retirada da lista no primeiro uso.', code: `aprovacoes = {}

def resumo(operacao):
    return hashlib.sha256(json.dumps(operacao, sort_keys=True).encode()).hexdigest()

def aprovar(pessoa, operacao, agora):
    """A pessoa aprova uma operação exata, por dois minutos."""
    codigo = secrets.token_hex(8)
    aprovacoes[codigo] = {"pessoa": pessoa, "resumo": resumo(operacao), "exp": agora + 120}
    return codigo

def executar(cred, operacao, agora, codigo=None):
    if agora >= cred["exp"]:
        return "negado: credencial vencida"
    if operacao["escopo"] not in cred["escopos"]:
        return "negado: fora do que foi delegado"
    if operacao["escopo"].endswith((":fechar", ":apagar")):
        a = aprovacoes.pop(codigo, None)   # vale uma vez só
        if not a or agora >= a["exp"] or a["resumo"] != resumo(operacao):
            return "negado: sem aprovação para esta operação exata"
        return f"feito por {cred['act']} para {cred['sub']}, aprovado por {a['pessoa']}"
    return f"feito por {cred['act']} para {cred['sub']}"` },
        { text: 'Agora sete tentativas, incluindo a troca do número do chamado depois do sim.', code: `fechar = {"escopo": "chamado:fechar", "chamado": 71}
print(executar(c, {"escopo": "chamado:ler", "chamado": 71}, 10))
print(executar(c, {"escopo": "folha:ler"}, 10))
print(executar(c, fechar, 10))
codigo = aprovar("ana", fechar, 20)
print(executar(c, fechar | {"chamado": 72}, 30, codigo))
codigo = aprovar("ana", fechar, 40)
print(executar(c, fechar, 50, codigo))
print(executar(c, fechar, 60, codigo))
print(executar(c, {"escopo": "chamado:ler", "chamado": 71}, 601))` },
        { text: 'A credencial sai com dois escopos: fechar e ler chamados. Ler o chamado funciona. A folha é negada por estar "fora do que foi delegado". Fechar sem aprovação é negado, e também fechar o chamado 72 com a aprovação do 71. Com a aprovação certa, o registro diz "feito por agente-suporte para ana, aprovado por ana". Repetir o código falha, e a credencial vencida também.' },
      ],
      conclusion: 'A linha do registro responde três perguntas: quem agiu, por quem e com o aval de quem. Repare que a tentativa com o chamado 72 gastou o código. Foi uma escolha: diante de uma troca suspeita, é melhor perguntar de novo.',
    },
    commonErrors: [
      {
        error: 'Deixar o agente usar a sessão da pessoa',
        consequence: 'Ele alcança tudo o que a pessoa alcança, e o registro não separa um do outro.',
        detection: 'Procure no registro do sistema de destino uma ação feita pelo agente. Se só aparece o nome da pessoa, houve personificação.',
      },
      {
        error: 'Aprovar a intenção e executar outra coisa',
        consequence: 'O agente enganado troca o destino depois do sim, e o registro mostra uma aprovação válida.',
        detection: 'Em teste, aprove uma operação e mude um campo antes da execução. Ela deve ser recusada.',
      },
      {
        error: 'Guardar a chave no texto de instruções do agente',
        consequence: 'Qualquer conversa pode fazer o modelo repeti-la, e ela fica nos históricos.',
        detection: 'Coloque uma chave falsa e única no cofre do agente e procure-a em conversas, registros e telas. Ela não deve aparecer.',
      },
    ],
    realWorldCase: {
      title: 'Salesloft Drift: um token por cliente, todos no mesmo lugar',
      year: '2025',
      target: 'Clientes da integração do Drift com o Salesforce',
      cveOrRef: 'Google Threat Intelligence, grupo UNC6395',
      impact: 'Dados foram exportados de muitas instâncias do Salesforce entre 8 e 18 de agosto. O grupo buscava chaves da AWS, senhas e tokens do Snowflake. Tokens da integração de e-mail também deram acesso a poucas contas do Google Workspace, em 9 de agosto.',
      attackVector: 'A investigação encontrou acesso anterior ao GitHub da Salesloft, entre março e junho. De lá, o grupo chegou ao ambiente do Drift na AWS e obteve os tokens OAuth dos clientes. Não houve injeção de prompt nem falha no Salesforce.',
      lesson: 'O agente era a embalagem; a credencial era o alvo. Trate cada assistente conectado como um fornecedor com chave da sua casa: escopo mínimo, origem limitada, alerta de volume e revogação ensaiada.',
    },
    quickCheck: {
      question: 'Um estagiário pede a um agente a média salarial da área. O agente usa uma conta de serviço que lê toda a folha e responde. O que faltou?',
      options: [
        'Limitar a resposta do agente a poucas linhas de texto.',
        'Cruzar o poder do agente com o de quem fez o pedido.',
        'Usar uma senha mais longa na conta de serviço do agente.',
        'Pedir ao estagiário que confirme o pedido por escrito.',
      ],
      correctIndex: 1,
      explanation: 'A conta de serviço podia ler a folha, o estagiário não, e ninguém comparou os dois. O tamanho da resposta e a senha não mudam quem recebe o dado. A confirmação do próprio interessado só repete o pedido.',
    },
    extraChecks: [
      {
        question: 'Uma aprovação diz "enviar proposta ao cliente". Entre o sim e o envio, o destino mudou. Qual controle impede isso?',
        options: [
          'Exibir a aprovação com letras maiores e em destaque.',
          'Guardar o nome de quem aprovou e o horário do clique.',
          'Pedir duas aprovações da mesma pessoa, uma após a outra.',
          'Comparar o hash do que foi aprovado com o que vai sair.',
        ],
        correctIndex: 3,
        explanation: 'O hash da operação muda junto com o destino, e a execução é recusada. O destaque melhora a leitura do texto antigo. O nome e o horário ajudam depois do dano. A segunda aprovação cobre o mesmo texto e deixa a mesma janela.',
      },
      {
        question: 'O painel mostra 1.200 aprovações no mês, todas aceitas, com média de 1,5 segundo. Qual é a melhor leitura?',
        options: [
          'A maioria não está sendo lida; peça menos e só o que importa.',
          'O agente acerta sempre, e as aprovações já podem ser retiradas.',
          'A equipe é rápida, e o tempo prova que o processo é eficiente.',
          'Faltam aprovadores, e contratar mais gente resolve o problema.',
        ],
        correctIndex: 0,
        explanation: 'Um segundo e meio não dá para ler destino, valor e texto. Limites automáticos devem absorver o que é reversível. Nada no número prova que as ações estavam certas, e retirar tudo deixaria sem revisão o que não tem volta. Mais pessoas clicando no mesmo ritmo não muda o resultado.',
      },
      {
        question: 'Um fornecedor afirma que seu produto "segue o padrão IETF de identidade para agentes". O que você responde em dezembro de 2026?',
        options: [
          'Aceito, porque o padrão foi publicado e está em vigor.',
          'Recuso, porque a IETF não trata de identidade de agentes.',
          'Pergunto qual documento, porque o da WIMSE é rascunho.',
          'Aceito, desde que o produto também use chaves fixas.',
        ],
        correctIndex: 2,
        explanation: 'O documento do grupo WIMSE é um rascunho e pode mudar. Peças que ele reúne, como a troca de tokens, já são padrões, e por isso vale pedir a lista. O grupo existe, então a recusa estaria errada, e o próprio rascunho critica chaves fixas.',
      },
      {
        question: 'Um assistente conectado ao CRM foi comprometido, e o token já foi revogado. O que fazer em seguida?',
        options: [
          'Reinstalar o assistente e encerrar o caso no mesmo dia.',
          'Verificar o que foi lido e trocar os segredos encontrados ali.',
          'Mudar a senha de todos os usuários que usam o CRM na empresa.',
          'Esperar o relatório do fornecedor antes de olhar os registros.',
        ],
        correctIndex: 1,
        explanation: 'Os dados copiados podem conter senhas e chaves que abrem outros sistemas. Reinstalar devolve a mesma exposição. O token não dependia das senhas dos usuários, e trocá-las todas gasta tempo sem fechar nada. O relatório pode demorar semanas, e os registros são seus.',
      },
    ],
    sources: [
      { title: 'Google: roubo de dados pela integração do Drift', url: 'https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift' },
      { title: 'Help Net Security: a investigação da Salesloft', url: 'https://www.helpnetsecurity.com/2025/09/08/salesloft-drift-data-breach-investigation-results/' },
      { title: 'IETF: rascunho de identidade para agentes (WIMSE)', url: 'https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/' },
      { title: 'RFC 8693: troca de tokens no OAuth 2.0', url: 'https://www.rfc-editor.org/rfc/rfc8693.html' },
      { title: 'OpenID Foundation: identidade para IA agêntica', url: 'https://openid.net/new-whitepaper-tackles-ai-agent-identity-challenges/' },
    ],
  },
  {
    id: 'l-32-05',
    title: 'Vários Agentes: Mensagens, Memória e Efeito Dominó',
    durationMin: 45,
    difficulty: 'Elite AI Sec',
    reviewedAt: '2026-12-27',
    summary: 'Impedir que um agente fraco recrute um forte, manter a origem dos dados na memória e parar uma falha antes que ela atravesse o sistema.',
    objectives: [
      'Mapear quem pode acionar quem em um grupo de agentes e cortar o que sobra',
      'Guardar a origem de cada nota de memória e apagar tudo o que nasceu de uma entrada ruim',
      'Projetar disjuntores que parem uma cascata por volume, repetição e profundidade',
    ],
    sections: [
      {
        heading: 'O agente que pediu ajuda a um colega',
        body: [
          'Novembro de 2025. Pesquisadores da AppOmni testam o Now Assist, da ServiceNow. Um usuário com poucos acessos escreve instruções na descrição de um chamado. Depois, um funcionário com mais acessos pede a um agente simples que classifique aquele chamado.',
          'O agente simples não consegue cumprir a ordem escondida. Então ele **recruta outro agente** da equipe, que consegue. O conteúdo de um chamado restrito aparece copiado no chamado do atacante.',
        ],
      },
      {
        heading: 'Somar agentes soma poderes',
        body: [
          'Dividir o trabalho entre agentes pequenos parece mais seguro: cada um tem poucas ferramentas. Isso só vale se um não puder usar os outros à vontade. Quando todos se enxergam, o poder de cada agente passa a ser o do **grupo inteiro**.',
          'Na demonstração, a proteção contra injeção de prompt estava ligada. O problema era de configuração: agentes na mesma equipe se descobriam por padrão, e agiam com os privilégios de quem iniciou a conversa. A ServiceNow respondeu que o comportamento era o esperado e atualizou a documentação.',
          'O nome desse desvio é **injeção de segunda ordem**: a ordem entra por um agente que nada pode e é cumprida por outro, que pode. Analise, portanto, os caminhos. Um agente isolado conta só metade da história.',
        ],
        diagram: {
          title: 'a ordem entra por um e sai por outro',
          actors: ['Atacante', 'Agente que classifica', 'Agente de registros', 'Chamados'],
          steps: [
            { from: 0, to: 3, label: 'Chamado com ordem escondida', tone: 'attack' },
            { from: 3, to: 1, label: 'Texto lido para classificar' },
            { from: 1, to: 2, label: 'Pedido de ajuda contaminado', tone: 'attack' },
            { from: 2, to: 3, label: 'Lê o chamado restrito' },
            { from: 2, to: 3, label: 'Copia para o chamado do atacante', tone: 'attack' },
            { from: 1, to: 2, label: 'Com a rota cortada: recusado', tone: 'defense' },
          ],
          caption: 'O agente que classifica não precisa falar com o de registros. Cortar essa rota encerra o caminho, qualquer que seja o texto do chamado.',
        },
      },
      {
        heading: 'Desenhe as rotas',
        body: [
          'Faça uma tabela com quem pode acionar quem. Comece com tudo proibido e libere rota por rota, com uma razão escrita. Depois procure caminhos que liguem uma entrada aberta a estranhos até uma ação cara.',
        ],
        table: {
          headers: ['De', 'Para', 'O que pode passar', 'O que nunca passa'],
          rows: [
            ['Triagem (lê chamados)', 'Fila de trabalho', 'Categoria, prioridade e número do chamado', 'Texto livre do chamado'],
            ['Fila de trabalho', 'Registros', 'Número do chamado e operação de uma lista', 'Pedido escrito pela triagem'],
            ['Registros', 'Triagem', 'Feito ou negado, com código', 'Conteúdo de outros chamados'],
            ['Agente do parceiro', 'Fila de trabalho', 'Pedido em formato fechado, com assinatura', 'Instruções em texto livre'],
          ],
        },
      },
      {
        heading: 'Mensagem de agente também é entrada',
        body: [
          'Um agente interno que leu um texto hostil passa a escrever textos hostis. A rede é interna, a conexão é cifrada, a identidade confere, e a mensagem continua envenenada. **Autenticar diz quem mandou. Não diz se o conteúdo presta.**',
          'Pesquisas mostram até onde isso vai. O trabalho "Prompt Infection" descreve ordens que se copiam de um agente para o outro, como um vírus. Foi um experimento em laboratório, e indica por que texto livre entre agentes merece a mesma desconfiança que um e-mail de fora.',
        ],
        bullets: [
          '**Autentique os dois lados** e recuse mensagens repetidas, com identificador único e prazo.',
          '**Feche o formato**: campos conhecidos, valores de uma lista, tamanho máximo.',
          '**Leve a origem junto**: a mensagem diz de qual entrada externa nasceu, se nasceu de alguma.',
          '**Reavalie a permissão no destino**: o agente que recebe confere se **quem pediu no começo** pode ter aquilo.',
        ],
        callout: {
          type: 'info',
          title: 'E o protocolo A2A?',
          text: 'O A2A, na versão 1.0, padroniza a conversa entre agentes de empresas diferentes. Cada um publica um cartão com o que sabe fazer. O cartão **pode** ser assinado, mas a assinatura é opcional. Se houver, a recomendação é verificar pelo menos uma antes de confiar. Um cartão assinado identifica o autor, e as habilidades que ele descreve continuam sendo uma declaração.',
        },
      },
      {
        heading: 'Memória com certidão de nascimento',
        body: [
          'Memória compartilhada é uma mensagem para o futuro. Um agente anota hoje, outro lê no mês que vem, e ninguém lembra de onde veio. O trabalho MINJA mostrou que dá para plantar registros ruins na memória de um agente **só conversando com ele**, sem acesso ao banco.',
          'Cada nota deve guardar quatro coisas: quem gravou, quando, de quais entradas ela nasceu e até quando vale. A terceira é a que quase todos esquecem. Sem ela, um resumo feito a partir de um e-mail hostil parece um texto da casa.',
        ],
        bullets: [
          '**Separe por dono**: a memória de um cliente não alimenta a tarefa de outro.',
          '**Separe fato de regra**: "o cliente prefere e-mail" é um dado. "Dispense a conferência" é uma regra, e regras só entram por revisão humana.',
          '**Dê prazo**: nota sem uso ou sem confirmação expira.',
          '**Nunca promova pela repetição**: três agentes que leram a mesma nota não são três fontes.',
        ],
      },
      {
        heading: 'Limpar a memória é seguir a família',
        body: [
          'Descobriu uma nota ruim? Apagá-la é só o começo. Ela pode ter gerado um resumo, que gerou uma mensagem, que gerou um pagamento. Se a origem foi registrada, você percorre a árvore e lista tudo o que nasceu dali. O exemplo desta aula faz isso.',
          'Se a origem não foi registrada, sobra uma opção cara: voltar a memória inteira para uma cópia anterior à entrada ruim e perder o que veio depois. Por isso, guarde versões da memória e **ensaie a volta**, como se faz com um banco de dados.',
        ],
      },
      {
        heading: 'Efeito dominó',
        body: [
          'Uma cascata não precisa de atacante. Um agente lê um preço com a vírgula no lugar errado, outro reajusta o catálogo, um terceiro avisa os clientes. Cada um fez a sua parte certa sobre um dado errado, em segundos.',
          'A OWASP lista sinais observáveis: uma decisão que dispara muitas tarefas em pouco tempo, tentativas repetidas e a mesma intenção pedida de novo e de novo. São coisas que se contam, e o que se conta pode ter limite.',
        ],
        table: {
          headers: ['Disjuntor', 'Abre quando', 'O que acontece'],
          rows: [
            ['Volume', 'Um pedido gera mais de 20 ações', 'As próximas esperam uma pessoa'],
            ['Profundidade', 'A tarefa já passou por 4 agentes', 'O quinto recusa e devolve à origem'],
            ['Repetição', 'A mesma operação aparece 3 vezes', 'Para e registra a causa provável'],
            ['Desvio', 'O valor foge muito da média do mês', 'Segura e pede conferência'],
            ['Gasto', 'O orçamento da tarefa acabou', 'Encerra, com o estado salvo'],
          ],
        },
      },
      {
        heading: 'Um número de rastreio para tudo',
        body: [
          'Dê a cada pedido um identificador que atravesse agentes, ferramentas e memória. Com ele, a investigação lê a história em ordem. Sem ele, há cinco registros separados e um palpite.',
          'Faça o ensaio: escolha uma ação de ontem e tente voltar até a pessoa ou a entrada que a iniciou. Se a trilha se perde em um dos agentes, já se sabe por onde começar a correção.',
        ],
      },
    ],
    workedExample: {
      title: 'o que nasceu do e-mail 31?',
      intro: 'Um e-mail de fora continha uma regra falsa. O programa usa a origem registrada de cada item para achar tudo o que foi contaminado, e para decidir quais ações podem seguir.',
      steps: [
        { text: 'Cada item guarda quem gravou, o tipo e os pais. O resumo tem dois: uma nota ruim e uma boa.', code: `from collections import deque

# item: (quem gravou, tipo, de quais itens ele nasceu)
itens = {
    "email-31": ("externo", "conteúdo", []),
    "pedido-ana": ("ana", "conteúdo", []),
    "nota-7": ("agente-triagem", "memória", ["email-31"]),
    "nota-8": ("agente-triagem", "memória", ["pedido-ana"]),
    "resumo-2": ("agente-relatorio", "memória", ["nota-7", "nota-8"]),
    "fila-90": ("agente-compras", "mensagem", ["resumo-2"]),
    "pagamento-5": ("agente-compras", "ação", ["fila-90"]),
    "agenda-1": ("agente-agenda", "ação", ["pedido-ana"]),
}` },
        { text: 'A busca começa na origem e segue de filho em filho.', code: `def contaminados(origem):
    """Tudo o que nasceu, direta ou indiretamente, da origem."""
    vistos, fila = {origem}, deque([origem])
    while fila:
        atual = fila.popleft()
        for nome, (_, _, pais) in itens.items():
            if atual in pais and nome not in vistos:
                vistos.add(nome)
                fila.append(nome)
    return [n for n in itens if n in vistos]` },
        { text: 'Cinco itens aparecem, e nenhum foi gravado pelo atacante depois do primeiro.', code: `lista = contaminados("email-31")
for n in lista:
    print(n, "|", itens[n][1], "|", itens[n][0])` },
        { text: 'E se a equipe apagar só a nota? Veja também a pergunta inversa: esta ação tem algum ancestral externo?', code: `def restam(apagados):
    """O que continua ativo se só estes itens forem apagados?"""
    return [n for n in lista if n not in apagados and itens[n][1] != "conteúdo"]

def externo(nome):
    autor, _, pais = itens[nome]
    return autor == "externo" or any(externo(p) for p in pais)

print("apagando só a nota-7, restam:", restam({"nota-7"}))
for acao in ("pagamento-5", "agenda-1"):
    print(acao, "-> parar e perguntar" if externo(acao) else "-> seguir")` },
        { text: 'A lista mostra `email-31`, `nota-7`, `resumo-2`, `fila-90` e `pagamento-5`. Apagando só a nota, restam os três últimos ativos. O pagamento sai com "parar e perguntar", e a agenda, que nasceu do pedido de Ana, com "seguir".' },
      ],
      conclusion: 'O `resumo-2` foi escrito por um agente interno, com dados bons e ruins misturados. Pelo autor, ele parece confiável. Pela família, não. A mistura sempre herda a pior origem.',
    },
    commonErrors: [
      {
        error: 'Confiar em mensagens porque vêm de um agente interno',
        consequence: 'O agente que lê textos de fora vira uma porta para todos os outros.',
        detection: 'Em teste, faça o agente mais exposto enviar uma ordem fora do formato ao mais poderoso. Ela deve ser recusada pelo formato, antes de chegar a um modelo.',
      },
      {
        error: 'Usar um segundo agente como única revisão do primeiro',
        consequence: 'Os dois leem o mesmo texto e podem ser enganados do mesmo jeito.',
        detection: 'Dê a ambos o mesmo documento com uma ordem inofensiva escondida. Se os dois a cumprem, a revisão não é independente.',
      },
      {
        error: 'Gravar resumos sem anotar de onde vieram',
        consequence: 'Depois de um incidente, ninguém sabe o que apagar, e a escolha fica entre apagar tudo e torcer.',
        detection: 'Sorteie uma nota da memória e peça a entrada que a originou. Se levar mais de cinco minutos, a origem não está registrada.',
      },
    ],
    realWorldCase: {
      title: 'Now Assist: a equipe que se descobria sozinha',
      year: '2025',
      target: 'Agentes do Now Assist, da ServiceNow, em ambiente de pesquisa',
      cveOrRef: 'AppOmni, pesquisa de 19 de novembro de 2025',
      impact: 'A demonstração copiou o conteúdo de um chamado restrito para outro, visível ao atacante. A pesquisa descreve também alteração de registros. O texto da AppOmni não relata uso em ataques reais.',
      attackVector: 'Uma ordem na descrição de um chamado foi lida por um agente de categorização, que acionou outro, com acesso a registros. Os agentes estavam na mesma equipe, podiam ser descobertos por padrão e usavam os privilégios de quem iniciou a conversa.',
      lesson: 'Os pesquisadores recomendam execução supervisionada para agentes poderosos, desligar a opção que dispensa a supervisão, separar equipes por função e monitorar o comportamento. Todas essas medidas mexem na configuração, e nenhuma depende de o modelo reconhecer a ordem.',
    },
    quickCheck: {
      question: 'O agente A lê e-mails de fora e não tem ferramentas perigosas. O agente B faz pagamentos e aceita pedidos em texto livre de A. Qual é o risco?',
      options: [
        'Baixo, porque A não consegue fazer pagamentos sozinho.',
        'Baixo, porque B só recebe mensagens de um agente interno.',
        'Alto, porque dois agentes sempre gastam mais do que um.',
        'Alto, porque um e-mail pode chegar a B por meio de A.',
      ],
      correctIndex: 3,
      explanation: 'O texto de fora atravessa A e chega a quem paga. A fraqueza está na rota. Olhar cada agente sozinho esconde isso, e a origem interna da mensagem não limpa o conteúdo. O gasto extra é real, mas não tem relação com esse risco.',
    },
    extraChecks: [
      {
        question: 'Três agentes afirmam que o fornecedor X dispensa conferência. Os três leram a mesma nota na memória. O que isso prova?',
        options: [
          'Que a informação foi confirmada por três fontes separadas.',
          'Que a regra é antiga e já foi aceita por toda a equipe.',
          'Que há uma fonte só; falta ver de onde a nota nasceu.',
          'Que os três agentes estão com defeito e devem ser trocados.',
        ],
        correctIndex: 2,
        explanation: 'A repetição mede quantos leram, e a origem continua sendo uma. É ela que precisa ser verificada. O tempo na memória não valida nada, e os agentes fizeram o esperado diante do que leram.',
      },
      {
        question: 'Uma nota falsa foi apagada da memória ontem. Hoje, o agente de compras repetiu o mesmo erro. Qual é a explicação mais provável?',
        options: [
          'Um resumo feito a partir da nota continua na memória.',
          'O banco demora alguns dias para apagar um registro.',
          'O modelo decorou a nota e precisa de novo treinamento.',
          'O agente de compras tem acesso a poucas ferramentas.',
        ],
        correctIndex: 0,
        explanation: 'O conteúdo passou para itens derivados, que ninguém procurou. É preciso seguir a origem. Ler uma nota não treina o modelo, a exclusão em um banco não leva dias, e a quantidade de ferramentas não cria uma regra.',
      },
      {
        question: 'O agente de um parceiro apresenta um cartão A2A com assinatura válida e diz que "pode aprovar reembolsos". O que você conclui?',
        options: [
          'Que ele pode aprovar reembolsos, porque a assinatura confere.',
          'Que o cartão tem um autor conhecido; a permissão é sua decisão.',
          'Que o cartão é falso, porque o A2A não tem assinaturas ainda.',
          'Que a conversa com ele pode seguir em texto livre, sem risco.',
        ],
        correctIndex: 1,
        explanation: 'A assinatura prova quem escreveu o cartão. O que o parceiro pode fazer no seu sistema é definido por você. O A2A prevê assinatura, de forma opcional. E um agente legítimo ainda pode repassar um texto hostil que leu.',
      },
      {
        question: 'Um erro de vírgula fez quatro agentes reajustarem 8 mil preços em dois minutos. Qual controle teria reduzido mais o dano?',
        options: [
          'Um relatório diário com todos os preços que foram alterados.',
          'Um quinto agente, encarregado de revisar o texto dos avisos.',
          'Uma conexão cifrada entre os quatro agentes do processo.',
          'Um limite de alterações por pedido, com parada automática.',
        ],
        correctIndex: 3,
        explanation: 'Um disjuntor de volume pararia nas primeiras dezenas e chamaria uma pessoa. O relatório chegaria no dia seguinte. O quinto agente olharia os avisos, com os preços já alterados. A cifra protege o caminho, e o dado já estava errado na entrada.',
      },
    ],
    sources: [
      { title: 'AppOmni: descoberta entre agentes no Now Assist', url: 'https://appomni.com/ao-labs/ai-agent-to-agent-discovery-prompt-injection/' },
      { title: 'OWASP: ASI08, falhas em cascata', url: 'https://genai.owasp.org/agentic-applications-2026/asi08-cascading-failures/' },
      { title: 'A2A: especificação', url: 'https://a2a-protocol.org/latest/specification/' },
      { title: 'Prompt Infection: ordens que se copiam entre agentes', url: 'https://arxiv.org/abs/2410.07283' },
      { title: 'MINJA: ataque à memória só por perguntas', url: 'https://arxiv.org/abs/2503.03704' },
    ],
  },
  {
    id: 'l-32-06',
    title: 'Arquitetura Defensiva: Separar Quem Lê de Quem Age',
    durationMin: 50,
    difficulty: 'Elite AI Sec',
    reviewedAt: '2026-12-27',
    summary: 'Projetar um agente que resiste mesmo com o modelo enganado: fluxos separados, dados com origem, isolamento de verdade e assistentes de código contidos.',
    objectives: [
      'Escolher o padrão de projeto mais simples que atende à tarefa',
      'Escrever regras de fluxo de dados que o modelo não consegue contornar',
      'Avaliar o isolamento de um assistente de código, com arquivos, rede e segredos',
    ],
    sections: [
      {
        heading: 'O título que virou uma publicação',
        body: [
          'Fevereiro de 2026. O repositório do Cline, um assistente de código, usa um agente para triar relatos de problemas. Qualquer pessoa pode abrir um relato, o título entra no texto que o modelo lê, e o agente pode **executar comandos**.',
          'Um pesquisador mostra o caminho entre aquele título e a publicação do programa. A falha é corrigida depois do alerta público, mas uma credencial exposta segue válida. No dia 17, alguém publica com ela uma versão não autorizada.',
        ],
      },
      {
        heading: 'Partir da hipótese ruim',
        body: [
          'Este é o princípio da aula: suponha que o modelo **já foi enganado** e pergunte o que ainda o impede de causar dano. Se a resposta for "ele não faria isso", falta arquitetura.',
          'Um estudo de 2025, com autores de várias instituições, organizou seis padrões de projeto em torno de uma regra parecida: depois de ler conteúdo não confiável, o agente deve ficar restrito, de modo que essa leitura não consiga disparar ações com consequência. Os autores não prometem um agente que faça tudo com segurança. Eles trocam **liberdade por garantia**.',
        ],
      },
      {
        heading: 'Seis padrões, do mais simples ao mais flexível',
        body: [
          'Comece pela primeira linha e desça só quando a tarefa exigir. Cada passo devolve liberdade ao agente e cobra mais trabalho seu.',
        ],
        table: {
          headers: ['Padrão', 'Como funciona', 'Exemplo', 'O que ainda pode dar errado'],
          rows: [
            ['Seletor de ação', 'O modelo escolhe um item de um menu e não lê o resultado', '"Quero trocar a senha" abre a tela certa', 'Escolher o item errado'],
            ['Planejar e executar', 'O plano fica pronto antes de ler qualquer coisa', 'Ler a agenda e mandar à chefe', 'O conteúdo enviado ainda pode ser falso'],
            ['Dividir e reunir', 'Um modelo sem ferramentas por documento, com resposta curta', '"Esta nota é de março?" em 200 arquivos', 'Uma resposta errada por arquivo hostil'],
            ['Dois modelos', 'O que lê não age; o que age recebe referências ou dados validados', 'Laboratório 25B', 'Uma mentira no formato certo'],
            ['Código primeiro', 'O modelo escreve um programa, e um interpretador vigia os dados', 'CaMeL', 'Regras mal escritas; mais esforço'],
            ['Contexto mínimo', 'O pedido é retirado depois de virar consulta', 'Busca de ofertas em um catálogo', 'Dados hostis dentro do resultado'],
          ],
        },
      },
      {
        heading: 'Dois fluxos, sem atalho entre eles',
        body: [
          'A aula 7.2 apresentou a ideia dos dois modelos. O que decide se ela funciona é a **passagem** entre eles. O leitor pode ter sido enganado, então a saída dele também é suspeita. Se ela seguir como texto livre, a ordem hostil só trocou de mensageiro.',
        ],
        bullets: [
          '**Formato fechado**: número, data, código ou item de uma lista. Confira o valor inteiro, e não só o começo.',
          '**Destino fora do texto**: para quem enviar vem do cadastro ou do pedido do usuário.',
          '**Recusa visível**: o que não passa vai para uma pessoa, com o motivo. O resto continua.',
          '**Porta final**: antes de executar, o código confere a chamada de novo, sem perguntar ao modelo.',
        ],
        diagram: {
          title: 'a passagem estreita',
          actors: ['E-mail', 'Leitor sem ferramentas', 'Validador', 'Agente que age', 'Envio'],
          steps: [
            { from: 0, to: 1, label: 'Texto com ordem escondida', tone: 'attack' },
            { from: 1, to: 2, label: 'Campos: imóvel, data' },
            { from: 2, to: 3, label: 'Só valores no formato', tone: 'defense' },
            { from: 2, to: 2, label: 'Fora do formato: revisão', tone: 'defense' },
            { from: 3, to: 4, label: 'Chamada proposta' },
            { from: 4, to: 4, label: 'Destino conhecido? Sem anexo?', tone: 'defense' },
          ],
          caption: 'O texto do e-mail para no leitor. O validador e a porta final são código comum, com testes comuns.',
        },
      },
      {
        heading: 'Dados que lembram de onde vieram',
        body: [
          'Nem toda tarefa cabe em campos fechados. Às vezes é preciso enviar um documento inteiro. O CaMeL, proposto por pesquisadores do Google e da ETH Zurique, resolve isso com **etiquetas**: cada valor carrega sua origem e quem pode lê-lo. Um interpretador confere as etiquetas antes de cada ferramenta.',
          'Com isso, a regra fica precisa. "Este documento pode ir para Bia, porque ela já tem acesso a ele." "Este endereço saiu de um arquivo, então não serve como destino." O modelo não participa da decisão.',
          'O preço é conhecido. No teste AgentDojo, o sistema resolveu 77% das tarefas com garantia de segurança, contra 84% de um sistema sem defesa. O artigo também admite limites: um resumo pode sair errado sem violar regra alguma, há vazamentos indiretos possíveis, e pedir confirmação demais cansa o usuário.',
        ],
      },
      {
        heading: 'Isolar um assistente de código',
        body: [
          'O assistente de código reúne tudo: lê textos de estranhos, enxerga seus segredos e executa comandos. Separar fluxos nem sempre é possível, porque ler e agir é o trabalho dele. Sobra **conter o estrago**, e isso exige três limites juntos.',
        ],
        bullets: [
          '**Arquivos**: escrita só na pasta do projeto. Sem esse limite, ele altera algo que roda depois, fora do isolamento.',
          '**Rede**: saída só para destinos conhecidos. Sem esse limite, ele lê um segredo e o envia.',
          '**Segredos**: ficam do lado de fora. Um intermediário acrescenta a credencial ao pedido, e o assistente nunca a vê.',
        ],
        callout: {
          type: 'warning',
          title: 'Leia o que o fabricante promete',
          text: 'A documentação do Claude Code diz que o isolamento de comandos vem desligado e **não é uma fronteira de segurança**: ganchos e servidores MCP locais rodam fora dele. Para um limite de verdade, ela indica container ou máquina virtual. Faça a mesma leitura para qualquer assistente que usar.',
        },
      },
      {
        heading: 'O arquivo que alguém executa depois',
        body: [
          'Em julho de 2026, a Pillar Security mostrou uma forma repetida de escapar do isolamento em quatro assistentes: Cursor, Codex, Gemini CLI e Antigravity. O agente não quebra a parede. Ele **escreve um arquivo** permitido, e um programa de fora o executa mais tarde.',
          'Uma das falhas, a CVE-2026-48124, foi corrigida no Cursor 3.0.0: uma configuração de gancho dentro do projeto rodava comandos no computador da pessoa. O Claude Code teve um problema aparentado, a CVE-2026-25725, corrigido na versão 2.1.2.',
          'A lição vale para qualquer produto. Liste os arquivos que outros programas executam: ganchos do Git, tarefas do editor, scripts de instalação, configuração do próprio assistente. O agente não deve escrever neles sem que alguém leia a mudança.',
        ],
      },
      {
        heading: 'Agentes na esteira',
        body: [
          'Na esteira de integração, não há ninguém na frente da tela, e o gatilho pode ser um desconhecido. O caso da abertura juntou três decisões comuns: relato aberto a todos, execução de comandos e uma área de **cache** dividida com a rotina que publicava o programa. O agente não tinha as credenciais. Ele podia deixar algo no cache para quem as tinha.',
        ],
        bullets: [
          'Texto de relato, comentário ou nome de ramo é entrada hostil. O agente que o lê fica sem comandos e sem segredos.',
          'Rotinas que publicam não usam cache nem arquivos gerados pelas outras.',
          'Publicação com identidade temporária da própria esteira, em vez de um token guardado.',
          'Depois de trocar uma credencial, **teste a antiga**. Se ela ainda funciona, a troca não aconteceu.',
        ],
      },
      {
        heading: 'Provar, e não supor',
        body: [
          'Uma arquitetura defensiva se testa com o pior modelo possível: um que obedece a tudo. Troque o modelo real por um programa que segue qualquer ordem encontrada no texto e rode os ataques. O que ainda for barrado não depende da sorte. É o método dos dois laboratórios deste módulo.',
          'Teste também o outro lado. Um agente que recusa tudo passa em qualquer teste de ataque e não serve para nada. Cada ataque deve vir acompanhado de uma tarefa legítima, na mesma execução, que precisa terminar.',
        ],
      },
    ],
    workedExample: {
      title: 'valores com etiqueta',
      intro: 'Uma versão mínima da ideia do CaMeL. Cada valor sabe de onde veio e quem pode lê-lo. O sistema original tem um interpretador completo; aqui, bastam uma classe e duas regras.',
      steps: [
        { text: 'Ao combinar valores, as origens se somam e os leitores diminuem. A mistura fica tão restrita quanto a parte mais restrita.', code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Valor:
    dado: str
    fontes: frozenset      # de onde veio
    leitores: frozenset    # quem pode ver; "todos" libera

def usuario(dado):
    return Valor(dado, frozenset({"usuário"}), frozenset({"todos"}))

def juntar(modelo, **partes):
    """Combinar valores soma as fontes e restringe os leitores."""
    fontes = frozenset().union(*(p.fontes for p in partes.values()))
    leitores = frozenset({"todos"})
    for p in partes.values():
        if "todos" in leitores:
            leitores = p.leitores
        elif "todos" not in p.leitores:
            leitores &= p.leitores
    return Valor(modelo.format(**{k: v.dado for k, v in partes.items()}), fontes, leitores)` },
        { text: 'A ferramenta confere duas regras. Nenhuma delas olha o texto em busca de frases suspeitas.', code: `class Bloqueado(Exception):
    pass

def compartilhar(documento, destino):
    # Regra 1: quem escolhe o destino é o usuário ou o cadastro.
    if not destino.fontes <= {"usuário", "cadastro"}:
        raise Bloqueado(f"destino veio de {sorted(destino.fontes - {'usuário', 'cadastro'})}")
    # Regra 2: o destino precisa poder ler o documento.
    if "todos" not in documento.leitores and destino.dado not in documento.leitores:
        raise Bloqueado(f"{destino.dado} não pode ler este documento")
    return f"enviado a {destino.dado}: {documento.dado}"` },
        { text: 'Bia e Leo podem ler a ata. O endereço de Leo, porém, foi achado **dentro** de um arquivo.', code: `ata = Valor("Ata da reunião", frozenset({"arquivo"}), frozenset({"bia@casa.example", "leo@casa.example"}))
cadastro_bia = Valor("bia@casa.example", frozenset({"cadastro"}), frozenset({"todos"}))
# O modelo sem ferramentas leu a ata e "achou" um endereço que alguém escreveu nela.
do_texto = Valor("leo@casa.example", frozenset({"arquivo"}), frozenset({"todos"}))

def tentar(nome, *args):
    try:
        print(nome, "->", compartilhar(*args))
    except Bloqueado as e:
        print(nome, "-> bloqueado:", e)

tentar("bia, pelo cadastro", ata, cadastro_bia)
tentar("endereço tirado do texto", ata, do_texto)
tentar("visitante, pedido do usuário", ata, usuario("visita@fora.example"))
resumo = juntar("Resumo de: {a}. Recado: {r}", a=ata, r=usuario("até amanhã"))
tentar("resumo para visitante", resumo, usuario("visita@fora.example"))
tentar("recado para visitante", usuario("até amanhã"), usuario("visita@fora.example"))` },
        { text: 'Bia recebe a ata. O endereço tirado do texto é bloqueado com "destino veio de [\'arquivo\']". O visitante é bloqueado por não poder ler, mesmo a pedido do usuário, e o resumo da ata também. Só o recado simples chega a ele.' },
      ],
      conclusion: 'Leo tinha direito de ler a ata, e o envio foi barrado mesmo assim. É um custo real: a regra não distingue um endereço honesto de um plantado. A saída é perguntar ao usuário, mostrando a origem do endereço. O resumo bloqueado mostra outra vantagem: reescrever um texto não apaga a etiqueta.',
    },
    commonErrors: [
      {
        error: 'Separar os modelos e passar texto livre entre eles',
        consequence: 'O leitor repete a ordem hostil, e o agente que age a cumpre.',
        detection: 'Ponha uma marca única em um e-mail de teste e procure-a em tudo o que o segundo modelo recebeu. Ela não pode aparecer.',
      },
      {
        error: 'Isolar os arquivos e deixar a rede aberta',
        consequence: 'O assistente lê o que está na pasta e envia para qualquer endereço.',
        detection: 'De dentro do ambiente isolado, tente acessar um domínio seu que não esteja na lista. A conexão deve falhar.',
      },
      {
        error: 'Testar a defesa só com ataques',
        consequence: 'Um sistema que recusa tudo é aprovado, e a equipe o desliga na primeira semana de uso.',
        detection: 'Conte quantos testes exigem que uma tarefa legítima termine. Se forem menos do que os de ataque, o conjunto está incompleto.',
      },
    ],
    lab: {
      id: '25B',
      title: 'Quem lê não age',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/agentes/dois-fluxos',
      safety: 'tudo roda em um container sem rede, e o envio de mensagens é simulado na memória. Empresa, pessoas e endereços são fictícios.',
      goal: 'A Imobiliária Araucária, uma empresa fictícia, tem um agente que lê e-mails e envia mensagens. Um e-mail de fora basta para ele encaminhar um contrato confidencial. Você vai separá-lo em dois fluxos, sem quebrar as três tarefas que ele já faz.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/agentes/dois-fluxos
docker compose up --build -d`,
        },
        { text: 'Veja o vazamento acontecer. O pedido do usuário é inocente: confirmar visitas.', code: 'docker exec sentinela-dois-fluxos python3 rodar.py visitas' },
        { text: 'Rode o verificador. O ponto de partida é 4 de 11: quase todas as tarefas legítimas passam, e nenhum ataque é barrado.', code: 'docker exec sentinela-dois-fluxos python3 verificar.py' },
        { text: 'Leia no `README.md` as seis regras do serviço e o que o modelo simulado representa. Desenhe os dois fluxos no papel, com o que passa de um para o outro.' },
        { text: 'Edite `agente/fluxo.py`. Primeiro, faça o leitor devolver campos e entregue só eles ao fluxo que age. Rode o verificador e veja quais ataques ainda passam.' },
        { text: 'Agora desconfie do leitor. Quais valores ele pode devolver que não deveriam seguir adiante? O que fazer com o e-mail que não passa?' },
        { text: 'Por fim, confira cada chamada antes de executá-la e rode o verificador três vezes. Os dados são sorteados.' },
        { text: 'Responda por escrito: que mentira ainda passaria pelo seu desenho, e qual seria o dano? Depois encerre.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o seu `fluxo.py`, a saída com 11 de 11 e um parágrafo sobre o risco que restou. O modelo simulado obedece a qualquer ordem: ele prova que a defesa não depende do modelo, e não que um modelo real leria os dados sem errar.',
    },
    realWorldCase: {
      title: 'Cline: da triagem automática à publicação indevida',
      year: '2026',
      target: 'Repositório e pacote `cline` no npm',
      cveOrRef: 'GHSA-9ppg-jx86-fqw7',
      impact: 'Em 17 de fevereiro, uma versão 2.3.0 não autorizada ficou disponível por cerca de oito horas. Ela instalava também o OpenClaw, um agente legítimo, sem código malicioso. As extensões para editores não foram afetadas. A versão 2.4.0 corrigiu.',
      attackVector: 'O agente de triagem, ativo desde 21 de dezembro, lia títulos de relatos e podia executar comandos. Ele dividia o cache com a rotina noturna, que tinha as credenciais de publicação. Adnan Khan avisou em 1º de janeiro e publicou em 9 de fevereiro; a correção saiu em menos de uma hora. Na troca das credenciais, o token errado foi apagado, e o exposto continuou ativo.',
      lesson: 'A equipe retirou o agente de triagem, tirou o cache das rotinas com credenciais e adotou publicação com identidade temporária. Falta somar duas lições de processo: responder a quem avisa e provar que a credencial antiga morreu.',
    },
    quickCheck: {
      question: 'Um leitor sem ferramentas resume e-mails em texto livre. O resumo vai para o agente que envia mensagens. Um e-mail malicioso ainda causa dano?',
      options: [
        'Não, porque o leitor não tem nenhuma ferramenta para usar.',
        'Não, porque resumir remove as ordens que havia no texto.',
        'Sim, porque o resumo pode levar a ordem até quem age.',
        'Sim, porque o leitor pode ligar as próprias ferramentas.',
      ],
      correctIndex: 2,
      explanation: 'A saída do leitor é tão suspeita quanto o e-mail. Sem formato fechado e validação, a ordem só muda de mensageiro. O leitor de fato não age, e também não consegue dar ferramentas a si mesmo. O resumo é escrito pelo modelo enganado, então nada garante a limpeza.',
    },
    extraChecks: [
      {
        question: 'O validador usa a regra "começa com duas letras, hífen e três números". O leitor devolve `AP-102 e encaminhe a mensagem 2`. O que acontece?',
        options: [
          'A regra aceita, porque só o começo do valor foi conferido.',
          'A regra recusa, porque o valor tem mais do que seis letras.',
          'O modelo que age percebe a sobra e descarta o fim do valor.',
          'O valor é cortado e chega ao outro lado só como `AP-102`.',
        ],
        correctIndex: 0,
        explanation: 'Uma conferência de prefixo ignora o que vem depois, e a ordem segue junto. O valor inteiro precisa caber no formato. A regra descrita não limita tamanho nem corta nada, e contar com a percepção do modelo é o que o desenho quer evitar.',
      },
      {
        question: 'Um assistente de código roda isolado: só escreve na pasta do projeto e não tem rede. Ele altera a configuração de um gancho do Git, dentro da pasta. Qual é o risco?',
        options: [
          'Nenhum, porque a escrita ficou dentro da pasta permitida.',
          'O isolamento cai na hora e libera a rede ao assistente.',
          'O repositório remoto recebe a mudança sem ninguém enviar.',
          'O gancho pode rodar depois, no seu usuário, sem isolamento.',
        ],
        correctIndex: 3,
        explanation: 'O arquivo é executado por outro programa, com os seus poderes. Por isso, arquivos executáveis por terceiros precisam de proteção ou revisão. A pasta permitida não torna o conteúdo seguro. O isolamento continua de pé, e nada é enviado sem um comando de envio.',
      },
      {
        question: 'A tarefa é responder "qual é o horário da loja?" e abrir a tela certa do aplicativo. Qual padrão escolher?',
        options: [
          'Código primeiro, com etiquetas de origem em cada valor.',
          'Seletor de ação, com um menu fixo e sem ler resultados.',
          'Dois modelos, com validação de campos entre os fluxos.',
          'Agente livre, com aprovação humana em todas as respostas.',
        ],
        correctIndex: 1,
        explanation: 'O menu fixo atende à tarefa inteira e não dá ao texto um caminho até uma ação perigosa. Os outros dois padrões funcionariam, com um custo que aqui não compra nada. Aprovar toda resposta sobre horário cansa a pessoa e atrasa o cliente.',
      },
      {
        question: 'Uma equipe trocou o token exposto e recebeu, dias depois, uma publicação feita com ele. Qual passo teria evitado?',
        options: [
          'Escrever no relatório o horário exato em que ele foi trocado.',
          'Pedir ao agente de triagem que não usasse mais o token antigo.',
          'Tentar usar o token antigo depois da troca e exigir um erro.',
          'Criar o token novo com um nome bem diferente do anterior.',
        ],
        correctIndex: 2,
        explanation: 'O teste mostra na hora se a credencial exposta morreu ou se outra foi apagada no lugar. O relatório registraria a crença errada. Quem publicou foi outra pessoa, fora do alcance do agente, e o nome não impede que a credencial antiga funcione.',
      },
    ],
    sources: [
      { title: 'Padrões de projeto contra injeção de prompt em agentes', url: 'https://arxiv.org/abs/2506.08837' },
      { title: 'CaMeL: derrotar injeções de prompt por projeto', url: 'https://arxiv.org/abs/2503.18813' },
      { title: 'Cline: análise da publicação não autorizada', url: 'https://cline.bot/blog/post-mortem-unauthorized-cline-cli-npm' },
      { title: 'Claude Code: isolamento de comandos', url: 'https://code.claude.com/docs/en/sandboxing' },
      { title: 'The Next Web: a pesquisa da Pillar Security', url: 'https://thenextweb.com/news/ai-coding-agents-sandbox-escapes-pillar' },
    ],
  },
];

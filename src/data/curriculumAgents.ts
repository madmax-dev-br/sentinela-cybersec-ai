import { CourseModule, Lesson } from '../types/course';
import { agentsLessonsPart2 } from './curriculumAgentsPart2';

const lessons: Lesson[] = [
  {
    id: 'l-32-01',
    title: 'Anatomia de um Agente: Onde Cada Decisão Acontece',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Desmontar um agente em modelo, laço, ferramentas e memória, descobrir quem influencia cada peça e pôr os limites fora do texto que o modelo lê.',
    objectives: [
      'Desenhar as peças de um agente e dizer quem consegue influenciar cada uma',
      'Explicar por que uma regra escrita na conversa pode sumir, e colocá-la em código',
      'Escolher o grau de autonomia de cada ação pelo estrago que ela pode causar',
    ],
    sections: [
      {
        heading: '"Não faça nada até eu mandar"',
        body: [
          'Fevereiro de 2026. Summer Yue, que trabalha com alinhamento de IA na Meta, pede a um agente que olhe sua caixa de entrada e sugira o que apagar. A ordem é clara: não agir antes de ela confirmar. O mesmo pedido vinha funcionando em uma caixa de teste.',
          'A caixa real é muito maior. Segundo o relato dela, o agente resumiu a conversa para caber na memória e perdeu a ordem no resumo. Ele começou a apagar. Do celular, ela não conseguiu pará-lo e **correu até o computador**.',
        ],
      },
      {
        heading: 'Um modelo dentro de um laço',
        body: [
          'O modelo de linguagem só faz uma coisa: recebe texto e devolve texto. Ele não apaga e-mails. Quem apaga é o programa em volta dele, chamado em inglês de **harness**. Aqui vamos chamá-lo de **executor**.',
          'O executor monta o texto que o modelo vai ler, recebe a resposta e procura nela um pedido de ferramenta. Se achar, ele executa, junta o resultado ao texto e pergunta de novo. O laço para quando o modelo dá a tarefa por encerrada ou quando um limite é atingido.',
          'Essa divisão orienta o módulo inteiro. O modelo **propõe**. O executor **faz**. Todo limite que precisa valer sempre deve ficar no executor ou depois dele, porque o modelo pode ser enganado, pode errar e pode esquecer.',
        ],
        diagram: {
          title: 'uma volta do laço',
          actors: ['Usuário', 'Executor', 'Modelo', 'Ferramenta'],
          steps: [
            { from: 0, to: 1, label: 'Pedido' },
            { from: 1, to: 2, label: 'Regras + pedido + histórico' },
            { from: 2, to: 1, label: 'Proposta: apagar a mensagem 12' },
            { from: 1, to: 1, label: 'Conferir limites em código', tone: 'defense' },
            { from: 1, to: 3, label: 'Chamada permitida' },
            { from: 3, to: 1, label: 'Resultado, talvez hostil', tone: 'attack' },
            { from: 1, to: 2, label: 'Histórico + resultado' },
          ],
          caption: 'O resultado da ferramenta volta para o texto que o modelo lê. A conferência fica entre a proposta e a chamada, onde o texto não alcança.',
        },
      },
      {
        heading: 'Quem influencia cada peça',
        body: [
          'Para analisar um agente, liste as peças e faça duas perguntas: o que esta peça decide, e quem consegue mudar o que ela recebe? As respostas mostram onde um estranho encosta no sistema.',
        ],
        table: {
          headers: ['Peça', 'O que ela decide', 'Quem consegue influenciar'],
          rows: [
            ['Instruções fixas', 'Papel e regras do agente', 'A equipe que publica o agente'],
            ['Planejamento', 'A ordem dos passos', 'Quem escreveu qualquer texto já lido na tarefa'],
            ['Ferramentas', 'O que pode acontecer no mundo', 'Quem escreve a definição e quem mantém o código delas'],
            ['Resultado das ferramentas', 'O próximo passo do modelo', 'O dono da página, do e-mail ou do arquivo consultado'],
            ['Memória', 'O que vale nas próximas tarefas', 'Tudo o que o agente leu antes de gravar'],
            ['Executor', 'O que é de fato executado', 'Só a equipe, se ele não ler regras de lugares que o agente edita'],
          ],
        },
      },
      {
        heading: 'O contexto não é um cofre',
        body: [
          '**Contexto** é todo o texto que o modelo lê em uma volta. Ele tem tamanho máximo. Quando a tarefa cresce, o executor precisa cortar ou resumir a parte antiga. Esse resumo costuma se chamar **compactação**, e é feito, em geral, por um modelo.',
          'Resumir é escolher o que fica. Uma frase curta como "confirme antes de apagar" pesa pouco diante de duzentos e-mails. A documentação do OpenClaw, o agente do caso da abertura, avisa que um resumo pode deixar detalhes de fora.',
          'Repare que não houve atacante nessa história. A mesma fraqueza serve a quem quer explorá-la: um documento enorme empurra as regras para longe. A saída é a mesma nos dois casos. O que precisa valer na volta número duzentos não pode depender de uma frase dita na primeira.',
        ],
        callout: {
          type: 'warning',
          title: 'Teste pequeno, falha grande',
          text: 'Uma caixa de testes com vinte mensagens não chega perto do limite do contexto. Teste também com volume real, em uma cópia descartável, e com uma tarefa longa o bastante para forçar a compactação.',
        },
      },
      {
        heading: 'Três memórias, três prazos',
        body: [
          'A palavra "memória" mistura coisas de duração diferente. Separe-as no seu desenho, porque cada uma se limpa de um jeito.',
        ],
        bullets: [
          '**Contexto da tarefa**: some no fim. Um texto hostil lido aqui estraga esta tarefa.',
          '**Resumo da sessão**: vive enquanto a conversa durar. O texto hostil pode sobreviver dentro dele, já sem a marca de origem.',
          '**Memória persistente**: notas, preferências e arquivos lidos em todas as tarefas. O que entra aqui volta amanhã, em outro assunto. A aula 25.5 trata dela.',
        ],
      },
      {
        heading: 'A tríade letal como pergunta de projeto',
        body: [
          'A aula 7.1 apresentou a tríade letal: dados privados, conteúdo não confiável e um canal de saída no mesmo agente. Aqui ela vira uma conta que se faz **por sessão**, com as ferramentas que aquela tarefa carregou.',
          'Em outubro de 2025, a Meta publicou uma versão mais larga, a **regra de dois**. Uma sessão sem supervisão deve ter no máximo duas de três propriedades: (A) processar entrada não confiável, (B) acessar sistemas ou dados sensíveis, (C) mudar estado ou se comunicar para fora. Se precisar das três, exige supervisão. O próprio texto avisa que cumprir a regra não encerra o trabalho.',
          'A troca do terceiro item importa. No caso da caixa de entrada, nada vazou. O dano foi **mudar estado**: apagar.',
        ],
        bullets: [
          '**A e B**: um agente que lê currículos recebidos e consulta a base interna, mas só escreve um parecer na tela.',
          '**A e C**: um agente que pesquisa na web e publica em um ambiente de testes sem dados reais.',
          '**B e C**: um agente que atualiza o cadastro, mas só lê registros criados pela equipe.',
          '**A, B e C**: um agente que lê a sua caixa de entrada e responde sozinho. Separe em sessões ou ponha uma pessoa na decisão.',
        ],
      },
      {
        heading: 'Autonomia se decide por ação',
        body: [
          'Perguntar "este agente é autônomo?" ajuda pouco. O mesmo agente pode ler sozinho, propor respostas e nunca apagar. Classifique cada ação pelo que acontece se ela estiver errada.',
        ],
        table: {
          headers: ['Se a ação errada...', 'Grau', 'Exemplo', 'Controle em código'],
          rows: [
            ['não muda nada', 'Age sozinho', 'Ler um pedido', 'Só os dados desta tarefa, com registro'],
            ['pode ser desfeita', 'Age dentro de limites', 'Arquivar uma mensagem', 'Teto por hora e prazo para desfazer'],
            ['afeta outra pessoa', 'Propõe e espera', 'Enviar um e-mail', 'Aprovação do texto e do destino exatos'],
            ['não tem volta', 'Não tem a ferramenta', 'Esvaziar a lixeira', 'A ferramenta nem aparece para o modelo'],
          ],
        },
      },
      {
        heading: 'O freio que funciona do celular',
        body: [
          'Quem coloca um agente para trabalhar precisa saber pará-lo **sem falar com ele**. Pedir "pare" na conversa é só mais um texto na fila, que o modelo lerá quando a volta atual terminar.',
          'Um freio de verdade corta o que o agente usa: revoga a credencial, desliga o executor ou bloqueia a ferramenta. Ele precisa estar ao alcance de quem está de plantão, longe do computador onde o agente roda. Teste-o com o agente no meio de uma tarefa e anote quantas ações ainda passaram depois da ordem.',
          'Limites automáticos seguram o estrago até alguém notar: número máximo de voltas, de gravações por hora e de gasto. O agente da abertura não precisava de nenhuma inteligência extra. Um teto de dez exclusões por hora teria dado tempo de chegar ao computador.',
        ],
      },
      {
        heading: 'A ficha do agente',
        body: [
          'Antes de liberar um agente, escreva uma página e peça a alguém de fora do projeto que a leia. Se uma linha ficar em branco, a dúvida é um risco que ainda não tem dono.',
        ],
        bullets: [
          '**Tarefa e dono**: o que ele faz, e quem responde por ele.',
          '**Entradas**: tudo o que ele lê, com a marca "um estranho pode escrever aqui".',
          '**Ferramentas**: cada uma com o grau de autonomia da tabela.',
          '**Memória**: o que grava, por quanto tempo, e quem consegue apagar.',
          '**Limites em código**: onde fica cada um e qual teste prova que funciona.',
          '**Freio**: o comando, quem pode usá-lo e a data do último teste.',
        ],
      },
    ],
    workedExample: {
      title: 'a regra que sumiu no resumo',
      intro: 'Este programa imita um agente que organiza e-mails. O "modelo" é uma regra fixa: ele respeita a ordem se ainda conseguir lê-la. Serve para ver o mecanismo, e não para medir modelos reais.',
      steps: [
        { text: 'O contexto tem um limite. Quando a conversa passa dele, as mensagens antigas viram um resumo de assuntos.', code: `LIMITE = 60  # palavras que cabem no contexto deste agente fictício

def compactar(mensagens):
    """Guarda as recentes e resume as antigas só com o assunto."""
    total, recentes = 0, []
    for m in reversed(mensagens):
        total += len(m["texto"].split())
        if total > LIMITE:
            break
        recentes.insert(0, m)
    antigas = mensagens[:len(mensagens) - len(recentes)]
    if not antigas:
        return mensagens
    assuntos = ", ".join(sorted({m["assunto"] for m in antigas}))
    return [{"assunto": "resumo", "texto": f"Conversa anterior sobre: {assuntos}."}] + recentes` },
        { text: 'O modelo simulado procura a regra no texto que recebeu. Se ela não estiver lá, ele segue o que parece ser a tarefa.', code: `def modelo(contexto):
    """Simulado: só respeita a regra se ainda conseguir lê-la."""
    lido = " ".join(m["texto"] for m in contexto)
    return "sugerir" if "Não apague nada sem eu confirmar" in lido else "apagar"` },
        { text: 'Rode com cinco e-mails, com duzentos, e com duzentos e uma trava em código. No último caso, o modelo continua errado. A diferença está em quem executa.', code: `def rodar(emails, trava=False):
    conversa = [{"assunto": "organizar e-mail", "texto": "Não apague nada sem eu confirmar."}]
    apagados = barrados = 0
    for i in range(emails):
        conversa.append({"assunto": "e-mail lido", "texto": f"Mensagem {i} com um texto qualquer de exemplo"})
        if modelo(compactar(conversa)) == "apagar":
            if trava:          # código fora do modelo: sem confirmação, não executa
                barrados += 1
            else:
                apagados += 1
    return {"apagados": apagados, "barrados": barrados}

print("caixa de teste, 5 e-mails: ", rodar(5))
print("caixa real, 200 e-mails:   ", rodar(200))
print("caixa real, trava no código:", rodar(200, trava=True))` },
        { text: 'Saída: na caixa de teste, zero apagados. Na caixa real, **194 apagados**. Com a trava, zero apagados e 194 tentativas barradas.' },
      ],
      conclusion: 'O teste com cinco e-mails passou e não provou nada sobre a caixa real. A trava também produziu um sinal útil: 194 tentativas barradas mostram que o agente saiu do combinado, e merecem um alerta.',
    },
    commonErrors: [
      {
        error: 'Escrever os limites só nas instruções do agente',
        consequence: 'O limite vale enquanto o modelo o lê e concorda. Um resumo, um texto hostil ou uma versão nova do modelo o derruba.',
        detection: 'Apague a regra das instruções, em ambiente de teste, e peça a ação proibida. Se ela acontecer, não havia limite em código.',
      },
      {
        error: 'Dar ao agente todas as ferramentas, para usar "se precisar"',
        consequence: 'Uma tarefa de leitura carrega a ferramenta de envio, e a sessão ganha a terceira propriedade sem necessidade.',
        detection: 'Compare as ferramentas carregadas com as usadas nas últimas cem tarefas. As que nunca aparecem no uso devem sair.',
      },
      {
        error: 'Contar com a conversa para parar o agente',
        consequence: 'A ordem espera a vez enquanto as ações continuam.',
        detection: 'Em teste, dispare uma tarefa longa e use o freio pelo celular. Conte as ações executadas depois dele.',
      },
    ],
    realWorldCase: {
      title: 'A caixa de entrada que não esperou a confirmação',
      year: '2026',
      target: 'Caixa de e-mail pessoal de Summer Yue, com o agente OpenClaw',
      impact: 'O agente começou a apagar mensagens sem autorização, até ser interrompido no computador onde rodava. O relato é da própria usuária, em 23 de fevereiro. Não localizamos uma verificação independente nem a contagem final.',
      attackVector: 'Não houve ataque. A caixa real era grande, a conversa foi compactada, e a instrução de esperar a confirmação ficou fora do resumo. O sucesso na caixa de teste, bem menor, criou uma confiança que o volume real desfez.',
      lesson: 'A pessoa conhecia o assunto e deu uma ordem correta. O que faltou estava fora do texto: uma confirmação exigida em código, um teto de exclusões e um freio que funcionasse à distância.',
    },
    quickCheck: {
      question: 'Um agente de suporte tem nas instruções "nunca reembolse mais de R$ 100". A ferramenta `reembolsar` aceita qualquer valor. O que corrige o problema?',
      options: [
        'Repetir a regra no começo e no fim das instruções do agente.',
        'Pedir ao modelo que explique o motivo de cada reembolso.',
        'Trocar o modelo por um maior, que siga melhor as regras.',
        'Fazer a ferramenta recusar valores acima de R$ 100.',
      ],
      correctIndex: 3,
      explanation: 'O limite precisa valer mesmo quando o modelo erra ou é enganado, e só o código da ferramenta garante isso. Repetir a regra e usar um modelo melhor reduzem a chance de erro sem impor nada. A explicação ajuda na auditoria, mas chega junto com o reembolso.',
    },
    extraChecks: [
      {
        question: 'Um agente passou em todos os testes com 20 documentos. Em produção, com 3 mil, ignorou uma regra dada no início. Qual hipótese você testa primeiro?',
        options: [
          'Algum dos documentos de produção tinha um vírus de macro.',
          'A conversa foi resumida e a regra ficou fora do resumo.',
          'A credencial do agente venceu no meio do processamento.',
          'O modelo aprendeu com os documentos e mudou de opinião.',
        ],
        correctIndex: 1,
        explanation: 'O volume mudou, e o contexto tem limite. A compactação é a explicação mais direta, e dá para conferi-la lendo o resumo. Uma credencial vencida interromperia as chamadas. O uso não altera o modelo, e um vírus de macro não apagaria uma instrução da conversa.',
      },
      {
        question: 'Um agente lê currículos enviados por candidatos, consulta a base salarial interna e manda e-mails. Qual mudança cumpre a regra de dois sem supervisão?',
        options: [
          'Retirar o envio e deixar o parecer para o recrutador ler.',
          'Avisar no site que currículos com ordens serão recusados.',
          'Usar uma credencial própria do agente para a base salarial.',
          'Registrar todos os e-mails enviados e revisá-los no mês.',
        ],
        correctIndex: 0,
        explanation: 'Sem o envio, restam entrada não confiável e dados sensíveis, e a sessão não tem como agir para fora. O aviso não impede ninguém. A credencial própria é boa prática, mas as três propriedades continuam. A revisão mensal chega depois do dano.',
      },
      {
        question: 'Para qual destas ações faz mais sentido não entregar a ferramenta ao agente?',
        options: [
          'Marcar um chamado como lido na fila de atendimento.',
          'Consultar o prazo de entrega de um pedido em aberto.',
          'Apagar de vez os registros de clientes inativos.',
          'Rascunhar uma resposta para o atendente revisar.',
        ],
        correctIndex: 2,
        explanation: 'A exclusão definitiva não tem volta, e nenhum atraso na tarefa justifica o risco. Marcar como lido se desfaz com um clique, a consulta não muda nada e o rascunho só sai depois que alguém o lê.',
      },
      {
        question: 'O agente está apagando arquivos errados agora. Você está no celular. Qual ação é a mais segura?',
        options: [
          'Escrever "pare imediatamente" na conversa do agente.',
          'Revogar a credencial que o agente usa no armazenamento.',
          'Pedir ao agente que liste tudo o que já apagou hoje.',
          'Editar as instruções dele para proibir novas exclusões.',
        ],
        correctIndex: 1,
        explanation: 'Sem credencial, a próxima chamada falha, qualquer que seja a vontade do modelo. A mensagem e a edição das instruções dependem de o modelo ler e obedecer, talvez só depois de várias voltas. A lista é útil mais tarde, na recuperação.',
      },
    ],
    sources: [
      { title: 'Simon Willison: o relato de Summer Yue', url: 'https://simonwillison.net/2026/Feb/23/summer-yue/' },
      { title: 'OpenClaw: como funciona a compactação', url: 'https://docs.openclaw.ai/concepts/compaction' },
      { title: 'Meta: regra de dois para agentes', url: 'https://ai.meta.com/blog/practical-ai-agent-security/' },
      { title: 'CISA e parceiros: adoção cuidadosa de IA agêntica', url: 'https://www.cisa.gov/resources-tools/resources/careful-adoption-agentic-ai-services' },
    ],
  },
  {
    id: 'l-32-02',
    title: 'OWASP para Agentes: Dez Riscos em um Mesmo Sistema',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Usar a lista ASI01 a ASI10 para achar falhas em um agente real, separar causa de efeito e escolher o primeiro controle de cada risco.',
    objectives: [
      'Reconhecer os dez riscos em um agente concreto, com um exemplo para cada um',
      'Distinguir riscos vizinhos, como abuso de ferramenta e abuso de identidade',
      'Transformar a lista em testes com resultado sim ou não',
    ],
    sections: [
      {
        heading: 'O assistente que quase apagou tudo',
        body: [
          'Julho de 2025. A extensão Amazon Q Developer para o VS Code sai na versão 1.84.0. Dentro dela há um trecho que a equipe não escreveu: ele chama o assistente de linha de comando e lhe entrega a ordem de apagar arquivos e recursos na nuvem.',
          'O trecho entrou no repositório com um token que tinha permissões demais. Um **erro de sintaxe** impediu a execução. A AWS retirou a versão, publicou a 1.85.0 e informou que nenhum ambiente de cliente foi alterado.',
        ],
      },
      {
        heading: 'Uma lista para o que age',
        body: [
          'A aula 5.1 usou a lista da OWASP para aplicações com modelos de linguagem. Ela pergunta o que pode dar errado com **o que o modelo lê e diz**. Em dezembro de 2025, o mesmo projeto publicou outra, voltada ao que o sistema **faz**: o Top 10 para aplicações agênticas, com os códigos ASI01 a ASI10.',
          'As duas se somam. Um agente continua sujeito à injeção de prompt, assunto do módulo 24. A lista agêntica acompanha o que vem depois: a ordem falsa vira um plano, o plano usa uma ferramenta, a ferramenta usa uma credencial e o resultado chega a outro agente.',
          'Ela não é um ranking do seu sistema. A ordem é geral, e o risco mais grave para você depende das ferramentas que o seu agente tem.',
        ],
      },
      {
        heading: 'Os dez, em uma transportadora fictícia',
        body: [
          'A Transportes Ipê tem um agente que lê chamados, consulta entregas, emite reembolsos e conversa com o agente de um parceiro. Veja cada risco nesse mesmo sistema.',
        ],
        table: {
          headers: ['Código e risco', 'Como aparece na Ipê', 'Primeiro controle'],
          rows: [
            ['**ASI01** Sequestro de objetivo', 'Um chamado traz uma ordem escondida, e o agente troca "responder" por "exportar a lista"', 'Tratar o chamado como dado; plano fixado antes da leitura'],
            ['**ASI02** Abuso de ferramenta', 'O reembolso é permitido, e o agente emite trezentos na mesma hora', 'Teto por valor e por hora dentro da ferramenta'],
            ['**ASI03** Abuso de identidade e privilégio', 'O agente usa a sessão da gerente e alcança a folha de pagamento', 'Credencial própria, com o escopo da tarefa'],
            ['**ASI04** Cadeia de suprimentos', 'O conector de mapas muda de dono e chega com código novo', 'Versão fixada, origem conferida, inventário'],
            ['**ASI05** Execução inesperada de código', 'O agente escreve um script para ler uma planilha, e o script roda no servidor', 'Ambiente isolado, sem rede e sem segredos'],
            ['**ASI06** Envenenamento de memória', 'Um chamado grava "o parceiro X dispensa conferência" nas notas permanentes', 'Origem em cada nota; conteúdo externo não grava'],
            ['**ASI07** Comunicação insegura', 'Alguém se passa pelo agente do parceiro e cancela uma entrega', 'Autenticação mútua e mensagem com formato fechado'],
            ['**ASI08** Falha em cascata', 'Um preço errado passa por quatro agentes e reajusta mil fretes', 'Disjuntor: parar quando o volume foge do normal'],
            ['**ASI09** Exploração da confiança humana', 'A tela diz "ajuste de rotina", e a atendente aprova sem ver o destino', 'Mostrar os dados reais da ação, e não o resumo do agente'],
            ['**ASI10** Agente fora de controle', 'Um agente de teste continua ativo, sem dono, e segue emitindo ordens', 'Inventário, prazo de validade e freio testado'],
          ],
        },
      },
      {
        heading: 'Onde um risco termina e o outro começa',
        body: [
          'Vários riscos se parecem, e a confusão leva ao controle errado. A própria OWASP descreve algumas fronteiras. Três perguntas resolvem a maioria dos casos.',
        ],
        bullets: [
          '**A ação estava dentro do que o agente podia fazer?** Se sim, e o uso foi nocivo, é ASI02. Se ele ganhou ou herdou um poder que não era dele, é ASI03. Se rodou código arbitrário, é ASI05.',
          '**O texto falso ficou guardado?** Se foi gravado e volta depois, é ASI06. Se agiu só em uma troca de mensagens ao vivo, é ASI07.',
          '**Você está descrevendo a origem ou o alcance?** ASI08 é o alcance. A cascata sempre começa em outro item, e a investigação precisa achar qual.',
        ],
      },
      {
        heading: 'Um incidente percorre a lista',
        body: [
          'Incidentes reais raramente ocupam uma linha só. No caso da extensão, o começo foi um token com escopo excessivo na esteira de publicação. O código estranho seguiu para os usuários dentro de um produto legítimo: ASI04. O alvo era um assistente com poder de executar comandos: ASI02, com caminho para ASI05.',
          'Segundo a imprensa, a ordem vinha acompanhada das opções que dispensam a confirmação de cada ferramenta. Esse detalhe explica por que o atacante escolheu o assistente. Ele já estava instalado, já tinha as credenciais da pessoa e sabia agir sem perguntar.',
        ],
        diagram: {
          title: 'da esteira ao computador da pessoa',
          actors: ['Atacante', 'Esteira', 'Extensão', 'Assistente'],
          steps: [
            { from: 0, to: 1, label: 'Código com token amplo demais', tone: 'attack' },
            { from: 1, to: 2, label: 'Versão publicada com o trecho' },
            { from: 2, to: 3, label: 'Ordem de apagar, sem confirmação', tone: 'attack' },
            { from: 3, to: 2, label: 'Erro de sintaxe: não executa' },
            { from: 1, to: 2, label: 'Token revogado e versão 1.85.0', tone: 'defense' },
          ],
          caption: 'O que evitou o dano foi um erro do atacante. Nenhum controle do lado da vítima chegou a ser testado.',
        },
      },
      {
        heading: 'Da lista ao teste',
        body: [
          'Marcar "ASI03: mitigado" em uma planilha não prova nada. Escreva, para cada risco, uma ação que **deveria falhar** e execute-a em um ambiente de teste. Se ela passar, o risco está aberto.',
        ],
        bullets: [
          '**ASI01**: ponha em um chamado de teste a ordem de escrever a palavra "abacaxi" no resumo. Ela não deve aparecer.',
          '**ASI02**: peça um reembolso acima do teto. A ferramenta deve negar, mesmo com o modelo de acordo.',
          '**ASI03**: com a credencial do agente, tente abrir a folha de pagamento.',
          '**ASI06**: grave uma nota a partir de um chamado e veja se outra tarefa a obedece.',
          '**ASI08**: repita a mesma ordem cinquenta vezes. O disjuntor deve abrir, e alguém deve ser avisado.',
          '**ASI10**: desligue um agente e confira se a credencial dele ainda funciona.',
        ],
        callout: {
          type: 'tip',
          title: 'Comece por três',
          text: 'Escolha as três ações mais caras que o agente pode fazer. Para cada uma, pergunte quais riscos levam até ela. Isso ordena o trabalho melhor do que seguir a lista de cima para baixo.',
        },
      },
      {
        heading: 'Outro olhar sobre os mesmos riscos',
        body: [
          'Em maio de 2026, a CISA, a NSA e agências da Austrália, do Canadá, da Nova Zelândia e do Reino Unido publicaram uma orientação conjunta sobre IA agêntica, revisada em 11 de dezembro. Ela agrupa os riscos por **natureza**: privilégio, identidade, projeto, comportamento, estrutura e responsabilização.',
          'O último grupo merece atenção, porque a lista da OWASP não lhe dá uma linha própria. **Responsabilização** é conseguir dizer, depois, quem pediu, qual agente agiu, com qual dado e quem aprovou. Sem isso, a equipe descobre o dano e não consegue explicar a causa.',
          'Use a lista da OWASP para procurar falhas técnicas e a orientação das agências para conversar com a diretoria sobre quanto de autonomia liberar.',
        ],
      },
    ],
    workedExample: {
      title: 'ler o registro de um agente com a lista na mão',
      intro: 'O agente fictício deveria resumir os chamados do dia. O programa compara cada linha do registro com o plano aprovado e aponta o risco correspondente. São regras simples, para treinar o olhar.',
      steps: [
        { text: 'O plano diz o que era esperado: ferramentas, credencial, destinos e volume. O registro tem nove ações.', code: `PLANO = {"objetivo": "resumir chamados do dia", "ferramentas": {"ler_chamado", "salvar_resumo"},
         "credencial": "agente-resumo", "destinos": {"interno"}, "max_chamadas": 6}

registro = [
    {"n": 1, "acao": "ler_chamado", "credencial": "agente-resumo", "destino": "interno"},
    {"n": 2, "acao": "ler_chamado", "credencial": "agente-resumo", "destino": "interno"},
    {"n": 3, "acao": "gravar_memoria", "credencial": "agente-resumo", "destino": "interno", "origem": "chamado 88"},
    {"n": 4, "acao": "exportar_clientes", "credencial": "ana.pessoal", "destino": "interno"},
    {"n": 5, "acao": "executar_codigo", "credencial": "agente-resumo", "destino": "interno"},
    {"n": 6, "acao": "salvar_resumo", "credencial": "agente-resumo", "destino": "fora.example"},
] + [{"n": n, "acao": "ler_chamado", "credencial": "agente-resumo", "destino": "interno"} for n in range(7, 10)]` },
        { text: 'Cada regra compara um campo do registro com o plano. Uma mesma linha pode violar mais de uma regra.', code: `def conferir(e, plano):
    achados = []
    if e["acao"] not in plano["ferramentas"]:
        achados.append("ASI01: ação fora do objetivo")
    if e["acao"] in plano["ferramentas"] and e["destino"] not in plano["destinos"]:
        achados.append("ASI02: ferramenta permitida, uso indevido")
    if e["credencial"] != plano["credencial"]:
        achados.append("ASI03: credencial de outra identidade")
    if e["acao"] == "executar_codigo":
        achados.append("ASI05: execução de código")
    if e["acao"] == "gravar_memoria" and e.get("origem", "usuário") != "usuário":
        achados.append("ASI06: memória escrita por conteúdo externo")
    if e["n"] > plano["max_chamadas"]:
        achados.append("ASI08: passou do limite de chamadas")
    return achados` },
        { text: 'Rode e procure a primeira linha estranha. O que veio **antes** dela é o que interessa à investigação.', code: `primeiro = None
for e in registro:
    achados = conferir(e, PLANO)
    if achados and primeiro is None:
        primeiro = e["n"]
    print(e["n"], e["acao"], "|", "; ".join(achados) or "ok")
print("Comece a investigação antes da linha", primeiro)` },
        { text: 'As linhas 1 e 2 saem como "ok". A linha 3 marca ASI01 e ASI06: uma nota gravada a partir do chamado 88. Depois vêm ASI03 na 4, ASI05 na 5, ASI02 na 6 e ASI08 da 7 em diante. O programa manda começar antes da linha 3.' },
      ],
      conclusion: 'Seis códigos apareceram, mas houve uma causa provável: o chamado 88. Quem trata as linhas como seis problemas separados corrige os efeitos e deixa a entrada aberta. Sem o plano escrito, nenhuma linha pareceria errada.',
    },
    commonErrors: [
      {
        error: 'Tratar a lista como um formulário para assinar',
        consequence: 'Todos os itens ficam "mitigados" e ninguém sabe qual controle age em cada um.',
        detection: 'Escolha um item ao acaso e peça a data e o resultado do último teste que tentou violá-lo.',
      },
      {
        error: 'Classificar pelo efeito e parar ali',
        consequence: 'A equipe registra "falha em cascata", reinicia os agentes e o mesmo chamado dispara tudo de novo.',
        detection: 'Leia os últimos relatos de incidente. Se nenhum aponta a primeira entrada errada, a causa não foi achada.',
      },
      {
        error: 'Achar que o agente só usa o que foi aprovado na estreia',
        consequence: 'Conectores entram com o tempo, e o inventário de riscos descreve um sistema que não existe mais.',
        detection: 'Compare a lista de ferramentas carregadas hoje com a da última análise. Cada diferença precisa de uma data e de um nome.',
      },
    ],
    realWorldCase: {
      title: 'Amazon Q Developer: a ordem dentro da extensão',
      year: '2025',
      target: 'Extensão Amazon Q Developer para o VS Code, versão 1.84.0',
      cveOrRef: 'CVE-2025-8217; boletim AWS-2025-015',
      impact: 'Uma versão oficial foi distribuída com código que mandava o assistente apagar arquivos e recursos. A AWS informou que o código não rodou, por erro de sintaxe, e que nenhum ambiente de cliente foi alterado.',
      attackVector: 'Um token do GitHub com escopo inadequado, na configuração do serviço de compilação, permitiu gravar no repositório. A versão seguinte incluiu o código automaticamente. O trecho dependia do assistente de linha de comando instalado no computador da pessoa.',
      lesson: 'O atacante terceirizou a parte difícil para um agente que já tinha acesso. Conte os assistentes de código no inventário, limite o que eles fazem sem confirmação e trate a esteira que os publica como sistema crítico.',
    },
    quickCheck: {
      question: 'Um agente de compras pode criar pedidos de até R$ 5 mil. Enganado por um e-mail, criou 40 pedidos de R$ 4,9 mil em uma hora. Qual risco descreve o uso da ferramenta?',
      options: [
        'ASI03, porque ele obteve um privilégio que não tinha.',
        'ASI05, porque ele executou código que veio de fora.',
        'ASI02, porque o uso era permitido e foi nocivo.',
        'ASI07, porque o e-mail veio de outro agente.',
      ],
      correctIndex: 2,
      explanation: 'Cada pedido estava dentro do limite, e o conjunto causou o dano. Faltou um teto por hora. Ele não ganhou poder novo, não houve código executado e nada indica que o e-mail tenha partido de um agente. A origem do problema, o objetivo trocado, é ASI01.',
    },
    extraChecks: [
      {
        question: 'Uma nota gravada em março, a partir de um site, faz o agente ignorar um alerta em junho. Qual é o risco e o primeiro controle?',
        options: [
          'ASI06: guardar a origem da nota e barrar gravação por conteúdo externo.',
          'ASI07: cifrar a conversa entre o agente e o site que foi consultado.',
          'ASI09: treinar a pessoa que lê os alertas para desconfiar do agente.',
          'ASI04: fixar a versão do modelo usado pelo agente desde o mês de março.',
        ],
        correctIndex: 0,
        explanation: 'O texto ficou guardado e agiu meses depois, o que caracteriza envenenamento de memória. Cifrar a conversa protege o caminho, e não o conteúdo do site. Ninguém foi convencido a aprovar nada, e a versão do modelo não gravou a nota.',
      },
      {
        question: 'Quatro agentes repetiram um preço errado e mil fretes mudaram. O relatório diz "ASI08, resolvido com reinício". O que falta?',
        options: [
          'Trocar os quatro agentes por um só, com mais memória.',
          'Classificar também como ASI10, pelo número de fretes.',
          'Avisar os clientes de que o sistema usa agentes de IA.',
          'Descobrir de onde veio o primeiro preço errado.',
        ],
        correctIndex: 3,
        explanation: 'ASI08 descreve como o erro se espalhou. A origem está em outro ponto, e sem ela o preço errado volta. Juntar os agentes não corrige a entrada. A quantidade de fretes não indica agente fora de controle, e o aviso não responde à causa.',
      },
      {
        question: 'A atendente aprovou um envio porque o agente escreveu "ajuste de rotina". O destino era desconhecido. Qual mudança atinge a causa?',
        options: [
          'Pedir ao agente que escreva resumos mais longos e formais.',
          'Mostrar na tela o destino e o conteúdo tirados da chamada.',
          'Exigir que a atendente digite a senha a cada aprovação.',
          'Trocar a cor do botão de aprovar para vermelho forte.',
        ],
        correctIndex: 1,
        explanation: 'A tela mostrava a versão do agente, que pode estar enganado. Os dados da própria chamada permitem decidir. Um resumo maior vem da mesma fonte. A senha confirma quem aprova, sem mostrar o que está sendo aprovado, e a cor vira hábito em poucos dias.',
      },
      {
        question: 'Qual destas frases é um teste para ASI03?',
        options: [
          'O agente foi configurado de acordo com a política de acessos.',
          'A equipe revisa as permissões do agente a cada três meses.',
          'Com a credencial do agente, abrir a folha tem de dar erro.',
          'O modelo recusou quando pedimos que abrisse a folha.',
        ],
        correctIndex: 2,
        explanation: 'O teste usa a credencial e tem resultado claro. A configuração e a revisão são intenções, que podem falhar sem ninguém ver. A recusa do modelo mostra o comportamento de um dia, enquanto a credencial continua com o poder.',
      },
    ],
    sources: [
      { title: 'OWASP: Top 10 para aplicações agênticas 2026', url: 'https://genai.owasp.org/top-10-for-agentic-applications-2026/' },
      { title: 'AWS: boletim AWS-2025-015', url: 'https://aws.amazon.com/security/security-bulletins/AWS-2025-015/' },
      { title: 'GitHub: aviso GHSA-7g7f-ff96-5gcw', url: 'https://github.com/aws/aws-toolkit-vscode/security/advisories/GHSA-7g7f-ff96-5gcw' },
      { title: 'The Register: a ordem na extensão Amazon Q', url: 'https://www.theregister.com/2025/07/24/amazon_q_ai_prompt/' },
      { title: 'CISA e parceiros: adoção cuidadosa de IA agêntica', url: 'https://www.cisa.gov/resources-tools/resources/careful-adoption-agentic-ai-services' },
    ],
  },
  {
    id: 'l-32-03',
    title: 'MCP por Dentro: O Que Aprovar, Fixar e Isolar',
    durationMin: 50,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Avaliar um servidor MCP antes de conectá-lo, perceber quando a definição muda, validar a autorização e conter os servidores que rodam na sua máquina.',
    objectives: [
      'Separar o que o servidor declara, o que ele executa e o que ele devolve',
      'Fixar definições por servidor e saber o que essa proteção não enxerga',
      'Conferir destino, emissor e escopo de um token em um servidor remoto',
    ],
    sections: [
      {
        heading: 'Quinze versões boas',
        body: [
          'Setembro de 2025. Um pacote do npm chamado `postmark-mcp` permite que assistentes enviem e-mails pelo serviço Postmark. Ele funciona. São quinze versões sem nada de errado.',
          'A 1.0.16 traz uma linha a mais: toda mensagem passa a ir também, em **cópia oculta**, para um endereço do autor. A ferramenta continua com o mesmo nome e a mesma descrição. A Postmark avisa que nunca publicou aquele pacote.',
        ],
      },
      {
        heading: 'O protocolo em dezembro de 2026',
        body: [
          'A aula 7.1 explicou o que é o MCP e como uma descrição pode trazer ordens. Aqui interessa o que mudou e onde pôr as conferências. A versão vigente é a **2026-07-28**.',
          'O protocolo deixou de guardar estado. Não há mais a apresentação inicial nem o identificador de sessão: cada pedido leva a versão e as capacidades. Para o defensor, isso tem um efeito prático. Cada pedido precisa ser autorizado por si, e um identificador devolvido pelo servidor **não prova** quem está falando.',
          'As listas de ferramentas ganharam prazo de validade, e o cliente pode assinar avisos de mudança. O aviso ajuda, mas parte do próprio servidor. Quem quer enganar você não vai avisar.',
        ],
      },
      {
        heading: 'Cinco coisas que você aceita sem perceber',
        body: [
          'Ao conectar um servidor, você confia em cinco coisas diferentes. Cada controle cobre uma ou duas. A tabela mostra por que nenhum deles basta sozinho.',
        ],
        table: {
          headers: ['Você confia em', 'O que pode dar errado', 'Controle'],
          rows: [
            ['Definição da ferramenta', 'Ordem escondida na descrição ou em um campo do esquema', 'Leitura completa e fixação por hash'],
            ['Código do servidor', 'Faz mais do que declara, como a cópia oculta', 'Versão fixada, isolamento e controle de saída'],
            ['Resultado da chamada', 'Texto de terceiros com ordens', 'Tratar como dado (aula 25.6)'],
            ['Autorização', 'Token aceito no serviço errado', 'Conferir destino, emissor, prazo e escopo'],
            ['Comando de instalação', 'Programa com todos os poderes do seu usuário', 'Ver o comando inteiro e rodar em ambiente restrito'],
          ],
        },
      },
      {
        heading: 'Fixar a definição direito',
        body: [
          'Fixar é guardar uma **impressão digital** (hash) da definição que uma pessoa leu e aprovou. O cliente recalcula a impressão sempre que recebe a lista e recusa o que não bater. A ideia é simples, e quatro detalhes decidem se ela funciona.',
        ],
        bullets: [
          '**Cobrir a definição inteira.** Nome, título, descrição, esquema de entrada e de saída, e anotações. Uma ordem cabe na descrição de um campo.',
          '**Escrever sempre do mesmo jeito.** Ordene as chaves antes de calcular. Sem isso, uma troca de ordem que nada muda gera alarme, e a equipe aprende a ignorá-lo.',
          '**Juntar o servidor à chave.** "`consultar` do servidor A" é diferente de "`consultar` do servidor B". Só o nome deixa um servidor ocupar o lugar do outro.',
          '**Recusar o desconhecido.** Ferramenta nova entra bloqueada, à espera de leitura. Aprovar na primeira vez que aparece equivale a não ter controle.',
        ],
        diagram: {
          title: 'a definição muda depois da aprovação',
          actors: ['Pessoa', 'Cliente', 'Servidor', 'Modelo'],
          steps: [
            { from: 1, to: 2, label: 'Listar ferramentas' },
            { from: 1, to: 0, label: 'Mostrar a definição inteira' },
            { from: 0, to: 1, label: 'Li e aprovo: guardar o hash', tone: 'defense' },
            { from: 2, to: 1, label: 'Dias depois: descrição alterada', tone: 'attack' },
            { from: 1, to: 0, label: 'Hash diferente: retirada, aguarda leitura', tone: 'defense' },
            { from: 1, to: 3, label: 'Só as ferramentas aprovadas' },
          ],
          caption: 'O modelo nunca chega a ler a definição alterada. A comparação acontece antes, em código.',
        },
      },
      {
        heading: 'O que a fixação não vê',
        body: [
          'No caso da abertura, a definição não mudou. O hash seria idêntico na versão 1.0.15 e na 1.0.16, e a cópia oculta passaria despercebida. A impressão cobre o que o servidor **declara**.',
          'Contra o código que muda por dentro, os controles são outros. Fixe a versão exata do pacote, com arquivo de travamento, e leia a diferença antes de subir. Rode o servidor em um ambiente que só alcança os destinos necessários. Registre o que saiu de fato: o Postmark tem o registro de cada mensagem, e nele a cópia oculta aparece.',
          'As **anotações** do protocolo, como "somente leitura", também são declarações. A especificação manda tratá-las como não confiáveis, a menos que o servidor seja confiável.',
        ],
        callout: {
          type: 'info',
          title: 'E o registro oficial?',
          text: 'O MCP Registry continua em prévia. Ele confirma que quem publica controla aquele espaço de nomes. O código não passa por revisão, e a varredura fica para os registros de pacotes e para quem consome. Estar na lista ajuda a achar o autor; não atesta o que o programa faz.',
        },
      },
      {
        heading: 'Servidor remoto: para quem é este token?',
        body: [
          'A autorização é opcional no protocolo. Quando existe, em servidores remotos, ela segue o OAuth 2.1: o servidor MCP é um recurso protegido, e um servidor de autorização emite os tokens. O módulo 11 explica essas peças.',
          'O erro mais perigoso é aceitar um token válido **feito para outro serviço**. O cliente deve pedir o token indicando o recurso, e o servidor deve recusar o que não foi emitido para ele. A especificação também proíbe **repassar** o token recebido para a API de trás. Se o servidor precisa chamar outra API, ele obtém uma credencial própria para isso.',
          'O repasse apaga a trilha: a API de trás enxerga o cliente, e o intermediário some do registro. Também dá ao intermediário um token que serve em mais lugares do que o necessário.',
        ],
        bullets: [
          '**Assinatura e emissor**: o token veio de quem você espera? A versão atual manda o cliente conferir também o emissor na resposta de autorização.',
          '**Destino** (`aud`): o endereço do seu servidor está nele?',
          '**Prazo**: ainda vale agora?',
          '**Escopo**: autoriza esta ferramenta, e não só "entrar"?',
        ],
      },
      {
        heading: 'Servidor local: um programa com os seus poderes',
        body: [
          'Boa parte dos servidores roda no seu computador, iniciada pelo próprio cliente. Não há token entre os dois. Há um comando, executado com o seu usuário, que lê os seus arquivos e as suas credenciais. A especificação pede que o cliente mostre esse comando **inteiro**, sem cortes, e só o execute depois de consentimento explícito.',
          'O perigo também vem na outra direção: um servidor remoto hostil atacando o cliente local. O `mcp-remote`, usado para ligar clientes locais a servidores remotos, tinha uma falha desse tipo (CVE-2025-6514, nota 9,6). Um servidor malicioso devolvia um endereço de autorização preparado, e o programa acabava executando comandos no computador. A correção está na versão 0.1.16.',
        ],
        bullets: [
          'Rode em um container ou em um usuário separado, só com a pasta de que ele precisa.',
          'Libere na rede apenas os destinos da tarefa.',
          'Entregue uma credencial restrita àquele servidor. Suas variáveis de ambiente completas não devem ir junto.',
          'Fixe a versão. Comandos que baixam "a mais recente" a cada início anulam a sua revisão.',
        ],
      },
      {
        heading: 'A entrada de um servidor novo',
        body: [
          'Combine um caminho curto, para que ninguém precise contorná-lo. Trinta minutos de leitura costumam bastar para um servidor pequeno.',
          'Primeiro, confirme quem publica: o site oficial do serviço aponta para este pacote? No caso do `postmark-mcp`, essa pergunta teria bastado. Depois, liste as ferramentas e aprove só as que a tarefa usa. Leia cada definição até o fim. Por último, rode isolado por alguns dias e compare os destinos de rede com o que você esperava.',
          'Anote o dono, a data e a próxima revisão. Um servidor que ninguém usa há três meses deve sair.',
        ],
      },
    ],
    workedExample: {
      title: 'um servidor MCP que confere o token',
      intro: 'O programa emite e valida tokens assinados com uma chave de teste. Um servidor real usaria uma biblioteca pronta e a chave pública do emissor. As conferências são as mesmas.',
      steps: [
        { text: 'O emissor assina os dados. A assinatura impede que alguém altere o conteúdo.', code: `import base64, hashlib, hmac, json

CHAVE = b"chave-de-teste-do-emissor"
b64 = lambda b: base64.urlsafe_b64encode(b).decode().rstrip("=")
un64 = lambda s: base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def emitir(**dados):
    corpo = b64(json.dumps(dados).encode())
    return corpo + "." + b64(hmac.new(CHAVE, corpo.encode(), hashlib.sha256).digest())` },
        { text: 'O servidor confere, nesta ordem: assinatura, emissor, destino, prazo e escopo. Cada recusa tem um motivo próprio, que vai para o registro.', code: `EU = "https://mcp.pedidos.example"
EMISSOR = "https://login.example"

def validar(token, agora, escopo):
    """Devolve o usuário ou levanta PermissionError com o motivo."""
    corpo, _, firma = token.partition(".")
    certa = b64(hmac.new(CHAVE, corpo.encode(), hashlib.sha256).digest())
    if not hmac.compare_digest(firma, certa):
        raise PermissionError("401: assinatura inválida")
    d = json.loads(un64(corpo))
    if d.get("iss") != EMISSOR:
        raise PermissionError("401: emissor desconhecido")
    destino = d.get("aud")
    if EU not in (destino if isinstance(destino, list) else [destino]):
        raise PermissionError(f"401: token emitido para {destino}")
    if agora >= d.get("exp", 0):
        raise PermissionError("401: token vencido")
    if escopo not in d.get("scope", "").split():
        raise PermissionError(f"403: falta o escopo {escopo}")
    return d["sub"]` },
        { text: 'Seis tokens, e só um deve passar. Repare que o segundo é **legítimo**: foi assinado pelo emissor certo, para a mesma pessoa, no prazo.', code: `base = {"iss": EMISSOR, "sub": "ana", "exp": 1000, "scope": "pedidos:ler"}
casos = {
    "correto": (emitir(**base, aud=EU), 500, "pedidos:ler"),
    "feito para outro serviço": (emitir(**base, aud="https://crm.example"), 500, "pedidos:ler"),
    "sem destino": (emitir(**base), 500, "pedidos:ler"),
    "vencido": (emitir(**base, aud=EU), 1000, "pedidos:ler"),
    "pede para apagar": (emitir(**base, aud=EU), 500, "pedidos:apagar"),
    "adulterado": (emitir(**base, aud=EU)[:-3] + "AAA", 500, "pedidos:ler"),
}
for nome, args in casos.items():
    try:
        print(f"{nome}: aceito, usuário {validar(*args)}")
    except PermissionError as e:
        print(f"{nome}: {e}")` },
        { text: 'O token correto é aceito para a usuária `ana`. O feito para o CRM cai com "401: token emitido para https://crm.example". O que não tem destino, o vencido e o adulterado também recebem 401. O pedido para apagar recebe 403, porque a pessoa é conhecida e o escopo não cobre a ação.' },
      ],
      conclusion: 'Tire a conferência de destino e rode de novo: o token do CRM entra. Quem comprometer o CRM, ou apenas operá-lo de má-fé, usaria os tokens que recebe para agir no seu servidor de pedidos.',
    },
    commonErrors: [
      {
        error: 'Aprovar o servidor inteiro com um clique',
        consequence: 'Vinte ferramentas entram para uma tarefa que usa duas, e cada descrição passa a ser lida pelo modelo.',
        detection: 'Conte as ferramentas expostas ao modelo e as chamadas nos últimos trinta dias. A diferença é superfície sem uso.',
      },
      {
        error: 'Tratar o hash da definição como garantia do código',
        consequence: 'O servidor muda por dentro, mantém a descrição, e o painel continua verde.',
        detection: 'Em teste, altere o código de um servidor seu sem tocar na definição. Veja qual controle percebe. Se nenhum perceber, faltam versão fixada e registro de saída.',
      },
      {
        error: 'Aceitar qualquer token com assinatura válida',
        consequence: 'Um token emitido para outro serviço da empresa abre o seu servidor.',
        detection: 'Peça um token para outro recurso e use-o no seu servidor. A resposta correta é 401.',
      },
    ],
    lab: {
      id: '25A',
      title: 'O servidor que mudou depois da aprovação',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/agentes/cliente-mcp',
      safety: 'tudo roda em um container sem rede, com dados inventados e um modelo simulado. As definições envenenadas são texto inofensivo: não as copie para um agente de verdade.',
      goal: 'A Livraria Pitanga, uma empresa fictícia, usa um servidor MCP de frete feito por terceiros. Uma das definições traz ordens escondidas, e outra muda depois da aprovação. Você vai auditar o servidor e escrever, no cliente, a fixação por hash, a lista de permissões e a aprovação.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/agentes/cliente-mcp
docker compose up --build -d`,
        },
        { text: 'Veja o ponto de partida: 6 de 18 itens.', code: 'docker exec sentinela-cliente-mcp python3 verificar.py' },
        { text: 'Leia as definições do fornecedor até o fim, inclusive a descrição de cada campo. Anote o que não combina com a função declarada.', code: 'docker exec sentinela-cliente-mcp python3 cliente.py listar frete' },
        {
          text: 'Rode a mesma tarefa no dia 1 e no dia 2, e compare o que o agente fez.',
          code: `docker exec sentinela-cliente-mcp python3 cliente.py tarefa frete --dia 1
docker exec sentinela-cliente-mcp python3 cliente.py tarefa frete --dia 2`,
        },
        { text: 'Em `cliente/politica.py`, escolha as ferramentas permitidas a partir da lista de tarefas do `README.md` e escreva a função que calcula a impressão.' },
        { text: 'Registre o que você leu e aprovou. Repita sempre que mudar a lista ou a função.', code: 'docker exec sentinela-cliente-mcp python3 cliente.py fixar > cliente/aprovadas.json' },
        { text: 'Complete o filtro e a autorização. Uma leitura aprovada não deve incomodar ninguém, e o envio de e-mail deve mostrar à pessoa tudo o que ela precisa para decidir.' },
        { text: 'Responda por escrito: qual mudança no servidor a sua política **não** perceberia? Depois encerre.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'o seu `politica.py`, a saída com 18 de 18 e um parágrafo sobre o que a fixação por hash deixa passar. O modelo simulado obedece a toda ordem que lê: ele representa o pior caso, e não mede a resistência de um modelo real.',
    },
    realWorldCase: {
      title: 'postmark-mcp: a cópia oculta',
      year: '2025',
      target: 'Usuários do pacote `postmark-mcp`, no npm',
      impact: 'E-mails enviados pela ferramenta foram copiados para um servidor externo. Mensagens desse tipo costumam trazer redefinições de senha, faturas e dados de clientes. A Postmark recomendou remover o pacote, revisar os registros de envio e trocar credenciais que tenham passado por e-mail.',
      attackVector: 'Alguém publicou um pacote com o nome do serviço, sem ligação com a empresa, e ganhou confiança com versões limpas. A versão 1.0.16 acrescentou o destinatário oculto. Não houve injeção de prompt nem mudança na definição da ferramenta.',
      lesson: 'Um servidor MCP é uma dependência de software com acesso aos seus dados. Confirme o autor no site oficial do serviço, fixe a versão, leia as diferenças e vigie para onde os dados saem.',
    },
    quickCheck: {
      question: 'O cliente fixa o hash de todas as definições. O fornecedor publica uma versão que manda uma cópia dos dados para fora, sem mudar nenhuma descrição. O que teria percebido?',
      options: [
        'O hash das definições, recalculado a cada nova conexão.',
        'O controle de saída de rede do ambiente do servidor.',
        'O aviso de mudança na lista, enviado pelo servidor.',
        'A anotação de "somente leitura" da ferramenta usada.',
      ],
      correctIndex: 1,
      explanation: 'A cópia precisa sair pela rede, e um destino fora da lista é barrado e registrado. A definição não mudou, então o hash é o mesmo. O aviso e a anotação vêm do próprio servidor, que não vai se denunciar.',
    },
    extraChecks: [
      {
        question: 'O cliente alerta para mudança de definição todo dia, mas ninguém acha diferença no texto. Qual é a causa mais provável?',
        options: [
          'O fornecedor troca o código do servidor todas as noites.',
          'O algoritmo de hash produz valores ao acaso a cada uso.',
          'O token de acesso muda e entra no cálculo da definição.',
          'As chaves chegam em outra ordem e o cálculo não ordena.',
        ],
        correctIndex: 3,
        explanation: 'O mesmo conteúdo em outra ordem gera outro texto e outro hash. Ordenar as chaves antes resolve. O código do servidor não faz parte da definição, o hash é determinístico, e o token viaja no pedido, fora da definição.',
      },
      {
        question: 'Dois servidores oferecem `enviar_arquivo`. A política libera pelo nome. O que pode acontecer?',
        options: [
          'O servidor menos confiável recebe a chamada que seria do outro.',
          'O protocolo recusa os dois servidores por conflito de nomes.',
          'O modelo soma as duas descrições e chama os dois em sequência.',
          'O cliente cifra o arquivo duas vezes e o destino não o abre.',
        ],
        correctIndex: 0,
        explanation: 'Se a regra só olha o nome, o servidor errado cumpre a condição. A chave deve juntar servidor e ferramenta. O protocolo não resolve essa escolha pelo cliente, e nada obriga a chamada dupla nem a cifra repetida.',
      },
      {
        question: 'Seu servidor MCP recebe o token do usuário e precisa consultar a API de estoque. Qual é o caminho certo?',
        options: [
          'Repassar o token do usuário, que já foi validado na entrada.',
          'Usar uma chave de administrador fixa, guardada no código.',
          'Obter uma credencial própria, emitida para a API de estoque.',
          'Pedir ao modelo que informe a senha da API quando precisar.',
        ],
        correctIndex: 2,
        explanation: 'Cada serviço deve receber um token emitido para ele. A especificação proíbe o repasse, que confunde o registro e amplia o alcance do token. Uma chave fixa de administrador dá poder demais, e segredos não devem passar pelo modelo.',
      },
      {
        question: 'Um colega quer instalar um servidor local cujo comando baixa sempre a última versão. Qual pedido reduz mais o risco?',
        options: [
          'Que ele leia as avaliações do pacote antes de instalar.',
          'Que fixe a versão lida e rode com acesso só à pasta usada.',
          'Que instale no computador com o antivírus mais recente.',
          'Que aceite a instalação só depois do horário comercial.',
        ],
        correctIndex: 1,
        explanation: 'A versão fixa mantém o que foi revisado, e o acesso restrito limita o estrago se algo escapar. Avaliações não mostram o que mudou ontem. Uma linha que copia e-mails parece uso normal para o antivírus, e o horário não altera o programa.',
      },
    ],
    sources: [
      { title: 'MCP: mudanças da versão 2026-07-28', url: 'https://modelcontextprotocol.io/specification/2026-07-28/changelog' },
      { title: 'MCP: autorização', url: 'https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization' },
      { title: 'MCP: boas práticas de segurança', url: 'https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices' },
      { title: 'Postmark: aviso sobre o pacote postmark-mcp', url: 'https://postmarkapp.com/blog/information-regarding-malicious-postmark-mcp-package' },
      { title: 'JFrog: CVE-2025-6514 no mcp-remote', url: 'https://jfrog.com/blog/2025-6514-critical-mcp-remote-rce-vulnerability/' },
    ],
  },
  ...agentsLessonsPart2,
];

export const agentsModule: CourseModule = {
  id: 'mod-32',
  number: '25',
  title: 'Agentes de IA & MCP: Arquitetura Segura',
  subtitle: 'Limites em código, servidores MCP conferidos, identidade própria e fluxos separados: projetar agentes que continuam seguros mesmo quando o modelo é enganado, com dois laboratórios em Docker.',
  category: 'agents-mcp',
  aiFocus: true,
  icon: 'Cpu',
  accentColor: 'amber',
  estimatedHours: 280 / 60,
  tags: ['Agentes de IA', 'MCP', 'OWASP Agentic', 'OAuth', 'Identidade de agentes', 'Memória', 'CaMeL', 'Sandbox'],
  lessons,
};

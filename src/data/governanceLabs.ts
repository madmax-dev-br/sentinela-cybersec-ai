import { BrowserLab } from '../types/course';

export const csfProfileLab: BrowserLab = {
  id: 'lab-27a',
  label: '27A',
  title: 'Monte o plano de 12 meses da Transportadora Ipê',
  minutes: 60,
  goal: 'A Transportadora Ipê, uma empresa fictícia, tem 140 pessoas, um sistema de rotas na nuvem, um servidor antigo no galpão e R$ 200 mil para segurança neste ano. Você vai ler as provas, dar nota ao perfil atual pelo NIST CSF 2.0, escolher o alvo e montar o plano. Escala do curso: 0 não existe, 1 depende de alguém lembrar, 2 está escrito, 3 funciona e há registro recente, 4 é medido e corrigido. No final, você recebe o plano montado.',
  passCount: 9,
  document: 'Perfil e plano de 12 meses pelo NIST CSF 2.0: Transportadora Ipê (exemplo fictício)',
  items: [
    {
      title: 'Escopo do perfil',
      prompt: 'O diretor quer "avaliar a empresa toda" em três semanas, com duas pessoas. A receita depende do sistema de rotas. Que escopo você escreve?',
      options: [
        'Todos os sistemas, prédios, veículos e fornecedores da Transportadora Ipê, sem exceção, avaliados em conjunto.',
        'O sistema de rotas, as contas que o acessam, o servidor do galpão e os fornecedores que os sustentam. O restante fica para o próximo ciclo.',
        'Somente o site institucional, porque ele fica exposto na internet, é a parte mais visível para os clientes e pode ser avaliado rapidamente pela equipe.',
      ],
      correctIndex: 1,
      explanation: 'O escopo segue o que sustenta a receita e cabe no prazo, e diz o que ficou de fora. Tudo ao mesmo tempo não termina. O site é fácil de avaliar, mas a empresa roda sem ele.',
    },
    {
      title: 'Governar (GV): perfil atual',
      prompt: 'Provas: existe uma política de 2021, sem aprovação da direção. Ninguém sabe dizer quem aceita um risco. O gerente de TI decide sozinho.',
      options: [
        'Nota 1. Há um documento antigo, sem dono nem aprovação, e as decisões dependem de uma pessoa.',
        'Nota 3. Existe política escrita, e o gerente de TI toma decisões com rapidez quando necessário.',
        'Nota 0. Uma política sem aprovação equivale a nenhuma prática de governança na empresa.',
      ],
      correctIndex: 0,
      explanation: 'A decisão acontece, só que por costume e por uma pessoa. Nota 3 pediria funcionamento com registro recente. Nota 0 diria que nada existe, e as provas mostram algo frágil.',
    },
    {
      title: 'Identificar (ID): perfil atual',
      prompt: 'Provas: planilha de equipamentos atualizada há 14 meses. A equipe achou no diretório 23 contas que ninguém reconhece.',
      options: [
        'Nota 4. A planilha existe e a equipe conseguiu descobrir as contas desconhecidas com rapidez.',
        'Nota 2. O inventário está escrito, e basta acrescentar as 23 contas para que fique completo.',
        'Nota 1. O inventário depende de alguém lembrar de atualizar, e já não descreve a realidade.',
      ],
      correctIndex: 2,
      explanation: 'Um inventário de 14 meses, com 23 contas sem dono, não serve de base. Ter um arquivo ajuda pouco se ninguém o mantém. Acrescentar as contas sem descobrir de quem são esconde o problema.',
    },
    {
      title: 'Proteger (PR): perfil atual',
      prompt: 'Provas: MFA no e-mail para 128 de 140 pessoas. O acesso remoto ao servidor do galpão usa só senha. Há relatório do mês.',
      options: [
        'Nota 3 para toda a função, porque 91% das pessoas já usam MFA e existe relatório do mês.',
        'Nota 3 para o e-mail e nota 1 para o acesso remoto, registradas em linhas separadas.',
        'Nota 2 para tudo, que é a média entre a situação do e-mail e a do servidor do galpão.',
      ],
      correctIndex: 1,
      explanation: 'Separar mostra onde está a porta aberta. A nota única alta esconde o acesso remoto, e a média produz um número que não descreve nenhum dos dois.',
    },
    {
      title: 'Detectar (DE): perfil atual',
      prompt: 'Provas: o antivírus envia alertas para uma caixa de e-mail. A última leitura foi há 19 dias.',
      options: [
        'Nota 1. O alerta é gerado, mas só vira ação quando alguém lembra de abrir a caixa.',
        'Nota 3. A ferramenta funciona e deixa registro de cada alerta com data e horário.',
        'Nota 4. O prazo de 19 dias foi medido, então o processo já tem um indicador próprio.',
      ],
      correctIndex: 0,
      explanation: 'Detectar inclui alguém perceber a tempo. O registro da ferramenta prova que ela falou, e não que foi ouvida. Medir por acaso um atraso não cria um processo medido.',
    },
    {
      title: 'Recuperar (RC): perfil atual',
      prompt: 'Provas: cópias diárias no mesmo servidor do galpão. O fornecedor garante, por telefone, que "restaura em duas horas". Nenhum teste registrado.',
      options: [
        'Nota 3. As cópias são diárias e o fornecedor informou um tempo de recuperação adequado.',
        'Nota 2. A garantia do fornecedor por telefone vale como procedimento escrito.',
        'Nota 1. Há cópias, sem teste e no mesmo lugar do original. O tempo de duas horas não foi provado.',
      ],
      correctIndex: 2,
      explanation: 'Um ransomware que atinja o servidor leva junto as cópias. Uma promessa por telefone não é procedimento nem prova. A nota sobe quando houver uma restauração feita, cronometrada e registrada.',
    },
    {
      title: 'Perfil alvo',
      prompt: 'O diretor pergunta: "por que não colocar nota 4 em tudo?" O que entra no documento?',
      options: [
        'Alvo 4 em todas as funções, porque uma meta alta motiva a equipe e agrada aos clientes.',
        'Alvo 3 para acesso, cópias e detecção no escopo, e alvo 2 no restante. A direção aprova e revisa em 12 meses.',
        'Alvo igual à média do setor de transportes em cada função, para que a empresa não fique atrás dos concorrentes nas propostas comerciais.',
      ],
      correctIndex: 1,
      explanation: 'O alvo segue o que pode parar o negócio e a verba disponível. Nota 4 em tudo não cabe no ano. A média do setor não conhece os riscos desta empresa.',
    },
    {
      title: 'Primeira compra',
      prompt: 'Verba: R$ 200 mil. Opções: MFA no acesso remoto (R$ 30 mil), cópia isolada com teste (R$ 50 mil), monitoramento terceirizado (R$ 90 mil), painel de inteligência de ameaças (R$ 120 mil).',
      options: [
        'MFA no acesso remoto, cópia isolada com teste e monitoramento, por R$ 170 mil. Reserva de R$ 30 mil para imprevistos.',
        'Painel de inteligência de ameaças e cópia isolada, por R$ 170 mil, para conhecer primeiro os grupos que atacam.',
        'Painel de inteligência de ameaças e MFA, por R$ 150 mil, deixando as cópias para quando houver mais verba.',
      ],
      correctIndex: 0,
      explanation: 'As três ações fecham as lacunas que o perfil mostrou: entrada, recuperação e aviso. O painel gera informação que ninguém teria tempo de ler, em uma empresa que passa 19 dias sem abrir os alertas.',
    },
    {
      title: 'Ordem dos trimestres',
      prompt: 'O fornecedor de monitoramento quer começar em janeiro. O inventário ainda está errado.',
      options: [
        '1º trimestre: monitoramento. 2º: MFA. 3º: cópia isolada. 4º: inventário e contas sem dono.',
        '1º trimestre: tudo ao mesmo tempo. Do 2º ao 4º: correção dos problemas que aparecerem.',
        '1º trimestre: contas, inventário e MFA remoto. 2º: cópia isolada e teste. 3º: monitoramento. 4º: exercício e revisão.',
      ],
      correctIndex: 2,
      explanation: 'O monitoramento precisa saber o que existe para vigiar, e o MFA fecha cedo a porta mais exposta. Começar pela vigilância cria buracos invisíveis. Tudo junto trava duas pessoas.',
    },
    {
      title: 'Métrica do acesso remoto',
      prompt: 'O que vai para a reunião mensal da direção?',
      options: [
        'Número de tentativas de senha bloqueadas no mês, com gráfico de crescimento, destaque para o país de origem e comparação com o mesmo mês do ano anterior.',
        'Contas com acesso remoto e MFA, sobre todas as contas com acesso remoto. Alvo: 100%. Fora do alvo, a conta é bloqueada em 5 dias.',
        'Percentual de pessoas que elogiaram o novo processo de entrada na pesquisa interna. Alvo: acima de 80%.',
      ],
      correctIndex: 1,
      explanation: 'Há pergunta, denominador, alvo e ação. O total de bloqueios sobe e desce por motivos que a empresa não controla. A pesquisa mede conforto, que também importa, mas não responde se a porta está fechada.',
    },
    {
      title: 'Risco que fica para depois',
      prompt: 'O servidor antigo do galpão não recebe mais correções. Trocar custa R$ 180 mil e não cabe neste ano.',
      options: [
        'O servidor fica isolado da internet e das estações, com acesso só por MFA. A diretora de operações aceita o risco até 30/11, data da nova decisão.',
        'O servidor não aparece no plano, porque a troca não cabe na verba e o assunto preocuparia a direção.',
        'O gerente de TI aceita o risco em nome da empresa, sem prazo, já que conhece o equipamento melhor que todos.',
      ],
      correctIndex: 0,
      explanation: 'O registro tem proteção no lugar, dono com autoridade e data de fim. Omitir impede a direção de decidir. O gerente conhece o equipamento, mas não responde pela operação, e aceite sem prazo vira permanente.',
    },
    {
      title: 'Frase para os clientes',
      prompt: 'Um cliente grande pede uma declaração sobre segurança. O comercial sugere "100% aderente ao NIST".',
      options: [
        'A Transportadora Ipê é 100% aderente ao NIST CSF 2.0 e protege todos os seus dados com tecnologia de ponta.',
        'A Transportadora Ipê possui certificação oficial NIST CSF 2.0, válida por 12 meses e renovada pela direção.',
        'Usamos o NIST CSF 2.0 para avaliar o sistema de rotas. O perfil é de janeiro, e o plano aprovado vai até dezembro. Enviamos o resumo sob sigilo.',
      ],
      correctIndex: 2,
      explanation: 'A frase traz escopo, data e um caminho para conferir. "100%" contradiz o próprio perfil. A certificação é inventada: o CSF é um guia voluntário, e o NIST não emite esse certificado.',
    },
  ],
};

export const impactReportLab: BrowserLab = {
  id: 'lab-27b',
  label: '27B',
  title: 'Escreva o RIPD do chatbot da Clínica Jatobá',
  minutes: 60,
  goal: 'A Clínica Jatobá, fictícia, quer lançar um chatbot com IA que conversa com 60 mil pacientes, pergunta sintomas e marca consultas. O fornecedor do modelo fica fora do Brasil. Em cada parte, leia o rascunho da equipe e escolha a versão que protege as pessoas e pode ser conferida. É um exercício, e não orientação jurídica. No final, você recebe o relatório montado.',
  passCount: 9,
  document: 'Relatório de Impacto à Proteção de Dados Pessoais: chatbot da Clínica Jatobá (exemplo fictício)',
  items: [
    {
      title: 'Por que fazer o relatório agora',
      prompt: 'Rascunho: "Faremos o RIPD se a ANPD pedir."',
      options: [
        'O tratamento soma larga escala, dados de saúde e tecnologia emergente. O relatório é feito antes do lançamento, e o lançamento depende dele.',
        'O relatório será feito seis meses após o lançamento, quando houver conversas reais suficientes para que a análise dos riscos seja baseada em fatos, e não em suposições.',
        'O relatório é dispensável, porque o chatbot só repete perguntas que a recepção da clínica já faz por telefone.',
      ],
      correctIndex: 0,
      explanation: 'Há um critério geral, a larga escala, e critérios específicos, como o dado sensível. A orientação da ANPD recomenda fazer antes. Depois do lançamento, as pessoas já foram expostas, e a escala muda o risco em relação ao telefone.',
    },
    {
      title: 'Quem é quem',
      prompt: 'Rascunho: "O fornecedor da IA é o responsável pelos dados."',
      options: [
        'O fornecedor é o controlador, porque o modelo e os servidores pertencem a ele e ficam fora do país. A clínica é apenas uma cliente e não responde pelo que acontece dentro do sistema.',
        'O paciente é o controlador, porque escolhe o que digita e pode encerrar a conversa quando quiser.',
        'A Clínica Jatobá é a controladora: decide a finalidade e os meios. O fornecedor é operador e segue instruções escritas, sem usar os dados para fins próprios.',
      ],
      correctIndex: 2,
      explanation: 'Quem decide por que e como tratar é o controlador. Ter o servidor não muda esse papel. O paciente é o titular. Se o fornecedor usasse as conversas para treinar os próprios modelos, a análise precisaria mudar.',
    },
    {
      title: 'Finalidade',
      prompt: 'Rascunho: "Melhorar a experiência do paciente e outros usos futuros."',
      options: [
        'Marcar consultas e usar as conversas em iniciativas de inovação, marketing e pesquisa que a clínica venha a definir, sempre em benefício dos pacientes.',
        'Marcar, remarcar e cancelar consultas, e indicar a especialidade. O chatbot não dá diagnóstico, e qualquer uso novo exige nova análise.',
        'Oferecer um atendimento moderno, ágil e humanizado, alinhado às melhores práticas do setor de saúde.',
      ],
      correctIndex: 1,
      explanation: 'A finalidade precisa ser específica para que se possa conferir o que foge dela. "Usos futuros" é um cheque em branco. A frase sobre atendimento moderno fala da imagem da clínica, sem dizer o que será feito com os dados.',
    },
    {
      title: 'Dados necessários',
      prompt: 'Rascunho: o chatbot pede nome, CPF, endereço, renda, religião, lista de remédios e sintomas.',
      options: [
        'Nome, telefone cadastrado, especialidade desejada e uma descrição curta do motivo. Renda, religião e endereço saem do formulário.',
        'Todos os campos do rascunho, com um aviso de que o preenchimento completo ajuda a clínica a conhecer melhor o paciente e a planejar serviços.',
        'Nenhum dado, para eliminar o risco. O paciente recebe apenas um link com o telefone da recepção da clínica.',
      ],
      correctIndex: 0,
      explanation: 'Cada campo precisa servir para marcar a consulta. Renda e religião não servem, e a segunda é dado sensível. Tirar tudo elimina também o serviço, e a lei não exige isso.',
    },
    {
      title: 'Hipótese legal',
      prompt: 'Rascunho: "Legítimo interesse da clínica, para todos os dados."',
      options: [
        'Legítimo interesse para todos os dados, com uma explicação detalhada dos ganhos de eficiência da clínica.',
        'Consentimento obtido por uma caixa já marcada na tela inicial, válido para todas as finalidades da clínica.',
        'Agendamento e motivo da consulta: tutela da saúde (art. 11, II, f), só no serviço de saúde. Qualquer outro uso não está coberto. Análise a validar com o jurídico.',
      ],
      correctIndex: 2,
      explanation: 'Sintoma é dado de saúde, e o artigo 11 não traz legítimo interesse. A hipótese do rascunho não serve, por mais eficiente que seja o projeto. Para dado sensível, o consentimento deve ser específico e destacado, o que a caixa já marcada não atende.',
    },
    {
      title: 'Transparência',
      prompt: 'Rascunho: a informação fica na página 14 da política de privacidade.',
      options: [
        'A política completa, de 22 páginas, aparece na tela. O paciente precisa rolar até o fim e marcar que leu todos os itens antes de começar a conversa com o assistente.',
        'Primeira mensagem: "Sou um assistente virtual. Uso o que você escrever para marcar sua consulta. Não faço diagnóstico. Digite HUMANO para falar com a recepção."',
        'A informação é enviada por e-mail depois da conversa, junto com a confirmação do horário marcado.',
      ],
      correctIndex: 1,
      explanation: 'A pessoa sabe com quem fala, para que serve e como sair, na hora em que decide. Um texto longo cumpre formalidade sem informar. O aviso depois da conversa chega quando o dado já foi entregue.',
    },
    {
      title: 'Risco 1: urgência ignorada',
      prompt: 'Rascunho: "Risco baixo, o modelo é muito bom."',
      options: [
        'Paciente com dor no peito recebe um horário para a semana seguinte. Medida: sinais de urgência interrompem a conversa, mostram o telefone de emergência e chamam uma pessoa. Teste mensal com 50 casos.',
        'O modelo pode cometer erros, como qualquer tecnologia. Medida: acompanhar as novidades do fornecedor e atualizar sempre que possível.',
        'A imagem da clínica pode sofrer com críticas em redes sociais. Medida: contratar uma equipe para responder aos comentários.',
      ],
      correctIndex: 0,
      explanation: 'O RIPD olha o dano para a pessoa. A primeira versão descreve a cena, a proteção e o teste. A segunda é genérica. A terceira cuida da reputação da empresa, que não é o foco do relatório.',
    },
    {
      title: 'Risco 2: conversa de outro paciente',
      prompt: 'O chatbot busca dados na agenda. Um teste mostrou que, com o número de outra pessoa, ele revela a consulta dela.',
      options: [
        'Instruir o modelo, no texto de configuração, a nunca revelar dados de outros pacientes, em letras maiúsculas.',
        'Aceitar o risco, porque adivinhar o telefone de outra pessoa é difícil e a agenda mostra poucas informações.',
        'A agenda só responde ao paciente confirmado por código enviado ao telefone cadastrado. O sistema aplica a regra fora do modelo, e há teste com duas contas.',
      ],
      correctIndex: 2,
      explanation: 'A autorização precisa ficar no sistema, onde a conversa não consegue mudá-la. Instrução ao modelo pode ser contornada. O telefone de um parente é fácil de saber, e a especialidade da consulta já revela um dado de saúde.',
    },
    {
      title: 'Fornecedor e saída do país',
      prompt: 'Rascunho: "O fornecedor é uma empresa mundialmente conhecida."',
      options: [
        'O fornecedor é grande e famoso, e suas condições de uso padrão já atendem a clientes de muitos países, inclusive hospitais, o que comprova a segurança.',
        'O contrato proíbe treino com as conversas, define local, prazo de guarda e aviso de incidente, e usa um mecanismo aceito pela Resolução ANPD 19/2024.',
        'Os dados saem do país criptografados durante o envio, e por isso não há transferência internacional.',
      ],
      correctIndex: 1,
      explanation: 'O contrato e o mecanismo de transferência podem ser conferidos. Fama não é garantia. A criptografia no envio protege o caminho, e os dados continuam sendo tratados em outro país quando chegam.',
    },
    {
      title: 'Prazo de guarda',
      prompt: 'Rascunho: "Guardar as conversas para sempre, podem ser úteis."',
      options: [
        'As conversas somem 30 dias após a consulta. O que precisa ir ao prontuário é copiado por um profissional e segue as regras próprias dele. A exclusão é testada a cada mês.',
        'As conversas ficam guardadas enquanto a clínica existir, em um servidor com senha forte, criptografia e acesso restrito à diretoria. Assim, qualquer dúvida futura sobre um atendimento pode ser esclarecida.',
        'As conversas são apagadas do chatbot todo dia, e uma cópia completa segue para uma planilha da área de marketing.',
      ],
      correctIndex: 0,
      explanation: 'O prazo tem motivo, separa o prontuário e prevê um teste. Guardar para sempre aumenta o dano de qualquer vazamento. Apagar em um lugar e copiar em outro só muda o dado de endereço.',
    },
    {
      title: 'Risco que resta',
      prompt: 'Depois das medidas, o que o relatório deve dizer?',
      options: [
        'Todos os riscos foram eliminados, e o chatbot pode ser considerado totalmente seguro para os pacientes.',
        'Os riscos restantes estão descritos em um documento técnico à parte, que a direção não precisou ler.',
        'Resta o risco de uma urgência descrita de forma incomum não ser reconhecida. A diretora clínica aceita, com limite: um caso confirmado suspende o chatbot.',
      ],
      correctIndex: 2,
      explanation: 'Sempre resta algo, e o relatório honesto diz o quê, quem aceita e o que faz parar. "Totalmente seguro" é falso. Esconder em um anexo tira da direção a decisão que é dela.',
    },
    {
      title: 'Decisão e revisão',
      prompt: 'O encarregado tem ressalvas. O comercial quer lançar na segunda-feira.',
      options: [
        'Lançamento na segunda para todos os 60 mil pacientes, com as pendências tratadas ao longo do ano.',
        'Piloto com 500 pacientes após o teste de urgência e o bloqueio da agenda. O parecer do encarregado fica registrado. Revisão em 60 dias ou quando mudar o modelo ou o dado.',
        'Projeto cancelado, porque o encarregado apontou ressalvas e nenhum risco com dados de saúde é aceitável.',
      ],
      correctIndex: 1,
      explanation: 'O piloto limita quantas pessoas são afetadas e só começa com as proteções principais. Lançar para todos ignora a análise. Cancelar também seria uma decisão possível da direção, mas as ressalvas pediam condições, e há medidas para atendê-las.',
    },
  ],
};

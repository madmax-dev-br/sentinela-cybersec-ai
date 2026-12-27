import { CourseModule, Lesson } from '../types/course';
import { intelLessonsPart2 } from './curriculumIntelPart2';
import { exposureLab } from './intelLab';

const lessons: Lesson[] = [
  {
    id: 'l-24-01',
    title: 'Do Dado à Inteligência: Comece pela Pergunta',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Como transformar notícias, alertas e listas em uma decisão de defesa, a partir de uma pergunta que alguém da empresa precisa responder.',
    objectives: [
      'Diferenciar dado, informação e inteligência com um exemplo do seu trabalho',
      'Escrever um requisito de inteligência ligado a uma decisão, a um dono e a um prazo',
      'Medir se uma fonte ajuda a decidir ou só ocupa a equipe',
    ],
    sections: [
      {
        heading: 'O computador novo começou a carregar malware',
        body: [
          '15 de julho de 2024, 21h55. O SOC da KnowBe4, empresa de treinamento em segurança, vê atividade suspeita no notebook de alguém recém-contratado. Às 22h20, a máquina está isolada.',
          'A pessoa tinha passado por quatro entrevistas em vídeo e pela checagem de antecedentes. A identidade era real, e roubada. A foto tinha sido alterada com IA. Do outro lado estava um trabalhador falso, ligado à Coreia do Norte.',
          'Dois meses antes, o FBI havia publicado um alerta sobre esse golpe. A informação existia. Em quantas empresas ela chegou ao **RH**?',
        ],
      },
      {
        heading: 'Três palavras que parecem iguais',
        body: [
          'Um **dado** é um registro solto. A **informação** é o dado com contexto. A **inteligência** é a conclusão que ajuda alguém a decidir, com o grau de certeza declarado. Veja o mesmo assunto nos três estados.',
        ],
        table: {
          headers: ['Estado', 'Exemplo', 'O que falta'],
          rows: [
            ['Dado', 'O endereço `203.0.113.77` apareceu em uma lista', 'De quem, quando, por quê'],
            ['Informação', 'Em dezembro, esse servidor recebeu dados de quatro cooperativas', 'Isso importa para nós?'],
            ['Inteligência', 'Somos do mesmo setor e usamos o mesmo emissor de notas. É provável que recebamos o mesmo golpe até janeiro. Recomendamos avisar o financeiro hoje', 'A decisão de quem recebeu'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'O teste do "e daí?"',
          text: 'Leia o texto que você vai enviar e pergunte "e daí?" em voz alta. Se a resposta não estiver escrita, você está repassando uma notícia.',
        },
      },
      {
        heading: 'A pergunta vem antes da coleta',
        body: [
          'O erro mais comum é assinar dez feeds e só depois pensar no uso. O caminho certo começa em alguém que decide algo. A pergunta dessa pessoa, escrita, é um **requisito de inteligência**. Os mais importantes são chamados de prioritários, ou PIR, na sigla em inglês.',
          'Um bom requisito é específico, tem dono e muda com o tempo. O FIRST, fórum mundial de equipes de resposta, recomenda poucos requisitos e a participação de outras áreas, como jurídico, RH e finanças. Requisitos escritos só pela segurança costumam refletir só a segurança.',
        ],
        table: {
          headers: ['Pergunta vaga', 'Requisito', 'Decisão que ele alimenta'],
          rows: [
            ['Quais são as ameaças do momento?', 'Que golpes atingiram cooperativas do Sul nos últimos 90 dias, e por onde entraram?', 'Qual controle reforçar neste trimestre'],
            ['Estamos seguros contra ransomware?', 'Que grupos exploraram a VPN que usamos, e com qual falha?', 'Antecipar ou não a janela de correção'],
            ['Tem gente falsa se candidatando?', 'Que sinais aparecem em contratações remotas fraudulentas no nosso setor?', 'Mudar a entrega do notebook e a entrevista'],
          ],
        },
      },
      {
        heading: 'O ciclo, sem cerimônia',
        body: [
          'O trabalho gira em etapas: definir a pergunta, coletar, organizar, analisar, entregar e ouvir o retorno. O nome formal é **ciclo de inteligência**. Na prática, as etapas se misturam. Uma análise revela uma lacuna, e você volta à coleta.',
          'A etapa mais pulada é a última. Sem retorno, a equipe não sabe se o aviso mudou alguma coisa e continua produzindo o mesmo relatório por anos.',
        ],
        diagram: {
          title: 'uma pergunta do RH percorre o ciclo',
          actors: ['RH', 'Analista', 'Fontes', 'SOC'],
          steps: [
            { from: 0, to: 1, label: 'Como reconhecer candidato falso?' },
            { from: 1, to: 2, label: 'Busca alertas e casos' },
            { from: 2, to: 1, label: 'Sinais, datas e origem' },
            { from: 1, to: 1, label: 'Compara com o nosso processo' },
            { from: 1, to: 0, label: 'Retirar notebook com documento', tone: 'defense' },
            { from: 1, to: 3, label: 'Vigiar acesso remoto em máquina nova', tone: 'defense' },
            { from: 0, to: 1, label: 'Dois casos barrados; e terceirizados?' },
          ],
          caption: 'A mesma análise gerou duas entregas, em linguagens diferentes. O retorno do RH trouxe a pergunta seguinte.',
        },
      },
      {
        heading: 'Quem lê decide o formato',
        body: [
          'A mesma ameaça interessa a pessoas diferentes por motivos diferentes. Costuma-se dividir a inteligência em níveis, conforme a decisão e o prazo. Os nomes variam entre autores, então explique o seu uso.',
        ],
        table: {
          headers: ['Nível', 'Quem usa', 'Pergunta típica', 'Vale por'],
          rows: [
            ['Estratégico', 'Diretoria', 'Devemos abrir a operação nesse país?', 'Meses a anos'],
            ['Operacional', 'Gestão de segurança', 'Que campanha está em curso contra o setor?', 'Semanas a meses'],
            ['Tático', 'Detecção e resposta', 'Como esse grupo se move depois de entrar?', 'Meses'],
            ['Técnico', 'Ferramentas e SOC', 'Que endereços e arquivos procurar hoje?', 'Dias a semanas'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O destinatário errado',
          text: 'Enviar 300 endereços IP à diretoria e um parágrafo sobre geopolítica ao SOC desperdiça os dois. Antes de escrever, defina quem lê e o que essa pessoa pode mudar.',
        },
      },
      {
        heading: 'A melhor fonte já está em casa',
        body: [
          'Seus incidentes, os e-mails bloqueados e os alertas descartados mostram quem **realmente** tenta entrar. Nenhum fornecedor tem esse dado. Comece por ele e só depois olhe para fora.',
        ],
        bullets: [
          '**Interna**: casos do SOC, mensagens relatadas, tentativas de login, achados de auditoria. Custa tempo de organização e responde às perguntas mais próximas.',
          '**Setor e comunidade**: grupos de empresas parecidas, CERT.br e, no governo federal, o CTIR Gov. Chega cedo e com contexto, desde que você também contribua.',
          '**Aberta**: alertas oficiais, relatórios de fabricantes, pesquisa publicada. É gratuita e enorme. Precisa de filtro.',
          '**Comercial**: feeds e relatórios pagos. Peça um período de teste e meça com o método do exemplo resolvido.',
        ],
      },
      {
        heading: 'Ameaça para quem?',
        body: [
          'Uma ameaça junta três coisas: alguém com **intenção**, com **capacidade** e com **oportunidade**. Um grupo que ataca usinas nucleares é real e perigoso. Para uma rede de padarias, falta a intenção. Um golpe de boleto falso tem as três.',
          'Escreva um perfil da sua empresa em meia página: setor, países, tecnologias expostas, fornecedores críticos e o que daria dinheiro a um criminoso. Cada notícia passa por esse filtro. Se nada bater, guarde e siga em frente.',
          'O filtro também falha. Ataques em massa não escolhem setor: quem tem a VPN vulnerável é alvo. Por isso, a **tecnologia exposta** deve pesar tanto quanto o ramo. O inventário do módulo de vulnerabilidades alimenta essa parte.',
        ],
      },
      {
        heading: 'Um programa para uma equipe de duas pessoas',
        body: [
          'Você não precisa de uma plataforma cara para começar. Precisa de disciplina, de uma planilha e de meia hora por dia.',
        ],
        bullets: [
          '**Semana 1**: entreviste três pessoas que decidem algo (TI, financeiro, RH). Saia com quatro perguntas, cada uma com dono.',
          '**Semana 2**: escolha no máximo cinco fontes. Anote qual pergunta cada uma deveria responder.',
          '**Rotina diária**: leia, descarte rápido, registre o que respondeu a uma pergunta e envie só o que pede ação.',
          '**Todo mês**: uma página com o que mudou, o que foi recomendado e o que foi feito.',
          '**Todo trimestre**: revise as perguntas. A que ninguém usou sai. A fonte que não ajudou também.',
        ],
      },
      {
        heading: 'O que medir, e o que não medir',
        body: [
          'Contar indicadores importados ou relatórios enviados mede esforço. Um painel com "2 milhões de indicadores" impressiona e pode esconder um programa inútil.',
          'Prefira perguntas sobre efeito. Quantas recomendações viraram mudança? Em quanto tempo? Quantas perguntas continuam sem resposta? Algum incidente do trimestre já estava descrito em um texto que recebemos e não usamos? Essa última incomoda, e é a que mais ensina.',
        ],
      },
    ],
    workedExample: {
      title: 'quais fontes merecem o seu tempo?',
      intro: 'A empresa acompanhou quatro fontes por um mês. Para cada item, anotou quantas horas ele demorou a chegar, a que pergunta respondeu e que decisão provocou. Os dados são fictícios. Grave os trechos em um arquivo só, na ordem.',
      steps: [
        { text: 'Registre os itens. `None` significa que ninguém usou aquilo. A pergunta P4 existe na lista da empresa, mas nenhum item tratou dela.', code: `from collections import defaultdict
from statistics import median

# fonte, item, horas até chegar, pergunta que respondeu, decisão tomada
itens = [
    ("feed gratuito", "ip-1", 30, None, None),
    ("feed gratuito", "ip-2", 41, None, None),
    ("feed gratuito", "dominio-a", 52, "P1", None),
    ("feed gratuito", "ip-3", 38, None, None),
    ("feed pago", "dominio-a", 20, "P1", "bloqueio"),
    ("feed pago", "dominio-b", 26, "P1", None),
    ("feed pago", "relatorio-x", 70, None, None),
    ("grupo do setor", "dominio-a", 5, "P1", "bloqueio"),
    ("grupo do setor", "golpe-fornecedor", 9, "P2", "aviso ao financeiro"),
    ("incidentes próprios", "conta-parceiro", 2, "P3", "MFA para parceiros"),
    ("incidentes próprios", "golpe-fornecedor", 3, "P2", "aviso ao financeiro"),
]
perguntas = {"P1", "P2", "P3", "P4"}

por_fonte = defaultdict(list)
quem_trouxe = defaultdict(set)
for fonte, item, *resto in itens:
    por_fonte[fonte].append((item, *resto))
    quem_trouxe[item].add(fonte)

print(f"{'fonte':<20} itens respondem decidem só_dela mediana_h")
for fonte, lista in por_fonte.items():
    respondem = sum(1 for _, _, p, _ in lista if p)
    decidem = sum(1 for *_, d in lista if d)
    so_dela = sum(1 for i, _, _, d in lista if d and len(quem_trouxe[i]) == 1)
    horas = median(h for _, h, _, _ in lista)
    print(f"{fonte:<20} {len(lista):>5} {respondem:>9} {decidem:>7} {so_dela:>7} {horas:>9}")

respondidas = {p for _, _, _, p, _ in itens if p}
print("sem resposta:", sorted(perguntas - respondidas))` },
        { text: 'A saída mostra o contraste: o feed gratuito trouxe 4 itens, respondeu a 1 pergunta e não apoiou **nenhuma** decisão. Os incidentes próprios trouxeram 2 itens, os dois geraram decisão, e um deles não veio de mais nenhuma fonte.' },
        { text: 'Olhe o `dominio-a`. Três fontes o trouxeram. O grupo do setor avisou em 5 horas, e o feed pago, em 20. A mediana do feed pago é de 26 horas, contra 7 do grupo. Para este tipo de aviso, participar do grupo valeu mais que a assinatura.' },
        { text: 'A última linha é a mais útil: `sem resposta: [\'P4\']`. Nenhuma das quatro fontes ajuda nessa pergunta. É hora de procurar outra, ou de admitir a lacuna para quem perguntou.' },
      ],
      conclusion: 'Um mês é uma amostra pequena, e uma fonte pode valer por um único aviso no ano. Use a tabela para abrir a conversa, e não para cancelar um contrato sozinho. Antes de cortar, pergunte o que você deixaria de ver.',
    },
    commonErrors: [
      {
        error: 'Assinar feeds antes de escrever as perguntas',
        consequence: 'A equipe passa o dia limpando listas e não consegue dizer que decisão elas apoiaram.',
        detection: 'Escolha três itens recebidos na semana passada. Para cada um, tente apontar a pergunta, o dono e a ação. Se não conseguir em nenhum, falta requisito.',
      },
      {
        error: 'Mandar o mesmo relatório para todo mundo',
        consequence: 'A diretoria não entende os detalhes, o SOC não acha os dados técnicos, e os dois param de abrir.',
        detection: 'Pergunte a dois destinatários o que mudaram por causa do último relatório. Silêncio é a resposta.',
      },
      {
        error: 'Tratar uma ameaça famosa como prioridade automática',
        consequence: 'O orçamento segue as manchetes, enquanto o golpe que atinge o setor toda semana continua funcionando.',
        detection: 'Compare os cinco últimos incidentes da empresa com os cinco últimos assuntos do boletim. Se não houver nenhum em comum, o filtro está errado.',
      },
    ],
    realWorldCase: {
      title: 'KnowBe4: a contratação que o SOC desfez',
      year: '2024',
      target: 'KnowBe4, empresa de treinamento em segurança',
      cveOrRef: 'Relato da empresa e alerta I-051624-PSA do FBI',
      impact: 'A empresa informou que o malware foi bloqueado e que nenhum dado foi acessado ou perdido. A conta nova só alcançava aplicativos básicos, como e-mail e mensagens. O caso virou alerta público.',
      attackVector: 'Uma identidade americana roubada, uma foto alterada com IA e um endereço de entrega ligado a uma "fazenda de notebooks", de onde o trabalhador falso acessa a máquina à distância. O alerta do FBI, de maio, já descrevia os intermediários que recebem os equipamentos.',
      lesson: 'O consumidor dessa inteligência era o RH, e não só o SOC. Depois, a empresa passou a enviar o notebook, nos EUA, a um ponto de retirada que exige documento com foto. O acesso mínimo para quem chega limitou o dano enquanto a detecção trabalhava.',
    },
    quickCheck: {
      question: 'Qual destes textos já é inteligência, e não apenas informação?',
      options: [
        'Um grupo explorou a falha da VPN X em 40 empresas desde outubro, segundo o fabricante.',
        'Usamos a VPN X sem a correção. É provável que sejamos alvo. Corrigir até sexta.',
        'Seguem em anexo os 212 endereços IP associados à exploração da VPN X em outubro.',
        'A falha da VPN X recebeu nota 9,8 e foi notícia nos principais sites da área nesta semana.',
      ],
      correctIndex: 1,
      explanation: 'O texto liga a ameaça à situação da empresa, dá uma avaliação e recomenda uma ação com prazo. O relato das 40 empresas e a nota são informação útil, mas ninguém concluiu nada. A lista de endereços é dado.',
    },
    extraChecks: [
      {
        question: 'O diretor financeiro pede "um panorama das ameaças". Qual é o melhor próximo passo?',
        options: [
          'Enviar o relatório anual de um fabricante, que cobre todos os tipos de ameaça e todos os setores.',
          'Montar um painel com o número de ataques bloqueados por dia, para mostrar o tamanho do problema.',
          'Explicar que o assunto é técnico e oferecer um resumo mensal feito pela equipe de segurança.',
          'Perguntar que decisão ele precisa tomar e transformar a resposta em uma pergunta específica.',
        ],
        correctIndex: 3,
        explanation: 'Sem saber a decisão, qualquer material é um chute. O relatório genérico e o painel descrevem o mundo, e não ajudam a escolher. Afastar o assunto perde a chance de criar o requisito.',
      },
      {
        question: 'Um feed traz 50 mil endereços por dia. Em três meses, nenhum gerou uma ação. O que fazer?',
        options: [
          'Manter, porque um dia um dos endereços pode aparecer em um incidente importante.',
          'Bloquear todos no firewall, para que o investimento no feed tenha algum resultado.',
          'Verificar que pergunta ele deveria responder e, se não houver nenhuma, desligá-lo.',
          'Contratar um segundo feed e usar só os endereços que aparecerem nos dois ao mesmo tempo.',
        ],
        correctIndex: 2,
        explanation: 'A fonte serve à pergunta. Guardar por medo custa tempo todos os dias. Bloquear tudo sem revisão derruba serviços legítimos. Dois feeds podem copiar a mesma origem, e a repetição não prova nada.',
      },
      {
        question: 'Uma rede de padarias lê sobre um grupo que ataca usinas usando uma falha de VPN. A rede usa a mesma VPN. Como tratar?',
        options: [
          'Como relevante, porque a tecnologia exposta é a mesma e outros grupos podem usar a falha.',
          'Como irrelevante, porque o grupo só tem interesse em empresas do setor de energia.',
          'Como emergência máxima, porque um grupo desse nível sempre alcança o alvo que escolhe.',
          'Como assunto do fornecedor da VPN, que tem a obrigação de proteger todos os clientes.',
        ],
        correctIndex: 0,
        explanation: 'O grupo talvez não se interesse por padarias, mas a oportunidade existe e a falha é pública. Descartar pelo setor ignora ataques em massa. O pânico também erra: a ação é corrigir com prioridade.',
      },
      {
        question: 'Que medida mostra melhor se o programa de inteligência funciona?',
        options: [
          'O total de indicadores importados pela plataforma durante o trimestre.',
          'A parcela das recomendações que virou mudança, e em quanto tempo.',
          'O número de relatórios enviados e a quantidade de pessoas que os recebeu.',
          'A quantidade de fontes acompanhadas, separadas entre pagas e gratuitas.',
        ],
        correctIndex: 1,
        explanation: 'Inteligência existe para mudar decisões, e essa medida olha o efeito. As outras contam volume e esforço: podem crescer sem que nada melhore na defesa.',
      },
    ],
    sources: [
      { title: 'KnowBe4: relato do caso', url: 'https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us' },
      { title: 'KnowBe4: perguntas e respostas sobre o caso', url: 'https://blog.knowbe4.com/north-korean-fake-it-worker-faq' },
      { title: 'FBI: alerta de maio de 2024 sobre trabalhadores falsos', url: 'https://www.ic3.gov/PSA/2024/PSA240516' },
      { title: 'FIRST: requisitos prioritários de inteligência', url: 'https://www.first.org/global/sigs/cti/curriculum/pir' },
      { title: 'NIST SP 800-150: compartilhamento de informações de ameaças', url: 'https://csrc.nist.gov/pubs/sp/800/150/final' },
    ],
  },
  {
    id: 'l-24-02',
    title: 'OSINT com Limites: A Empresa Vista de Fora',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'Levantar o que qualquer pessoa consegue saber sobre a sua organização sem tocar nos sistemas, reconhecer a hora de parar e transformar a lista em correções.',
    objectives: [
      'Separar coleta passiva de contato com o sistema e saber quando a autorização é necessária',
      'Usar DNS, certificados, vagas e repositórios para achar ativos esquecidos',
      'Aplicar uma regra de parada quando surgem credenciais ou dados pessoais',
    ],
    sections: [
      {
        heading: 'Cinco anos à vista de todos',
        body: [
          '15 de setembro de 2022. A Toyota descobre que parte do código do site T-Connect, seu serviço de carros conectados, está pública no GitHub. Dentro dela há uma chave de acesso ao servidor de dados.',
          'Uma empresa contratada tinha publicado o código por engano, em dezembro de 2017. Ninguém notou por quase cinco anos. A chave dava acesso a **296.019** registros de clientes, com e-mail e número de controle.',
          'Nenhuma invasão foi necessária para encontrar aquilo. Bastava procurar. A pergunta desta aula é: quem procura pela sua empresa primeiro?',
        ],
      },
      {
        heading: 'Fonte aberta não quer dizer sem regra',
        body: [
          '**OSINT** é inteligência feita com fontes abertas: registros públicos, sites, publicações, vagas, código. "Aberta" descreve o acesso. Não descreve o que você pode fazer com o achado.',
          'Neste curso, o alvo do levantamento é sempre uma **organização**: a sua, ou a de um cliente que autorizou. Investigar, localizar ou montar o perfil de uma pessoa está fora. Isso causa dano real, e as leis do módulo 00 continuam valendo quando a informação é pública.',
        ],
        table: {
          headers: ['Atividade', 'Toca no sistema do alvo?', 'O que é preciso'],
          rows: [
            ['Ler certificados e registros públicos de DNS', 'Não, em geral', 'Finalidade definida e registro do que foi feito'],
            ['Abrir o site como qualquer visitante', 'Sim, uso normal', 'Respeitar os termos e não forçar nada'],
            ['Varrer portas ou testar endereços em massa', 'Sim, ativo', 'Autorização por escrito, com escopo'],
            ['Entrar com uma senha encontrada', 'Sim, é acesso', 'Não faça. Relate'],
          ],
        },
      },
      {
        heading: 'Onde uma empresa aparece sem perceber',
        body: [
          'Cada área publica algo com um bom motivo. O risco surge na soma. Faça o levantamento com a visão de quem não conhece a empresa.',
        ],
        table: {
          headers: ['Lugar', 'O que revela', 'O que fazer com o achado'],
          rows: [
            ['DNS', 'Serviços contratados, nomes esquecidos', 'Apagar registros órfãos'],
            ['Certificados', 'Nomes de sistemas, inclusive de teste', 'Comparar com o inventário'],
            ['Vagas de emprego', 'Produtos, versões e projetos', 'Citar a tecnologia, sem versão nem arquitetura'],
            ['Repositórios de código', 'Chaves, endereços internos', 'Revogar a chave e avisar o dono'],
            ['Documentos publicados', 'Nomes de usuários e de pastas nos metadados', 'Limpar antes de publicar'],
            ['Bases de vazamentos', 'Contas corporativas em serviços invadidos', 'Trocar senhas e exigir MFA'],
          ],
        },
      },
      {
        heading: 'O diário público dos certificados',
        body: [
          'As autoridades certificadoras registram os certificados de sites em diários públicos, que só aceitam acréscimos. O sistema se chama **transparência de certificados**. Foi criado para que o dono de um domínio perceba uma emissão indevida, e os navegadores ajudam a exigir o registro.',
          'O efeito colateral é que `homolog-erp.suaempresa.example` vira público no dia em que ganha um certificado. Quem ataca lê o mesmo diário. A aula de DNS usou essa consulta para investigar um domínio suspeito. Aqui, você a usa contra o **próprio inventário**.',
        ],
        diagram: {
          title: 'o nome que ninguém anunciou',
          actors: ['Equipe de projeto', 'Certificadora', 'Diário público', 'Atacante', 'Segurança'],
          steps: [
            { from: 0, to: 1, label: 'Certificado para homolog-erp' },
            { from: 1, to: 2, label: 'Registra o nome' },
            { from: 2, to: 3, label: 'Nome novo visível', tone: 'attack' },
            { from: 2, to: 4, label: 'Aviso do monitor', tone: 'defense' },
            { from: 4, to: 0, label: 'Precisa estar na internet?', tone: 'defense' },
          ],
          caption: 'Os dois lados recebem a mesma informação quase ao mesmo tempo. Um monitor gratuito com o seu domínio tira a vantagem de quem chega primeiro.',
        },
        callout: {
          type: 'info',
          title: 'Esconder o nome resolve?',
          text: 'Um certificado curinga, como `*.suaempresa.example`, não mostra os nomes individuais. Mas a chave dele passa a valer para todos. A solução é não expor o sistema de teste. O sigilo do nome é só um atraso.',
        },
      },
      {
        heading: 'Repositórios: o erro que mora na conta dos outros',
        body: [
          'No caso Toyota, o código estava na conta de uma **contratada**. Um scanner ligado só aos repositórios da empresa não teria visto nada. Procure também pelo nome do domínio, por nomes internos de projetos e por prefixos de chaves que só a sua empresa usa.',
          'Achou uma credencial? Ela está comprometida desde a publicação. Apagar o arquivo não resolve, porque o histórico guarda a versão antiga e alguém pode ter copiado. A ordem é: revogar, trocar, investigar o uso e só então limpar o repositório. O laboratório de chaves do módulo de programação treina essa sequência.',
          'E não teste a chave "só para ver se funciona". O teste é um acesso. Quem confirma é o dono, no próprio painel.',
        ],
      },
      {
        heading: 'Vazamentos: contar sem colecionar',
        body: [
          'Você quer saber quantas contas da empresa aparecem em vazamentos conhecidos. Existe um jeito limpo. O serviço **Have I Been Pwned** permite a consulta por domínio, depois que você prova que o controla. Ele informa em quais vazamentos cada endereço apareceu, sem entregar as senhas.',
          'O jeito errado é baixar o pacote vazado de um fórum. Você passaria a guardar dados pessoais de milhares de estranhos, sem finalidade nem proteção, e talvez pagasse a um criminoso. Se alguém oferecer uma amostra da sua empresa, preserve a mensagem e acione o plano de resposta e o jurídico.',
          'No relatório, use números: "37 contas em 4 vazamentos, 5 delas de administradores". A lista nominal vai só para quem vai trocar as senhas.',
        ],
      },
      {
        heading: 'A LGPD vale para dado público',
        body: [
          'O nome e o e-mail de uma pessoa continuam sendo dados pessoais quando estão em um site aberto. A lei dispensa o **consentimento** para o que o próprio titular tornou manifestamente público, mas mantém os direitos dele e os princípios da lei. Um dado que vazou não foi tornado público pelo titular.',
          'Três princípios do artigo 6º servem de filtro diário. **Finalidade**: para que preciso disto? **Adequação**: combina com o que declarei? **Necessidade**: dá para responder com menos? Para saber se um sistema de teste está exposto, você não precisa do nome de ninguém.',
        ],
        callout: {
          type: 'danger',
          title: 'Regra de parada',
          text: 'Apareceu senha, chave, documento de cliente, dado de saúde ou conteúdo sobre uma pessoa? Pare. Não abra o próximo arquivo, não baixe, não teste. Anote o endereço, a hora e o tipo de conteúdo, e avise quem responde pelo sistema.',
        },
      },
      {
        heading: 'Registrar para poder provar',
        body: [
          'Uma página muda depois que você avisa. Sem registro, ninguém confirma o que existia. Para cada achado, guarde o endereço completo, a data e a hora com fuso, a consulta feita, uma captura de tela com dados pessoais cobertos e o seu grau de certeza.',
          'Anote também de onde veio a **autorização** e o que ficou de fora. Um levantamento sem limites escritos cresce sozinho: do site para o fornecedor, do fornecedor para o sócio, do sócio para a família. O escopo é o freio.',
        ],
      },
      {
        heading: 'Da lista à correção',
        body: [
          'Um levantamento rende dezenas de itens. Quase todos são inofensivos. Ordene pelo que o achado **permite fazer**, e não pela surpresa que causa.',
        ],
        bullets: [
          '**Agir hoje**: credencial válida, dado pessoal aberto, painel de administração sem proteção, domínio que imita o seu com página de login.',
          '**Corrigir na semana**: sistema de teste exposto, registro de DNS órfão, contas vazadas sem MFA.',
          '**Ajustar o processo**: vagas com versões, metadados em documentos, certificados pedidos fora do fluxo.',
          '**Aceitar e registrar**: nome do provedor de e-mail, endereço da sede, lista de produtos.',
          '**Repetir**: a exposição muda toda semana. Um levantamento anual fotografa um dia.',
        ],
      },
    ],
    workedExample: {
      title: 'os certificados contra o inventário',
      intro: 'A Laticínios Serra Clara, fictícia, exportou uma consulta de transparência de certificados sobre o próprio domínio. O programa roda sem internet e compara o resultado com o inventário.',
      steps: [
        { text: 'Carregue os dados. Cada certificado renovado gera uma linha nova, e o mesmo nome aparece com letras maiúsculas e minúsculas.', code: `from datetime import date

HOJE = date(2026, 12, 20)
# nome, emitido em, vence em: como uma consulta à transparência de certificados devolveria
certificados = [
    ("www.serraclara.example", "2026-11-02", "2027-01-31"),
    ("loja.serraclara.example", "2026-11-02", "2027-01-31"),
    ("LOJA.serraclara.example", "2026-08-04", "2026-11-02"),
    ("vpn.serraclara.example", "2026-10-20", "2027-01-18"),
    ("homolog-erp.serraclara.example", "2026-12-01", "2027-03-01"),
    ("natal2024.serraclara.example", "2024-11-10", "2025-02-08"),
    ("*.filial-sul.serraclara.example", "2026-10-05", "2027-01-03"),
    ("serraclara.example.pagamento.example", "2026-12-18", "2027-03-18"),
]
inventario = {"www.serraclara.example", "loja.serraclara.example", "vpn.serraclara.example"}
DOMINIO = "serraclara.example"` },
        { text: 'Junte as repetições. A função `nosso` exige o ponto antes do domínio. Sem ele, `outraserraclara.example` passaria por nosso.', code: `def nosso(nome):
    return nome == DOMINIO or nome.endswith("." + DOMINIO)

ultimo = {}
for nome, inicio, fim in certificados:
    nome = nome.lower()
    ultimo[nome] = max(ultimo.get(nome, date.min), date.fromisoformat(fim))` },
        { text: 'Classifique cada nome.', code: `for nome, fim in sorted(ultimo.items()):
    if not nosso(nome):
        situacao = "FORA do nosso domínio: possível imitação"
    elif nome in inventario:
        situacao = "conhecido"
    elif nome.startswith("*."):
        situacao = "curinga: esconde os nomes, perguntar ao dono"
    elif fim < HOJE:
        situacao = "sem certificado válido: conferir se o DNS ficou"
    else:
        situacao = "ATIVO e fora do inventário"
    print(f"{nome:<38} {situacao}")` },
        { text: 'O `homolog-erp` sai como **ativo e fora do inventário**: é o primeiro telefonema do dia. O `natal2024` não tem certificado válido, mas o registro de DNS pode ter ficado, com o risco de subdomínio órfão visto no módulo de redes.' },
        { text: 'Repare em `serraclara.example.pagamento.example`. Ele começa com o nome da empresa e pertence a **outro** domínio, `pagamento.example`. Um cliente apressado lê só o começo.' },
      ],
      conclusion: 'O programa aponta diferenças e não conhece a história delas. Um nome fora do inventário pode ser um projeto legítimo que ninguém cadastrou. Pergunte ao dono antes de derrubar, e não acesse o sistema para descobrir o que ele é.',
    },
    commonErrors: [
      {
        error: 'Testar a credencial encontrada para "confirmar o risco"',
        consequence: 'O levantamento vira acesso sem autorização, e os registros do servidor misturam você com um possível invasor.',
        detection: 'Leia seus últimos relatórios. Se algum disser "acessamos com a senha encontrada", confira se havia autorização escrita para isso.',
      },
      {
        error: 'Procurar só nas contas oficiais da empresa',
        consequence: 'O código publicado por fornecedores e ex-contratados fica invisível, como no caso Toyota.',
        detection: 'Pesquise o seu domínio e dois nomes internos de projeto na busca pública de código. Veja de quem são as contas que aparecem.',
      },
      {
        error: 'Guardar nomes e perfis de funcionários "porque estavam públicos"',
        consequence: 'A empresa cria uma base de dados pessoais sem finalidade, que também pode vazar.',
        detection: 'Abra a pasta do último levantamento e procure nomes de pessoas. Para cada um, diga que decisão dependia dele.',
      },
    ],
    browserLab: exposureLab,
    realWorldCase: {
      title: 'Toyota: a chave na conta da contratada',
      year: '2022',
      target: 'Clientes do T-Connect, serviço de carros conectados da Toyota',
      cveOrRef: 'Comunicado da Toyota de 7 de outubro de 2022',
      impact: 'E-mails e números de controle de 296.019 clientes podem ter sido acessados. Os registros do servidor não mostraram acesso de terceiros, mas a empresa declarou que não podia descartá-lo por completo.',
      attackVector: 'A contratada que desenvolvia o site publicou parte do código no GitHub, com acesso público, contra as regras de manuseio. O código trazia a chave do servidor de dados e ficou visível de dezembro de 2017 a 15 de setembro de 2022.',
      lesson: 'O código foi fechado no dia da descoberta, e a chave, trocada dois dias depois. Inclua fornecedores na busca, use chaves de vida curta e trate a troca como a primeira ação.',
    },
    quickCheck: {
      question: 'Em um levantamento autorizado, você acha uma senha de banco de dados em um repositório público de um fornecedor. O que fazer?',
      options: [
        'Testar a senha uma única vez, para informar no relatório se ela ainda funciona.',
        'Copiar o repositório inteiro, para o caso de o fornecedor apagar as evidências depois.',
        'Esperar o relatório final, para que o achado apareça no contexto dos demais.',
        'Parar, registrar endereço e hora e avisar já o responsável, para trocar a senha.',
      ],
      correctIndex: 3,
      explanation: 'A senha está exposta desde a publicação, e cada hora conta. Testá-la é acessar o sistema. Copiar tudo espalha segredos que você não precisa ter. Esperar o relatório deixa a porta aberta por semanas.',
    },
    extraChecks: [
      {
        question: 'O certificado de `folha-teste.empresa.example` apareceu no diário público. O que isso prova?',
        options: [
          'Que alguém pediu um certificado para esse nome, e o nome agora é público.',
          'Que o sistema de folha está aberto na internet e aceita acessos de fora.',
          'Que um atacante conseguiu emitir um certificado falso para a empresa.',
          'Que o sistema está protegido, porque passou a usar criptografia no acesso.',
        ],
        correctIndex: 0,
        explanation: 'O diário registra a emissão. O sistema pode estar só na rede interna, ou nem existir mais. A emissão pode ser da própria equipe. E o certificado protege o caminho, sem dizer nada sobre quem pode entrar.',
      },
      {
        question: 'A diretoria quer saber quantas contas da empresa estão em vazamentos. Qual caminho é adequado?',
        options: [
          'Baixar os pacotes mais recentes de um fórum e procurar pelo domínio da empresa.',
          'Pedir a cada funcionário a senha atual, para comparar com listas conhecidas.',
          'Provar o controle do domínio em um serviço de aviso e consultar por ele.',
          'Contratar alguém que tenha acesso a fóruns fechados e possa comprar as listas.',
        ],
        correctIndex: 2,
        explanation: 'A consulta por domínio responde à pergunta com o mínimo de dados. Baixar ou comprar pacotes traz dados de terceiros e pode financiar o crime. Pedir senhas cria um risco novo e ensina um péssimo hábito.',
      },
      {
        question: 'Um analista propõe listar os perfis pessoais dos funcionários para "medir o risco de phishing". Qual é a melhor resposta?',
        options: [
          'Aprovar, desde que ele use apenas perfis abertos e não envie pedido de amizade.',
          'Recusar: o risco se mede por cargo e processo, sem montar o perfil de pessoas.',
          'Aprovar, desde que a lista fique cifrada e com acesso restrito à segurança.',
          'Aprovar só para diretores, porque eles são os alvos preferidos dos golpistas.',
        ],
        correctIndex: 1,
        explanation: 'A pergunta pode ser respondida com menos: quais cargos pagam contas e como os pagamentos são confirmados. Estar aberto não cria finalidade. Cifrar a lista ou reduzi-la aos diretores mantém o excesso.',
      },
      {
        question: 'Qual achado deve ser tratado primeiro?',
        options: [
          'Uma vaga de emprego que cita o fabricante do firewall usado na empresa.',
          'Um registro de DNS que mostra qual provedor cuida do e-mail da empresa.',
          'Um documento no site com o nome de quem o escreveu nos metadados do arquivo.',
          'Um domínio parecido com o da empresa, criado ontem, com página de login.',
        ],
        correctIndex: 3,
        explanation: 'Uma imitação com login indica um golpe pronto para uso, e o tempo importa. Os outros itens ajudam um atacante a se preparar, mas não dão acesso. Merecem ajuste de processo, sem urgência.',
      },
    ],
    sources: [
      { title: 'Toyota: comunicado sobre o T-Connect (em japonês)', url: 'https://global.toyota/jp/newsroom/corporate/38095972.html' },
      { title: 'Transparência de certificados: como funciona', url: 'https://certificate.transparency.dev/howctworks/' },
      { title: 'Have I Been Pwned: documentação da busca por domínio', url: 'https://haveibeenpwned.com/API/v3' },
      { title: 'LGPD: texto atualizado (Câmara dos Deputados)', url: 'https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html' },
      { title: 'OSINT Framework: catálogo de fontes', url: 'https://osintframework.com/' },
    ],
  },
  ...intelLessonsPart2,
];

export const intelModule: CourseModule = {
  id: 'mod-24',
  number: '17',
  title: 'Inteligência de Ameaças & OSINT',
  subtitle: 'Fazer a pergunta certa, levantar a própria exposição sem ultrapassar limites, limpar indicadores e escrever um relatório que alguém consegue usar.',
  category: 'soc-defesa',
  aiFocus: false,
  icon: 'Eye',
  accentColor: 'teal',
  estimatedHours: 195 / 60,
  tags: ['Inteligência de Ameaças', 'OSINT', 'STIX', 'TAXII', 'MISP', 'TLP', 'Pirâmide da Dor', 'LGPD'],
  lessons,
};

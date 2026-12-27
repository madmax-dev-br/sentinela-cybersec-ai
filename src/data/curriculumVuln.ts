import { CourseModule, Lesson } from '../types/course';
import { vulnLessonsPart2 } from './curriculumVulnPart2';

const lessons: Lesson[] = [
  {
    id: 'l-20-01',
    title: 'Inventário: Você Não Corrige o que Não Sabe que Tem',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Montar uma lista de ativos que resiste a uma emergência, descobrir o que está exposto na internet e achar os sistemas esquecidos antes de um invasor.',
    objectives: [
      'Definir os campos de um inventário que ajudam a decidir uma correção',
      'Cruzar três fontes para achar máquinas desconhecidas, fantasmas e sem dono',
      'Mapear a superfície exposta da própria organização sem depender da memória das pessoas',
    ],
    sections: [
      {
        heading: 'A bomba d\'água ligada ao celular',
        body: [
          'Julho de 2026. A CISA, agência americana de cibersegurança, observa ataques a mais de 100 entidades de água e esgoto. O alvo comum são **CLPs**, pequenos computadores que comandam bombas e válvulas, ligados direto à internet por um modem celular.',
          'Os invasores trocam endereços e senhas dos aparelhos. Operadores deixam de ver e de controlar o processo.',
          'A orientação publicada começa por uma pergunta simples: **o que é seu e responde na internet?** Inclusive o que um fornecedor instalou.',
        ],
      },
      {
        heading: 'O ciclo e as palavras dele',
        body: [
          'Gestão de vulnerabilidades é um ciclo com cinco passos: descobrir o que existe, procurar falhas, decidir a ordem, corrigir e conferir. Esta aula cuida do primeiro. As três seguintes cuidam dos outros. Um erro aqui se repete em todos.',
          'Algumas palavras se confundem no dia a dia. Combine o significado antes de discutir números com alguém.',
        ],
        table: {
          headers: ['Palavra', 'O que é', 'Exemplo'],
          rows: [
            ['Ativo', 'Algo que a organização usa e precisa cuidar', 'O servidor da loja, o modem da bomba'],
            ['Vulnerabilidade', 'Uma fraqueza que alguém pode explorar', 'Um programa que aceita comandos sem senha'],
            ['CVE', 'O número público de uma vulnerabilidade conhecida', 'CVE-2021-44228, a Log4Shell'],
            ['Achado', 'Uma falha apontada em um ativo específico', 'Log4Shell no servidor de notas'],
            ['Exposição', 'Quem consegue chegar até o ativo', 'Qualquer pessoa na internet'],
          ],
        },
        callout: {
          type: 'info',
          title: 'Nem toda falha tem CVE',
          text: 'Uma senha de fábrica, um painel aberto ou um compartilhamento liberado para todos não recebem número. O CVE identifica falhas em produtos. As falhas de configuração são suas, e nenhum fabricante vai avisar.',
        },
      },
      {
        heading: 'Um inventário para usar às 3h da manhã',
        body: [
          'Muitas empresas têm uma lista de computadores para fins contábeis: número de patrimônio, data da compra e sala. Ela não responde às perguntas de uma emergência. Imagine que saiu uma falha grave em um produto. O que você precisa saber nos próximos vinte minutos?',
        ],
        bullets: [
          '**Onde está?** Nome, endereço e ambiente: produção, teste ou desenvolvimento.',
          '**O que roda ali?** Sistema, programas e versões, com a data em que isso foi verificado.',
          '**Quem alcança?** Internet, parceiros, rede interna ou só a própria máquina.',
          '**Quem decide?** Uma pessoa ou equipe com autoridade para parar o serviço. "TI" não atende o telefone.',
          '**O que quebra se parar?** O processo de negócio que depende dele e a importância desse processo.',
          '**Até quando tem suporte?** A data em que o fabricante para de publicar correções.',
        ],
      },
      {
        heading: 'Três listas que nunca combinam',
        body: [
          'Nenhuma fonte enxerga tudo. A planilha sabe quem é o dono, mas envelhece. A varredura vê o que responde agora, mas não sabe para que serve. O provedor de nuvem conhece cada máquina que você paga, e ignora o servidor embaixo da mesa. A solução é **cruzar** as fontes e tratar cada diferença como uma pergunta.',
          'Uma máquina que aparece na rede e não está na planilha é **desconhecida**: pode ser um teste esquecido, um equipamento de fornecedor ou um invasor. Uma que está na planilha e não aparece na rede é um **fantasma**: foi desligada, mudou de nome ou está em uma rede que a varredura não alcança. O terceiro caso é o mais perigoso, porque parece coberto.',
        ],
        diagram: {
          title: 'uma máquina desconhecida vira um ativo com dono',
          actors: ['Varredura', 'Inventário', 'Analista', 'Equipes'],
          steps: [
            { from: 0, to: 1, label: '10.8.0.77 respondeu hoje' },
            { from: 1, to: 2, label: 'Não está na lista', tone: 'attack' },
            { from: 2, to: 3, label: 'De quem é? Prazo: 2 dias' },
            { from: 3, to: 2, label: 'Teste de 2024, sem uso' },
            { from: 2, to: 0, label: 'Desligar e varrer de novo', tone: 'defense' },
            { from: 0, to: 1, label: 'Não responde mais. Encerrado', tone: 'defense' },
          ],
          caption: 'Se ninguém responder no prazo, isole a máquina da rede. O dono costuma aparecer em minutos. Combine essa regra com a direção antes de usá-la.',
        },
      },
      {
        heading: 'A superfície de ataque vista de fora',
        body: [
          '**Superfície de ataque** é tudo o que um estranho consegue tocar. Para mapear a sua, comece pelo que já é público e termine com um teste autorizado. A ordem importa: os primeiros passos não enviam nada aos servidores.',
        ],
        bullets: [
          '**Seu DNS**: exporte a zona inteira. Nomes como `teste`, `antigo` e `vpn2` contam histórias. A aula B2.2 mostra o risco dos registros órfãos.',
          '**Transparência de certificados**: registros públicos guardam cada certificado emitido para o seu domínio, inclusive o do sistema que ninguém mencionou.',
          '**Buscadores de aparelhos**: Shodan, Censys e Shadowserver já varreram a internet. Procure seus endereços neles. Consultar o resultado pronto não toca na sua rede.',
          '**A fatura**: contas de nuvem, hospedagem, modems celulares e domínios. O financeiro conhece sistemas que a TI não conhece.',
          '**Varredura externa**: só com autorização por escrito, a partir de fora, e em todos os seus endereços. As regras estão no módulo 00.',
        ],
      },
      {
        heading: 'Exposto é mais do que "tem IP público"',
        body: [
          'A pergunta útil é: alguém **sem identificação** consegue enviar dados a este ativo por uma rede pública? O portal de VPN está exposto, por definição. O sistema interno publicado por um proxy na nuvem também está, mesmo com endereço privado. O balde de arquivos com link aberto idem.',
          'Vale o contrário. Um servidor com IP público, que só aceita conexões de dois endereços de um parceiro, tem uma exposição bem menor. Anote a exposição como um campo com três ou quatro valores, e não como sim ou não. E registre **como você sabe**: "o firewall deveria bloquear" é uma crença; "testei de fora em 12 de dezembro" é um fato com data.',
          'Trate também os equipamentos que viajam. O notebook que passou três meses na casa de alguém não foi visto por nenhuma varredura do escritório. Um agente instalado na máquina, que se comunica pela internet, cobre esse buraco.',
        ],
      },
      {
        heading: 'O inventário por dentro: programas e componentes',
        body: [
          'Saber que existe um servidor de notas não basta. Você precisa saber que ele roda um programa que usa uma biblioteca que usa outra. A falha pode estar na última. A lista de componentes de um programa se chama **SBOM**, e a aula 04.2 mostra como gerá-la no desenvolvimento.',
          'Para o que você compra pronto, peça a SBOM ao fornecedor e guarde o contato de segurança dele. Quando isso não existir, registre pelo menos produto, versão e fabricante. Assim, no dia da notícia, a pergunta "usamos isso?" vira uma busca, e não uma reunião.',
        ],
      },
      {
        heading: 'Sistemas que ninguém mais corrige',
        body: [
          'Todo produto tem uma data em que o fabricante para de publicar correções. Depois dela, cada falha nova fica aberta para sempre. O risco cresce nos equipamentos de **borda**, como roteadores, firewalls e portais de VPN, que ficam na internet e se conectam a tudo por dentro.',
          'Em fevereiro de 2026, a CISA publicou uma diretiva só para isso, a BOD 26-02, que manda as agências federais civis eliminarem equipamentos de borda sem suporte. A ideia serve a qualquer empresa. Ponha a data de fim de suporte no inventário e crie um alerta com doze meses de antecedência, que é o tempo de orçar e trocar. Na compra, pergunte por quantos anos haverá correções. Um aparelho barato com dois anos de suporte pode sair caro.',
        ],
      },
      {
        heading: 'Manter vivo: frequência, dono e baixa',
        body: [
          'Um inventário feito uma vez por ano nasce errado em janeiro e está inútil em março. Como referência de ritmo, a diretiva BOD 23-01 pede às agências americanas uma descoberta automática de ativos a cada **7 dias** e uma busca de vulnerabilidades a cada **14 dias**.',
          'Mais importante do que a ferramenta é ligar o inventário às rotinas que já existem. Máquina nova só entra em produção com os campos preenchidos. Funcionário que sai transfere os sistemas de que é dono. Contrato encerrado gera a retirada do equipamento, do registro de DNS e da regra no firewall. A **baixa** é a etapa mais esquecida: o sistema antigo continua ligado "por garantia" e deixa de ser corrigido, porque oficialmente não existe.',
        ],
      },
    ],
    workedExample: {
      title: 'cruzar planilha, rede e internet',
      intro: 'Vamos comparar três fontes de uma empresa fictícia e transformar as diferenças em uma lista de perguntas. Os nomes vêm escritos de formas diferentes, como acontece na vida real.',
      steps: [
        {
          text: 'Reúna as fontes. A planilha tem dono e importância. A varredura interna viu quem respondeu. A externa, feita de fora e com autorização, viu o que a internet alcança.',
          code: `planilha = {
    "LOJA": ("Vendas", "alta"),
    "folha": ("RH", "alta"),
    "intranet": ("TI", "media"),
    "wiki": ("", "baixa"),
    "backup01": ("TI", "alta"),
}
rede_interna = ["loja.ipe.example", "folha.ipe.example", "wiki.ipe.example",
                "intranet.ipe.example", "teste-pix.ipe.example"]
internet = ["loja.ipe.example", "wiki.ipe.example", "teste-pix.ipe.example",
            "vpn2.ipe.example"]`,
        },
        {
          text: 'Escreva os nomes do mesmo jeito antes de comparar. Sem isso, `LOJA` e `loja.ipe.example` viram duas máquinas.',
          code: `def nome(x):
    return x.lower().split(".")[0]

lista = {nome(k): v for k, v in planilha.items()}
dentro, fora = set(map(nome, rede_interna)), set(map(nome, internet))`,
        },
        {
          text: 'Faça uma pergunta por diferença. Cada problema soma pontos, e o que está na internet pesa mais.',
          code: `def problemas(m):
    dono = lista.get(m, ("", ""))[0]
    p = []
    if m not in lista:
        p.append((3, "desconhecida"))
    elif not dono:
        p.append((2, "sem dono"))
    if p and m in fora:
        p.append((3, "exposta na internet"))
    if m in lista and m not in dentro | fora:
        p.append((2, "não respondeu: desligada ou fora do alcance?"))
    return p

todas = set(lista) | dentro | fora
fila = sorted(((sum(n for n, _ in problemas(m)), m) for m in todas if problemas(m)),
              key=lambda x: (-x[0], x[1]))
for pontos, m in fila:
    print(pontos, m.ljust(10), "; ".join(t for _, t in problemas(m)))
print(f"{len(todas)} máquinas, {len(fila)} com perguntas em aberto")`,
        },
        { text: 'A saída começa por `6 teste-pix desconhecida; exposta na internet` e `6 vpn2 desconhecida; exposta na internet`. Depois vêm `5 wiki sem dono; exposta na internet` e `2 backup01 não respondeu: desligada ou fora do alcance?`. A última linha diz `7 máquinas, 4 com perguntas em aberto`.' },
      ],
      conclusion: 'Repare em `backup01`. A planilha diz que é importante, e a rede não a vê. Se ela existe em uma rede separada, a varredura tem um ponto cego justamente em cima das cópias de segurança. Os pontos servem só para ordenar a conversa. Eles não medem risco.',
    },
    commonErrors: [
      {
        error: 'Confiar só na planilha preenchida à mão',
        consequence: 'O servidor criado para um teste fica fora de todas as varreduras e de todas as correções.',
        detection: 'Escolha dez endereços que responderam na rede hoje e procure cada um no inventário. Conte quantos faltam.',
      },
      {
        error: 'Registrar um departamento, e não uma pessoa ou plantão, como dono',
        consequence: 'Na emergência, ninguém se sente autorizado a parar o sistema, e a correção espera a segunda-feira.',
        detection: 'Ligue agora para o contato de três sistemas importantes. Pergunte se a pessoa pode autorizar uma parada.',
      },
      {
        error: 'Desligar o serviço e deixar os restos',
        consequence: 'O registro de DNS, a regra do firewall e a conta de serviço continuam valendo, à espera de quem os ache.',
        detection: 'Pegue o último sistema aposentado e procure o nome dele no DNS, nas regras do firewall e na lista de contas.',
      },
    ],
    realWorldCase: {
      title: 'Log4Shell: procurar uma peça sem lista de clientes',
      year: '2021',
      target: 'Organizações no mundo todo que usavam a biblioteca Log4j',
      cveOrRef: 'CVE-2021-44228, relatório do Cyber Safety Review Board (2022)',
      impact: 'Um único departamento do governo americano relatou 33 mil horas de trabalho na resposta. O comitê que investigou o caso concluiu que versões vulneráveis continuarão em sistemas por muitos anos, talvez uma década ou mais.',
      attackVector: 'A biblioteca, usada por milhares de programas para gravar registros, interpretava certos textos recebidos e buscava código em outro servidor. Bastava fazer o programa registrar um texto preparado. Fabricantes e empresas correram para descobrir onde a peça estava, porque não havia uma lista de quem a usava.',
      lesson: 'O custo maior foi localizar, e não corrigir. Quem já sabia listar os próprios programas e componentes começou pela correção.',
    },
    quickCheck: {
      question: 'Uma varredura mostra uma máquina que não está no inventário. Ela responde na internet e ninguém sabe de quem é. Qual é o próximo passo?',
      options: [
        'Cadastrar com o dono "TI" e incluí-la na varredura do próximo mês.',
        'Procurar o dono com prazo curto e isolá-la se ninguém responder.',
        'Aplicar todas as correções disponíveis e deixar a máquina no ar.',
        'Apagar a máquina logo, já que ninguém pediu para que ela existisse.',
      ],
      correctIndex: 1,
      explanation: 'O prazo curto limita a exposição, e o isolamento pode ser desfeito. Um dono genérico só esconde o problema. Corrigir mantém no ar algo sem utilidade conhecida, e apagar pode destruir um serviço necessário ou uma prova de invasão.',
    },
    extraChecks: [
      {
        question: 'Um servidor importante consta na planilha, mas nunca aparece nas varreduras. Qual hipótese merece ser testada primeiro?',
        options: [
          'Ele está seguro, porque um sistema que não responde não pode ser atacado.',
          'A planilha está errada, e a linha dele pode ser removida sem mais testes.',
          'Ele está em uma rede que a varredura não alcança e segue sem verificação.',
          'A ferramenta o ignorou porque ele já tem todas as correções instaladas.',
        ],
        correctIndex: 2,
        explanation: 'Um ponto cego em cima de algo importante é a pior das explicações possíveis, e também é comum. Não responder à ferramenta não impede um ataque vindo de outra rede. Ferramentas listam máquinas corrigidas do mesmo jeito.',
      },
      {
        question: 'Qual destes ativos está mais exposto?',
        options: [
          'Um portal de VPN que aceita conexões de qualquer endereço da internet.',
          'Um servidor com IP público que só aceita dois endereços de um parceiro.',
          'Um banco de dados que só é acessível a partir da rede dos servidores.',
          'Uma impressora com senha de fábrica, que atende somente um andar.',
        ],
        correctIndex: 0,
        explanation: 'A exposição depende de quem consegue chegar sem se identificar. O portal recebe pacotes do mundo inteiro por projeto. O IP público filtrado, o banco interno e a impressora têm um público bem menor, embora a senha de fábrica precise mudar.',
      },
      {
        question: 'Por que consultar registros de certificados e o próprio DNS antes de fazer uma varredura externa?',
        options: [
          'Porque eles informam quais serviços têm vulnerabilidades conhecidas.',
          'Porque eles dispensam a autorização necessária para varrer a rede.',
          'Porque eles listam também os sistemas que não têm nome na internet.',
          'Porque eles revelam nomes esquecidos sem enviar nada aos servidores.',
        ],
        correctIndex: 3,
        explanation: 'São fontes já prontas, que mostram nomes como `teste` e `vpn2`. Elas não dizem se há falhas, não autorizam nenhum teste e não enxergam o que nunca teve nome nem certificado.',
      },
      {
        question: 'O firewall da filial perde o suporte do fabricante em 14 meses e funciona bem. O que fazer agora?',
        options: [
          'Esperar a data e então decidir, porque o equipamento ainda é corrigido.',
          'Registrar a data e pôr a troca no próximo orçamento, com responsável.',
          'Desligá-lo já, porque um produto perto do fim de suporte não é seguro.',
          'Mantê-lo sem prazo, reforçando a senha de administração do equipamento.',
        ],
        correctIndex: 1,
        explanation: 'Comprar, testar e instalar leva meses, e 14 é um prazo confortável. Hoje ele ainda recebe correções, então não há urgência em desligar. Depois da data, uma senha forte não fecha uma falha nova no próprio equipamento.',
      },
    ],
    sources: [
      { title: 'CISA: redução da exposição na internet', url: 'https://www.cisa.gov/resources-tools/resources/exposure-reduction' },
      { title: 'CISA BOD 23-01: visibilidade de ativos e detecção de vulnerabilidades', url: 'https://www.cisa.gov/news-events/directives/bod-23-01-improving-asset-visibility-and-vulnerability-detection-federal-networks' },
      { title: 'CISA BOD 26-02: equipamentos de borda sem suporte', url: 'https://www.cisa.gov/news-events/directives/bod-26-02-mitigating-risk-end-support-edge-devices' },
      { title: 'Cyber Safety Review Board: relatório sobre o Log4j', url: 'https://www.cisa.gov/resources-tools/resources/csrb-review-december-2021-log4j-event' },
    ],
  },
  {
    id: 'l-20-02',
    title: 'Varredura: Separar a Falha do Alarme Falso',
    durationMin: 50,
    difficulty: 'Intermediário',
    reviewedAt: '2026-12-27',
    summary: 'O que uma ferramenta de varredura realmente testou, por que ela erra para os dois lados e como confirmar um achado com o menor teste possível.',
    objectives: [
      'Escolher entre varredura autenticada e não autenticada para cada pergunta',
      'Reconhecer uma correção aplicada pela distribuição sem mudança no número principal',
      'Validar um achado com evidência, sem causar dano nem coletar dados de sobra',
    ],
    sections: [
      {
        heading: 'O número que não mudou',
        body: [
          '1º de julho de 2024. O projeto OpenSSH publica a versão 9.8 e corrige uma falha crítica, apelidada de **regreSSHion**, que atinge da 8.5p1 à 9.7p1. Equipes do mundo todo varrem suas redes.',
          'O Debian 12 usava a 9.2. Em vez de trocar o programa, ele aplicou só o conserto. O pacote corrigido se chama `9.2p1-2+deb12u3`. Continua sendo a **9.2**.',
          'Uma ferramenta que lê apenas "9.2" acusa a máquina corrigida para sempre. Quem confia nela sem conferir perde a semana.',
        ],
      },
      {
        heading: 'Por fora e por dentro',
        body: [
          'A varredura **não autenticada** olha pela rede, como um estranho. A **autenticada** entra na máquina com uma conta, ou usa um agente instalado, e lê a lista de pacotes e as configurações. Elas respondem a perguntas diferentes, e um bom programa usa as duas.',
        ],
        table: {
          headers: ['Ponto', 'Não autenticada', 'Autenticada'],
          rows: [
            ['Pergunta', 'O que um estranho vê daqui?', 'O que está instalado aqui?'],
            ['Enxerga bem', 'Portas abertas e serviços expostos', 'Versões exatas, inclusive de programas sem porta'],
            ['Não enxerga', 'Navegador, bibliotecas e programas locais', 'Se o firewall deixa alguém chegar até o serviço'],
            ['Erro típico', 'Adivinhar pela versão anunciada', 'Achar que o pacote instalado é o que está rodando'],
            ['Cuidado', 'O resultado muda conforme a rede de origem', 'A conta usada vale muito: proteja-a'],
          ],
        },
      },
      {
        heading: 'Como a ferramenta chega à conclusão',
        body: [
          'Um achado é o fim de uma dedução, e o relatório costuma mostrar só o fim. Procure o campo que explica o método. Em geral, é um destes: **leu a versão** anunciada, **leu a lista de pacotes**, **provocou um comportamento** e observou a resposta, ou **leu uma configuração**.',
          'A leitura de versão é a mais barata e a que mais erra. O teste de comportamento é o mais confiável, mas nem sempre existe um que seja seguro. Quando o relatório não diz o método, assuma o mais fraco.',
        ],
        diagram: {
          title: 'o mesmo servidor, duas conclusões',
          actors: ['Ferramenta', 'Serviço', 'Lista de pacotes', 'Analista'],
          steps: [
            { from: 0, to: 1, label: 'Que versão é você?' },
            { from: 1, to: 0, label: '9.2' },
            { from: 0, to: 3, label: 'Vulnerável: 9.2 é menor que 9.8', tone: 'attack' },
            { from: 3, to: 2, label: 'Qual é o pacote exato?' },
            { from: 2, to: 3, label: '9.2p1-2+deb12u10' },
            { from: 3, to: 3, label: 'Corrigido desde a deb12u3', tone: 'defense' },
          ],
          caption: 'A ferramenta não mentiu sobre a versão. Ela não tinha a informação que decide o caso.',
        },
      },
      {
        heading: 'Correção trazida para trás',
        body: [
          'Distribuições como Debian, Ubuntu e Red Hat prometem estabilidade. Quando surge uma falha, elas retiram o conserto da versão nova e o aplicam na versão antiga que já entregam. O nome disso é **backport**. O programa se comporta como antes, sem a falha.',
          'O número principal não muda. Muda a parte final do pacote, que pertence à distribuição. Por isso, compare a versão **completa** com a que consta no aviso da própria distribuição, e não com a do projeto original. O Debian mantém uma página por CVE, com a versão corrigida em cada edição. O histórico do pacote, em `/usr/share/doc/<pacote>/changelog.Debian.gz`, também cita os CVEs.',
          'Cuidado com a comparação. Para um programa que compara textos, `deb12u10` vem antes de `deb12u3`, porque "1" vem antes de "3". Use o comparador do sistema: `dpkg --compare-versions`.',
        ],
      },
      {
        heading: 'O erro silencioso: a falha que não apareceu',
        body: [
          'O falso positivo irrita, e por isso alguém reclama dele. O **falso negativo** não aparece em relatório nenhum. Procure por ele de propósito.',
        ],
        bullets: [
          '**A senha da varredura falhou.** A ferramenta entrou em 40 de 100 máquinas e examinou as outras 60 só por fora. O relatório delas parece ótimo.',
          '**O pacote é novo, e o processo é velho.** A atualização trocou o arquivo no disco, mas o programa antigo continua na memória até alguém reiniciá-lo.',
          '**A porta ficou de fora.** Muitas configurações padrão testam só as portas mais comuns.',
          '**O programa não veio do gerenciador de pacotes.** Foi copiado à mão ou está dentro de um container, e a lista não o mostra.',
          '**A ferramenta estava desatualizada.** Ela só encontra o que já conhece.',
        ],
        callout: {
          type: 'warning',
          title: 'Um relatório vazio precisa de prova',
          text: 'Antes de comemorar "zero achados", confira quantas máquinas foram alcançadas, em quantas a conta entrou e de que data é a base da ferramenta. Uma varredura que não conseguiu ver nada também mostra zero.',
        },
      },
      {
        heading: 'Validar: o menor teste que resolve a dúvida',
        body: [
          'Validar não é invadir. Você quer transformar "parece" em "é" ou "não é" com o menor impacto. Suba um degrau por vez e pare no primeiro que responder.',
        ],
        bullets: [
          '**Ler**: versão completa do pacote, configuração e histórico. Não altera nada, e resolve a maior parte dos casos.',
          '**Perguntar**: uma requisição comum, que qualquer cliente faria. A página existe? O serviço responde sem senha?',
          '**Comparar**: repetir com um valor inventado. Se `/admin` e `/xyz123` devolvem a mesma página, o código 200 não prova que existe um painel.',
          '**Demonstrar**: usar a falha de forma inofensiva, para ler um arquivo de prova criado por você. Exige autorização que cite esse tipo de teste.',
        ],
      },
      {
        heading: 'Evidência e classificação',
        body: [
          'Registre o comando, a hora, a origem e a resposta. Outra pessoa precisa conseguir repetir. Se o serviço entrega dados sem senha, pare no primeiro sinal: o nome da instância prova o acesso tão bem quanto mil clientes, e não cria um segundo vazamento.',
          'Feche cada achado com uma de três classes. **Verdadeiro**: a falha existe e pode ser usada. **Falso**: a falha não existe ali. **Mitigado**: o programa tem a falha, mas algo impede o uso, como um módulo desligado. O mitigado continua na fila, com menos pressa. A proteção pode ser desfeita por alguém que não sabe por que ela existe.',
          'Se marcar um falso positivo na ferramenta, escreva o motivo e uma validade. Uma marca sem prazo esconde a falha verdadeira que surgir depois, no mesmo lugar.',
        ],
      },
      {
        heading: 'De onde vêm os dados, e o que mudou em 2026',
        body: [
          'O programa **CVE** dá um número a cada falha. Ele é operado pela MITRE e pago pela CISA. Em abril de 2025, o contrato quase venceu sem renovação. Segundo a imprensa especializada, um novo acordo afastou esse risco no início de 2026.',
          'A **NVD**, do NIST, acrescentava nota de gravidade e lista de produtos a todos os CVEs. Os envios cresceram 263% entre 2020 e 2025, e a conta não fechou. Desde 15 de abril de 2026, o NIST detalha primeiro as falhas com exploração confirmada pela CISA, as de programas usados pelo governo americano e as de programas críticos. O restante é publicado, mas pode ficar **sem análise**.',
          'Para você, isso significa que falta de nota não é nota baixa. Combine fontes: o aviso do fabricante, a sua distribuição, os dados que a CISA acrescenta aos CVEs e a **EUVD**, base europeia mantida pela ENISA e aberta ao público desde maio de 2025.',
        ],
      },
      {
        heading: 'Ritmo, cobertura e cuidado para não derrubar',
        body: [
          'Falhas novas surgem todos os dias, e sua rede também muda. Uma varredura por trimestre responde ao auditor, e não ao atacante. Mire em uma ou duas por semana na borda e em pelo menos uma a cada quinze dias no resto. Agentes tornam isso quase contínuo. Rode também depois de mudanças grandes e quando sair uma falha importante.',
          'Comece devagar. Impressoras antigas e equipamentos industriais podem travar com uma simples varredura de portas. Teste em poucos, avise os donos, combine horários e deixe os perfis agressivos para ambientes de teste. A ferramenta concentra credenciais e um mapa das suas fraquezas: proteja-a como um servidor crítico e dê a ela contas só de leitura.',
          'Por fim, agrupe. Oitocentos achados podem ser 30 causas: uma imagem de sistema desatualizada, um programa esquecido em todas as máquinas. Quem corrige precisa de uma lista de **ações**, e não de uma lista de CVEs.',
        ],
      },
    ],
    workedExample: {
      title: 'comparar versões como a distribuição compara',
      intro: 'Vamos reproduzir o erro da ferramenta e a correção dele com os dados públicos do regreSSHion no Debian 12. A falha foi corrigida no pacote `1:9.2p1-2+deb12u3`.',
      steps: [
        {
          text: 'Comece pelo raciocínio ingênuo: comparar só o número principal com a versão corrigida pelo projeto original.',
          code: `import re

def ingenua(pacote):
    numero = re.search(r"(\\d+)\\.(\\d+)p", pacote)
    return "vulnerável" if tuple(map(int, numero.groups())) < (9, 8) else "corrigido"`,
        },
        {
          text: 'Agora a regra do Debian. A versão tem época, número original e revisão. Cada parte é lida em pedaços alternados de texto e número. O `~` vem antes de tudo, até do fim do texto.',
          code: `def chave(parte):
    peso = lambda c: -1 if c == "~" else ord(c) if c.isalpha() else ord(c) + 256
    return [(tuple(map(peso, t)) + (0,), int(n or 0)) for t, n in re.findall(r"(\\D*)(\\d*)", parte)]

def versao(v):
    epoca, _, resto = v.rpartition(":")
    original, _, revisao = resto.rpartition("-")
    return int(epoca or 0), chave(original or revisao), chave(revisao if original else "")

def pela_distribuicao(pacote, corrigida):
    return "vulnerável" if versao(pacote) < versao(corrigida) else "corrigido"`,
        },
        {
          text: 'Compare as duas respostas. A última coluna mostra o que acontece quando alguém compara as versões como se fossem palavras.',
          code: `CORRIGIDA = "1:9.2p1-2+deb12u3"
for p in ["1:9.2p1-2+deb12u2", "1:9.2p1-2+deb12u3", "1:9.2p1-2+deb12u10"]:
    texto = "vulnerável" if p < CORRIGIDA else "corrigido"
    print(p.ljust(20), ingenua(p), "|", pela_distribuicao(p, CORRIGIDA), "|", texto)

assert versao("1.0~rc1") < versao("1.0") < versao("1.0+deb13u1") < versao("1:0.1")`,
        },
        { text: 'A ferramenta ingênua responde `vulnerável` nas três linhas. A regra da distribuição responde `vulnerável`, `corrigido` e `corrigido`. A comparação de textos erra na última, porque põe `u10` antes de `u3`.' },
        { text: 'Em uma máquina Debian, você não precisa deste programa: `dpkg --compare-versions "$(dpkg-query -W -f \'${Version}\' openssh-server)" ge 1:9.2p1-2+deb12u3 && echo corrigido`. Depois confirme que o serviço foi reiniciado após a atualização.' },
      ],
      conclusion: 'O programa responde se o **pacote** contém a correção. Ele não sabe se o processo antigo ainda está na memória nem se alguém instalou outra cópia à mão. A validação completa olha o pacote, o processo e o comportamento.',
    },
    commonErrors: [
      {
        error: 'Encaminhar o relatório bruto da ferramenta para as equipes',
        consequence: 'A equipe acha três alarmes falsos no primeiro dia e para de ler os próximos relatórios.',
        detection: 'Sorteie dez achados do último envio e valide à mão. Se mais de dois forem falsos, valide antes de enviar.',
      },
      {
        error: 'Não conferir se a conta da varredura conseguiu entrar',
        consequence: 'As máquinas em que a senha falhou parecem as mais seguras da empresa.',
        detection: 'Procure no relatório a taxa de autenticação. Compare a média de achados de quem autenticou com a de quem não autenticou.',
      },
      {
        error: 'Atualizar o pacote e não reiniciar o serviço',
        consequence: 'O programa vulnerável continua atendendo, e a lista de pacotes diz que está tudo certo.',
        detection: 'Compare a hora de início do processo, com `ps -eo lstart,cmd`, com a data da atualização em `/var/log/dpkg.log`.',
      },
    ],
    realWorldCase: {
      title: 'regreSSHion: a falha antiga que voltou',
      year: '2024',
      target: 'Servidores Linux com OpenSSH',
      cveOrRef: 'CVE-2024-6387, Debian DSA-5724-1',
      impact: 'A falha podia dar controle total do servidor a um estranho. O projeto informou que o ataque foi demonstrado em sistemas de 32 bits, com média de 6 a 8 horas de conexões contínuas em laboratório. Em 64 bits, ainda não havia demonstração na data do aviso.',
      attackVector: 'Uma mudança no código, feita anos antes, desfez a correção de uma falha de 2006. O atacante abre muitas conexões e tenta acertar um instante exato, quando o servidor trata mal o fim do prazo de login.',
      lesson: 'O número principal enganava nos dois sentidos. O Debian 12 corrigido continuou na 9.2, e o Debian 11, com uma versão mais antiga, nunca teve a falha. Consulte a página da distribuição antes de concluir.',
    },
    quickCheck: {
      question: 'A ferramenta diz que um servidor é vulnerável porque anuncia a versão 2.4.1, e a correção saiu na 2.4.9. O sistema vem de uma distribuição estável. O que verificar?',
      options: [
        'Se a versão completa do pacote já contém a correção da distribuição.',
        'Se outra ferramenta de varredura, de outra marca, repete o mesmo aviso.',
        'Se o servidor foi reiniciado depois da data em que a 2.4.9 foi lançada.',
        'Se a nota de gravidade é alta o bastante para justificar uma checagem.',
      ],
      correctIndex: 0,
      explanation: 'A distribuição pode ter aplicado o conserto na 2.4.1. O final da versão do pacote e o histórico respondem. Outra ferramenta que leia o mesmo anúncio repete o engano, e a nota descreve a falha, não a presença dela.',
    },
    extraChecks: [
      {
        question: 'A varredura autenticada mostra o pacote corrigido. A página que a correção deveria remover continua respondendo. Qual é a explicação mais provável?',
        options: [
          'A distribuição publicou o pacote com o número certo, mas sem a correção.',
          'A página é um falso positivo, pois a lista de pacotes é a fonte confiável.',
          'O firewall guardou uma cópia da página e a entrega no lugar do serviço.',
          'O processo antigo segue na memória, porque ninguém reiniciou o serviço.',
        ],
        correctIndex: 3,
        explanation: 'Atualizar troca o arquivo no disco. O programa em execução só muda quando reinicia. O comportamento observado vale mais do que a lista, um firewall comum não guarda páginas, e um pacote defeituoso é possível, mas raro.',
      },
      {
        question: 'Um relatório aponta "painel de administração em /admin" porque a resposta foi 200. Qual teste resolve a dúvida com menos impacto?',
        options: [
          'Tentar entrar no painel com as senhas de fábrica mais conhecidas.',
          'Reiniciar o servidor e repetir a varredura completa no dia seguinte.',
          'Pedir um caminho inventado e comparar o conteúdo das duas respostas.',
          'Consultar a nota CVSS do achado e descartá-lo se ela for menor que 7.',
        ],
        correctIndex: 2,
        explanation: 'Se um endereço que não existe devolve a mesma página com 200, o código não prova nada. Testar senhas é intrusivo e pressupõe o painel. Reiniciar não traz informação nova, e a nota não diz se o achado é real.',
      },
      {
        question: 'Dois relatórios: a máquina A tem 60 achados, e a B, nenhum. O que conferir antes de concluir que a B está melhor?',
        options: [
          'Se a B é mais nova, pois máquinas novas não têm vulnerabilidades.',
          'Se a conta da varredura conseguiu entrar nas duas máquinas.',
          'Se a B tem mais memória, o que acelera o trabalho da ferramenta.',
          'Se os 60 achados da A são todos de gravidade baixa ou média.',
        ],
        correctIndex: 1,
        explanation: 'Quando a autenticação falha, a ferramenta vê só o lado de fora, e o relatório encolhe. Máquinas novas podem nascer com imagens antigas. A gravidade dos achados da A não explica o silêncio da B.',
      },
      {
        question: 'Um CVE publicado há dois meses aparece na NVD sem nota de gravidade. Como interpretar isso em dezembro de 2026?',
        options: [
          'O NIST pode não ter analisado o caso; busque outras fontes.',
          'O NIST avaliou o caso e concluiu que a gravidade é nula.',
          'O CVE foi cancelado, porque todo registro válido traz nota.',
          'O produto afetado não é vendido nos EUA, então pode esperar.',
        ],
        correctIndex: 0,
        explanation: 'Desde abril de 2026, o NIST detalha primeiro alguns grupos de falhas, e o restante pode ficar sem análise. A ausência não equivale a zero nem a cancelamento, e não depende do país de venda.',
      },
    ],
    lab: {
      id: '13A',
      title: 'Seis achados, quantos são verdade?',
      minutes: 75,
      requirement: 'Docker',
      path: 'labs/vulnerabilidades',
      safety: 'a empresa, os programas e as falhas são fictícios, e o container roda sem rede. O servidor de arquivos só entrega, fora da pasta pública, um arquivo de prova. Repita estes testes apenas em sistemas seus ou com autorização por escrito.',
      goal: 'Uma ferramenta entregou seis achados sobre quatro servidores. Alguns são verdadeiros, outros são alarmes falsos, e um serviço passou despercebido. Você vai validar cada achado à mão e apresentar a evidência.',
      steps: [
        {
          text: 'Baixe o repositório e suba o laboratório.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/vulnerabilidades
docker compose up --build -d --wait`,
        },
        {
          text: 'Entre no container e leia o relatório. Sublinhe, em cada achado, o que a ferramenta **observou** e o que ela **deduziu**.',
          code: `docker exec -it -u aluno sentinela-achados bash
cat /lab/relatorio.txt`,
        },
        { text: 'Olhe por dentro, como administrador: `dpkg -l`, `zcat /usr/share/doc/<pacote>/changelog.Debian.gz` e os arquivos em `/etc`. Anote uma hipótese por achado.' },
        { text: 'Olhe por fora, como a rede: `curl` e `nc`. Use `curl --path-as-is` quando o caminho tiver `..`, e o comando `AJUDA` no serviço `chaves`. Faça o menor teste que confirme ou derrube a hipótese.' },
        { text: 'Descubra o que a ferramenta não viu. Releia o cabeçalho do relatório: que portas ela testou?' },
        { text: 'Em outro terminal, no seu computador, preencha `respostas/respostas.txt`. O `README.md` explica que evidência vale para cada classe. Confira quantas vezes quiser.', code: 'docker exec -u aluno sentinela-achados python3 /lab/conferir.py' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'a tabela com os seis achados, a classe, o comando e a evidência de cada um, a porta esquecida e duas mudanças que você faria na configuração da varredura. O verificador precisa mostrar 13 de 13.',
    },
    sources: [
      { title: 'OpenSSH 9.8: notas da versão', url: 'https://www.openssh.com/txt/release-9.8' },
      { title: 'Debian: situação do CVE-2024-6387', url: 'https://security-tracker.debian.org/tracker/CVE-2024-6387' },
      { title: 'Red Hat: correções trazidas para versões antigas', url: 'https://access.redhat.com/security/updates/backporting' },
      { title: 'NIST: mudança na operação da NVD (abril de 2026)', url: 'https://www.nist.gov/news-events/news/2026/04/nist-updates-nvd-operations-address-record-cve-growth' },
      { title: 'ENISA: lançamento da base europeia EUVD', url: 'https://www.enisa.europa.eu/news/consult-the-european-vulnerability-database-to-enhance-your-digital-security' },
    ],
  },
  ...vulnLessonsPart2,
];

export const vulnModule: CourseModule = {
  id: 'mod-20',
  number: '13',
  title: 'Gestão de Vulnerabilidades',
  subtitle: 'De centenas de falhas a uma fila defensável: inventário, varredura, prioridade e correção conferida, com um laboratório em Docker e outro no navegador.',
  category: 'soc-defesa',
  aiFocus: false,
  icon: 'Bug',
  accentColor: 'teal',
  estimatedHours: 190 / 60,
  tags: ['Inventário', 'Varredura', 'CVSS 4.0', 'EPSS', 'KEV', 'SSVC', 'Correção'],
  lessons,
};

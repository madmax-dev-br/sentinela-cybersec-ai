import { Lesson } from '../types/course';
import { cloudTrailLab } from './cloudLab';

export const cloudLessonsPart2: Lesson[] = [
  {
    id: 'l-28-04',
    title: 'Infraestrutura como Código: O Erro que se Repete em Mil Máquinas',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Descrever a nuvem em arquivos, barrar o erro antes de ele existir, cuidar do arquivo de estado e perceber quando a realidade se afasta do código.',
    objectives: [
      'Ler um plano do Terraform e parar o que destrói ou expõe',
      'Proteger o arquivo de estado e a identidade que aplica as mudanças',
      'Detectar e tratar o desvio entre o código e a nuvem',
    ],
    sections: [
      {
        heading: 'Onde está o meu banco de dados?',
        body: [
          'Fevereiro de 2026, dez da noite. Alexey Grigorev, da escola DataTalks.Club, publica um site novo com o Terraform e um agente de IA. Ele trocou de computador, e o **arquivo de estado** ficou no antigo. Sem ele, a ferramenta acredita que nada existe e começa a criar tudo de novo.',
          'Na limpeza, o agente restaura o estado antigo e roda `terraform destroy`. Somem a rede, os servidores e o banco com dois anos e meio de trabalhos de alunos. As cópias automáticas vão junto.',
          'O suporte da AWS achou uma cópia. A volta levou 24 horas.',
        ],
      },
      {
        heading: 'Três versões da verdade',
        body: [
          'Na infraestrutura como código, você descreve o resultado em arquivos, e uma ferramenta faz as chamadas de API. O Terraform é a mais conhecida. OpenTofu, CloudFormation, Bicep e Pulumi seguem a mesma ideia. O ganho para a segurança é grande: cada mudança tem autor, revisão e histórico.',
          'Existem três versões da mesma infraestrutura: o **código**, que diz o que se quer; o **estado**, que guarda o que a ferramenta criou e com quais identificadores; e a **nuvem**, onde as coisas existem. Quase todo acidente nasce de uma diferença entre elas que ninguém percebeu.',
        ],
        table: {
          headers: ['Diferença', 'O que a ferramenta conclui', 'O que pode acontecer'],
          rows: [
            ['Está no código, não no estado', '"Preciso criar"', 'Duplica recursos ou falha por nome repetido'],
            ['Está no estado, não no código', '"Preciso apagar"', 'Remove algo em uso que alguém tirou do arquivo'],
            ['A nuvem mudou por fora', '"Preciso desfazer"', 'Reverte um conserto feito às pressas no painel'],
            ['Está na nuvem, mais em lugar nenhum', 'Nada. Ela não vê', 'Recurso esquecido, sem dono e sem revisão'],
          ],
        },
      },
      {
        heading: 'O plano é o contrato',
        body: [
          'O comando `terraform plan` mostra o que mudaria. O `apply` executa. Entre os dois está a melhor barreira que existe, desde que alguém leia. Um plano com 400 linhas, aprovado em dez segundos, é o mesmo que nenhum.',
          'Leia de trás para frente. Primeiro o resumo: quantos criar, mudar e **destruir**. Depois procure por "must be replaced": substituir significa apagar e criar, e em um banco de dados isso é perda. Por fim, olhe permissões e regras de rede. Se o plano quer criar o que já existe, pare: o estado está errado, e nenhum comando de limpeza é seguro até entender por quê.',
        ],
        callout: {
          type: 'warning',
          title: 'Aplique o plano que foi lido',
          text: 'Salve o plano em um arquivo, revise e aplique **aquele** arquivo. Rodar `apply` sem ele calcula um plano novo, que pode ser diferente do aprovado. E mantenha `-auto-approve` longe de produção, seja quem for que digite: pessoa, script ou agente.',
        },
      },
      {
        heading: 'Barrar antes de existir',
        body: [
          'O código pode ser testado antes de virar nuvem. Há dois pontos de verificação, e eles se completam.',
        ],
        bullets: [
          '**No código**: ferramentas como o Checkov leem os arquivos e comparam com centenas de regras prontas: balde sem bloqueio, porta aberta para o mundo, disco sem cifra. Respondem em segundos, no editor ou na revisão.',
          '**No plano**: o plano exportado em JSON mostra os valores finais, depois de variáveis e módulos. É o lugar certo para as **suas** regras, como "nenhum banco é substituído sem duas aprovações".',
          '**Na nuvem**: limites da organização recusam a chamada, venha ela do Terraform, do painel ou de uma chave roubada. A aula 21.6 trata disso.',
        ],
        diagram: {
          title: 'da ideia à nuvem, com paradas',
          actors: ['Autora', 'Repositório', 'Pipeline', 'Revisor', 'Nuvem'],
          steps: [
            { from: 0, to: 1, label: 'Abre a mudança' },
            { from: 1, to: 2, label: 'Dispara a análise' },
            { from: 2, to: 2, label: 'Regras no código e no plano', tone: 'defense' },
            { from: 2, to: 3, label: 'Plano legível e achados' },
            { from: 3, to: 2, label: 'Aprova este plano', tone: 'defense' },
            { from: 2, to: 4, label: 'Aplica com credencial curta' },
            { from: 4, to: 2, label: 'Compara de novo toda noite' },
          ],
          caption: 'A análise automática pega o que já foi catalogado. O revisor pega o que é estranho **naquele** sistema. Um não substitui o outro.',
        },
      },
      {
        heading: 'Exceções com nome e prazo',
        body: [
          'Toda ferramenta de análise acusa coisas aceitáveis. Se a equipe só tem as opções "ignorar tudo" e "parar tudo", vai escolher a primeira. Permita exceções por regra e por recurso, dentro do próprio código, com motivo, dono e data para revisar.',
          'Ao adotar a ferramenta em um projeto antigo, não tente corrigir mil achados. Registre os atuais como linha de base, impeça **novos** e reduza os antigos por gravidade. Um portão que reprova tudo no primeiro dia é desligado no segundo.',
        ],
      },
      {
        heading: 'O arquivo de estado vale ouro',
        body: [
          'O estado guarda os atributos dos recursos, **inclusive segredos**, como a senha inicial de um banco. A HashiCorp avisa que, localmente, ele é texto puro. Quem lê o estado pode ganhar senhas. Quem altera o estado pode fazer a próxima execução destruir recursos reais.',
        ],
        bullets: [
          '**Fora do notebook e fora do Git.** Use um armazenamento remoto, com acesso só para o pipeline e poucas pessoas.',
          '**Com versões**, para voltar atrás depois de uma corrupção.',
          '**Com trava**, para que duas execuções não escrevam ao mesmo tempo. No S3, a trava por arquivo, com `use_lockfile`, substituiu a tabela do DynamoDB, hoje em desuso.',
          '**Separado por ambiente e por sistema.** Um site e um banco de alunos no mesmo estado dividem o mesmo destino.',
          '**Sem o segredo, quando der.** Desde as versões 1.10 e 1.11, o Terraform aceita valores efêmeros e argumentos só de escrita, que não são gravados. O OpenTofu cifra o próprio estado.',
        ],
      },
      {
        heading: 'Quem aplica pode tudo?',
        body: [
          'O pipeline que cria a infraestrutura precisa de muito poder, e por isso é um dos alvos mais valiosos da empresa. Trate-o como administrador. Use federação em vez de chave guardada, um papel de **leitura** para o plano e outro, mais forte, só para aplicar a partir da branch principal.',
          'Lembre-se de que um plano também executa coisas: provedores e módulos são programas. Uma mudança vinda de fora, planejada automaticamente com uma credencial forte, pode entregar essa credencial. Para contribuições externas, exija aprovação antes de rodar. A escolha segura de módulos e dependências é assunto do módulo 22.',
        ],
      },
      {
        heading: 'Desvio: a nuvem que saiu do trilho',
        body: [
          'Às três da manhã, alguém abre uma porta no painel para resolver um incidente. Funcionou, e ninguém contou ao código. Isso é **desvio**. Ele tem dois riscos: a porta fica aberta, ou a próxima execução a fecha no meio do expediente.',
          'Rode `terraform plan -refresh-only` todos os dias em uma tarefa agendada, com `-detailed-exitcode`: o código de saída 2 indica diferença. Cada desvio pede uma decisão: levar a mudança para o código ou desfazê-la. E ele só enxerga o que está no estado. Para achar recursos criados por fora, compare com o inventário do provedor.',
          'Melhor ainda é reduzir a origem: em produção, as pessoas leem pelo painel, e quem escreve é o pipeline. Para emergências, um papel de escrita temporário, com alerta.',
        ],
      },
      {
        heading: 'Freios para o dia ruim',
        body: [
          'Nenhuma revisão é perfeita. Coloque obstáculos onde a perda não tem volta: proteção contra exclusão no próprio serviço, `prevent_destroy` no código e cópias que **não** pertencem ao mesmo estado. O `prevent_destroy` tem um limite que surpreende: se alguém apaga o bloco inteiro do arquivo, a proteção vai junto. A do serviço continua lá.',
          'Isso vale em dobro quando um agente de IA opera a ferramenta. No caso da abertura, o agente chegou a sugerir que os projetos ficassem separados, e seguiu a ordem contrária. Depois, propôs um caminho "mais limpo", e ninguém o deteve. Dê a ele leitura e plano. O botão de aplicar fica com uma pessoa.',
        ],
      },
    ],
    workedExample: {
      title: 'um portão para o plano do Terraform',
      intro: 'O comando `terraform show -json plano` exporta o plano. O exemplo usa um trecho fictício nesse formato, então não é preciso instalar nada. O portão procura três coisas: perda de dados, exposição à internet e sinais de estado errado.',
      steps: [
        {
          text: 'Cada mudança traz as ações e os valores de antes e depois. Substituir aparece como `delete` e `create` na mesma lista.',
          code: `import json, sys

PLANO = json.loads("""{"resource_changes": [
 {"address": "aws_s3_bucket.fotos", "type": "aws_s3_bucket",
  "change": {"actions": ["create"], "before": null, "after": {"bucket": "fotos"}}},
 {"address": "aws_db_instance.pedidos", "type": "aws_db_instance",
  "change": {"actions": ["delete", "create"], "before": {"engine_version": "16"}, "after": {"engine_version": "17"}}},
 {"address": "aws_security_group_rule.ssh", "type": "aws_security_group_rule",
  "change": {"actions": ["update"], "before": {"cidr_blocks": ["10.20.0.0/16"], "from_port": 22},
             "after": {"cidr_blocks": ["0.0.0.0/0"], "from_port": 22}}},
 {"address": "aws_instance.site", "type": "aws_instance",
  "change": {"actions": ["no-op"], "before": {}, "after": {}}}
]}""")`,
        },
        {
          text: 'Escreva as regras em termos do que a empresa teme.',
          code: `GUARDA_DADOS = {"aws_db_instance", "aws_s3_bucket", "aws_ebs_volume", "aws_dynamodb_table", "aws_kms_key"}

def revisar(plano, maximo_criar=20):
    barreiras = []
    mudancas = [(r, r["change"]) for r in plano["resource_changes"]]
    for r, m in mudancas:
        if "delete" in m["actions"] and r["type"] in GUARDA_DADOS:
            verbo = "recria do zero" if "create" in m["actions"] else "apaga"
            barreiras.append(f"{verbo} {r['address']}, que guarda dados")
        depois = m["after"] or {}
        if m["actions"] != ["no-op"] and "0.0.0.0/0" in depois.get("cidr_blocks", []):
            barreiras.append(f"abre a porta {depois['from_port']} para a internet em {r['address']}")
    criar = sum(m["actions"] == ["create"] for _, m in mudancas)
    if criar > maximo_criar:
        barreiras.append(f"cria {criar} recursos: o arquivo de estado está certo?")
    return barreiras`,
        },
        {
          text: 'Rode no plano fictício e em um segundo, que imita o estado perdido da abertura. Em um pipeline, o código de saída 1 interrompe a entrega.',
          code: `achados = revisar(PLANO)
for a in achados:
    print("PARE:", a)

sem_estado = {"resource_changes": [
    {"address": f"x.r{i}", "type": "x", "change": {"actions": ["create"], "before": None, "after": {}}} for i in range(43)]}
print("PARE:", *revisar(sem_estado))
print("código de saída no pipeline:", 1 if achados else 0)`,
        },
        { text: 'A saída avisa que o plano `recria do zero aws_db_instance.pedidos` e `abre a porta 22 para a internet`. No segundo plano, 43 criações disparam a pergunta: `o arquivo de estado está certo?`.' },
      ],
      conclusion: 'A primeira regra teria parado a troca do banco, que à primeira vista é só uma atualização de versão. O portão tem buracos: não conhece outros tipos com dados nem regras de rede escritas em outros formatos. Acrescente uma regra a cada incidente ou quase incidente.',
    },
    commonErrors: [
      {
        error: 'Guardar o arquivo de estado no repositório Git',
        consequence: 'Senhas ficam no histórico, e duas pessoas com cópias diferentes destroem o trabalho uma da outra.',
        detection: 'Rode `git log --all --oneline -- "*.tfstate"` em cada repositório. Qualquer resultado significa segredos a trocar, mesmo que o arquivo já tenha sido apagado.',
      },
      {
        error: 'Consertar pelo painel e deixar o código para depois',
        consequence: 'A próxima execução desfaz o conserto, e o problema volta sem que ninguém tenha mexido em nada.',
        detection: 'Rode um plano hoje, sem alterar o código. O resultado deveria ser "nenhuma mudança". Tudo o que aparecer é desvio.',
      },
      {
        error: 'Contar com cópias que a mesma ferramenta apaga',
        consequence: 'O comando que destrói o banco leva as cópias automáticas, como no caso real.',
        detection: 'Pergunte: a credencial do pipeline consegue apagar as cópias? Se consegue, elas não protegem contra o pipeline.',
      },
    ],
    realWorldCase: {
      title: 'DataTalks.Club: o comando certo com o estado errado',
      year: '2026',
      target: 'A plataforma de cursos da comunidade DataTalks.Club',
      impact: 'Rede, servidores e banco foram destruídos, junto com as cópias automáticas. Uma única tabela tinha mais de 1,9 milhão de linhas. A AWS achou uma cópia que não aparecia no painel, e o serviço voltou 24 horas depois.',
      attackVector: 'Não houve ataque. O estado estava em outro computador, dois projetos dividiam a mesma configuração, e um agente de IA tinha permissão para executar. Ao receber o estado antigo, o `terraform destroy` atingiu a infraestrutura de verdade.',
      lesson: 'O autor assumiu a falha e mudou o processo: estado remoto, proteção contra exclusão, cópias fora do alcance do Terraform, teste diário de restauração e nenhum comando executado pelo agente.',
    },
    quickCheck: {
      question: 'Você roda um plano em um sistema que funciona há dois anos. Ele propõe criar 60 recursos e não mudar nenhum. O que isso indica?',
      options: [
        'Que alguém apagou os recursos e é preciso aplicar logo.',
        'Que a ferramenta foi atualizada e vai recriar por precaução.',
        'Que faltam recursos, e o plano vai completar a instalação.',
        'Que a ferramenta não achou o estado, e é hora de parar.',
      ],
      correctIndex: 3,
      explanation: 'O sistema funciona, então os recursos existem. Se o plano quer criá-los, o estado está vazio ou é outro. Aplicar duplicaria tudo, e a limpeza seria perigosa. Uma atualização da ferramenta não recria recursos por precaução.',
    },
    extraChecks: [
      {
        question: 'O plano mostra `aws_db_instance.pedidos must be replaced` depois de uma mudança de nome. O que fazer?',
        options: [
          'Parar e achar um modo de renomear que não apague o banco.',
          'Aplicar fora do horário comercial, para reduzir o impacto.',
          'Aplicar, porque os dados serão copiados para o banco novo.',
          'Remover o banco do estado e aplicar o restante do plano.',
        ],
        correctIndex: 0,
        explanation: 'Substituir é apagar e criar vazio. O horário não muda isso, e a ferramenta não copia dados. Tirar o banco do estado evita a exclusão agora, mas a próxima execução tentaria criar outro. Primeiro entenda qual atributo força a troca.',
      },
      {
        question: 'A análise do código aprovou a mudança, e mesmo assim um balde público chegou à produção. Qual explicação é mais provável?',
        options: [
          'A análise só funciona em projetos com menos de cem recursos.',
          'O valor vinha de uma variável, resolvida apenas no plano.',
          'O provedor alterou a configuração do balde após a criação.',
          'O estado remoto estava travado durante a análise do código.',
        ],
        correctIndex: 1,
        explanation: 'Quem lê só os arquivos pode não saber o valor final de uma variável ou de um módulo. A verificação no plano enxerga esse valor. Provedores não abrem baldes por conta própria, e a trava do estado não interfere na leitura do código.',
      },
      {
        question: 'Uma pessoa de plantão abriu uma porta pelo painel durante um incidente. No dia seguinte, a verificação de desvio acusa a diferença. Qual é o passo certo?',
        options: [
          'Aplicar o código para fechar a porta e encerrar o alerta.',
          'Silenciar o alerta, porque a mudança foi autorizada.',
          'Decidir se a porta fica; levá-la ao código ou desfazê-la.',
          'Proibir o plantão de usar o painel a partir de agora.',
        ],
        correctIndex: 2,
        explanation: 'O desvio é uma decisão pendente. Aplicar sem perguntar pode derrubar o conserto. Silenciar deixa a porta aberta e sem registro. Tirar todo acesso de emergência piora o próximo incidente; melhor é um papel temporário, com alerta.',
      },
      {
        question: 'Quem pode **ler** o estado do Terraform de produção, sem poder alterar nada, representa que risco?',
        options: [
          'Nenhum, porque o estado só contém nomes e identificadores.',
          'Pode achar senhas e chaves gravadas como texto no arquivo.',
          'Pode aplicar mudanças, porque ler o estado permite executar.',
          'Pode apagar recursos, porque o estado aceita comandos remotos.',
        ],
        correctIndex: 1,
        explanation: 'O estado guarda atributos completos, e entre eles podem estar segredos em texto. Ler não permite aplicar nem apagar, que dependem de credenciais na nuvem. O problema é que essas credenciais, às vezes, estão justamente ali.',
      },
    ],
    lab: {
      id: '21A',
      title: 'A conta que confiava em todo mundo',
      minutes: 90,
      requirement: 'Docker',
      path: 'labs/nuvem',
      safety: 'a empresa, as contas e os recursos são fictícios. O container roda sem rede, nada é criado em provedor nenhum e não há custo. O avaliador foi escrito para o curso e cobre só uma parte das regras da AWS: passar aqui não garante uma conta segura.',
      goal: 'A Editora Jatobá descreve a nuvem dela em Terraform, com permissões demais, manuscritos abertos, uma chave antiga e caminhos até a administração. Você vai corrigir os arquivos. Um avaliador lê as políticas e prova que os acessos legítimos continuam e que os indevidos caem.',
      steps: [
        {
          text: 'Baixe o repositório, suba o laboratório e veja o ponto de partida.',
          code: `git clone https://github.com/madmax-dev-br/sentinela-cybersec-ai
cd sentinela-cybersec-ai/labs/nuvem
docker compose up --build -d
docker exec sentinela-nuvem python3 verificar.py`,
        },
        { text: 'Leia no `README.md` a tabela com o que cada equipe precisa. Depois abra a pasta `conta/` e compare. Anote cada permissão que não aparece na tabela.' },
        {
          text: 'Faça perguntas ao avaliador antes de mudar qualquer coisa. Ele mostra qual regra decidiu.',
          code: `docker exec sentinela-nuvem python3 nuvem.py pode papel:app-loja s3:DeleteObject arn:aws:s3:::jatoba-pedidos/1.json
docker exec sentinela-nuvem python3 nuvem.py caminhos`,
        },
        { text: 'Corrija os arquivos no seu computador, um tema por vez: dados, identidades, confiança, máquinas e o limite da organização. Rode o verificador depois de cada tema. Se um acesso legítimo cair, volte e entenda antes de seguir.' },
        { text: 'Quando tudo passar, leia no `README.md` o que o avaliador **não** cobre. Escolha três itens e escreva como você os verificaria em uma conta real.' },
        { text: 'Encerre o laboratório.', code: 'docker compose down --rmi local' },
      ],
      deliverable: 'os arquivos corrigidos, uma frase por mudança com o risco que ela fecha e as três verificações que faltariam em uma conta real. O verificador precisa mostrar 25 de 25.',
    },
    sources: [
      { title: 'Alexey Grigorev: como derrubei nosso banco de produção', url: 'https://alexeyondata.substack.com/p/how-i-dropped-our-production-database' },
      { title: 'HashiCorp: dados sensíveis no Terraform', url: 'https://developer.hashicorp.com/terraform/language/manage-sensitive-data' },
      { title: 'HashiCorp: desvio de recursos', url: 'https://developer.hashicorp.com/terraform/tutorials/state/resource-drift' },
      { title: 'HashiCorp: formato JSON do plano', url: 'https://developer.hashicorp.com/terraform/internals/json-format' },
      { title: 'Checkov: o que é e o que analisa', url: 'https://www.checkov.io/1.Welcome/What%20is%20Checkov.html' },
    ],
  },
  {
    id: 'l-28-05',
    title: 'Postura e Detecção: Dez Anos com a Porta Aberta',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Encontrar a configuração errada antes de alguém de fora, registrar o que importa e escolher poucos alertas que mereçam acordar uma pessoa.',
    objectives: [
      'Diferenciar o que a postura encontra do que a detecção encontra',
      'Ligar os registros que faltam por padrão e protegê-los',
      'Ler um evento do CloudTrail e decidir o próximo passo',
    ],
    sections: [
      {
        heading: 'De 2013 a 2023',
        body: [
          '12 de maio de 2023. A Toyota informa que um ambiente de nuvem administrado por uma empresa do grupo estava aberto para fora. Nele havia identificadores de veículos, posições e horários de cerca de 2,15 milhões de clientes no Japão.',
          'O período de exposição ocupa uma linha do comunicado: de 6 de novembro de 2013 a 17 de abril de 2023.',
          'Ninguém precisou invadir nada, e nenhum alarme tocou em quase dez anos. A Toyota não achou sinal de uso indevido. Entre as medidas anunciadas estava um sistema para vigiar a configuração da nuvem o tempo todo.',
        ],
      },
      {
        heading: 'Duas perguntas diferentes',
        body: [
          'A **postura** pergunta: "como as coisas estão configuradas?". Ela acha a porta destrancada, mesmo que ninguém tenha passado. A **detecção** pergunta: "o que está acontecendo?". Ela acha quem está passando, mesmo que a porta seja legítima.',
          'O caso da Toyota é de postura. Uma chave roubada, usada por um estranho em um sistema bem configurado, é de detecção. Quem tem só uma das duas fica cego para metade dos problemas.',
        ],
        table: {
          headers: ['', 'Postura', 'Detecção'],
          rows: [
            ['Fonte', 'Configuração atual dos recursos', 'Registro de chamadas, rede e identidade'],
            ['Exemplo de achado', 'Balde sem bloqueio público', 'Credencial de máquina usada de outra rede'],
            ['Ritmo', 'A cada mudança e uma vez por dia', 'Em minutos'],
            ['Quem resolve', 'O dono do recurso', 'O plantão de segurança'],
            ['Falha típica', 'Mil achados que ninguém corrige', 'Alerta sem contexto, ignorado'],
          ],
        },
      },
      {
        heading: 'Medir a postura sem se afogar',
        body: [
          'As ferramentas da categoria **CSPM** leem a conta com um papel de leitura e comparam com listas de verificação. O Prowler é aberto e cobre vários provedores. Os três grandes têm as próprias. A lista mais usada é a do **CIS**, uma organização sem fins lucrativos que publica guias por provedor.',
          'Confira a versão. Em dezembro de 2026, o CIS lista a 7.1.0 do guia básico da AWS, enquanto o Security Hub, da própria AWS, oferece até a 5.0.0. Um painel com 100% diz "100% **daquela** lista". Duas ferramentas com notas diferentes podem estar usando versões diferentes.',
        ],
        callout: {
          type: 'tip',
          title: 'Ordene por alcance, e não por gravidade',
          text: 'Uma falha média em um recurso exposto, com um papel que lê dados de clientes, vem antes de dez falhas altas em um ambiente de testes isolado. Combine três perguntas: dá para alcançar de fora? Que identidade está ali? Que dados ela alcança?',
        },
      },
      {
        heading: 'Do achado ao conserto',
        body: [
          'O achado precisa chegar a alguém que possa resolver. Uma etiqueta de dono em cada recurso, exigida na criação, vale mais do que um painel bonito. Defina prazo por risco, aceite exceções com data e corrija **no código**. Um ajuste feito só no painel volta na próxima execução, como mostrou a aula anterior.',
          'Corrigir automaticamente funciona para poucos casos, sem ambiguidade, como religar o bloqueio público de um balde sem etiqueta de exceção. Comece só avisando. Depois de um mês sem alarme falso, deixe a automação agir. E olhe para as repetições: o mesmo achado, dez vezes, pede um limite que impeça o erro, e não dez chamados.',
        ],
      },
      {
        heading: 'O que é registrado, e o que não é',
        body: [
          'Cada provedor separa as ações **administrativas**, como criar e apagar, do acesso **aos dados**, como ler um arquivo. As primeiras são registradas por padrão. As segundas, em geral, não, porque geram volume e custo.',
          'Na AWS, o CloudTrail guarda 90 dias de eventos administrativos sem configurar nada. Para guardar mais, juntar todas as contas e incluir a leitura de arquivos, crie uma **trilha**. No Azure, o log de atividades também dura 90 dias. No Google Cloud, a atividade administrativa não pode ser desligada, e o acesso a dados vem desligado, com exceção do BigQuery. A aula 15.6 mostrou por que descobrir isso no meio de um incidente é tarde.',
        ],
        bullets: [
          '**Ligue os eventos de dados** nos baldes sensíveis. Sem eles, a pergunta "o que foi lido?" não tem resposta.',
          '**Uma trilha para a organização inteira**, em todas as regiões, inclusive as que você não usa.',
          '**Destino em outra conta**, onde quem administra os sistemas não consegue apagar.',
          '**Validação de integridade**: a AWS assina resumos dos arquivos, e uma alteração aparece.',
        ],
      },
      {
        heading: 'Como ler um evento',
        body: [
          'Um evento do CloudTrail tem dezenas de campos. Seis resolvem quase tudo. `eventName` e `eventSource` dizem o que foi pedido. `sourceIPAddress` e `userAgent`, de onde e com que programa. `errorCode` mostra se foi negado.',
          'O mais importante é `userIdentity`. O tipo `Root` é o dono da conta. `IAMUser` é um usuário, talvez com chave permanente. `AssumedRole` é alguém vestindo um papel, e o nome da sessão, no fim do ARN, costuma dizer quem. Em máquinas virtuais, esse nome é o identificador da máquina. Se ele aparece em chamadas de um endereço que não é da sua rede, a credencial saiu dali.',
        ],
        diagram: {
          title: 'a credencial que mudou de lugar',
          actors: ['Invasor', 'Servidor da loja', 'API da nuvem', 'Trilha', 'Plantão'],
          steps: [
            { from: 0, to: 1, label: 'Rouba a credencial do papel', tone: 'attack' },
            { from: 0, to: 2, label: 'ListBuckets, de outro endereço', tone: 'attack' },
            { from: 2, to: 3, label: 'Papel da loja, IP estranho' },
            { from: 0, to: 2, label: 'CreateAccessKey', tone: 'attack' },
            { from: 2, to: 0, label: 'AccessDenied' },
            { from: 3, to: 4, label: 'Alerta: papel de máquina fora da rede', tone: 'defense' },
            { from: 4, to: 2, label: 'Revoga as sessões do papel', tone: 'defense' },
          ],
          caption: 'A tentativa negada também é informação. Ela mostra o que o invasor queria fazer em seguida.',
        },
      },
      {
        heading: 'Dez alertas para começar',
        body: [
          'Cem regras ruins escondem uma boa. Estas dez cobrem os passos que quase todo ataque à nuvem precisa dar. A aula 14.3 ensina a escrever e testar regras; aqui, o assunto é o que vigiar.',
        ],
        bullets: [
          '**Uso do usuário raiz.** Deve ser raro e combinado.',
          '**Trilha parada, apagada ou alterada.** O ATT&CK chama isso de T1685.002, na tática Defense Impairment.',
          '**Detector de ameaças desligado**, ou destino dos registros modificado.',
          '**Chave de acesso criada**, sobretudo para outro usuário.',
          '**Política ou confiança de papel alterada** fora do pipeline.',
          '**Credencial de máquina usada fora da rede.**',
          '**Login sem MFA**, ou MFA removido de uma conta de administração.',
          '**Balde ou cópia de disco tornados públicos**, ou compartilhados com conta desconhecida.',
          '**Atividade em região que a empresa não usa.** É onde aparecem máquinas de mineração.',
          '**Regra de expiração alterada**, ou exclusão em massa de cópias e chaves.',
        ],
        callout: {
          type: 'warning',
          title: 'A gravidade de fábrica não conhece você',
          text: 'O GuardDuty, detector da AWS, avisa quando a trilha é desligada. A gravidade padrão desse aviso é **baixa**. Se o seu plantão só olha os altos, ele não vai ver. Reclassifique os alertas que, na sua empresa, nunca são normais.',
        },
      },
      {
        heading: 'Responder sem derrubar a loja',
        body: [
          'A contenção na nuvem é rápida, e por isso perigosa. Um clique desativa uma chave que três sistemas usam. Antes de agir, responda: a credencial está em uso indevido **agora**? O que para se eu a cortar? Como desfaço?',
          'Para uma chave permanente, **desative** antes de apagar: o efeito é o mesmo, e dá para voltar. Para um papel, desativar chaves não adianta. As credenciais temporárias já emitidas valem até expirar. O caminho é uma política que nega tudo o que foi emitido antes de certa hora, enquanto as aplicações buscam credenciais novas. Primeiro feche a entrada. Se a falha que vazou a credencial continuar aberta, o invasor busca outra em segundos.',
        ],
      },
      {
        heading: 'Prove que funciona',
        body: [
          'Uma vez por mês, faça em uma conta de testes o que um invasor faria: crie uma chave, pare a trilha, abra um balde. Marque o tempo até alguém reagir. Se o alerta não chegou, você achou a falha em um dia tranquilo.',
          'Verifique também o silêncio. Uma conta nova sem registros na trilha central parece calma, e pode estar fora do alcance. Conte as contas que enviaram eventos hoje e compare com o total. O laboratório desta aula coloca você no lugar do plantão, com eventos que nem sempre contam a história óbvia.',
        ],
      },
    ],
    workedExample: {
      title: 'quatro regras e seis eventos',
      intro: 'Os eventos são fictícios e têm os campos resumidos do CloudTrail. Dois deles são rotina, e uma boa regra precisa ficar calada diante deles.',
      steps: [
        {
          text: 'A empresa usa a rede `198.51.100.0/24`. O papel `app-loja` pertence a uma máquina, e a sessão leva o identificador dela.',
          code: `from ipaddress import ip_address, ip_network

REDE_PROPRIA = ip_network("198.51.100.0/24")
EVENTOS = [
    {"hora": "08:02", "nome": "ConsoleLogin", "tipo": "Root", "quem": "root", "ip": "198.51.100.9", "mfa": "Yes"},
    {"hora": "08:10", "nome": "CreateAccessKey", "tipo": "AssumedRole", "quem": "administracao/ana", "ip": "198.51.100.9", "alvo": "ana"},
    {"hora": "09:15", "nome": "ListBuckets", "tipo": "AssumedRole", "quem": "app-loja/i-0abc", "ip": "203.0.113.77"},
    {"hora": "09:16", "nome": "GetObject", "tipo": "AssumedRole", "quem": "app-loja/i-0abc", "ip": "198.51.100.20"},
    {"hora": "09:21", "nome": "CreateAccessKey", "tipo": "AssumedRole", "quem": "app-loja/i-0abc", "ip": "203.0.113.77", "erro": "AccessDenied"},
    {"hora": "09:40", "nome": "StopLogging", "tipo": "IAMUser", "quem": "backup-antigo", "ip": "203.0.113.77"},
]`,
        },
        {
          text: 'As regras descrevem comportamentos, e não o endereço do invasor, que ninguém conhece de antemão.',
          code: `def fora(e):
    return ip_address(e["ip"]) not in REDE_PROPRIA

REGRAS = [
    ("conta raiz em uso", lambda e: e["tipo"] == "Root"),
    ("trilha de auditoria alterada", lambda e: e["nome"] in {"StopLogging", "DeleteTrail", "UpdateTrail"}),
    ("credencial de máquina usada fora da rede", lambda e: "/i-" in e["quem"] and fora(e)),
    ("aplicação tentou criar credencial", lambda e: e["nome"] == "CreateAccessKey" and "/i-" in e["quem"]),
]`,
        },
        {
          text: 'Rode as regras em cada evento.',
          code: `for e in EVENTOS:
    for nome, regra in REGRAS:
        if regra(e):
            print(f"{e['hora']} {nome}: {e['quem']} de {e['ip']}{' (negado)' if 'erro' in e else ''}")`,
        },
        {
          text: 'Agora parta do endereço suspeito e veja tudo o que ele fez.',
          code: `suspeito = "203.0.113.77"
print("Tudo o que veio de", suspeito + ":", [f"{e['hora']} {e['nome']}" for e in EVENTOS if e["ip"] == suspeito])`,
        },
        { text: 'A chave criada por Ana às 08:10 e a leitura das 09:16 não geram alerta. A última consulta liga os pontos: `ListBuckets`, `CreateAccessKey` e `StopLogging` vieram do mesmo lugar, com **duas** identidades. Cortar só o papel da loja deixaria o usuário `backup-antigo` nas mãos do invasor.' },
      ],
      conclusion: 'O login do usuário raiz também disparou, vindo da rede da empresa e com MFA. Pode ser legítimo. O alerta serve para alguém confirmar com quem deveria ter feito aquilo. Depois da confirmação, anote o motivo, em vez de criar uma exceção permanente.',
    },
    commonErrors: [
      {
        error: 'Ligar a trilha e nunca ligar os eventos de dados',
        consequence: 'Depois do incidente, dá para provar que a política do balde mudou, mas não que os arquivos foram lidos.',
        detection: 'Leia um arquivo de um balde sensível e procure o seu próprio acesso nos registros, vinte minutos depois. Se não achar, ninguém acharia o do invasor.',
      },
      {
        error: 'Medir o programa pela quantidade de achados fechados',
        consequence: 'A equipe fecha os fáceis, e a porta que importa segue aberta com o rótulo de "complexo".',
        detection: 'Pegue os cinco achados abertos há mais tempo. Se algum estiver exposto à internet, a métrica está premiando o trabalho errado.',
      },
      {
        error: 'Desativar a chave vazada e encerrar o caso',
        consequence: 'Papéis assumidos, chaves novas e regras criadas com ela continuam funcionando.',
        detection: 'Liste tudo o que aquela identidade **criou ou alterou** desde o primeiro uso estranho. Cada item precisa de uma decisão.',
      },
    ],
    realWorldCase: {
      title: 'Toyota: a exposição que durou quase uma década',
      year: '2023',
      target: 'Dados de clientes de serviços conectados da Toyota no Japão',
      impact: 'Identificadores, posições de veículos e horários de cerca de 2,15 milhões de clientes puderam ser vistos de fora entre novembro de 2013 e abril de 2023. A Toyota não encontrou uso indevido e afirma que esses dados, sozinhos, não identificam a pessoa.',
      attackVector: 'É outro episódio, diferente do código exposto no GitHub, da aula 17.2. Não houve invasão conhecida. Uma configuração errada deixou o ambiente público. A empresa apontou como causa principal a falta de explicação e de cobrança das regras de tratamento de dados. A revisão dos demais ambientes achou outros casos, divulgados em 31 de maio.',
      lesson: 'Uma auditoria pontual teria encontrado a falha em qualquer daqueles anos. Verifique a configuração o tempo todo, em todas as contas, inclusive nas administradas por empresas do grupo e fornecedores.',
    },
    quickCheck: {
      question: 'O papel `app-loja`, usado só por uma máquina virtual da empresa, aparece em chamadas de um endereço desconhecido. O que é mais provável?',
      options: [
        'A máquina trocou de endereço depois de uma atualização do sistema.',
        'A credencial temporária do papel foi copiada para fora da máquina.',
        'O provedor testou a disponibilidade do papel a partir de outra rede.',
        'Uma pessoa da equipe entrou no painel com o próprio usuário.',
      ],
      correctIndex: 1,
      explanation: 'Quem usa esse papel é a máquina, e as chamadas deveriam sair da rede dela. A mudança de endereço é possível, mas o novo estaria nas faixas da empresa ou do provedor, e isso se confere rápido. O provedor não veste papéis dos clientes para testes, e uma pessoa no painel apareceria com outra identidade.',
    },
    extraChecks: [
      {
        question: 'A ferramenta de postura mostra nota 100%. Dias depois, uma chave roubada é usada para copiar dados. Como as duas coisas podem ser verdade?',
        options: [
          'A nota estava errada, porque uma conta com 100% não sofre incidentes.',
          'A cópia dos dados mudou a configuração e só depois baixou a nota.',
          'A chave só funcionou porque a ferramenta de postura estava desligada.',
          'A postura avalia a configuração; o uso indevido aparece na detecção.',
        ],
        correctIndex: 3,
        explanation: 'A chave era válida, e a configuração podia estar de acordo com a lista. Quem percebe o uso estranho são os registros. A ferramenta de postura não bloqueia chaves, e ler dados não altera a configuração.',
      },
      {
        question: 'Uma chave permanente está sendo usada por um invasor. Ela também é usada pelo faturamento, que roda às 18h. São 14h. Qual é a melhor ação?',
        options: [
          'Desativar a chave agora e dar ao faturamento um papel temporário.',
          'Esperar o faturamento das 18h e apagar a chave logo em seguida.',
          'Apagar a chave agora e avisar o faturamento no dia seguinte.',
          'Manter a chave e bloquear o endereço do invasor no firewall.',
        ],
        correctIndex: 0,
        explanation: 'Desativar corta o invasor na hora e pode ser desfeito. Quatro horas bastam para preparar uma alternativa. Esperar dá tempo a quem já está dentro. Apagar elimina a volta e deixa o faturamento no escuro. O invasor muda de endereço em um minuto.',
      },
      {
        question: 'Qual alerta merece acordar alguém às três da manhã?',
        options: [
          'Um balde de testes, sem dados, criado sem a etiqueta de dono.',
          'Vinte tentativas de login negadas em um usuário com MFA ativo.',
          'A trilha de auditoria parada por um papel de uma aplicação.',
          'Um disco sem cifra em uma máquina de desenvolvimento antiga.',
        ],
        correctIndex: 2,
        explanation: 'Uma aplicação não tem motivo para parar a trilha, e o passo costuma vir antes de algo pior. A etiqueta e o disco são postura e esperam o horário comercial. As tentativas negadas pedem acompanhamento, mas a conta resistiu.',
      },
      {
        question: 'Você desativou a chave de um usuário do IAM comprometido. Ela tinha sido usada para assumir o papel `relatorios`. O que ainda falta?',
        options: [
          'Nada, porque as sessões do papel caem junto com a chave que as criou.',
          'Revogar as sessões do papel, que valem até expirar mesmo sem a chave.',
          'Trocar a senha do papel, que o invasor pode ter anotado no caminho.',
          'Apagar o papel, porque ele não volta a ser confiável depois do uso.',
        ],
        correctIndex: 1,
        explanation: 'A credencial temporária é independente da chave que a pediu. Uma política que nega o que foi emitido antes de certa hora resolve. Papéis não têm senha. Apagar o papel derruba o trabalho legítimo sem necessidade, embora a política de confiança dele mereça revisão.',
      },
    ],
    browserLab: cloudTrailLab,
    sources: [
      { title: 'Toyota: comunicado de 12 de maio de 2023 (japonês)', url: 'https://global.toyota/jp/newsroom/corporate/39174380.html' },
      { title: 'AWS: eventos de dados no CloudTrail', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html' },
      { title: 'AWS: identidade nos eventos do CloudTrail', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-user-identity.html' },
      { title: 'AWS: achados do GuardDuty sobre identidade', url: 'https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-iam.html' },
      { title: 'MITRE ATT&CK: matriz de nuvem', url: 'https://attack.mitre.org/matrices/enterprise/cloud/' },
    ],
  },
  {
    id: 'l-28-06',
    title: 'Várias Contas, Vários Fornecedores e a Porta de Saída',
    durationMin: 45,
    difficulty: 'Avançado',
    reviewedAt: '2026-12-27',
    summary: 'Separar contas para que um erro não alcance tudo, impor limites que nem o administrador ultrapassa, cuidar do SaaS e ter como sair de um provedor.',
    objectives: [
      'Desenhar uma organização de contas com papéis claros e poucos limites bem escolhidos',
      'Prever o efeito de SCP e RCP, inclusive onde eles não valem',
      'Escrever um plano de saída que possa ser testado',
    ],
    sections: [
      {
        heading: 'Dois lugares, um só dono',
        body: [
          'Maio de 2024. A UniSuper, fundo de aposentadoria australiano, tem seus sistemas duplicados em duas zonas do Google Cloud. Em um dia, a nuvem privada some das **duas**.',
          'Um ano antes, um operador do Google tinha criado aquele ambiente com uma ferramenta interna e deixado um parâmetro em branco. O sistema entendeu "prazo de um ano". Vencido o prazo, apagou tudo, sem aviso.',
          'A recuperação levou vários dias. Ela contou com cópias que ficavam **fora** do ambiente apagado e, segundo a UniSuper, com cópias em outro fornecedor.',
        ],
      },
      {
        heading: 'A conta como parede',
        body: [
          'Dentro de uma conta, separar projetos depende de políticas certas, todos os dias. Entre contas, o padrão é não haver acesso nenhum. Por isso, a conta (ou a assinatura, no Azure, e o projeto, no Google Cloud) é a parede mais barata que existe.',
          'Uma **zona de aterrissagem** é o conjunto preparado antes de a primeira aplicação chegar: contas-base, login único, rede, registros centralizados e limites. Os três provedores publicam modelos prontos. Começar por um deles é melhor do que desenhar do zero, e corrigir depois custa bem mais.',
        ],
        table: {
          headers: ['Conta', 'Para que serve', 'Quem entra'],
          rows: [
            ['Gerenciamento', 'Criar contas, pagar, aplicar limites. Nada mais', 'Duas ou três pessoas'],
            ['Registros', 'Receber trilhas de todas as contas, com trava', 'Quase ninguém; a segurança lê'],
            ['Segurança', 'Ferramentas de postura, detecção e resposta', 'Equipe de segurança'],
            ['Rede e serviços comuns', 'Conexões, DNS, imagens aprovadas', 'Equipe de plataforma'],
            ['Uma por sistema e ambiente', 'Loja em produção, loja em teste, folha', 'A equipe dona'],
            ['Cópias', 'Backups travados, sem ligação com as demais', 'Pessoas diferentes das que administram a produção'],
            ['Experimentos', 'Aprender, com teto de gasto e sem dados reais', 'Quem quiser aprender'],
          ],
        },
        callout: {
          type: 'info',
          title: 'E em uma empresa de dez pessoas?',
          text: 'Quatro contas já mudam muito: gerenciamento, registros e cópias, produção e testes. O custo da conta em si é baixo. O trabalho está em centralizar o login, e isso se faz uma vez.',
        },
      },
      {
        heading: 'Limites que vêm de cima',
        body: [
          'Na AWS, a **SCP** define o máximo que as identidades das contas da organização podem fazer. A **RCP**, criada em novembro de 2024, faz o mesmo para os **recursos**: ela vale até para quem vem de fora. As duas nunca concedem nada. O acesso final é o que sobra depois de cruzar limite, política da identidade e política do recurso.',
          'Um exemplo. O administrador de uma conta escreve uma política que abre um balde para um parceiro desconhecido. A SCP não ajuda, porque o parceiro não é identidade da sua organização. Uma RCP que diz "só identidades da organização, ou serviços da nuvem" barra o acesso, mesmo com a política aberta.',
          'Azure Policy e as políticas da organização do Google Cloud cumprem papel parecido, com foco em **configuração**: proibir discos sem cifra, regiões fora da lista, endereços públicos.',
        ],
        diagram: {
          title: 'três perguntas antes do sim',
          actors: ['Pedido', 'SCP (identidades)', 'RCP (recursos)', 'Políticas da conta'],
          steps: [
            { from: 0, to: 1, label: 'Papel da casa: a ação é permitida?' },
            { from: 1, to: 2, label: 'Sim, dentro do limite' },
            { from: 2, to: 3, label: 'Sim, quem pede é da organização' },
            { from: 3, to: 0, label: 'Permitido, se alguém concedeu' },
            { from: 0, to: 2, label: 'Parceiro externo pede o arquivo', tone: 'attack' },
            { from: 2, to: 0, label: 'Negado, mesmo com o balde aberto', tone: 'defense' },
          ],
          caption: 'O parceiro externo não passa pela sua SCP, porque ela só governa as suas identidades. É a RCP que o encontra.',
        },
      },
      {
        heading: 'Onde o limite não vale',
        body: [
          'Três exceções derrubam muita certeza. Primeiro, SCP e RCP **não afetam a conta de gerenciamento**. É por isso que nada deve rodar nela. Segundo, papéis vinculados a serviços, que o próprio provedor usa, ficam fora da SCP. Terceiro, a RCP cobre uma lista de serviços, que cresce: confira se o seu está nela.',
          'O usuário raiz das contas-membro obedece à SCP. Melhor ainda, a AWS permite centralizar esse acesso e **remover** as credenciais de raiz das contas-membro. Uma senha que não existe não vaza.',
        ],
        callout: {
          type: 'warning',
          title: 'Teste antes de pendurar na raiz',
          text: 'Um limite errado no topo para a empresa inteira ao mesmo tempo. A AWS recomenda aplicar primeiro a uma conta de teste e subir aos poucos. Antes, procure nos registros quem usa a ação que você vai proibir.',
        },
      },
      {
        heading: 'Quais limites valem o esforço',
        body: [
          'Escolha poucos, sobre coisas que **ninguém** deveria fazer. Limites demais viram uma fila de exceções.',
        ],
        bullets: [
          '**Não parar, apagar nem alterar a trilha** e os detectores.',
          '**Não sair da organização** nem fechar a conta por dentro.',
          '**Não abrir armazenamento ao público**, exceto na conta do site.',
          '**Não usar regiões** fora da lista, com atenção aos serviços globais.',
          '**Não criar chaves permanentes**, com um processo de exceção.',
          '**Exigir IMDSv2** ao lançar máquinas.',
          '**Recursos só para identidades da organização**, por RCP, com as exceções dos parceiros escritas.',
        ],
      },
      {
        heading: 'SaaS: a nuvem que o financeiro contratou',
        body: [
          'Boa parte dos dados da empresa não está em conta nenhuma sua. Está no CRM, no sistema de chamados, na folha. O provedor cuida de quase tudo, e sobram para você as mesmas três linhas da primeira aula: configuração, acesso e dados.',
          'Preste atenção às **ligações** entre serviços. Um aplicativo autorizado a ler o CRM guarda um token que dispensa senha e MFA. Se o fornecedor desse aplicativo for invadido, a porta é a sua. Recursos de terceiros aparecem em terceiro lugar na lista de ameaças da CSA em 2026.',
        ],
        bullets: [
          '**Inventário**: extratos do cartão corporativo e o painel de login único mostram serviços que ninguém declarou.',
          '**Login único e desligamento automático**: sem isso, a saída de uma pessoa vira uma lista de tarefas manuais.',
          '**Revisão das autorizações**: quais aplicativos têm acesso, com qual alcance, e quem os usa.',
          '**Registros e cópias**: exporte o que o plano contratado permite, e saiba o que ele não permite.',
        ],
      },
      {
        heading: 'Sair também é um requisito',
        body: [
          'Plano de saída não é desconfiança. Preço muda, serviço acaba, um contrato é encerrado, uma conta é suspensa por engano. A pergunta é: **em quanto tempo voltamos a operar sem este fornecedor?**',
          'Há duas saídas. A **planejada** leva meses, e o problema é a dependência de recursos exclusivos. A **forçada** leva dias, e o problema é ter os dados e saber usá-los. Portar tudo para ser igual em dois provedores custa caro e raramente se paga. Uma cópia dos dados essenciais, em formato aberto, fora do provedor e **testada**, cobre a pior parte.',
          'O custo de retirar os dados está mudando. Na União Europeia, o Data Act proíbe cobrar pela troca de provedor, inclusive pela saída de dados, a partir de 12 de janeiro de 2027. A AWS já aceita, desde março de 2024, pedidos de isenção de clientes do mundo todo que estejam saindo, com regras e prazos próprios. Leia as condições atuais antes de contar com isso.',
        ],
      },
      {
        heading: 'Um plano que cabe em uma página',
        body: [
          'Escreva um plano por fornecedor crítico. Se ele não couber em uma página, ninguém vai lê-lo no dia ruim.',
        ],
        table: {
          headers: ['Item', 'Resposta ruim', 'Resposta que ajuda'],
          rows: [
            ['Dados essenciais', '"Tudo"', 'Pedidos e clientes, 400 GB, exportados toda noite'],
            ['Formato', '"Backup do provedor"', 'Arquivo aberto, restaurado em outro lugar em outubro'],
            ['Chaves de cifra', '"No serviço de chaves"', 'A cópia externa usa uma chave que não depende do provedor'],
            ['Dependências', '"Usamos vários serviços"', 'Login e fila são exclusivos: três semanas para trocar'],
            ['Contrato', '"Está com o jurídico"', '30 dias de acesso aos dados após o fim, com contato direto'],
            ['Gatilho', '"Se for necessário"', 'Conta suspensa por 24 horas, ou aviso de encerramento'],
          ],
        },
      },
      {
        heading: 'O ensaio',
        body: [
          'Uma vez por ano, escolha um sistema e finja que o provedor sumiu. Uma pessoa que não escreveu o plano tenta subir o essencial em outro lugar, só com a cópia externa. Meça o tempo e anote onde travou. Quase sempre é em algo pequeno: o DNS, a chave, a senha guardada no serviço que caiu.',
          'O prazo que a empresa aguenta parada vem da análise de impacto da aula 16.5. Compare os dois números. Se a volta demora mais do que a empresa aguenta, a diretoria precisa saber, com o custo de encurtar a diferença.',
        ],
      },
    ],
    workedExample: {
      title: 'o administrador pode mesmo tudo?',
      intro: 'Este programa percorre a árvore da organização e cruza cada nível com a política do papel. Ele cobre só SCP, sem condições nem recursos. Serve para enxergar a lógica.',
      steps: [
        {
          text: 'Cada nível tem os próprios limites. O nível de testes usa uma lista do que é permitido; os outros permitem tudo e proíbem exceções.',
          code: `from fnmatch import fnmatchcase

ARVORE = {"raiz": None, "producao": "raiz", "testes": "raiz", "conta-loja": "producao", "conta-lab": "testes"}
TUDO = ("Allow", ["*"])
LIMITES = {
    "raiz": [TUDO, ("Deny", ["cloudtrail:StopLogging", "organizations:LeaveOrganization"])],
    "producao": [TUDO, ("Deny", ["s3:PutBucketPublicAccessBlock"])],
    "testes": [("Allow", ["s3:*", "ec2:*"])],
    "conta-loja": [TUDO],
    "conta-lab": [TUDO],
    "gerenciamento": [("Deny", ["*"])],
}`,
        },
        {
          text: 'A ação precisa passar em **todos** os níveis, da conta até a raiz. A conta de gerenciamento pula essa verificação, porque é assim na AWS.',
          code: `def casa(acao, padroes):
    return any(fnmatchcase(acao.lower(), p.lower()) for p in padroes)

def pode(conta, acao, politica_do_papel):
    if not casa(acao, politica_do_papel):
        return "negado: o papel não permite"
    nivel = None if conta == "gerenciamento" else conta
    while nivel:
        regras = LIMITES[nivel]
        if any(e == "Deny" and casa(acao, p) for e, p in regras):
            return f"negado em {nivel}: proibição explícita"
        if not any(e == "Allow" and casa(acao, p) for e, p in regras):
            return f"negado em {nivel}: fora da lista permitida"
        nivel = ARVORE[nivel]
    return "permitido"`,
        },
        {
          text: 'Pergunte com um papel que tem permissão para tudo e com outro, mais restrito.',
          code: `ADMIN = ["*"]
for conta, acao, papel in [
    ("conta-loja", "s3:GetObject", ADMIN),
    ("conta-loja", "s3:PutBucketPublicAccessBlock", ADMIN),
    ("conta-loja", "cloudtrail:StopLogging", ADMIN),
    ("conta-lab", "iam:CreateUser", ADMIN),
    ("conta-loja", "s3:GetObject", ["ec2:*"]),
    ("gerenciamento", "cloudtrail:StopLogging", ADMIN),
]:
    print(f"{conta:14} {acao:32} {pode(conta, acao, papel)}")`,
        },
        { text: 'Na conta da loja, o administrador lê arquivos, mas é `negado em raiz` ao parar a trilha. Na conta de testes, criar usuário fica `fora da lista permitida`. O papel restrito não ganha nada com a SCP que permite tudo: o limite não concede.' },
        { text: 'A última linha é a mais importante. Colocamos um limite que proíbe tudo na conta de gerenciamento, e o resultado é `permitido`. Ele simplesmente não se aplica.' },
      ],
      conclusion: 'Quem controla a conta de gerenciamento está acima de todos os limites. Proteja-a com poucas pessoas, chaves físicas e alerta em qualquer uso. E conte com a revisão humana ali, porque a tecnologia não vai recusar.',
    },
    commonErrors: [
      {
        error: 'Rodar sistemas na conta de gerenciamento porque ela veio primeiro',
        consequence: 'Uma falha nesses sistemas fica acima de todos os limites da organização.',
        detection: 'Liste máquinas, funções e baldes dessa conta. O que não servir para administrar a organização precisa de uma data de mudança.',
      },
      {
        error: 'Contar duas regiões do mesmo provedor como plano de saída',
        consequence: 'Um erro de cobrança, de operação ou uma credencial de administração alcança as duas, como na UniSuper.',
        detection: 'Pergunte de cada cópia: quem, sozinho, consegue apagar esta e a original? Se houver um nome ou um sistema, falta uma cópia.',
      },
      {
        error: 'Criar contas separadas e ligá-las com um papel de administração comum',
        consequence: 'As paredes existem no desenho. Quem toma o papel central entra em todas.',
        detection: 'Procure papéis que confiem na mesma identidade em todas as contas. Verifique quem a usa, com que MFA e por quanto tempo.',
      },
    ],
    realWorldCase: {
      title: 'UniSuper: um campo em branco apaga uma nuvem privada',
      year: '2024',
      target: 'O ambiente do fundo de aposentadoria UniSuper no Google Cloud VMware Engine',
      impact: 'Uma nuvem privada distribuída em duas zonas foi apagada, e os serviços aos membros ficaram fora do ar por vários dias. O Google esclareceu depois que a conta e os outros ambientes do cliente não foram atingidos.',
      attackVector: 'Não houve ataque. Um operador do Google deixou um parâmetro em branco ao criar o ambiente com uma ferramenta interna. O sistema assumiu um prazo de um ano e apagou tudo no vencimento, sem avisar, porque o pedido não vinha do cliente.',
      lesson: 'Copiar para outra zona protege contra a queda de um prédio. Contra um erro de quem opera a plataforma, o que ajuda é uma cópia fora daquele ambiente e do controle dele. As cópias no armazenamento da mesma região e o software de backup de terceiros aceleraram a volta.',
    },
    quickCheck: {
      question: 'Uma SCP na raiz proíbe parar a trilha de auditoria. Em qual conta um administrador ainda consegue pará-la?',
      options: [
        'Na conta de registros, porque é ela que guarda os arquivos da trilha.',
        'Em qualquer conta-membro, se ele usar o usuário raiz daquela conta.',
        'Na conta de gerenciamento, porque a SCP não se aplica a ela.',
        'Em nenhuma, porque a raiz da organização cobre todas as contas.',
      ],
      correctIndex: 2,
      explanation: 'A raiz da árvore cobre as contas-membro, e a de registros é uma delas. O usuário raiz dessas contas também obedece à SCP. A de gerenciamento fica de fora por projeto, e por isso deve estar vazia e muito bem vigiada.',
    },
    extraChecks: [
      {
        question: 'A política de um balde foi aberta por engano para uma conta desconhecida. Qual limite central teria impedido o acesso?',
        options: [
          'Uma RCP que só aceita identidades da própria organização.',
          'Uma SCP que proíbe as identidades da casa de ler baldes.',
          'Uma política de senha mais forte em todas as contas-membro.',
          'Uma segunda região, com uma cópia do balde mais restrita.',
        ],
        correctIndex: 0,
        explanation: 'A RCP acompanha o recurso e vale para quem vem de fora. A SCP governa só as identidades da organização, e proibir a leitura pararia o trabalho sem barrar o estranho. Senha e cópia em outra região não participam da decisão.',
      },
      {
        question: 'Uma empresa pequena tem tudo em uma conta: loja, testes e cópias. Qual separação traz mais proteção primeiro?',
        options: [
          'Uma conta para cada pessoa da equipe de desenvolvimento.',
          'Uma conta para as cópias, com administradores próprios.',
          'Uma conta para cada região que a empresa pretende usar.',
          'Uma conta em outro provedor, com uma loja igual à atual.',
        ],
        correctIndex: 1,
        explanation: 'Hoje, uma credencial de administração apaga a loja e as cópias. Separar as cópias quebra esse caminho com pouco esforço. Contas por pessoa ou por região não tratam desse risco, e manter duas lojas iguais custa muito mais do que uma empresa pequena costuma aguentar.',
      },
      {
        question: 'Um fornecedor de SaaS foi invadido. Ele tinha um aplicativo autorizado a ler o seu CRM. O que fazer primeiro?',
        options: [
          'Trocar a senha de todas as pessoas que usam o CRM na empresa.',
          'Esperar o relatório final do fornecedor para medir o impacto.',
          'Desinstalar o aplicativo dos computadores da equipe de vendas.',
          'Revogar a autorização do aplicativo no CRM e ver o que ele leu.',
        ],
        correctIndex: 3,
        explanation: 'O acesso está no token concedido ao aplicativo, guardado pelo fornecedor. Revogá-lo no CRM corta o caminho, e os registros mostram o uso. Senhas e programas instalados não afetam esse token, e o relatório pode levar semanas.',
      },
      {
        question: 'Qual destas evidências mostra que o plano de saída funciona?',
        options: [
          'O contrato, assinado, com a cláusula de devolução dos dados.',
          'O diagrama da arquitetura equivalente em outro provedor.',
          'O registro do ensaio, com o tempo de volta e os problemas.',
          'O relatório de cópias, todas concluídas com sucesso no mês.',
        ],
        correctIndex: 2,
        explanation: 'Só o ensaio prova que alguém consegue voltar com o que existe. O contrato e o diagrama são úteis e descrevem intenções. Cópias concluídas dizem que algo foi gravado, e não que pode ser restaurado em outro lugar.',
      },
    ],
    sources: [
      { title: 'Google Cloud: detalhes do incidente da UniSuper', url: 'https://cloud.google.com/blog/products/infrastructure/details-of-google-cloud-gcve-incident' },
      { title: 'iTnews: a declaração conjunta e as cópias em outro fornecedor', url: 'https://www.itnews.com.au/news/unisupers-google-cloud-environment-was-deleted-607786' },
      { title: 'AWS: políticas de controle de recursos (RCP)', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html' },
      { title: 'AWS: boas práticas para a conta de gerenciamento', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_best-practices_mgmt-acct.html' },
      { title: 'Comissão Europeia: o Data Act explicado', url: 'https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained' },
    ],
  },
];

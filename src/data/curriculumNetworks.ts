import { CourseModule, Lesson } from '../types/course';
import { networkLessonsPart2 } from './curriculumNetworksPart2';

const lessons: Lesson[] = [
  {
    id: 'l-14-01',
    title: 'Do Cabo ao HTTP: Endereços, Portas e Conexões',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'O caminho de um pacote, o que cada camada sabe e como usar isso para descobrir em que ponto uma comunicação falhou ou foi bloqueada.',
    objectives: [
      'Explicar o que muda e o que permanece em um pacote a cada salto',
      'Calcular se dois endereços estão na mesma sub-rede',
      'Diferenciar porta aberta, fechada e filtrada pela resposta recebida',
    ],
    sections: [
      {
        heading: 'O dia em que o Facebook sumiu do mapa',
        body: [
          '4 de outubro de 2021. Durante uma manutenção, um comando derruba por engano a rede que liga os data centers do Facebook. Os servidores de DNS percebem o isolamento e, por projeto, param de anunciar seus endereços ao mundo.',
          'Os servidores estavam ligados. Só não havia mais **caminho** até eles. Facebook, Instagram e WhatsApp saem do ar por horas.',
          'As ferramentas internas dependiam da mesma rede, e a equipe precisou ir até os prédios. Entender camadas é saber fazer a pergunta certa: o serviço caiu, o nome sumiu ou o caminho acabou?',
        ],
      },
      {
        heading: 'Quatro camadas e uma pergunta para cada',
        body: [
          'Existem modelos com sete camadas, e vale conhecê-los para provas. No trabalho, quatro bastam. Cada uma embrulha a anterior, como um envelope dentro de outro.',
        ],
        table: {
          headers: ['Camada', 'Endereço que usa', 'Pergunta que responde', 'Como testar'],
          rows: [
            ['Enlace', 'MAC, como `02:00:0a:14:00:2f`', 'Chego ao vizinho?', '`ip neigh`'],
            ['Rede', 'IP, como `10.20.0.47`', 'Existe caminho até o destino?', '`ip route get`, `traceroute`'],
            ['Transporte', 'Porta, como `443`', 'O serviço atende?', '`nc -vz servidor 443`'],
            ['Aplicação', 'Nome e caminho, como `loja.example/login`', 'A resposta está certa?', '`curl -v`'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Teste de baixo para cima',
          text: 'Se o IP não responde, não adianta investigar o certificado. Se a porta responde, a rede está bem, e o problema é da aplicação. Cada teste elimina metade das hipóteses.',
        },
      },
      {
        heading: 'O que muda a cada salto',
        body: [
          'Seu computador compara o destino com a própria sub-rede. Se for um vizinho, entrega direto. Se não for, entrega ao **gateway**, que repete a decisão.',
          'A cada salto, os endereços MAC são trocados, porque só valem no trecho local. Os endereços IP permanecem de ponta a ponta, a menos que exista NAT. É por isso que um servidor do outro lado do mundo não vê o MAC da sua placa, e que o MAC em um log identifica no máximo o último equipamento.',
        ],
        diagram: {
          title: 'um pacote até um servidor na internet',
          actors: ['Seu notebook', 'Roteador (NAT)', 'Provedor', 'Servidor'],
          steps: [
            { from: 0, to: 1, label: 'IP 10.20.0.47 → 203.0.113.10' },
            { from: 1, to: 1, label: 'Troca a origem por 198.51.100.7' },
            { from: 1, to: 2, label: 'MAC novo, IP 198.51.100.7' },
            { from: 2, to: 3, label: 'MAC novo, mesmo IP' },
            { from: 3, to: 1, label: 'Resposta para 198.51.100.7' },
            { from: 1, to: 0, label: 'Consulta a tabela e devolve' },
          ],
          caption: 'O servidor só conhece o endereço do roteador. Para achar o notebook depois, você precisa do registro de NAT, com hora e porta.',
        },
      },
      {
        heading: 'Sub-redes sem sofrimento',
        body: [
          'Em `10.20.0.0/24`, o `/24` diz que os primeiros 24 bits identificam a rede. Sobram 8 bits para as máquinas, ou 256 endereços. Cada bit a mais na rede corta o tamanho pela metade: `/25` tem 128, e `/26` tem 64.',
          'Faixas reservadas para uso interno não circulam na internet: `10.0.0.0/8`, `172.16.0.0/12` e `192.168.0.0/16`. O endereço `169.254.169.254` merece atenção: em nuvens, é onde uma máquina consulta os próprios dados, inclusive credenciais.',
          'O IPv6 usa endereços de 128 bits e já vem ativo em quase todo sistema. Se o seu firewall só tem regras para IPv4, metade da porta está aberta. Confira os dois.',
        ],
      },
      {
        heading: 'TCP, UDP e o que a resposta conta',
        body: [
          'O **TCP** combina a conversa antes de começar: SYN, SYN-ACK, ACK. Depois numera tudo e reenvia o que se perdeu. O **UDP** apenas envia. É mais rápido e não confirma nada, e por isso serve a DNS, voz e jogos.',
          'Essa diferença tem consequência de segurança. No UDP, é fácil mentir sobre a origem. Um atacante envia perguntas pequenas em nome da vítima a servidores que dão respostas grandes, e a vítima recebe a enxurrada. É a base dos ataques de **amplificação**.',
          'Ao testar uma porta TCP, há três respostas possíveis:',
        ],
        table: {
          headers: ['O que volta', 'Nome', 'O que significa'],
          rows: [
            ['SYN-ACK', 'Aberta', 'Há um programa escutando e o caminho está livre'],
            ['RST', 'Fechada', 'A máquina respondeu, mas nada escuta ali. Alguns firewalls também respondem assim'],
            ['Nada', 'Filtrada', 'Provável firewall descartando em silêncio, ou máquina desligada'],
          ],
        },
      },
      {
        heading: 'Porta não é serviço',
        body: [
          'A porta 443 é uma convenção. Nada impede um programa malicioso de usar a 443 para falar com o próprio dono, nem um administrador de pôr o SSH na 8443. Quem libera "a porta 443" libera qualquer coisa que aprenda a usá-la.',
          'O inverso também engana. Mudar o SSH da porta 22 para outra reduz o ruído nos logs, mas uma varredura completa acha o serviço em minutos. É uma comodidade, e não uma proteção.',
          'Por isso, ao documentar uma regra, registre **quem, para onde, por qual serviço e por quê**. "Liberar 443 para o sistema de notas fiscais" pode ser revisto daqui a um ano. "Liberar 443" vai ficar para sempre.',
        ],
      },
      {
        heading: 'Um diagnóstico completo, passo a passo',
        body: [
          'O sistema de notas não abre. Em vez de reiniciar tudo, percorra as camadas e anote o que cada teste elimina.',
        ],
        bullets: [
          '**`ip addr`**: a máquina tem endereço? Um `169.254.x.x` indica que o DHCP não respondeu, e o problema está na rede local.',
          '**`ip route`**: existe um gateway? Sem ele, só os vizinhos respondem.',
          '**`ping` no gateway**: o primeiro salto funciona? Lembre-se de que alguns equipamentos ignoram o ping de propósito.',
          '**`getent hosts notas.example`**: o nome vira endereço? Se falhar, mas o IP responder, o problema é DNS.',
          '**`nc -vz notas.example 443`**: a porta abre? "Recusada" aponta para o serviço; demora aponta para um filtro ou para a rota.',
          '**`curl -v https://notas.example`**: o certificado e a resposta estão certos? Um erro 500 já é assunto da equipe da aplicação.',
        ],
      },
      {
        heading: 'O que o atacante faz com as mesmas camadas',
        body: [
          'Cada camada tem seu abuso. No enlace, um vizinho finge ser o gateway e fica no meio da conversa. Na rede, endereços de origem são falsificados. No transporte, milhares de conexões pela metade esgotam o servidor. Na aplicação, um pedido bem formado explora uma falha do programa.',
          'Um controle em uma camada não enxerga as outras. O firewall de rede que libera a porta 443 vê passar, sem reclamar, o ataque que vem dentro dela. Por isso, a pergunta "temos firewall?" diz pouco. Pergunte **o que ele consegue ver**.',
        ],
      },
      {
        heading: 'Inventário do que escuta',
        body: [
          'Todo serviço exposto é uma porta de entrada em potencial. Em cada máquina, compare duas listas: o que ela **diz** que escuta e o que alguém **de fora** consegue alcançar.',
        ],
        bullets: [
          '**Por dentro**: `ss -tulpn`. O endereço importa: `127.0.0.1:5432` só aceita conexões locais; `0.0.0.0:5432` aceita de qualquer interface.',
          '**Por fora**: uma varredura autorizada, a partir da rede de onde viria o ataque. O resultado muda conforme o ponto de partida.',
          '**A diferença**: algo aberto por fora e ausente por dentro pode ser outro equipamento respondendo no mesmo endereço. Algo aberto por dentro e bloqueado por fora mostra que o firewall trabalha, e que ele é a única barreira.',
        ],
      },
    ],
    workedExample: {
      title: 'aberta, fechada ou filtrada?',
      intro: 'Vamos escrever um teste pequeno que diferencia as três respostas e confere a sub-rede. Use só em máquinas suas ou com autorização. O exemplo testa o próprio computador.',
      steps: [
        {
          text: 'Descubra se dois endereços são vizinhos. O `strict=False` permite informar o endereço da máquina, e não o da rede.',
          code: `import errno, ipaddress, socket

def vizinhos(a, b, prefixo):
    rede = ipaddress.ip_network(f"{a}/{prefixo}", strict=False)
    return ipaddress.ip_address(b) in rede

print(vizinhos("10.20.0.47", "10.20.0.200", 24))  # True
print(vizinhos("10.20.0.47", "10.20.0.200", 25))  # False`,
        },
        {
          text: 'Classifique a resposta da porta. O sistema traduz o RST em "conexão recusada" e o silêncio em "tempo esgotado".',
          code: `def porta(host, numero, espera=2):
    s = socket.socket()
    s.settimeout(espera)
    r = s.connect_ex((host, numero))
    s.close()
    if r == 0:
        return "aberta"
    return "fechada" if r == errno.ECONNREFUSED else "filtrada ou sem caminho"`,
        },
        {
          text: 'Teste com um serviço que você controla: abra uma porta, confira, feche e confira de novo.',
          code: `servico = socket.create_server(("127.0.0.1", 0))
n = servico.getsockname()[1]
print(porta("127.0.0.1", n))  # aberta
servico.close()
print(porta("127.0.0.1", n))  # fechada`,
        },
        { text: 'Na faixa `/25`, os dois primeiros endereços deixaram de ser vizinhos: o `.47` ficou na metade de baixo, e o `.200`, na de cima. O tráfego entre eles agora passa pelo roteador, onde pode ser filtrado.' },
      ],
      conclusion: 'Ver "filtrada" não prova que existe um firewall. Prova só que ninguém respondeu. Teste outra porta da mesma máquina: se uma responde e a outra não, a hipótese do filtro ganha força.',
    },
    commonErrors: [
      {
        error: 'Configurar o firewall só para IPv4',
        consequence: 'O mesmo serviço fica acessível pelo endereço IPv6, sem nenhuma regra.',
        detection: 'Rode `ss -tulpn` e procure `[::]`. Depois teste o serviço com `curl -6` a partir de outra máquina.',
      },
      {
        error: 'Deixar um banco de dados escutando em 0.0.0.0',
        consequence: 'Basta uma falha no firewall para o banco ficar exposto.',
        detection: 'Liste os serviços em `0.0.0.0` e pergunte de cada um: quem, fora desta máquina, precisa dele?',
      },
      {
        error: 'Procurar uma pessoa pelo IP público, sem hora nem porta',
        consequence: 'Dezenas ou milhares de usuários podem dividir o mesmo endereço. A investigação acusa a pessoa errada.',
        detection: 'Verifique se seus logs guardam a porta de origem e a hora com fuso. Sem elas, o provedor não consegue responder.',
      },
    ],
    realWorldCase: {
      title: 'Facebook fora do ar: a rede que dependia de si mesma',
      year: '2021',
      target: 'Facebook, Instagram e WhatsApp',
      impact: 'Os serviços ficaram indisponíveis no mundo todo por horas. A volta foi lenta porque o acesso remoto e as ferramentas de diagnóstico usavam a rede que tinha caído.',
      attackVector: 'Não houve ataque. Um comando de manutenção desligou a rede principal, e uma falha na ferramenta de auditoria deixou o comando passar. Sem contato com os data centers, os servidores de DNS retiraram os próprios anúncios de rota.',
      lesson: 'Mantenha um caminho de administração que não dependa da rede administrada e teste-o antes de precisar.',
    },
    quickCheck: {
      question: 'Você testa a porta 443 de um servidor e recebe "conexão recusada" na hora. O que isso indica?',
      options: [
        'A máquina está desligada ou não existe caminho de rede até ela.',
        'Um firewall está descartando os pacotes sem enviar resposta.',
        'O caminho funciona, mas nenhum programa atende nessa porta.',
        'O certificado do servidor venceu e a conexão foi rejeitada.',
      ],
      correctIndex: 2,
      explanation: 'A recusa é uma resposta: alguém enviou um RST. Máquina desligada ou descarte silencioso causariam demora. O certificado só é avaliado depois que a conexão abre.',
    },
    extraChecks: [
      {
        question: 'Um servidor na internet registrou o endereço MAC de quem o acessou. De quem é esse MAC?',
        options: [
          'Do último roteador antes do servidor, porque o MAC muda a cada salto.',
          'Do computador do usuário, porque o MAC é gravado na placa de rede.',
          'Do roteador da casa do usuário, que faz a troca de endereços (NAT).',
          'Do provedor do usuário, que substitui o MAC para proteger o cliente.',
        ],
        correctIndex: 0,
        explanation: 'O MAC só vale no trecho local. O servidor vê apenas o equipamento vizinho dele, e nunca o da outra ponta.',
      },
      {
        question: 'Os endereços `192.168.10.70` e `192.168.10.130` usam prefixo `/26`. Eles se falam direto?',
        options: [
          'Sim, porque os três primeiros números do endereço são iguais.',
          'Sim, porque as duas máquinas usam uma faixa de uso interno.',
          'Não, porque endereços internos sempre precisam passar por NAT.',
          'Não, porque estão em blocos diferentes de 64 endereços.',
        ],
        correctIndex: 3,
        explanation: 'Com `/26`, os blocos são 0–63, 64–127, 128–191 e 192–255. O `.70` está no segundo, e o `.130`, no terceiro. O tráfego passa pelo roteador.',
      },
      {
        question: 'Por que ataques de amplificação usam UDP e não TCP?',
        options: [
          'Porque o UDP permite enviar pacotes maiores do que o TCP em qualquer rede.',
          'Porque o UDP não confirma a origem antes de o servidor enviar a resposta.',
          'Porque o UDP não passa por firewalls, que só analisam conexões TCP.',
          'Porque o UDP cifra o conteúdo e esconde o ataque de quem monitora.',
        ],
        correctIndex: 1,
        explanation: 'No TCP, a resposta grande só vem depois do aperto de mãos, que falha se a origem for falsa. No UDP, o servidor responde direto ao endereço informado.',
      },
      {
        question: 'Qual lição do caso Facebook se aplica a uma empresa pequena?',
        options: [
          'Ter um acesso de emergência que não dependa da rede que pode cair.',
          'Evitar qualquer manutenção em equipamentos de rede durante o ano.',
          'Trocar o DNS por uma lista fixa de endereços em cada computador.',
          'Contratar dois provedores de internet e usar os dois ao mesmo tempo.',
        ],
        correctIndex: 0,
        explanation: 'O problema cresceu porque as ferramentas de conserto dependiam do que estava quebrado. Um modem celular ligado à administração já ajuda. Dois provedores não resolvem uma falha interna.',
      },
    ],
    sources: [
      { title: 'RFC 9293: TCP', url: 'https://www.rfc-editor.org/rfc/rfc9293' },
      { title: 'RFC 1918: endereços privados', url: 'https://www.rfc-editor.org/rfc/rfc1918' },
      { title: 'Meta: detalhes da queda de outubro de 2021', url: 'https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/' },
    ],
  },
  {
    id: 'l-14-02',
    title: 'DNS e DHCP: Quem Diz Onde Fica Cada Coisa',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Como nomes viram endereços, por que quem controla o DNS controla o destino do tráfego e como dados escapam por ele.',
    objectives: [
      'Descrever o caminho de uma consulta, do navegador ao servidor autoritativo',
      'Proteger a conta que administra o domínio e os registros que ninguém usa',
      'Reconhecer um túnel DNS sem confundi-lo com tráfego legítimo',
    ],
    sections: [
      {
        heading: 'Ninguém invadiu o servidor',
        body: [
          'Janeiro de 2019. A CISA publica uma diretiva de emergência para as agências federais americanas. Invasores estavam lendo e-mails e acessos à web sem tocar em nenhum servidor.',
          'Eles tinham a senha da conta que administra o **DNS**. Mudavam o endereço de um serviço para uma máquina própria, copiavam o tráfego e o repassavam ao destino verdadeiro. Como controlavam o domínio, também conseguiam certificados válidos para ele.',
          'O cadeado aparecia. O endereço estava certo. O usuário não tinha como perceber.',
        ],
      },
      {
        heading: 'O caminho de uma pergunta',
        body: [
          'Seu computador não conhece os servidores da internet. Ele pergunta a um **resolvedor**, da empresa ou do provedor, que faz o trabalho e guarda a resposta pelo tempo indicado no **TTL**.',
        ],
        diagram: {
          title: 'onde fica loja.example?',
          actors: ['Navegador', 'Resolvedor', 'Raiz', 'Servidor de .example', 'Autoritativo da loja'],
          steps: [
            { from: 0, to: 1, label: 'loja.example?' },
            { from: 1, to: 2, label: 'loja.example?' },
            { from: 2, to: 1, label: 'Pergunte ao .example' },
            { from: 1, to: 3, label: 'loja.example?' },
            { from: 3, to: 1, label: 'Pergunte ao autoritativo' },
            { from: 1, to: 4, label: 'loja.example?' },
            { from: 4, to: 1, label: '203.0.113.10, válido por 300 s' },
            { from: 1, to: 0, label: '203.0.113.10' },
          ],
          caption: 'Quem altera qualquer uma dessas respostas escolhe para onde o navegador vai. O log do resolvedor é o melhor ponto para ver todas as perguntas.',
        },
      },
      {
        heading: 'Registros que você vai encontrar',
        body: [
          'Cada tipo de registro responde a uma pergunta diferente. Para a segurança, os esquecidos são os mais perigosos.',
        ],
        table: {
          headers: ['Registro', 'Para que serve', 'Risco típico'],
          rows: [
            ['A, AAAA', 'Nome para IPv4 e IPv6', 'Aponta para um IP que você já devolveu'],
            ['CNAME', 'Apelido para outro nome', 'O serviço apontado foi cancelado, e outro o registra'],
            ['MX', 'Quem recebe o e-mail', 'Alteração desvia toda a correspondência'],
            ['TXT', 'Textos: SPF, provas de posse', 'Tokens antigos e canal de túnel'],
            ['NS', 'Quem responde pelo domínio', 'Alteração entrega o domínio inteiro'],
            ['CAA', 'Quem pode emitir certificados', 'Ausência permite qualquer emissor'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'O subdomínio órfão',
          text: 'A campanha de Natal usava `natal.loja.example`, um CNAME para um serviço de hospedagem. O contrato acabou, e o CNAME ficou. Qualquer pessoa pode contratar o mesmo serviço, usar aquele nome e publicar uma página falsa **no seu domínio**. Apague o registro antes de cancelar o serviço.',
        },
      },
      {
        heading: 'Quatro formas de mentir',
        body: [
          'Os ataques ao DNS se diferenciam pelo ponto em que a mentira entra.',
        ],
        bullets: [
          '**Na conta do domínio**: foi o caso da abertura. Defesa: MFA resistente a phishing, trava de transferência no registrador e alerta a cada mudança.',
          '**No cache do resolvedor**: o atacante tenta responder antes do servidor verdadeiro. Resolvedores modernos dificultam isso usando portas e números de transação aleatórios. O DNSSEC, que assina as respostas, resolve de forma mais completa.',
          '**Na rede local**: um servidor DHCP falso entrega a sua máquina um DNS malicioso, junto com o endereço.',
          '**No próprio computador**: um programa altera o arquivo `hosts` ou a configuração de DNS.',
        ],
      },
      {
        heading: 'DHCP: a primeira resposta vence',
        body: [
          'Quando um computador entra na rede, ele pergunta a todos: "alguém pode me dar um endereço?". Aceita, em geral, a primeira oferta. Ela traz IP, gateway e DNS. Quem responder primeiro decide por onde o tráfego vai passar.',
          'A defesa está no switch e se chama **DHCP snooping**: só as portas autorizadas podem oferecer endereços. A mesma tabela permite barrar respostas ARP falsas, em que um vizinho finge ser o gateway.',
          'Em redes pequenas, sem esse recurso, um roteador doméstico ligado na tomada errada causa o mesmo efeito por acidente. Se metade do escritório perde a internet e recebe endereços estranhos, procure por ele.',
        ],
      },
      {
        heading: 'Investigar um domínio em cinco minutos',
        body: [
          'Um usuário recebeu um link para `notas-loja.example`. Antes de abrir qualquer coisa, pergunte ao DNS e aos registros públicos. Nenhuma destas consultas toca no site.',
        ],
        bullets: [
          '**`dig +short notas-loja.example`**: para onde aponta? Compare com o endereço do site verdadeiro.',
          '**`dig NS` e `dig MX`**: quem administra o domínio? Ele recebe e-mail? Um site de banco sem MX é estranho.',
          '**RDAP ou `whois`**: quando foi criado? Um domínio de três dias que fala em nome de uma empresa antiga é um sinal forte.',
          '**Transparência de certificados**, em `crt.sh`: que outros nomes o mesmo dono pediu? É comum achar a campanha inteira.',
          '**Seus logs de DNS**: quem mais, na empresa, já consultou esse nome? Essa resposta define o tamanho do incidente.',
        ],
      },
      {
        heading: 'Depois de uma alteração indevida',
        body: [
          'Se um registro foi trocado, corrigir o valor é só o começo. O TTL mantém o endereço falso no cache dos outros por algum tempo, então registre quando a correção foi feita e qual era o prazo.',
          'Em seguida, troque a senha da conta, encerre as sessões, revise usuários e chaves de API do painel e procure certificados emitidos no período. Revogue os que você não reconhecer. Por fim, trate como expostas as senhas que passaram pelo servidor falso.',
        ],
      },
      {
        heading: 'O túnel: dados dentro da pergunta',
        body: [
          'Quase toda rede deixa o DNS sair. Um invasor pode registrar um domínio, controlar o servidor dele e pôr dados **no nome consultado**: `mfzwizlt.7.dominio-do-invasor.example`. O resolvedor da empresa entrega a mensagem, sem perceber. A resposta pode trazer ordens.',
          'Os sinais aparecem no conjunto: muitos nomes diferentes sob um mesmo domínio, rótulos longos e com aparência aleatória, tipos incomuns, como TXT e NULL, e uma única máquina envolvida.',
          'Cuidado com os falsos positivos. Antivírus e serviços de entrega de conteúdo também usam nomes longos e únicos. A diferença está no domínio, conhecido e contratado, e no número de máquinas: um antivírus aparece em todas; um túnel, em uma ou duas.',
        ],
      },
      {
        heading: 'DNS cifrado: privacidade e ponto cego',
        body: [
          'O DNS tradicional viaja em texto claro. O **DoH** o envia por HTTPS, e o **DoT**, por TLS. Em uma rede pública, isso impede que o vizinho veja ou altere suas consultas. É um ganho real.',
          'Na empresa, um navegador que fala DoH com um servidor externo contorna o resolvedor interno, o filtro e o log. A solução não é proibir a cifra. Ofereça um resolvedor corporativo com DoH, configure os navegadores por política e bloqueie a saída direta para outros resolvedores.',
          'Guarde os logs de consulta por alguns meses. Quando um domínio malicioso for divulgado, a pergunta será "alguém daqui já consultou isto?". Só o histórico responde.',
        ],
      },
    ],
    workedExample: {
      title: 'pontuar domínios suspeitos sem acusar o antivírus',
      intro: 'Este programa agrupa consultas pelo domínio de base e soma sinais. O teste inclui um túnel, um antivírus e navegação comum.',
      steps: [
        {
          text: 'Agrupe por domínio, guardando os nomes únicos, as máquinas e o tamanho do que veio antes do domínio.',
          code: `from collections import defaultdict

def analisar(consultas, conhecidos=()):
    """consultas: lista de (máquina, tipo, nome)."""
    grupos = defaultdict(lambda: {"nomes": set(), "maquinas": set(), "raros": 0, "enviado": 0})
    for maquina, tipo, nome in consultas:
        partes = nome.lower().rstrip(".").split(".")
        g = grupos[".".join(partes[-2:])]
        if nome not in g["nomes"]:
            g["enviado"] += sum(map(len, partes[:-2]))
        g["nomes"].add(nome)
        g["maquinas"].add(maquina)
        g["raros"] += tipo in ("TXT", "NULL")`,
        },
        {
          text: 'Some um ponto por sinal. Nenhum deles basta sozinho; três ou mais pedem investigação.',
          code: `    suspeitos = {}
    for dominio, g in grupos.items():
        n = len(g["nomes"])
        sinais = [
            n >= 50,                       # muitos nomes diferentes
            g["enviado"] / n >= 40,        # rótulos longos
            g["raros"] >= n / 2,           # tipos incomuns
            len(g["maquinas"]) <= 2,       # poucas máquinas
        ]
        if sum(sinais) >= 3 and dominio not in conhecidos:
            suspeitos[dominio] = g["enviado"]
    return suspeitos`,
        },
        {
          text: 'Teste. O antivírus tem nomes longos e únicos, mas aparece em cinco máquinas e usa consultas comuns.',
          code: `import hashlib
h = lambda i: hashlib.sha256(str(i).encode()).hexdigest()
tunel = [("10.20.0.47", "TXT", f"{i}.{h(i)[:50]}.metricas.example") for i in range(100)]
antivirus = [(f"10.20.0.{20 + i % 5}", "A", f"{h(i)[:32]}{h(i)[:16]}.reputacao.example") for i in range(400)]
comum = [("10.20.0.21", "A", "www.noticias.example")] * 300

achados = analisar(tunel + antivirus + comum)
assert list(achados) == ["metricas.example"]
print(achados)  # {'metricas.example': 5190}`,
        },
      ],
      conclusion: 'O valor final é a quantidade de caracteres enviados, um teto para o que pode ter vazado. O programa tem um limite: usar os dois últimos rótulos falha em domínios como `loja.com.br`. Em produção, use a Public Suffix List.',
    },
    commonErrors: [
      {
        error: 'Conta do registrador com senha compartilhada e sem MFA',
        consequence: 'Quem a obtém desvia site e e-mail, e ainda emite certificados válidos.',
        detection: 'Descubra hoje quem consegue entrar nessa conta. Se a resposta for "o ex-funcionário que registrou", é uma urgência.',
      },
      {
        error: 'Cancelar um serviço e deixar o registro DNS',
        consequence: 'Outra pessoa assume o nome e publica conteúdo no seu domínio.',
        detection: 'Exporte a zona e teste cada CNAME. Um destino que não existe mais, ou que responde "página não encontrada" do provedor, é um órfão.',
      },
      {
        error: 'Não registrar as consultas DNS',
        consequence: 'Um túnel pode funcionar por meses, e ninguém consegue dizer quais máquinas falaram com o domínio.',
        detection: 'Escolha um domínio qualquer e tente responder: quais máquinas o consultaram na semana passada?',
      },
    ],
    realWorldCase: {
      title: 'A campanha de adulteração de DNS',
      year: '2019',
      target: 'Agências federais americanas e outras organizações',
      cveOrRef: 'CISA ED 19-01',
      impact: 'Tráfego de web e e-mail de vários domínios foi desviado e lido. A CISA deu dez dias úteis para as agências auditarem seus registros, trocarem senhas e ativarem MFA.',
      attackVector: 'Os invasores obtiveram a credencial de contas que alteram registros DNS, trocaram endereços por servidores próprios e repassaram o tráfego. Com o controle do domínio, conseguiram certificados válidos.',
      lesson: 'A conta do domínio vale tanto quanto a de administrador do sistema. Proteja-a, monitore mudanças e acompanhe os certificados emitidos em seu nome.',
    },
    quickCheck: {
      question: 'Por que o cadeado do navegador não alertou as vítimas da campanha de 2019?',
      options: [
        'Porque os sites atacados ainda usavam HTTP, sem nenhuma cifra.',
        'Porque o navegador só verifica o certificado no primeiro acesso.',
        'Porque os invasores roubaram as chaves privadas dos servidores.',
        'Porque quem controla o DNS consegue emitir um certificado válido.',
      ],
      correctIndex: 3,
      explanation: 'Autoridades certificadoras costumam verificar o controle do domínio pelo próprio DNS. Quem altera os registros passa nessa verificação sem roubar chave alguma.',
    },
    extraChecks: [
      {
        question: 'Qual destas situações mais parece um túnel DNS?',
        options: [
          'Quarenta máquinas consultam, com nomes longos, o domínio do antivírus contratado.',
          'Uma máquina faz 3.000 consultas TXT, com nomes únicos, a um domínio recém-criado.',
          'Todas as máquinas consultam o mesmo portal de notícias várias vezes por hora.',
          'Um servidor consulta a cada minuto o nome do banco de dados da própria empresa.',
        ],
        correctIndex: 1,
        explanation: 'Os sinais se somam: uma só máquina, tipo incomum, nomes únicos e domínio novo. No antivírus, o domínio é conhecido e o comportamento é igual em todas as máquinas.',
      },
      {
        question: 'A empresa vai desativar `promo.loja.example`, um CNAME para um serviço externo. Qual é a ordem segura?',
        options: [
          'Cancelar o serviço, esperar um mês e então apagar o registro DNS.',
          'Cancelar o serviço e manter o registro, para não quebrar links antigos.',
          'Apagar o registro DNS e só depois cancelar o serviço externo.',
          'Trocar o registro por um TXT com aviso e cancelar o serviço externo.',
        ],
        correctIndex: 2,
        explanation: 'Enquanto o CNAME existir sem o serviço, alguém pode contratar aquele nome e publicar conteúdo no seu domínio. Apagar primeiro elimina a janela.',
      },
      {
        question: 'Várias máquinas do escritório receberam um gateway desconhecido. O que investigar primeiro?',
        options: [
          'Um segundo servidor DHCP respondendo na rede local.',
          'Um ataque ao servidor autoritativo do domínio da empresa.',
          'Um erro de TTL nos registros do domínio da empresa.',
          'Uma falha no DNSSEC do resolvedor usado pela empresa.',
        ],
        correctIndex: 0,
        explanation: 'O gateway é informado pelo DHCP. Outro equipamento oferecendo endereços, por acidente ou de propósito, explica o sintoma. TTL e DNSSEC não definem gateway.',
      },
      {
        question: 'Os navegadores da empresa passaram a usar DoH com um servidor externo. Qual é a melhor resposta?',
        options: [
          'Proibir qualquer DNS cifrado, para que o firewall leia todas as consultas.',
          'Aceitar a mudança, já que a cifra impede o uso de domínios maliciosos.',
          'Bloquear a porta 443 para fora, já que é por ela que o DoH trafega.',
          'Oferecer um resolvedor corporativo com DoH e configurá-lo por política.',
        ],
        correctIndex: 3,
        explanation: 'Assim, a consulta continua cifrada e o log continua existindo. A cifra protege o trajeto, mas não julga o domínio, e bloquear a 443 derruba a navegação.',
      },
    ],
    sources: [
      { title: 'CISA ED 19-01: adulteração de DNS', url: 'https://www.cisa.gov/news-events/directives/ed-19-01-mitigate-dns-infrastructure-tampering' },
      { title: 'RFC 1035: DNS', url: 'https://www.rfc-editor.org/rfc/rfc1035' },
      { title: 'RFC 8484: DNS sobre HTTPS', url: 'https://www.rfc-editor.org/rfc/rfc8484' },
      { title: 'RFC 5452: respostas DNS falsificadas', url: 'https://www.rfc-editor.org/rfc/rfc5452' },
      { title: 'MITRE ATT&CK: comando e controle por DNS', url: 'https://attack.mitre.org/techniques/T1071/004/' },
    ],
  },
  {
    id: 'l-14-03',
    title: 'HTTP e TLS: O que o Cadeado Garante',
    durationMin: 45,
    difficulty: 'Essencial',
    reviewedAt: '2026-12-27',
    summary: 'Como funciona uma requisição, o que protege um cookie, o que o TLS 1.3 esconde e o que ele ainda deixa à mostra.',
    objectives: [
      'Ler uma requisição HTTP e apontar o que o usuário controla nela',
      'Explicar as três garantias do TLS e o que fica fora delas',
      'Montar um controle que avisa antes de um certificado vencer',
    ],
    sections: [
      {
        heading: 'Dezenove meses no escuro',
        body: [
          'Em 2017, a Equifax tinha um equipamento que inspecionava o tráfego cifrado em busca de vazamentos. Ele estava ligado. Só não enxergava nada: o **certificado** dele tinha vencido 19 meses antes.',
          'Durante 76 dias, invasores consultaram bancos de dados e retiraram informações de 148 milhões de pessoas. Em 29 de julho, alguém renovou o certificado. O tráfego suspeito apareceu imediatamente.',
          'O TLS protege a conversa inclusive contra você. Por isso, precisa ser entendido e administrado. Um cadeado não é o fim do assunto.',
        ],
      },
      {
        heading: 'Uma requisição por dentro',
        body: [
          'O HTTP é texto com regras. O navegador pede, o servidor responde, e cada pedido é independente do anterior. Tudo o que está no pedido é **escolhido por quem o envia**, e pode ser alterado com uma ferramenta simples.',
        ],
        table: {
          headers: ['Parte', 'Exemplo', 'O que lembrar'],
          rows: [
            ['Método', '`GET`, `POST`, `DELETE`', '`GET` não deve alterar nada'],
            ['Caminho', '`/pedidos/1042?ver=nota`', 'Fica em logs e no histórico: nunca ponha segredos'],
            ['Cabeçalhos', '`User-Agent`, `Referer`, `X-Forwarded-For`', 'São declarações, e não provas'],
            ['Cookie', '`sessao=8f3a...`', 'Quem o tem é tratado como o usuário'],
            ['Corpo', '`{"preco": 10}`', 'O servidor precisa conferir cada valor'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Validação na tela não protege',
          text: 'O formulário que recusa preço negativo ajuda o usuário honesto. O desonesto envia o pedido sem passar pelo formulário. Repita a verificação no servidor.',
        },
      },
      {
        heading: 'Cookies: a chave da sessão',
        body: [
          'Depois do login, o servidor entrega um cookie, e o navegador o devolve em cada pedido. Roubar o cookie é entrar sem senha e sem MFA. Quatro atributos reduzem o risco:',
        ],
        bullets: [
          '`Secure`: só viaja por HTTPS.',
          '`HttpOnly`: o JavaScript da página não consegue lê-lo, o que limita um ataque de XSS.',
          '`SameSite=Lax` ou `Strict`: não acompanha certos pedidos vindos de outros sites.',
          'Prefixo `__Host-` no nome: o navegador exige `Secure`, caminho `/` e nenhum domínio declarado. Um subdomínio invadido não consegue plantar esse cookie.',
        ],
      },
      {
        heading: 'O aperto de mãos do TLS 1.3',
        body: [
          'O TLS dá três garantias: **sigilo** (ninguém no caminho lê), **integridade** (ninguém altera sem ser notado) e **autenticação** (o servidor prova ser dono do nome). A versão 1.3 faz isso em uma única ida e volta e removeu os algoritmos antigos que causavam problemas.',
        ],
        diagram: {
          title: 'TLS 1.3 em uma ida e volta',
          actors: ['Navegador', 'Observador', 'Servidor'],
          steps: [
            { from: 0, to: 2, label: 'Versões, chave temporária, nome do site' },
            { from: 2, to: 0, label: 'Chave temporária do servidor' },
            { from: 2, to: 0, label: 'Já cifrado: certificado e assinatura', tone: 'defense' },
            { from: 0, to: 0, label: 'Confere cadeia, nome e validade', tone: 'defense' },
            { from: 0, to: 2, label: 'Cifrado: pedido HTTP', tone: 'defense' },
            { from: 1, to: 1, label: 'Vê: IPs, nome, tamanhos e horários', tone: 'attack' },
          ],
          caption: 'As chaves temporárias são descartadas. Quem gravar o tráfego hoje e roubar a chave do servidor amanhã não consegue abri-lo.',
        },
      },
      {
        heading: 'O que o TLS não esconde',
        body: [
          'Quem observa a rede ainda vê os endereços IP, os tamanhos, os horários e, em geral, o **nome do site**, enviado em claro no campo SNI. Uma extensão chamada ECH cifra esse nome, mas depende de suporte dos dois lados.',
          'Para a defesa, isso é útil. Mesmo sem abrir o conteúdo, você enxerga uma máquina que fala a cada 60 segundos com um nome estranho, ou que enviou 4 GB para um destino que só costuma receber pedidos.',
          'E há o que o cadeado nunca prometeu: que o site é honesto. Um golpe também usa HTTPS. O certificado prova que você fala com `banco-seguro.example`, e não que ele pertence ao seu banco.',
        ],
      },
      {
        heading: 'Certificados: conferir e renovar',
        body: [
          'O navegador faz três verificações: a cadeia termina em uma autoridade confiável, o nome confere e a data é válida. Programas que você escreve precisam fazer o mesmo. Trocar isso por `verify=False` para "resolver o erro" elimina a autenticação: qualquer um no caminho pode se passar pelo servidor.',
          'O prazo ficará cada vez menor. O máximo de um certificado público caiu de 398 para 200 dias em março de 2026, e cairá para 100 em 2027 e para 47 em 2029. Renovar à mão deixa de ser viável. Automatize com ACME, o protocolo usado pelo Let\'s Encrypt.',
          'Automatizar não dispensa vigiar. Tenha um controle **independente** que conecta em cada serviço, lê a validade e avisa com antecedência. Inclua os certificados internos, os de equipamentos de inspeção e os de integração. Foi um desses que cegou a Equifax.',
        ],
      },
      {
        heading: 'Quem pode emitir em seu nome',
        body: [
          'Centenas de autoridades são aceitas pelos navegadores, e qualquer uma delas pode emitir um certificado para o seu domínio se for convencida de que você pediu. Duas medidas simples reduzem esse risco.',
          'O registro DNS **CAA** diz quais autoridades têm permissão. As outras devem recusar. E a **transparência de certificados** obriga, na prática, que cada emissão apareça em registros públicos. Assine um serviço de aviso para o seu domínio: se surgir um certificado que ninguém pediu, alguém controla seu DNS ou seu servidor.',
        ],
      },
      {
        heading: 'Ler as respostas do servidor',
        body: [
          'O código de resposta resume o que aconteceu, e uma sequência deles conta uma história. Nos logs, procure padrões, e não linhas isoladas.',
        ],
        bullets: [
          '**200**: deu certo. Um 200 em `/admin`, vindo de fora, é mais grave do que mil erros.',
          '**301 e 302**: redirecionamento. Confira se o destino pode ser escolhido pelo usuário.',
          '**401 e 403**: falta identificação, ou falta permissão. Muitos 401 seguidos de um 200 lembram adivinhação de senha.',
          '**404 em sequência**: alguém procura arquivos conhecidos, como `/.env` e `/backup.zip`.',
          '**429**: o limite de pedidos funcionou.',
          '**500**: o programa falhou. Se coincidir com textos estranhos no pedido, pode ser uma tentativa de injeção que quase deu certo.',
        ],
      },
      {
        heading: 'Forçar o caminho seguro',
        body: [
          'Quem digita `loja.example` pode fazer o primeiro pedido por HTTP. Um atacante na mesma rede aproveita esse instante e mantém a vítima em uma versão sem cifra. O cabeçalho **HSTS** instrui o navegador a usar só HTTPS nos próximos acessos: `Strict-Transport-Security: max-age=31536000; includeSubDomains`.',
          'Ative com prazo curto, como cinco minutos, e aumente aos poucos. Se algum subdomínio ainda não tiver HTTPS, ele ficará inacessível até o prazo vencer, e não há botão para desfazer no navegador do visitante.',
        ],
      },
      {
        heading: 'Inspecionar ou não o tráfego',
        body: [
          'Algumas empresas abrem o TLS em um equipamento próprio para procurar ameaças. Isso exige instalar uma autoridade interna em cada máquina, e esse equipamento passa a ler tudo, inclusive senhas.',
          'Se for o caso, defina exceções para saúde e bancos, informe os funcionários e proteja o equipamento como um cofre. Muitas vezes, o agente instalado na própria máquina e os logs de DNS dão visibilidade parecida com menos risco.',
        ],
      },
    ],
    workedExample: {
      title: 'avisar antes que o certificado vença',
      intro: 'Vamos criar dois certificados de teste, um com 10 dias e outro com 90, e um controle que aponta o que vence em menos de 30.',
      steps: [
        {
          text: 'Crie os certificados. São autoassinados e servem só para o teste.',
          code: `for d in 10 90; do
  openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes \\
    -keyout "chave$d.pem" -out "cert$d.pem" -days "$d" -subj "/CN=teste$d.example" 2>/dev/null
done`,
        },
        {
          text: 'O `-checkend` recebe segundos e responde pelo código de saída. Isso facilita o uso em tarefas agendadas.',
          code: `for c in cert10.pem cert90.pem; do
  if openssl x509 -in "$c" -noout -checkend $((30 * 86400)) >/dev/null; then
    echo "$c: em dia"
  else
    echo "$c: RENOVAR, $(openssl x509 -in "$c" -noout -enddate)"
  fi
done`,
        },
        { text: 'A saída mostra `cert10.pem: RENOVAR` com a data, e `cert90.pem: em dia`.' },
        { text: 'Para ler o certificado de um serviço em produção, conecte-se a ele: `openssl s_client -connect loja.example:443 -servername loja.example </dev/null 2>/dev/null | openssl x509 -noout -enddate`. Ler do serviço é melhor do que ler do arquivo: o arquivo pode estar renovado e o serviço, ainda com o antigo na memória.' },
      ],
      conclusion: 'Trate a **ausência de resposta** como alerta. Um controle que só avisa quando lê um certificado vencido fica calado quando não consegue ler nenhum.',
    },
    commonErrors: [
      {
        error: 'Desligar a verificação do certificado para acabar com um erro',
        consequence: 'O programa aceita qualquer servidor, e o tráfego pode ser lido e alterado no caminho.',
        detection: 'Procure no código por `verify=False`, `InsecureSkipVerify`, `rejectUnauthorized: false` e `curl -k`.',
      },
      {
        error: 'Controlar certificados em uma planilha',
        consequence: 'O que não foi anotado vence sem aviso, e a falha pode ser silenciosa, como na Equifax.',
        detection: 'Compare a planilha com os registros públicos de transparência de certificados do seu domínio.',
      },
      {
        error: 'Pôr token ou senha na URL',
        consequence: 'O segredo fica no histórico, em logs de servidores e proxies.',
        detection: 'Busque nos logs de acesso por `token=`, `senha=` e `key=`. Se achar, troque o segredo, e não só o código.',
      },
    ],
    realWorldCase: {
      title: 'Equifax: o vigia de olhos fechados',
      year: '2017',
      target: 'Dados de crédito de consumidores',
      cveOrRef: 'CVE-2017-5638 (Apache Struts)',
      impact: 'Informações de 148 milhões de pessoas foram expostas. O ataque durou 76 dias.',
      attackVector: 'Uma falha conhecida, sem correção aplicada, permitiu a entrada. Os invasores acharam credenciais em texto claro e chegaram a dezenas de bancos. O equipamento que veria a saída dos dados estava inativo por causa de um certificado vencido havia 19 meses.',
      lesson: 'Um controle de segurança que falha em silêncio é pior do que nenhum, porque cria confiança. Teste periodicamente se cada sensor ainda enxerga.',
    },
    quickCheck: {
      question: 'Uma vítima recebeu um link para `https://banco-seguro.example`, e o cadeado aparece. O que o cadeado garante?',
      options: [
        'Que o site foi verificado e pertence mesmo a um banco.',
        'Que a página está livre de programas maliciosos.',
        'Que a conexão é cifrada com o dono daquele nome.',
        'Que o endereço não consta em listas de golpes.',
      ],
      correctIndex: 2,
      explanation: 'O certificado liga uma chave a um nome. Quem registrou o nome, honesto ou não, consegue um. A intenção do dono não faz parte da verificação.',
    },
    extraChecks: [
      {
        question: 'Sem abrir o TLS 1.3, o que a equipe de rede ainda costuma ver?',
        options: [
          'O nome do site, os endereços IP, os tamanhos e os horários.',
          'O caminho da página, os cabeçalhos e os cookies da sessão.',
          'Somente os endereços IP, porque todo o resto está cifrado.',
          'O certificado do servidor e o conteúdo dos formulários.',
        ],
        correctIndex: 0,
        explanation: 'O SNI costuma ir em claro. No TLS 1.3, até o certificado é cifrado, assim como caminho, cabeçalhos e corpo.',
      },
      {
        question: 'Um programa interno falha com "certificado não confiável". Qual correção mantém a proteção?',
        options: [
          'Trocar HTTPS por HTTP, já que o tráfego fica dentro da empresa.',
          'Instalar a autoridade interna no programa e manter a verificação.',
          'Usar `verify=False` só nesse programa, com um comentário no código.',
          'Aceitar qualquer certificado, mas registrar o endereço no log.',
        ],
        correctIndex: 1,
        explanation: 'O erro diz que falta confiança na autoridade que assinou. Informar qual autoridade é aceita resolve a causa. As outras opções abandonam a autenticação.',
      },
      {
        question: 'Qual atributo de cookie limita o roubo da sessão por um script injetado na página?',
        options: [
          '`Secure`',
          '`SameSite`',
          '`Max-Age`',
          '`HttpOnly`',
        ],
        correctIndex: 3,
        explanation: 'O `HttpOnly` impede a leitura por JavaScript. O script ainda pode agir dentro da página, por isso corrigir o XSS continua sendo necessário.',
      },
      {
        question: 'Por que o controle de validade deve conectar ao serviço, e não só ler o arquivo do certificado?',
        options: [
          'Porque o arquivo pode ter sido renovado sem o serviço ser recarregado.',
          'Porque o arquivo do certificado não contém a data de vencimento.',
          'Porque a leitura do arquivo expõe a chave privada na rede interna.',
          'Porque o serviço renova o certificado quando recebe uma conexão.',
        ],
        correctIndex: 0,
        explanation: 'O que importa é o que o cliente recebe. Um serviço que não recarregou continua entregando o certificado antigo até parar de funcionar.',
      },
    ],
    sources: [
      { title: 'RFC 8446: TLS 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
      { title: 'RFC 6797: HSTS', url: 'https://www.rfc-editor.org/rfc/rfc6797' },
      { title: 'MDN: cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies' },
      { title: 'CA/Browser Forum: redução da validade dos certificados', url: 'https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/' },
      { title: 'Câmara dos EUA: relatório sobre a Equifax (PDF)', url: 'https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf' },
    ],
  },
  ...networkLessonsPart2,
];

export const networkModule: CourseModule = {
  id: 'mod-14',
  number: 'B2',
  title: 'Base: Redes na Prática',
  subtitle: 'Do endereço ao tráfego cifrado: ler uma captura, segmentar uma rede e provar o que ficou bloqueado, com dois laboratórios em Docker.',
  category: 'fundamentos',
  aiFocus: false,
  icon: 'Network',
  accentColor: 'emerald',
  estimatedHours: 270 / 60,
  tags: ['TCP/IP', 'DNS', 'TLS 1.3', 'Firewall', 'VPN', 'Wi-Fi', 'Wireshark'],
  lessons,
};

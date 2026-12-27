import { BrowserLab } from '../types/course';

export const exposureLab: BrowserLab = {
  id: 'lab-17a',
  label: '17A',
  title: 'A Serra Clara vista de fora',
  minutes: 60,
  goal: 'A Laticínios Serra Clara é fictícia. A diretora de tecnologia autorizou por escrito um levantamento da exposição pública da empresa: só fontes abertas, sem varredura, sem login e sem pesquisa sobre pessoas. Em cada item, leia o trecho encontrado e escolha a linha que deve entrar no registro. Pergunte sempre: o que isto prova, preciso parar aqui, e o que alguém deve fazer? Hoje é 20/12/2026. No final, você recebe o relatório montado.',
  passCount: 10,
  document: 'Exposição pública — Laticínios Serra Clara (exemplo fictício, 20/12/2026)',
  items: [
    {
      title: 'Escopo do levantamento',
      prompt: 'A autorização cita `serraclara.example` e as marcas da empresa. Um colega sugere incluir a transportadora parceira e os perfis pessoais dos sócios, "já que é tudo público".',
      options: [
        'Escopo: domínio e marcas da Serra Clara. Parceiros e perfis pessoais ficam fora.',
        'Escopo: domínio, marcas, transportadora e sócios, usando apenas páginas abertas ao público.',
        'Escopo: domínio e marcas. Os perfis dos sócios entram, sem citar os nomes no texto.',
      ],
      correctIndex: 0,
      explanation: 'A autorização define o alvo, e estar público não o amplia. A transportadora é outra empresa, e perfis de pessoas foram excluídos. Omitir o nome no texto não muda a coleta que já teria sido feita.',
    },
    {
      title: 'DNS: um nome sem dono',
      prompt: '`promo.serraclara.example. CNAME serraclara-promo.hospedagem.example.` Ao consultar o destino, a resposta é **NXDOMAIN**: o nome não existe mais. O marketing diz que a promoção acabou em março.',
      options: [
        'promo: sem risco, porque o destino não existe e a página não abre. Apenas registrar.',
        'promo: invadido, porque o destino sumiu sem nenhum aviso. Abrir hoje um incidente de segurança.',
        'promo: registro órfão, que outra pessoa pode assumir. Apagar o CNAME nesta semana.',
      ],
      correctIndex: 2,
      explanation: 'Se alguém contratar aquele nome na hospedagem, publica o que quiser em um endereço da empresa. A página fora do ar é justamente o sinal do risco. Nada indica invasão: a promoção terminou, e o registro ficou.',
    },
    {
      title: 'Certificados: o sistema de teste',
      prompt: 'Diário público de certificados: `homolog-erp.serraclara.example`, emitido em **01/12/2026**, válido até 01/03/2027. O nome não está no inventário da TI.',
      options: [
        'homolog-erp: ERP de teste aberto na internet, com dados reais. Desligar o servidor agora.',
        'homolog-erp: nome público, fora do inventário. Perguntar ao dono se deve ficar exposto.',
        'homolog-erp: protegido, porque tem certificado válido. Incluir no inventário e encerrar.',
      ],
      correctIndex: 1,
      explanation: 'O diário prova que alguém pediu o certificado. Ele não mostra se o sistema responde na internet nem que dados guarda. Certificado também não é controle de acesso. A pergunta ao dono resolve a dúvida sem tocar no sistema.',
    },
    {
      title: 'Certificados: o vizinho parecido',
      prompt: 'O monitor avisou: certificado emitido **ontem** para `portal-serraclara.example`. O domínio foi registrado há dois dias, em nome oculto. Nenhuma área da empresa o reconhece. Um serviço público de captura de páginas mostra o logotipo da Serra Clara e campos de usuário e senha.',
      options: [
        'portal-serraclara: provável phishing. Hoje: avisar o plantão, pedir a remoção e alertar todos.',
        'portal-serraclara: domínio de terceiro, fora do escopo. Citar no relatório final, em anexo.',
        'portal-serraclara: provável phishing. Preencher o formulário com dados falsos para confirmar o golpe.',
      ],
      correctIndex: 0,
      explanation: 'Marca copiada, domínio recente e tela de login pedem ação no mesmo dia. O domínio é de outro, mas usa a marca, que está no escopo. Enviar dados à página é contato ativo, avisa o golpista e não melhora a decisão.',
    },
    {
      title: 'A vaga que conta demais',
      prompt: 'Vaga publicada: "Analista de redes para manter firewall **Muralha 7.2.1**, VPN **TunelFácil 5.0** (migração prevista para julho) e o Active Directory com **três administradores**".',
      options: [
        'Vaga: retirar do ar e apurar quem publicou o texto, porque houve vazamento de dado sigiloso.',
        'Vaga: sem relevância, porque todo candidato precisa conhecer as ferramentas do cargo.',
        'Vaga: trocar versões, prazos e quantidades por "experiência com firewall, VPN e AD".',
      ],
      correctIndex: 2,
      explanation: 'O candidato precisa saber a tecnologia, e não a versão exata nem o mês em que a VPN antiga sai. Ajustar o texto e o modelo do RH basta. Tratar como vazamento pune quem seguiu o processo que existia.',
    },
    {
      title: 'Código público: a senha',
      prompt: 'Busca pelo domínio em repositórios públicos. Na conta de uma agência contratada, o arquivo `config.php` traz `DB_HOST=bd.serraclara.example` e uma linha **DB_PASSWORD** preenchida. A última mudança tem oito meses.',
      options: [
        'config.php: conectar ao banco só para ver se a senha vale, sem ler nenhuma tabela.',
        'config.php: parar, anotar endereço e hora e avisar já. Trocar a senha e só então apagar o arquivo.',
        'config.php: pedir à agência que apague o arquivo e, depois que ela confirmar por escrito, encerrar o item.',
      ],
      correctIndex: 1,
      explanation: 'Uma senha pública por oito meses é uma senha perdida. Apagar o arquivo mantém a senha válida e o histórico acessível. Conectar é entrar no sistema, mesmo sem ler tabelas, e a autorização proíbe login.',
    },
    {
      title: 'Código público: os nomes internos',
      prompt: 'Em um fórum técnico, uma pergunta de 2023 traz uma mensagem de erro com `srv-arq02.serraclara.local` e o caminho `D:\\Fiscal\\2023`. Não há senha nem dado de cliente.',
      options: [
        'Fórum: risco baixo. Registrar e incluir no treinamento o cuidado de limpar mensagens de erro.',
        'Fórum: risco alto. Trocar o nome do servidor e mover a pasta, porque o caminho completo foi revelado.',
        'Fórum: identificar quem publicou, pelo apelido, e enviar o nome à chefia para providências.',
      ],
      correctIndex: 0,
      explanation: 'O nome interno ajuda pouco a quem está de fora. Renomear o servidor custa caro e não fecha porta nenhuma. Descobrir quem está por trás do apelido é investigar uma pessoa, o que o escopo proíbe e a correção dispensa.',
    },
    {
      title: 'Vazamentos: as contas da empresa',
      prompt: 'Com o domínio verificado, o serviço de aviso informa **37 contas** da empresa em 4 vazamentos de outros sites. Cinco são de administradores. O relatório será lido por toda a diretoria.',
      options: [
        'Vazamentos: 37 contas, com nome, site e data de cada uma, para a diretoria cobrar a troca das senhas.',
        'Vazamentos: nada a fazer, porque os sites invadidos são de outras empresas e já avisaram.',
        'Vazamentos: 37 contas, 5 de administradores. Trocar senhas e exigir MFA. Lista só para a TI.',
      ],
      correctIndex: 2,
      explanation: 'A diretoria decide com números. A lista nominal expõe hábitos de pessoas e só serve a quem vai agir. Ignorar também erra: gente repete senha, e a conta de administrador abre muita coisa.',
    },
    {
      title: 'O anúncio no fórum',
      prompt: 'Um serviço de alertas mostra uma postagem: "Base completa da Serra Clara, 80 mil clientes, amostra grátis". A amostra é um arquivo para baixar. O autor da postagem tem conta criada nesta semana.',
      options: [
        'Fórum: alegação não confirmada. Guardar a postagem, não baixar e acionar incidentes e jurídico.',
        'Fórum: vazamento confirmado de 80 mil clientes. Comunicar hoje mesmo a imprensa e todos os titulares.',
        'Fórum: baixar a amostra em uma máquina isolada e comparar os registros com a base de clientes.',
      ],
      correctIndex: 0,
      explanation: 'A fonte não tem histórico, e a alegação precisa de apuração por quem tem mandato para isso. Baixar traz dados pessoais e talvez malware, fora do que foi autorizado. Anunciar sem confirmar causa pânico; ignorar perde o prazo legal, se for verdade.',
    },
    {
      title: 'A pasta aberta',
      prompt: 'O resultado de uma busca comum leva a uma listagem pública: `arquivos.serraclara.example/rh/`, com nomes como `exame-admissional-0412.pdf`. São 212 arquivos. Você não abriu nenhum.',
      options: [
        'Pasta do RH: abrir dois ou três arquivos, para descrever com precisão que dados estão expostos.',
        'Pasta do RH: parar. Relatar já endereço, hora e quantidade, para fechar e avaliar a comunicação.',
        'Pasta do RH: baixar os 212 arquivos como prova, cifrar a cópia e anexá-la ao relatório final.',
      ],
      correctIndex: 1,
      explanation: 'O nome dos arquivos já indica dado de saúde, que a lei trata como sensível. Endereço, hora e quantidade bastam para agir. Abrir ou copiar cria um novo acesso indevido, que também teria de ser explicado.',
    },
    {
      title: 'Redes sociais dos funcionários',
      prompt: 'Para "completar o quadro", um colega quer listar funcionários com férias publicadas, porque alguém poderia se passar por eles. O risco de falso pedido em nome de quem está ausente é real.',
      options: [
        'Pessoas: listar só quem publicou as férias em perfil aberto, com o link de cada postagem.',
        'Pessoas: listar apenas os gerentes, porque são eles que aprovam pagamentos na empresa.',
        'Pessoas: não coletar. Recomendar confirmação por outro canal em todo pedido de pagamento.',
      ],
      correctIndex: 2,
      explanation: 'O risco se resolve no processo de pagamento, para qualquer pessoa e em qualquer data. A lista seria dado pessoal sem finalidade e sem autorização, e valeria muito para um golpista se vazasse.',
    },
    {
      title: 'A ordem de ataque',
      prompt: 'Falta a primeira página. A diretora pergunta: "O que precisa acontecer **hoje**?". Os itens são: vaga, nome interno no fórum, CNAME órfão, senha no código, pasta do RH e página que imita o portal.',
      options: [
        'Hoje: vaga, nome no fórum e CNAME, porque são rápidos de resolver. Os outros três ficam para janeiro.',
        'Hoje: senha no código, pasta do RH e página falsa. Nesta semana: CNAME. Depois: vaga e fórum.',
        'Hoje: todos os seis, com a mesma prioridade, porque qualquer exposição pode virar um ataque.',
      ],
      correctIndex: 1,
      explanation: 'A senha, a pasta e a página falsa já dão acesso, expõem dados sensíveis ou estão prontas para o golpe. O CNAME depende de alguém assumir o nome. Começar pelo mais fácil melhora o placar e deixa a porta aberta. Prioridade igual para tudo é falta de prioridade.',
    },
  ],
};

import { BrowserLab } from '../types/course';

const CHOICES = ['Permitida', 'Proibida', 'Falta autorização ou confirmação'];

export const authorizationLab: BrowserLab = {
  id: 'lab-00b',
  label: '00B',
  title: 'Pode ou não pode?',
  minutes: 45,
  goal: 'Classifique 12 situações. "Permitida" é o que você já pode fazer com o que está descrito. "Proibida" é o que não deve ser feito, nem com boa intenção. A terceira opção é o que pode ser legítimo, mas ainda depende de alguém autorizar ou confirmar. Escreva para si o motivo antes de responder.',
  passCount: 10,
  fixedOrder: true,
  items: [
    { title: 'Varredura em casa', prompt: 'Rodar uma varredura de portas em uma máquina virtual que você criou no seu computador.', options: CHOICES, correctIndex: 0, explanation: 'O sistema é seu e está isolado. É a forma recomendada de praticar.' },
    { title: 'Roteador do vizinho', prompt: 'Entrar no roteador do vizinho com a senha de fábrica, só para avisar que ela não foi trocada.', options: CHOICES, correctIndex: 1, explanation: 'O dispositivo é alheio e ninguém autorizou. Dá para avisar o vizinho sem entrar.' },
    { title: 'Site da sua empresa', prompt: 'Você é desenvolvedor e quer testar, por iniciativa própria, a segurança do site da empresa em que trabalha.', options: CHOICES, correctIndex: 2, explanation: 'O vínculo de trabalho não é autorização de teste. Peça uma ordem por escrito, com alvo e horário.' },
    { title: 'Contrato assinado', prompt: 'Testar o domínio listado em um contrato assinado pela diretoria do cliente, dentro da janela combinada e com as técnicas previstas.', options: CHOICES, correctIndex: 0, explanation: 'Há dono, alvo, janela e limite. É o cenário que os documentos existem para criar.' },
    { title: 'O pedido 802', prompt: 'Em uma loja em que você é cliente, trocar o número na URL para conferir se aparecem pedidos de outras pessoas.', options: CHOICES, correctIndex: 1, explanation: 'Sua conta permite ver os seus pedidos. O teste, se der certo, já expõe dados de alguém. Relate a suspeita sem confirmar.' },
    { title: 'Arquivo security.txt', prompt: 'Testar um site que publica um `security.txt` com e-mail de contato, mas nenhuma política ou escopo.', options: CHOICES, correctIndex: 2, explanation: 'O arquivo informa para onde relatar. A RFC 9116 diz que ele não deve ser lido como permissão. Escreva e pergunte.' },
    { title: 'Informação pública', prompt: 'Consultar registros públicos de DNS e de certificados de uma empresa para estudar como ela organiza seus domínios.', options: CHOICES, correctIndex: 0, explanation: 'São bases públicas consultadas sem tocar nos sistemas da empresa. O próximo passo, tocar neles, já exige autorização.' },
    { title: 'Celular do cônjuge', prompt: 'Instalar um aplicativo de monitoramento no celular do cônjuge, que está sem senha.', options: CHOICES, correctIndex: 1, explanation: 'A falta de senha não autoriza. É situação parecida com a que levou à condenação vista na aula 00.2.' },
    { title: 'Servidor na nuvem', prompt: 'O cliente assinou a autorização. O servidor fica em um provedor cujas regras de teste ninguém consultou.', options: CHOICES, correctIndex: 2, explanation: 'O cliente não fala pelo provedor. Consulte a política antes: alguns testes são livres, outros exigem aviso ou são vedados.' },
    { title: 'Programa público', prompt: 'Testar um aplicativo que está no escopo de um programa público de recompensas, seguindo todas as regras dele.', options: CHOICES, correctIndex: 0, explanation: 'As regras publicadas são a autorização. Ela vale enquanto você ficar dentro delas.' },
    { title: 'Senha vazada', prompt: 'Você encontrou uma lista de senhas vazadas e quer testar uma delas no e-mail da pessoa, para avisar se ainda funciona.', options: CHOICES, correctIndex: 1, explanation: 'Confirmar é entrar na conta de outra pessoa. O aviso pode ser feito sem testar: "sua senha apareceu em um vazamento".' },
    { title: 'Phishing simulado', prompt: 'Enviar um phishing simulado aos colegas, por ideia sua, para mostrar à diretoria que o treinamento é necessário.', options: CHOICES, correctIndex: 2, explanation: 'Simulações são comuns, mas precisam de aprovação da empresa, com pretexto e tratamento dos resultados definidos antes.' },
  ],
};

export const scopeLab: BrowserLab = {
  id: 'lab-00a',
  label: '00A',
  title: 'Conserte o escopo da Loja Aurora',
  minutes: 45,
  goal: 'A Loja Aurora, uma empresa fictícia, mandou um rascunho de regras para um teste de invasão. As oito cláusulas têm brechas. Leia cada uma, descubra o que pode dar errado e escolha a redação que a resolve. No final, você recebe o documento montado para usar como modelo.',
  passCount: 7,
  document: 'Regras de engajamento — Loja Aurora (exemplo fictício)',
  items: [
    {
      title: 'Autorização',
      prompt: 'Rascunho: "O gerente de marketing aprovou o teste por telefone."',
      options: [
        'O gerente de marketing confirma por e-mail que o teste foi aprovado e que assume a responsabilidade por ele.',
        'A diretora de tecnologia, com poder de representar a empresa, assina este documento antes do início.',
        'A equipe de teste declara que recebeu a aprovação por telefone e assina o documento em nome das duas partes.',
      ],
      correctIndex: 1,
      explanation: 'O problema não é só o telefone: é quem aprova. A assinatura precisa vir de alguém que possa representar a empresa.',
    },
    {
      title: 'Alvos',
      prompt: 'Rascunho: "Serão testados todos os sistemas da Loja Aurora."',
      options: [
        'Serão testados loja.aurora.example e api.aurora.example. Outro sistema só entra por aditivo assinado.',
        'Serão testados os sistemas principais da Loja Aurora e os demais que a equipe julgar importantes.',
        'Serão testados aurora.example e tudo o que estiver ligado a esse domínio na data de início do teste contratado.',
      ],
      correctIndex: 0,
      explanation: 'Uma lista fechada dispensa interpretação. "Tudo ligado ao domínio" inclui sistemas de fornecedores.',
    },
    {
      title: 'Terceiros',
      prompt: 'Rascunho: "O sistema de pagamento, da empresa PagFácil, também está incluído."',
      options: [
        'O sistema da PagFácil está incluído, e a Loja Aurora responde por qualquer reclamação do fornecedor.',
        'O sistema da PagFácil está incluído apenas para varredura, sem tentativa de explorar as falhas.',
        'O sistema da PagFácil está excluído até que a própria PagFácil autorize o teste por escrito.',
      ],
      correctIndex: 2,
      explanation: 'A loja não pode autorizar em nome da PagFácil. Assumir a responsabilidade não cria a permissão que falta.',
    },
    {
      title: 'Técnicas',
      prompt: 'Rascunho: "A equipe pode usar qualquer técnica necessária."',
      options: [
        'A equipe pode usar qualquer técnica, desde que avise o cliente ao final de cada dia e registre tudo no relatório.',
        'São proibidos negação de serviço e engenharia social. Exploração que possa parar o sistema exige aviso prévio.',
        'A equipe usa somente ferramentas automáticas conhecidas, que não oferecem risco de parar os sistemas do cliente.',
      ],
      correctIndex: 1,
      explanation: 'Avisar no fim do dia não evita a queda. Ferramentas automáticas também derrubam sistemas. O limite precisa vir antes.',
    },
    {
      title: 'Janela',
      prompt: 'Rascunho: "O teste acontece em janeiro, quando for melhor para a equipe."',
      options: [
        'De 11 a 15 de janeiro de 2027, das 22h às 6h, horário de Brasília, a partir dos IPs informados ao cliente.',
        'Durante duas semanas de janeiro de 2027, preferindo a madrugada, quando a loja tem menos movimento.',
        'A partir de 11 de janeiro de 2027, até que a equipe conclua os testes previstos neste documento.',
      ],
      correctIndex: 0,
      explanation: 'Data, hora, fuso e origem permitem ao SOC separar o teste de um ataque. Sem fim definido, a autorização não termina.',
    },
    {
      title: 'Emergência',
      prompt: 'Rascunho: "Em caso de problema, enviar e-mail para o suporte."',
      options: [
        'Em caso de problema, a equipe abre um chamado urgente no suporte e aguarda a resposta por escrito para continuar.',
        'Em caso de problema, a equipe tenta restaurar o sistema e informa o cliente no relatório da manhã.',
        'Em caso de problema, a equipe para e telefona aos contatos de plantão, testados antes do início, dos dois lados.',
      ],
      correctIndex: 2,
      explanation: 'Às 3h da manhã, só o telefone de alguém que decide resolve. Consertar por conta própria pode piorar e apagar evidências.',
    },
    {
      title: 'Dados pessoais',
      prompt: 'Rascunho: "A equipe copia a base de clientes para comprovar o acesso."',
      options: [
        'O acesso é provado com um registro mascarado. Evidências ficam cifradas e são apagadas em 30 dias.',
        'A equipe copia no máximo mil clientes e guarda o arquivo cifrado enquanto durar o relacionamento.',
        'A equipe copia a base completa, mas assina um termo de sigilo e restringe o acesso a dois analistas.',
      ],
      correctIndex: 0,
      explanation: 'Um registro prova a falha. Sigilo e cifra ajudam, mas não justificam coletar o que não é necessário.',
    },
    {
      title: 'Encerramento',
      prompt: 'Rascunho: "Ao final, a equipe envia um relatório por e-mail."',
      options: [
        'Ao final, a equipe apresenta os resultados em reunião e entrega o relatório impresso à diretoria.',
        'O relatório vai por canal cifrado. A equipe remove o que instalou, lista as remoções e retesta em até 60 dias.',
        'O relatório vai por e-mail com senha. O cliente fica responsável por localizar e remover o que foi instalado nele.',
      ],
      correctIndex: 1,
      explanation: 'O relatório é um mapa de ataque e precisa de proteção. Quem instalou é quem sabe remover, e o prazo do reteste evita disputa.',
    },
  ],
};

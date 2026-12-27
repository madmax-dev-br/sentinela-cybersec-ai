import { BrowserLab } from '../types/course';

export const cryptoLab: BrowserLab = {
  id: 'lab-b4a',
  label: 'B4A',
  title: 'Qual é o erro?',
  minutes: 40,
  goal: 'Você está revisando o código da Loja Aurora, uma empresa fictícia. São 12 trechos, e todos funcionam nos testes. Em alguns itens, aponte a falha; em outros, escolha a correção. Um dos trechos está certo. Antes de responder, diga em voz alta o que um atacante conseguiria fazer.',
  passCount: 10,
  items: [
    {
      title: 'O desenho que não some',
      prompt: 'Cada letra é um bloco cifrado de uma imagem, linha por linha: `AAAAAA` / `ABBBBA` / `ABAABA` / `ABBBBA` / `AAAAAA`. O programa usa AES com chave de 256 bits. Qual é a falha?',
      options: [
        'A chave é curta para imagens e gera poucos blocos diferentes.',
        'Os blocos são cifrados sem ligação entre si, no modo ECB.',
        'A imagem foi cifrada duas vezes, e a segunda desfez a primeira.',
      ],
      correctIndex: 1,
      explanation: 'Blocos iguais viraram letras iguais, e o contorno aparece. O tamanho da chave não influi nisso. Com GCM, todas as letras seriam diferentes.',
    },
    {
      title: 'Nonce de tutorial',
      prompt: '`nonce = bytes(12)` seguido de `AESGCM(chave).encrypt(nonce, dados, None)`. `bytes(12)` cria doze zeros. Qual é a correção?',
      options: [
        'Manter os zeros e aumentar a chave de 128 para 256 bits, que compensa a repetição.',
        'Guardar o nonce em segredo, no mesmo cofre em que está a chave da aplicação.',
        'Sortear doze bytes a cada mensagem e enviá-los junto do texto cifrado.',
      ],
      correctIndex: 2,
      explanation: 'O nonce pode ser público, mas não pode se repetir com a mesma chave. Uma chave maior gera sequências igualmente repetidas.',
    },
    {
      title: 'Código por SMS',
      prompt: '`codigo = random.randint(100000, 999999)` gera o código de seis dígitos do login. Qual é a falha principal?',
      options: [
        'O gerador é previsível para quem observa saídas suficientes.',
        'O número deveria ter o SHA-256 aplicado antes do envio por SMS.',
        'O intervalo começa em 100000 e devia começar em zero.',
      ],
      correctIndex: 0,
      explanation: 'O módulo `random` serve para simulação. Use `secrets.randbelow`. Perder os códigos que começam com zero reduz pouco o total, e um hash de um valor previsível continua previsível.',
    },
    {
      title: 'Configuração no repositório',
      prompt: 'O arquivo `config.py` tem `CHAVE_AES = "9f1c..."` e está no Git há um ano. A equipe moveu a chave para um cofre e apagou a linha. O que falta?',
      options: [
        'Trocar a chave e recifrar os dados, porque o histórico ainda a contém.',
        'Cifrar o arquivo `config.py` com uma segunda chave, guardada no servidor.',
        'Nada, porque a versão atual do código não mostra mais o valor da chave.',
      ],
      correctIndex: 0,
      explanation: 'O histórico e as cópias de cada computador guardam o valor antigo. Só a troca o torna inútil.',
    },
    {
      title: 'Webhook com segredo',
      prompt: 'O servidor confere `sha256(segredo + corpo)` em cada aviso recebido. Qual é a correção?',
      options: [
        'Passar o SHA-256 duas vezes sobre o segredo e o corpo, na mesma ordem.',
        'Usar HMAC-SHA-256, com o segredo como chave e o corpo como mensagem.',
        'Trocar o SHA-256 por SHA-512, que tem uma saída mais longa e mais segura.',
      ],
      correctIndex: 1,
      explanation: 'O problema é a construção: quem recebe um valor pode estendê-lo. O SHA-512 tem a mesma estrutura. O HMAC foi feito para isso.',
    },
    {
      title: 'Saldo cifrado',
      prompt: 'O saldo do vale-presente vai no cookie, cifrado com `AES-256-CTR` e nonce sorteado. Um cliente mudou o cookie, e o saldo subiu. Qual é a falha?',
      options: [
        'O modo CTR repete o nonce quando o cookie é enviado de novo ao servidor.',
        'O cliente descobriu a chave ao comparar vários cookies com saldos diferentes.',
        'Falta autenticação: nada avisa que o texto cifrado foi alterado.',
      ],
      correctIndex: 2,
      explanation: 'O CTR esconde, mas trocar um bit cifrado troca o bit original. Use GCM ou, melhor, guarde o saldo no servidor.',
    },
    {
      title: 'Comparação direta',
      prompt: '`if assinatura_recebida == assinatura_calculada: aceitar()`. As duas são HMAC-SHA-256 corretos. O que mudar?',
      options: [
        'Usar `hmac.compare_digest`, que leva o mesmo tempo com qualquer diferença.',
        'Comparar só os oito primeiros caracteres, para a resposta ser mais rápida.',
        'Acrescentar uma pausa sorteada antes de responder, para confundir o relógio.',
      ],
      correctIndex: 0,
      explanation: 'O `==` pode parar no primeiro caractere diferente. A pausa sorteada só exige mais medições, e comparar menos caracteres facilita acertar por sorte.',
    },
    {
      title: 'Este está certo?',
      prompt: '`chave` vem do cofre. `nonce = secrets.token_bytes(12)`. `AESGCM(chave).encrypt(nonce, dados, id_cliente)`. O nonce é gravado em claro ao lado do resultado. Qual é a avaliação?',
      options: [
        'Errado: o nonce em claro permite decifrar os dados sem a chave.',
        'Errado: o `id_cliente` fica exposto, porque não é cifrado.',
        'Correto: o nonce é único, e o registro fica preso ao cliente.',
      ],
      correctIndex: 2,
      explanation: 'O nonce não precisa ser secreto. O `id_cliente` entra como dado associado: segue em claro, mas mover o registro para outro cliente faz a conferência falhar.',
    },
    {
      title: 'Senhas cifradas',
      prompt: 'As senhas dos clientes são guardadas com `AES-256-GCM`, com a chave no servidor da aplicação. Qual é a falha?',
      options: [
        'O GCM não aceita textos curtos como senhas, e os completa com zeros.',
        'Quem obtiver a chave lê todas as senhas; elas pediam Argon2id.',
        'O AES é rápido, e o atacante consegue testar todas as chaves de 256 bits.',
      ],
      correctIndex: 1,
      explanation: 'O sistema só precisa conferir a senha, nunca lê-la. Uma função lenta e sem volta elimina a chave que abriria tudo.',
    },
    {
      title: 'Chave a partir de senha',
      prompt: '`chave = sha256(senha_do_usuario)` protege a cópia de segurança do celular. Qual é a correção?',
      options: [
        'Exigir que a senha seja trocada a cada noventa dias pelo usuário.',
        'Usar Argon2id com sal para derivar a chave a partir da senha.',
        'Juntar o nome do aparelho à senha antes de calcular o SHA-256.',
      ],
      correctIndex: 1,
      explanation: 'O SHA-256 permite testar bilhões de senhas por segundo contra uma cópia roubada. O nome do aparelho é fácil de achar e não deixa o cálculo mais lento.',
    },
    {
      title: 'Certificado incômodo',
      prompt: 'O programa que envia pedidos ao fornecedor falhava. Alguém pôs `verify=False` e voltou a funcionar. O tráfego segue cifrado. O que se perdeu?',
      options: [
        'A autenticação: o programa aceita qualquer servidor no caminho.',
        'O sigilo: sem verificação, os dados passam a viajar em texto claro.',
        'Nada importante, desde que o endereço do fornecedor esteja certo.',
      ],
      correctIndex: 0,
      explanation: 'A cifra continua, mas com quem? Um intermediário apresenta o próprio certificado e lê tudo. O endereço certo não ajuda se o tráfego for desviado.',
    },
    {
      title: 'Duas máquinas, uma chave',
      prompt: 'Dois servidores usam a mesma chave AES-GCM. Cada um usa como nonce um contador próprio, gravado em disco, que começa em 1. Qual é a correção?',
      options: [
        'Reiniciar os dois contadores toda noite, no mesmo horário, para mantê-los iguais.',
        'Trocar o contador pela hora em segundos, que é igual nas duas máquinas.',
        'Dar a cada servidor uma chave própria, ou um prefixo próprio no nonce.',
      ],
      correctIndex: 2,
      explanation: 'Os dois usam 1, 2, 3 com a mesma chave, e os nonces colidem desde a primeira mensagem. Manter os contadores iguais, ou usar a hora, garante a colisão.',
    },
  ],
};

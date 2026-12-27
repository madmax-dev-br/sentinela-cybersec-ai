import { BrowserLab } from '../types/course';

export const breachTabletopLab: BrowserLab = {
  id: 'lab-15b',
  label: '15B',
  title: 'Exercício de mesa: o vazamento da Clínica Vale Verde',
  minutes: 60,
  goal: 'Você lidera a resposta da Clínica Vale Verde, uma empresa fictícia de médio porte com 40 mil pacientes. São 13 decisões em sequência, com data e hora. Leia a situação, decida em até dois minutos e anote o motivo antes de responder. No final, as decisões certas formam um relatório que serve de modelo.',
  passCount: 10,
  document: 'Relatório do incidente — Clínica Vale Verde (exemplo fictício)',
  items: [
    {
      title: 'Declaração',
      prompt: 'Quinta-feira, 10 de dezembro de 2026, 8h10. Um pesquisador escreve: achou em um fórum uma amostra com 50 nomes, datas de nascimento e exames, supostamente da clínica. O plantão confere três nomes no sistema, e os três existem. O que registrar?',
      options: [
        'Às 8h40, foi aberto um chamado de prioridade normal. O incidente só será declarado quando a origem da amostra for conhecida.',
        'Às 8h40, foi declarado incidente de nível 1. Três registros da amostra conferem com o sistema; origem e alcance em apuração.',
        'Às 8h40, foi declarada a invasão do banco de dados, com 40 mil pacientes afetados e autoria do usuário que publicou no fórum.',
      ],
      correctIndex: 1,
      explanation: 'A amostra tem dados reais e sensíveis, o que basta para declarar. Esperar a origem perde horas. Afirmar que 40 mil pessoas foram afetadas transforma um palpite em fato, e quem publicou pode nem ser o autor.',
    },
    {
      title: 'Papéis',
      prompt: '8h50. O administrador do banco de dados é quem mais entende do sistema. A diretora médica quer comandar. O encarregado de dados está de folga, e a substituta está disponível.',
      options: [
        'A gerente de TI lidera. O administrador do banco investiga, a substituta do encarregado cuida dos prazos, e uma analista mantém o diário.',
        'O administrador do banco lidera e investiga, porque conhece o sistema. O encarregado de dados será informado de tudo assim que voltar da folga.',
        'A diretora médica lidera e aprova cada ação técnica. A equipe de TI mantém o diário quando houver tempo entre uma tarefa e outra.',
      ],
      correctIndex: 0,
      explanation: 'Quem lidera não investiga, e o diário precisa de dono. A substituta existe para dias como este: o prazo legal não respeita folga. Aprovar cada ação técnica na diretoria travaria a resposta.',
    },
    {
      title: 'Canal de comunicação',
      prompt: '9h05. Ninguém sabe ainda se o e-mail da clínica foi atingido. A equipe pergunta onde deve conversar.',
      options: [
        'A equipe usa o e-mail da clínica, com o assunto "manutenção", até que surja uma prova concreta de que ele foi invadido.',
        'A equipe usa os celulares pessoais, cada um com quem precisar, e resume as conversas no fim do dia para a liderança.',
        'A equipe usa o grupo externo previsto no plano, com participantes confirmados por telefone. O e-mail fica fora do assunto.',
      ],
      correctIndex: 2,
      explanation: 'Na dúvida, trate o canal como comprometido. Um assunto disfarçado não esconde nada de quem lê a caixa. Conversas soltas em celulares criam versões diferentes e não deixam registro.',
    },
    {
      title: 'Preservação',
      prompt: '9h30. O sistema de exames fica em uma máquina virtual. O log do servidor web guarda só sete dias e é sobrescrito toda noite.',
      options: [
        'Às 9h45, foram copiados os logs e feitos a captura de memória e o instantâneo do disco. Os hashes estão no registro de custódia.',
        'Às 9h45, a máquina foi reiniciada para liberar espaço, e a retenção dos logs foi ampliada de sete para noventa dias daqui em diante.',
        'Às 9h45, a equipe começou a ler os logs no próprio servidor, anotando os trechos importantes em uma planilha compartilhada.',
      ],
      correctIndex: 0,
      explanation: 'Colete primeiro e analise depois, do mais volátil para o menos. Reiniciar apaga a memória. Ampliar a retenção é bom, mas não protege os dias que já estão no fim da fila. Trabalhar no original altera a evidência.',
    },
    {
      title: 'Alcance',
      prompt: '13h20. Os logs mostram que a conta de um fornecedor de suporte baixou exames em sequência, na madrugada de 6 de dezembro, de um IP desconhecido. Alguém sugere bloquear essa conta e encerrar.',
      options: [
        'A investigação se concentrou na conta do fornecedor, que é a origem confirmada, e as outras contas foram consideradas seguras.',
        'A investigação foi suspensa até o fornecedor explicar o acesso, para evitar um conflito de contrato entre as duas empresas.',
        'A investigação buscou o IP e a conta em todos os registros. O mesmo IP usou uma segunda conta, da recepção, no dia 7.',
      ],
      correctIndex: 2,
      explanation: 'Um achado é ponto de partida. A busca pelo IP revelou outra conta, que continuaria aberta. O fornecedor deve ser chamado, mas a investigação não para enquanto ele responde.',
    },
    {
      title: 'Contenção',
      prompt: '14h30. São duas contas e um servidor. O sistema de exames atende consultas até as 19h. Nada indica que dados estejam saindo agora.',
      options: [
        'Às 15h, o servidor foi desligado sem aviso, e as consultas do dia seguiram sem acesso a nenhum resultado de exame.',
        'Às 15h, as duas contas e suas sessões foram revogadas juntas, e o acesso externo ao sistema foi fechado. O uso interno continua.',
        'Às 19h, depois das consultas, a conta do fornecedor foi bloqueada. A conta da recepção será tratada na manhã seguinte.',
      ],
      correctIndex: 1,
      explanation: 'O corte fecha os caminhos conhecidos de uma vez e mantém o atendimento. Desligar tudo pode prejudicar pacientes sem ganho extra. Bloquear uma conta à noite e a outra no dia seguinte avisa o invasor e lhe dá tempo.',
    },
    {
      title: 'Dados afetados',
      prompt: '16h. O administrador confirma: foram baixados exames de 6.212 pacientes, 340 deles menores de idade. Havia nome, data de nascimento e resultado. Senhas e pagamentos ficam em outro sistema, sem sinal de acesso.',
      options: [
        'Conhecimento em 10/12/2026, às 16h: 6.212 titulares, 340 menores, com identificação e dados de saúde. Sem sinal de acesso a senhas ou pagamentos.',
        'Conhecimento em data a definir, no fim da análise: número de titulares desconhecido. A clínica não tem, até o momento, indício de dano a nenhum paciente da rede.',
        'Conhecimento em 10/12/2026, às 16h: 40 mil titulares, com todos os dados do cadastro. O número foi arredondado para cima por segurança.',
      ],
      correctIndex: 0,
      explanation: 'O relógio começa quando o controlador sabe que dados pessoais foram afetados, e essa hora precisa estar escrita. Número por número, menores à parte. Inflar assusta quem não foi atingido, e adiar a data não muda o prazo.',
    },
    {
      title: 'Decisão de comunicar',
      prompt: '16h30. Um diretor diz: "Foram só exames, sem senha nem cartão. Precisa mesmo avisar?"',
      options: [
        'A clínica não comunicará, porque nenhum dado financeiro ou de autenticação foi afetado, e registrará a decisão por cinco anos.',
        'A clínica comunicará apenas a ANPD, que decidirá depois se os pacientes precisam ou não ser informados sobre o ocorrido.',
        'A clínica comunicará a ANPD e os titulares: há dados sensíveis e de menores, com risco relevante de discriminação e golpes.',
      ],
      correctIndex: 2,
      explanation: 'Dado de saúde é sensível, e há menores. Com efeito significativo possível sobre as pessoas, a Resolução 15/2024 exige os dois avisos. A própria ANPD lembra que comunicar só a ela não cumpre a obrigação.',
    },
    {
      title: 'Prazo',
      prompt: '16h45. A substituta do encarregado calcula os prazos. A clínica não é agente de pequeno porte, e não há feriado na semana seguinte. O conhecimento foi na quinta-feira, dia 10.',
      options: [
        'Prazo para a ANPD e para os titulares: domingo, 13 de dezembro, três dias corridos depois do conhecimento.',
        'Prazo para a ANPD e para os titulares: terça-feira, 15 de dezembro, três dias úteis depois do conhecimento.',
        'Prazo para a ANPD: 15 de dezembro. Prazo para os titulares: 20 dias úteis depois da resposta.',
      ],
      correctIndex: 1,
      explanation: 'São três dias úteis: sexta (11), segunda (14) e terça (15). O prazo inicial é o mesmo para os dois avisos. Os 20 dias úteis servem para complementar a comunicação à ANPD, e não para adiar o contato com as pessoas.',
    },
    {
      title: 'Comunicação à ANPD',
      prompt: 'Sexta-feira, 11 de dezembro, 15h. A equipe sabe o que saiu e de quem. Ainda não sabe como a senha do fornecedor foi obtida.',
      options: [
        'Enviada em 11/12 pelo formulário, com natureza dos dados, 6.212 titulares, medidas, riscos e datas. Causa em apuração, a complementar em até 20 dias úteis.',
        'Adiada para o fim da investigação, com aviso por telefone à ANPD de que o formulário completo será entregue assim que a causa da invasão for conhecida.',
        'Enviada em 11/12 por e-mail comum, informando que houve uma falha do fornecedor, que é o único responsável pelos dados dos pacientes.',
      ],
      correctIndex: 0,
      explanation: 'A norma aceita uma comunicação inicial, complementada depois com justificativa, pelo formulário eletrônico. A clínica é a controladora e não transfere o dever ao fornecedor. Culpá-lo sem a causa apurada mistura hipótese com fato.',
    },
    {
      title: 'Comunicação aos titulares',
      prompt: 'Segunda-feira, 14 de dezembro, 9h. A clínica tem e-mail e telefone da maioria dos pacientes. O texto precisa ser escolhido. Para menores, o contato é o responsável.',
      options: [
        '"Prezado paciente, informamos a ocorrência de evento adverso de confidencialidade em ativo de terceiro, já mitigado pela área competente conforme as melhores práticas do setor."',
        '"Houve um pequeno problema técnico, já resolvido. Seus dados estão seguros, e não é preciso fazer nada. Agradecemos a confiança na nossa clínica."',
        '"Em 10/12, confirmamos que seu nome, nascimento e exames foram copiados por estranhos. Desconfie de contatos que citem seus exames. Fale com nossa encarregada: 0800."',
      ],
      correctIndex: 2,
      explanation: 'A pessoa precisa entender o que saiu, qual é o risco, o que fazer e com quem falar. O aviso real também descreve as medidas de proteção. O primeiro texto não é linguagem simples, e o segundo esconde o fato e tira da pessoa a chance de se proteger.',
    },
    {
      title: 'Retorno do acesso externo',
      prompt: 'Quinta-feira, 17 de dezembro. O fornecedor pede o acesso de volta para uma manutenção urgente. A causa foi achada: a senha dele era reutilizada e não havia MFA.',
      options: [
        'Acesso devolvido com senha nova e longa, válida por 90 dias, e um termo em que o fornecedor assume os próximos riscos.',
        'Acesso devolvido com MFA, conta individual, horário limitado e só ao necessário. O teste com a senha antiga falhou, e há alerta ativo.',
        'Acesso negado de forma definitiva. A equipe da clínica fará a manutenção sozinha, com o apoio dos manuais do sistema.',
      ],
      correctIndex: 1,
      explanation: 'A causa foi corrigida e a correção foi testada. Uma senha longa ainda pode ser roubada, e o termo não protege paciente nenhum. Negar para sempre parece firme, mas deixa um sistema de saúde sem manutenção de quem o conhece.',
    },
    {
      title: 'Encerramento e lições',
      prompt: 'Terça-feira, 22 de dezembro. A diretoria quer encerrar o caso antes do recesso.',
      options: [
        'Caso encerrado com critérios assinados e quatro tarefas, cada uma com dono e data: MFA para terceiros, logs por um ano, alerta de volume e novo exercício em março.',
        'Caso encerrado com a recomendação geral de reforçar a segurança, aumentar a atenção dos funcionários e revisar os contratos com terceiros quando for possível.',
        'Caso encerrado, com o diário e as evidências apagados depois da reunião, para reduzir o risco de um segundo vazamento dos mesmos dados.',
      ],
      correctIndex: 0,
      explanation: 'Lição sem dono e data não muda nada. O registro do incidente deve ser guardado por pelo menos cinco anos, e a ANPD ainda pode pedir informações. Proteja as evidências com acesso restrito, em vez de destruí-las.',
    },
  ],
};

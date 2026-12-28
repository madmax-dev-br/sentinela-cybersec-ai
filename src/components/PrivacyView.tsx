import React from 'react';

const CONTACT = 'animoras.support@gmail.com';

const External: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="text-link underline underline-offset-2">
    {children}
  </a>
);

const Contact = () => (
  <a href={`mailto:${CONTACT}`} className="text-link underline underline-offset-2 break-all">{CONTACT}</a>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="space-y-3">
    <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
    {children}
  </section>
);

const List: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="space-y-2 pl-6 list-disc marker:text-link">{children}</ul>
);

export const PrivacyView: React.FC = () => (
  <article className="max-w-[70ch] space-y-10 text-[17px] text-body leading-relaxed">
    <header className="space-y-4">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">Aviso de privacidade</h1>
      <p>
        Você pode fazer o curso inteiro sem criar conta. Se entrar com o Google, guardamos os dados da sua conta e o seu
        progresso para você continuar em outro aparelho. Não há anúncios nem ferramentas de análise de audiência, e não
        vendemos seus dados.
      </p>
      <p className="text-[15px] text-soft">Atualizado em 27 de dezembro de 2026.</p>
    </header>

    <Section title="Quem responde pelos dados">
      <p>
        O responsável pelo curso Sentinela decide como estes dados são usados. Para dúvidas e pedidos, escreva para <Contact />.
      </p>
    </Section>

    <Section title="Se você não entrar com o Google">
      <p>
        Seu progresso, a prova pausada, o último gabarito, as etapas dos laboratórios e o tema ficam só no seu navegador.
        Não recebemos esses dados. Para apagá-los, limpe os dados deste site nas configurações do navegador.
      </p>
    </Section>

    <Section title="Se você entrar com o Google">
      <p>Guardamos no Firebase, um serviço do Google:</p>
      <List>
        <li><strong>Dados da conta:</strong> nome, e-mail, endereço da foto do perfil, um código de identificação e as datas de criação e do último login.</li>
        <li><strong>Dados do estudo:</strong> aulas e exercícios concluídos, última aula aberta, flashcards (inclusive os que você escreve), checklist, desafios, pontos, dias seguidos, nota e tentativas do exame e o nome usado no certificado.</li>
        <li><strong>Dados de segurança do login:</strong> o Firebase registra o endereço IP e a identificação do navegador para evitar abuso.</li>
      </List>
      <p>Não recebemos sua senha do Google nem acesso aos seus e-mails, contatos ou arquivos.</p>
      <p>Não escreva senhas nem dados sigilosos nos flashcards.</p>
    </Section>

    <Section title="Para que usamos">
      <p>
        Usamos esses dados para reconhecer sua conta, salvar seu progresso e proteger o login. Entrar é opcional, e o uso se
        baseia no seu consentimento. Você pode retirá-lo quando quiser, apagando seus dados pelo menu da conta. O curso
        continua funcionando sem ela.
      </p>
    </Section>

    <Section title="Quem tem acesso e onde ficam">
      <List>
        <li>Outros alunos não veem seus dados. Quem administra o curso consegue vê-los no painel do Firebase e só deve fazer isso para dar suporte ou cuidar da segurança.</li>
        <li>O progresso fica em um banco de dados em São Paulo. O login do Firebase é processado nos Estados Unidos. Por isso, ao entrar, os dados da sua conta saem do Brasil.</li>
        <li>O site fica no GitHub Pages, que registra o endereço IP de quem o visita, com ou sem conta.</li>
        <li>As fontes do texto vêm do Google Fonts. Para baixá-las, seu navegador se conecta ao Google, que recebe seu endereço IP.</li>
      </List>
      <p>
        Veja também as políticas do <External href="https://firebase.google.com/support/privacy">Firebase</External>, do{' '}
        <External href="https://policies.google.com/privacy?hl=pt-BR">Google</External> e do{' '}
        <External href="https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement">GitHub</External>.
      </p>
    </Section>

    <Section title="O que fica no navegador">
      <p>
        O site usa o armazenamento do navegador para o progresso, o tema e o login. Ele não usa cookies de publicidade. A
        janela de login é do Google, que pode usar cookies próprios.
      </p>
    </Section>

    <Section title="Por quanto tempo guardamos">
      <p>
        Guardamos os dados da conta e do estudo até você apagá-los. Para isso, abra o menu da conta e escolha{' '}
        <strong>Apagar meus dados da nuvem</strong>. A conta e o progresso saem do banco em uso na hora.
      </p>
      <p>
        Segundo o Firebase, os dados do login podem levar até 180 dias para sair de todos os sistemas e cópias de segurança
        dele, e os endereços IP registrados ficam algumas semanas. A cópia do progresso no seu navegador continua lá até
        você limpá-la.
      </p>
    </Section>

    <Section title="Seus direitos">
      <p>Pela Lei Geral de Proteção de Dados (LGPD), você pode:</p>
      <List>
        <li>confirmar se temos dados seus e receber uma cópia;</li>
        <li>corrigir dados errados ou incompletos;</li>
        <li>pedir para apagar, bloquear ou transferir os dados;</li>
        <li>saber com quem eles são compartilhados;</li>
        <li>recusar ou retirar o consentimento e saber o que muda.</li>
      </List>
      <p>
        Escreva para <Contact />, de preferência pelo e-mail da sua conta. Você também pode reclamar à{' '}
        <External href="https://www.gov.br/anpd/pt-br">Autoridade Nacional de Proteção de Dados (ANPD)</External>.
      </p>
    </Section>

    <Section title="Crianças e adolescentes">
      <p>
        Se você tem menos de 18 anos, peça a um responsável para ler este aviso e autorizar antes de entrar com o Google. Se
        uma criança entrou sem essa autorização, escreva para nós e apagaremos os dados.
      </p>
    </Section>

    <Section title="Mudanças neste aviso">
      <p>Quando algo mudar, atualizaremos esta página e a data no topo.</p>
    </Section>
  </article>
);

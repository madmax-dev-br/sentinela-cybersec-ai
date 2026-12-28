# Ligar o login com o Google

O login deste site usa o projeto `sentinela-curso` do Firebase, já configurado em [`src/cloud/config.ts`](../src/cloud/config.ts). Os passos abaixo servem para refazer a configuração ou usar outro projeto, por exemplo em uma cópia do site. Se `productionConfig` for `null`, o botão **Entrar** não aparece e o progresso fica só no navegador.

O plano gratuito do Firebase (Spark) basta para começar e não pede cartão.

## 1. Criar o projeto

1. Abra <https://console.firebase.google.com> com a sua conta do Google.
2. Crie um projeto, por exemplo `sentinela-curso`. O Google Analytics não é necessário.

## 2. Ligar o login

1. No menu, abra **Authentication** e comece a usar.
2. Em **Sign-in method**, ative **Google**, escolha o e-mail de suporte e salve. As pessoas podem ver esse e-mail na tela do Google.
3. Em **Settings**, **Authorized domains**, adicione `madmax-dev-br.github.io`.

## 3. Criar o banco

1. No menu, abra **Firestore Database** e crie um banco em **modo de produção**.
2. Escolha a região. `southamerica-east1` fica em São Paulo. Ela não pode ser trocada depois.
3. Na aba **Rules**, apague o que estiver lá, cole o conteúdo de [`firestore.rules`](../firestore.rules) e publique.

Não pule as regras: são elas que impedem uma pessoa de ler ou mudar o progresso de outra.

## 4. Colocar a configuração no site

1. Em **Project settings**, **General**, registre um app da Web. Não precisa do Firebase Hosting.
2. O console mostra um bloco `firebaseConfig`. Copie os valores para [`src/cloud/config.ts`](../src/cloud/config.ts), no lugar dos atuais:

```ts
const productionConfig: FirebaseOptions | null = {
  apiKey: '...',
  authDomain: 'sentinela-curso.firebaseapp.com',
  projectId: 'sentinela-curso',
  appId: '...',
};
```

Esses valores são públicos e podem ir para o GitHub. Nunca coloque no repositório uma chave de conta de serviço (o arquivo `.json` de **Service accounts**).

3. Publique o site e entre com a sua conta para conferir.

## O que fica guardado

- **No Firebase:** nome, e-mail e foto da conta do Google (no Authentication) e um documento por pessoa com aulas concluídas, pontos, flashcards, checklist, desafios e nota do exame.
- **Só no navegador:** prova pausada, último gabarito, etapas dos laboratórios de terminal e tema.

Quem estuda pode apagar a conta e o progresso da nuvem pelo menu da conta. O aviso de privacidade fica em [`src/components/PrivacyView.tsx`](../src/components/PrivacyView.tsx) e abre em `#privacidade`. Se mudar o que é guardado, o contato ou a região do banco, atualize o aviso e a data dele.

## Testar sem projeto

Os emuladores do Firebase simulam o login e o banco no seu computador. Precisam do Java na versão pedida pelo `firebase-tools`.

```bash
npx firebase-tools emulators:start --only auth,firestore --project demo-sentinela
```

```bash
VITE_FIREBASE_EMULATOR=1 npm run dev
```

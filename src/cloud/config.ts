import type { FirebaseOptions } from 'firebase/app';

/**
 * Projeto do Firebase que guarda o progresso de quem entra com o Google.
 * Estes valores são públicos por natureza: quem protege os dados são as regras em firestore.rules.
 * Enquanto for null, o botão de entrar não aparece e o progresso fica só no navegador.
 * Passo a passo: docs/login-google.md
 */
const productionConfig: FirebaseOptions | null = null;

/** Só para testes locais: VITE_FIREBASE_EMULATOR=1 usa os emuladores do Firebase. */
export const useEmulator = import.meta.env.VITE_FIREBASE_EMULATOR === '1';

export const firebaseConfig: FirebaseOptions | null = useEmulator
  ? { apiKey: 'teste', authDomain: 'localhost', projectId: 'demo-sentinela' }
  : productionConfig;

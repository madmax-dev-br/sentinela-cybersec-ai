import type { FirebaseOptions } from 'firebase/app';

/**
 * Projeto do Firebase que guarda o progresso de quem entra com o Google.
 * Estes valores são públicos por natureza: quem protege os dados são as regras em firestore.rules.
 * Se for null, o botão de entrar não aparece e o progresso fica só no navegador.
 * Passo a passo: docs/login-google.md
 */
const productionConfig: FirebaseOptions | null = {
  apiKey: 'AIzaSyCcRKPNAtK5T24kOPHuG2U-Ua9tk_BlvUU',
  authDomain: 'sentinela-curso.firebaseapp.com',
  projectId: 'sentinela-curso',
  appId: '1:697305099655:web:dd62a1aeb11882b1eaf722',
};

/** Só para testes locais: VITE_FIREBASE_EMULATOR=1 usa os emuladores do Firebase. */
export const useEmulator = import.meta.env.VITE_FIREBASE_EMULATOR === '1';

export const firebaseConfig: FirebaseOptions | null = useEmulator
  ? { apiKey: 'teste', authDomain: 'localhost', projectId: 'demo-sentinela' }
  : productionConfig;

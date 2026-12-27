/** Todo o contato com o Firebase. Este arquivo só é baixado quando alguém abre o painel de conta ou já entrou antes. */
import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  User,
  connectAuthEmulator,
  deleteUser,
  getAuth,
  onAuthStateChanged,
  reauthenticateWithPopup,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { connectFirestoreEmulator, deleteDoc, doc, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore/lite';
import { UserProgress } from '../types/course';
import { normalizeProgress } from '../utils/storage';
import { firebaseConfig, useEmulator } from './config';
import { RemoteCopy, SyncMeta, resolveSync } from './merge';

const app = initializeApp(firebaseConfig!);
const auth = getAuth(app);
const db = getFirestore(app);
auth.languageCode = 'pt-BR';

if (useEmulator) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

export type { User };
export const watchUser = (callback: (user: User | null) => void) => onAuthStateChanged(auth, callback);
export const enterWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());
export const leave = () => signOut(auth);

/** Lê a nuvem, decide com resolveSync e grava, tudo em uma transação. */
export async function syncProgress(
  uid: string,
  local: UserProgress,
  meta: SyncMeta | null
): Promise<{ progress: UserProgress; rev: number }> {
  const ref = doc(db, 'users', uid);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const remote: RemoteCopy | null = snap.exists()
      ? { progress: normalizeProgress(JSON.parse(snap.data().progress)), rev: snap.data().rev }
      : null;
    const { progress, write } = resolveSync(uid, local, meta, remote, normalizeProgress({}));
    if (!write) return { progress, rev: remote!.rev };
    const rev = (remote?.rev ?? 0) + 1;
    tx.set(ref, { progress: JSON.stringify(progress), rev, updatedAt: serverTimestamp() });
    return { progress, rev };
  });
}

/** Apaga o progresso da nuvem e a conta de acesso. */
export async function eraseAccount(): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  // O Google exige login recente para apagar a conta. Pedir antes evita apagar só metade.
  const signedInAt = Date.parse(user.metadata.lastSignInTime ?? '') || 0;
  if (Date.now() - signedInAt > 4 * 60 * 1000) await reauthenticateWithPopup(user, new GoogleAuthProvider());
  await deleteDoc(doc(db, 'users', user.uid));
  await deleteUser(user);
}

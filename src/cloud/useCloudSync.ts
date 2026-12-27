import { useCallback, useEffect, useRef, useState } from 'react';
import { UserProgress } from '../types/course';
import { DEFAULT_STUDENT_NAME, clearStudyData, normalizeProgress } from '../utils/storage';
import { firebaseConfig } from './config';
import { SyncMeta, mergeProgress } from './merge';

const META_KEY = 'sentinela_nuvem_v1';
const SAVE_DELAY_MS = 2000;

export interface CloudUser {
  uid: string;
  name: string;
  email: string;
}

export type CloudStatus = 'off' | 'loading' | 'signed-out' | 'syncing' | 'synced' | 'error';

function loadMeta(): SyncMeta | null {
  try {
    const m = JSON.parse(localStorage.getItem(META_KEY) ?? 'null') as SyncMeta | null;
    return m && typeof m.uid === 'string' && typeof m.rev === 'number' ? m : null;
  } catch {
    return null;
  }
}

function saveMeta(meta: SyncMeta | null): void {
  try {
    if (meta) localStorage.setItem(META_KEY, JSON.stringify(meta));
    else localStorage.removeItem(META_KEY);
  } catch {
    // sem espaço ou sem permissão: a próxima visita junta os dois lados
  }
}

const loadFirebase = () => import('./firebase');

export function useCloudSync(progress: UserProgress, setProgress: (p: UserProgress) => void) {
  const [status, setStatus] = useState<CloudStatus>('off');
  const [user, setUser] = useState<CloudUser | null>(null);
  const userRef = useRef<CloudUser | null>(null);
  const progressRef = useRef(progress);
  /** O último progresso que veio da nuvem ou já estava salvo ao abrir: não conta como mudança. */
  const settledRef = useRef(progress);
  const runningRef = useRef<Promise<boolean> | null>(null);
  const startedRef = useRef(false);
  progressRef.current = progress;

  const syncOnce = useCallback(async (): Promise<boolean> => {
    const current = userRef.current;
    if (!current) return false;
    setStatus('syncing');
    const sent = progressRef.current;
    try {
      const { syncProgress } = await loadFirebase();
      const result = await syncProgress(current.uid, sent, loadMeta());
      if (userRef.current?.uid !== current.uid) return false;
      const changedMeanwhile = progressRef.current !== sent;
      let next = changedMeanwhile ? mergeProgress(progressRef.current, result.progress) : result.progress;
      if (next.studentName === DEFAULT_STUDENT_NAME && current.name) next = { ...next, studentName: current.name };
      const dirty = changedMeanwhile || next.studentName !== result.progress.studentName;
      saveMeta({ uid: current.uid, rev: result.rev, dirty });
      if (!dirty) settledRef.current = next;
      if (next !== progressRef.current) setProgress(next);
      setStatus('synced');
      return true;
    } catch (error) {
      console.warn('Sincronização falhou', error);
      setStatus('error');
      return false;
    }
  }, [setProgress]);

  /** Uma sincronização por vez: quem chama durante outra espera e roda depois. */
  const sync = useCallback(async (): Promise<boolean> => {
    while (runningRef.current) await runningRef.current;
    const run = syncOnce();
    runningRef.current = run;
    try {
      return await run;
    } finally {
      runningRef.current = null;
    }
  }, [syncOnce]);

  /** Baixa o Firebase e passa a acompanhar o login. Chamado ao abrir o painel de conta. */
  const prepare = useCallback(() => {
    if (!firebaseConfig || startedRef.current) return;
    startedRef.current = true;
    setStatus('loading');
    loadFirebase()
      .then(({ watchUser }) =>
        watchUser((u) => {
          const next = u ? { uid: u.uid, name: u.displayName ?? '', email: u.email ?? '' } : null;
          userRef.current = next;
          setUser(next);
          if (next) void sync();
          else setStatus('signed-out');
        })
      )
      .catch(() => {
        startedRef.current = false;
        setStatus('error');
      });
  }, [sync]);

  // Quem já entrou neste navegador volta conectado.
  useEffect(() => {
    if (loadMeta()) prepare();
  }, [prepare]);

  // Cada mudança marca pendência na hora e é enviada pouco depois.
  useEffect(() => {
    if (progress === settledRef.current) return;
    const meta = loadMeta();
    if (meta && !meta.dirty) saveMeta({ ...meta, dirty: true });
    if (!userRef.current) return;
    const timer = setTimeout(() => void sync(), SAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [progress, sync]);

  // Ao trocar de aba: envia o que falta ao sair e busca novidades ao voltar.
  useEffect(() => {
    const onVisibility = () => {
      if (!userRef.current) return;
      if (document.visibilityState === 'visible' || loadMeta()?.dirty) void sync();
    };
    const onOnline = () => userRef.current && void sync();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', onOnline);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('online', onOnline);
    };
  }, [sync]);

  const signIn = useCallback(async () => {
    const { enterWithGoogle } = await loadFirebase();
    await enterWithGoogle();
  }, []);

  /** Salva na nuvem, sai e limpa este navegador. Se não conseguir salvar, não sai. */
  const signOut = useCallback(async (): Promise<boolean> => {
    if (!(await sync()) || (loadMeta()?.dirty && !(await sync()))) return false;
    const { leave } = await loadFirebase();
    userRef.current = null;
    await leave();
    saveMeta(null);
    clearStudyData();
    const blank = normalizeProgress({});
    settledRef.current = blank;
    setProgress(blank);
    return true;
  }, [sync, setProgress]);

  /** Apaga a cópia da nuvem. O progresso deste navegador fica. */
  const eraseCloud = useCallback(async () => {
    while (runningRef.current) await runningRef.current;
    const backup = userRef.current;
    userRef.current = null;
    try {
      const { eraseAccount } = await loadFirebase();
      await eraseAccount();
      saveMeta(null);
    } catch (error) {
      userRef.current = backup;
      throw error;
    }
  }, []);

  return { available: firebaseConfig !== null, status, user, prepare, retry: sync, signIn, signOut, eraseCloud };
}

export type CloudSync = ReturnType<typeof useCloudSync>;

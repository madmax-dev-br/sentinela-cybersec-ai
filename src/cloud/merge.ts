import { FlashcardProgress, UserProgress } from '../types/course';

/** O que este navegador sabe sobre a cópia na nuvem. */
export interface SyncMeta {
  uid: string;
  /** Versão da nuvem que este navegador viu por último. */
  rev: number;
  /** Há mudanças locais ainda não enviadas. */
  dirty: boolean;
}

export interface RemoteCopy {
  progress: UserProgress;
  rev: number;
}

/** O cartão guarda só a próxima revisão; a última é ela menos o intervalo. */
const reviewedAt = (c: FlashcardProgress) => c.nextReviewAt - c.intervalDays * 24 * 60 * 60 * 1000;

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

/** Junta dois progressos sem perder nada: nenhuma aula concluída em um lado some. */
export function mergeProgress(local: UserProgress, remote: UserProgress): UserProgress {
  const newer = local.lastActiveDate >= remote.lastActiveDate ? local : remote;
  const flashcards = { ...remote.flashcards };
  for (const [id, card] of Object.entries(local.flashcards)) {
    const other = flashcards[id];
    if (!other || reviewedAt(card) >= reviewedAt(other)) flashcards[id] = card;
  }
  const customIds = new Set(local.customFlashcards.map((c) => c.id));
  const scores = [local.bestExamScore, remote.bestExamScore].filter((s): s is number => s !== null);
  return {
    completedLessons: union(remote.completedLessons, local.completedLessons),
    solvedLessonChecks: union(remote.solvedLessonChecks, local.solvedLessonChecks),
    capturedFlags: union(remote.capturedFlags, local.capturedFlags),
    solvedPlaygrounds: union(remote.solvedPlaygrounds, local.solvedPlaygrounds),
    solvedCodeAudits: union(remote.solvedCodeAudits, local.solvedCodeAudits),
    checkedChecklistItems: union(remote.checkedChecklistItems, local.checkedChecklistItems),
    flashcards,
    customFlashcards: [...local.customFlashcards, ...remote.customFlashcards.filter((c) => !customIds.has(c.id))],
    bestExamScore: scores.length ? Math.max(...scores) : null,
    examAttempts: Math.max(local.examAttempts, remote.examAttempts),
    studentName: newer.studentName,
    xp: Math.max(local.xp, remote.xp),
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastActiveDate: newer.lastActiveDate,
    ...(newer.lastLessonId && { lastLessonId: newer.lastLessonId }),
  };
}

/**
 * Decide qual progresso vale e se é preciso gravar na nuvem.
 * - Outra conta usou este navegador antes: o progresso local é dela e não se mistura.
 * - Nada mudou aqui: vale a nuvem (assim, desmarcar um item em outro aparelho também chega).
 * - Só mudou aqui: vale o local.
 * - Mudou dos dois lados, ou é a primeira vez nesta conta: junta.
 */
export function resolveSync(
  uid: string,
  local: UserProgress,
  meta: SyncMeta | null,
  remote: RemoteCopy | null,
  blank: UserProgress
): { progress: UserProgress; write: boolean } {
  if (meta && meta.uid !== uid) {
    return remote ? { progress: remote.progress, write: false } : { progress: blank, write: true };
  }
  if (!remote) return { progress: local, write: true };
  if (meta && !meta.dirty) return { progress: remote.progress, write: false };
  if (meta && meta.rev === remote.rev) return { progress: local, write: true };
  return { progress: mergeProgress(local, remote.progress), write: true };
}

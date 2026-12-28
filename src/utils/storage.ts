import { UserProgress } from '../types/course';

const STORAGE_KEY = 'aegis_ai_cybersec_academy_v1';

/** A data no fuso de quem estuda. Em UTC, no Brasil o dia viraria às 21h. */
function todayIso(): string {
  const d = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

export const DEFAULT_STUDENT_NAME = 'Especialista Cyber AI';

/** Completa campos que faltam e atualiza a contagem de dias seguidos. */
export function normalizeProgress(parsed: Partial<UserProgress>): UserProgress {
  const today = todayIso();
  const merged: UserProgress = {
    completedLessons: [],
    solvedLessonChecks: [],
    capturedFlags: [],
    solvedPlaygrounds: [],
    solvedCodeAudits: [],
    checkedChecklistItems: [],
    flashcards: {},
    customFlashcards: [],
    bestExamScore: null,
    examAttempts: 0,
    studentName: DEFAULT_STUDENT_NAME,
    xp: 0,
    streakDays: 1,
    lastActiveDate: today,
    ...parsed,
  };

  if (merged.lastActiveDate !== today) {
    const prevDate = new Date(merged.lastActiveDate + 'T00:00:00');
    const currDate = new Date(today + 'T00:00:00');
    const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (24 * 60 * 60 * 1000));
    // Um dia à frente: foi salvo em UTC por uma versão antiga ou em outro fuso. Esse dia já foi contado.
    if (diffDays === -1) return merged;
    merged.streakDays = diffDays === 1 ? merged.streakDays + 1 : 1;
    merged.lastActiveDate = today;
  }
  return merged;
}

export function getInitialProgress(): UserProgress {
  try {
    return normalizeProgress((JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {}) as Partial<UserProgress>);
  } catch {
    return normalizeProgress({});
  }
}

/** Ao sair da conta: apaga deste navegador o progresso, a prova e as etapas de laboratório. O tema fica. */
export function clearStudyData(): void {
  try {
    const keys = Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i) ?? '');
    keys
      .filter((k) => k === STORAGE_KEY || k.startsWith('sentinela_exame_') || k.startsWith('sentinela-etapas-'))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    // nada a limpar
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function getRankInfo(xp: number): {
  level: number;
  title: string;
  nextLevelXp: number;
  pct: number;
} {
  const tiers = [
    { min: 0, title: 'Recruta Cyber' },
    { min: 400, title: 'Analista Jr. SecOps' },
    { min: 1000, title: 'Especialista AppSec & Cloud' },
    { min: 1800, title: 'AI Red Teamer' },
    { min: 2800, title: 'Arquiteto de Segurança em IA' },
    { min: 4000, title: 'Principal AI Security & CISO' },
  ];

  let idx = 0;
  for (let i = 0; i < tiers.length; i++) {
    if (xp >= tiers[i].min) idx = i;
  }
  const curr = tiers[idx];
  const next = tiers[idx + 1];
  const pct = next
    ? Math.min(100, Math.round(((xp - curr.min) / (next.min - curr.min)) * 100))
    : 100;

  return {
    level: idx + 1,
    title: curr.title,
    nextLevelXp: next ? next.min : curr.min,
    pct,
  };
}

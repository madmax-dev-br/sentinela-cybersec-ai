import { UserProgress } from '../types/course';

const STORAGE_KEY = 'aegis_ai_cybersec_academy_v1';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getInitialProgress(): UserProgress {
  const fallback: UserProgress = {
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
    studentName: 'Especialista Cyber AI',
    xp: 0,
    streakDays: 1,
    lastActiveDate: todayIso(),
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const merged: UserProgress = { ...fallback, ...parsed };

    // Update daily streak smoothly
    const today = todayIso();
    if (merged.lastActiveDate !== today) {
      const prevDate = new Date(merged.lastActiveDate + 'T00:00:00');
      const currDate = new Date(today + 'T00:00:00');
      const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (24 * 60 * 60 * 1000));
      merged.streakDays = diffDays === 1 ? merged.streakDays + 1 : 1;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return fallback;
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

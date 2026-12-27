import { ExamQuestion } from '../types/course';

const EXAM_KEY = 'sentinela_exame_em_andamento_v1';

export interface RunningExam {
  answers: Record<string, number>;
  optionOrders: Record<string, number[]>;
  currentIdx: number;
  secondsLeft: number;
}

/**
 * No navegador, a resposta é guardada pelo texto da alternativa, e não pela posição.
 * Se uma questão mudar entre a pausa e a volta, só ela fica em branco.
 */
interface StoredExam {
  answers: Record<string, string>;
  optionOrders: Record<string, number[]>;
  currentId: string;
  secondsLeft: number;
}

function isPermutation(order: unknown, length: number): order is number[] {
  return (
    Array.isArray(order) &&
    order.length === length &&
    Array.from({ length }, (_, i) => i).every((i) => order.includes(i))
  );
}

export function saveRunningExam(exam: RunningExam, questions: ExamQuestion[]): void {
  const answers: Record<string, string> = {};
  for (const q of questions) {
    const idx = exam.answers[q.id];
    if (idx !== undefined) answers[q.id] = q.options[idx];
  }
  const stored: StoredExam = {
    answers,
    optionOrders: exam.optionOrders,
    currentId: questions[exam.currentIdx].id,
    secondsLeft: exam.secondsLeft,
  };
  try {
    localStorage.setItem(EXAM_KEY, JSON.stringify(stored));
  } catch {
    // sem espaço ou sem permissão: a prova continua só na memória
  }
}

export function loadRunningExam(questions: ExamQuestion[], maxSeconds: number): RunningExam | null {
  try {
    const raw = localStorage.getItem(EXAM_KEY);
    if (!raw) return null;
    const stored = JSON.parse(raw) as Partial<StoredExam> | null;
    const secondsLeft = Number(stored?.secondsLeft);
    if (!stored || !Number.isInteger(secondsLeft) || secondsLeft < 1 || secondsLeft > maxSeconds) {
      return null;
    }
    const answers: Record<string, number> = {};
    const optionOrders: Record<string, number[]> = {};
    for (const q of questions) {
      const idx = q.options.indexOf(stored.answers?.[q.id] ?? '');
      if (idx >= 0) answers[q.id] = idx;
      const order = stored.optionOrders?.[q.id];
      if (isPermutation(order, q.options.length)) optionOrders[q.id] = order;
    }
    const currentIdx = Math.max(0, questions.findIndex((q) => q.id === stored.currentId));
    return { answers, optionOrders, currentIdx, secondsLeft };
  } catch {
    return null;
  }
}

export function clearRunningExam(): void {
  try {
    localStorage.removeItem(EXAM_KEY);
  } catch {
    // nada a limpar
  }
}

const REVIEW_KEY = 'sentinela_exame_gabarito_v1';

/** Resultado da última prova entregue. A nota fica gravada e não muda se uma questão for editada depois. */
export interface ExamReview {
  /** Texto marcado em cada questão da prova; null quando ficou em branco. */
  answers: Record<string, string | null>;
  correctIds: string[];
  finishedAt: string;
}

export function buildExamReview(answers: Record<string, number>, questions: ExamQuestion[]): ExamReview {
  return {
    answers: Object.fromEntries(
      questions.map((q) => [q.id, answers[q.id] === undefined ? null : q.options[answers[q.id]]])
    ),
    correctIds: questions.filter((q) => answers[q.id] === q.correctIndex).map((q) => q.id),
    finishedAt: new Date().toISOString(),
  };
}

export function saveExamReview(review: ExamReview): void {
  try {
    localStorage.setItem(REVIEW_KEY, JSON.stringify(review));
  } catch {
    // sem espaço ou sem permissão: o gabarito continua só na memória
  }
}

export function loadExamReview(): ExamReview | null {
  try {
    const raw = localStorage.getItem(REVIEW_KEY);
    const review = raw ? (JSON.parse(raw) as Partial<ExamReview> | null) : null;
    if (
      !review?.answers ||
      typeof review.answers !== 'object' ||
      Object.keys(review.answers).length === 0 ||
      !Object.values(review.answers).every((a) => a === null || typeof a === 'string') ||
      !Array.isArray(review.correctIds) ||
      Number.isNaN(Date.parse(review.finishedAt ?? ''))
    ) {
      return null;
    }
    return review as ExamReview;
  } catch {
    return null;
  }
}

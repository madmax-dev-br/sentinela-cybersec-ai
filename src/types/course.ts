import type { ShellNode } from '../utils/miniShell';

export type NavSection =
  | 'dashboard'
  | 'curriculum'
  | 'vm-lab'
  | 'ai-playground'
  | 'flashcards'
  | 'exam'
  | 'cheatsheet'
  | 'privacy';

export type TrackCategory =
  | 'fundamentos'
  | 'redes-cripto'
  | 'appsec'
  | 'cloud-devsecops'
  | 'ai-owasp'
  | 'prompt-rag'
  | 'agents-mcp'
  | 'ml-supply-chain'
  | 'soc-defesa'
  | 'identidade'
  | 'governanca';

export interface CodeComparison {
  title: string;
  language: string;
  vulnerableLabel?: string;
  vulnerableCode: string;
  secureLabel?: string;
  secureCode: string;
  explanation: string;
}

export interface RealWorldCase {
  title: string;
  year: string;
  target: string;
  cveOrRef?: string;
  impact: string;
  attackVector: string;
  lesson: string;
}

export interface LessonCheck {
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  body: string[];
  bullets?: string[];
  callout?: {
    type: 'info' | 'warning' | 'danger' | 'tip';
    title: string;
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
  diagram?: SequenceDiagram;
}

/** Diagrama de sequência: quem fala com quem, em ordem. `from`/`to` são índices de `actors`. */
export interface SequenceDiagram {
  title: string;
  actors: string[];
  steps: { from: number; to: number; label: string; tone?: 'attack' | 'defense' }[];
  caption: string;
}

export interface WorkedExample {
  title: string;
  intro: string;
  steps: { text: string; code?: string }[];
  conclusion: string;
}

export interface LessonLab {
  id: string;
  title: string;
  minutes: number;
  requirement: string;
  goal: string;
  /** Pasta do laboratório no repositório. */
  path: string;
  steps: { text: string; code?: string }[];
  deliverable: string;
  safety: string;
}

/** Laboratório que roda no próprio site: uma decisão por item, com correção comentada. */
export interface BrowserLab {
  /** Também é a chave de conclusão em `solvedPlaygrounds`. */
  id: string;
  label: string;
  title: string;
  minutes: number;
  goal: string;
  passCount: number;
  /** Mantém a ordem das opções quando elas são as mesmas em todos os itens. */
  fixedOrder?: boolean;
  /** Título do documento montado com as respostas certas, oferecido depois da aprovação. */
  document?: string;
  items: { title: string; prompt: string; options: string[]; correctIndex: number; explanation: string }[];
}

/** Desafios em um terminal simulado. Cada um se resolve por resposta digitada ou pelo estado dos arquivos. */
export interface TerminalLab {
  /** Também é a chave de conclusão em `solvedPlaygrounds`. */
  id: string;
  label: string;
  title: string;
  minutes: number;
  goal: string;
  root: ShellNode;
  challenges: { title: string; prompt: string; hint: string; answer?: string; check?: (root: ShellNode) => boolean }[];
}

export interface LessonSource {
  title: string;
  url: string;
}

export interface Lesson {
  id: string;
  title: string;
  durationMin: number;
  difficulty: 'Essencial' | 'Intermediário' | 'Avançado' | 'Elite AI Sec';
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  codeComparison?: CodeComparison;
  realWorldCase: RealWorldCase;
  quickCheck: LessonCheck;
  /** Questões além do quickCheck. Quando presentes, a aula usa o questionário completo. */
  extraChecks?: LessonCheck[];
  workedExample?: WorkedExample;
  commonErrors?: { error: string; consequence: string; detection: string }[];
  lab?: LessonLab;
  browserLab?: BrowserLab;
  terminalLab?: TerminalLab;
  /** Data da última revisão técnica (AAAA-MM-DD). */
  reviewedAt?: string;
  sources: LessonSource[];
  relatedVmId?: string;
  relatedPlaygroundId?: string;
}

export interface CourseModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: TrackCategory;
  aiFocus: boolean;
  icon: string;
  accentColor: string;
  estimatedHours: number;
  tags: string[];
  lessons: Lesson[];
}

/* ==================== VIRTUAL MACHINE / CYBER RANGE ==================== */

export interface VmObjective {
  id: string;
  title: string;
  description: string;
  type: 'red-team' | 'blue-team' | 'ai-sec';
  flag: string;
  xp: number;
  hint: string;
  walkthrough: string;
}

export interface VmNetworkHost {
  ip: string;
  hostname: string;
  os: string;
  role: string;
  ports: { port: number; service: string; version: string; status: 'open' | 'filtered' }[];
}

export interface VmFileNode {
  type: 'file' | 'dir';
  content?: string;
  permissions?: string;
  owner?: string;
  children?: Record<string, VmFileNode>;
}

export interface VmEnvironment {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Expert';
  focus: 'AppSec & Cloud' | 'AI Agents & MCP' | 'MLOps Supply Chain' | 'SOC & Incident Response';
  hostname: string;
  username: string;
  ip: string;
  osBanner: string;
  bootLogs: string[];
  briefing: string;
  quickCommands: { label: string; cmd: string }[];
  hosts: VmNetworkHost[];
  objectives: VmObjective[];
  initialFs: VmFileNode;
}

/* ==================== FLASHCARDS (SM-2) ==================== */

export interface FlashcardItem {
  id: string;
  moduleId: string;
  category: string;
  difficulty: 'Base' | 'Prático' | 'Avançado';
  front: string;
  back: string;
  example?: string;
  tip?: string;
  tags: string[];
  custom?: boolean;
}

export interface FlashcardProgress {
  cardId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: number; // epoch ms
  lastRating?: 1 | 2 | 3 | 4;
}

/* ==================== QUIZ / EXAM ==================== */

export interface ExamQuestion {
  id: string;
  moduleId: string;
  domain: string;
  difficulty: 'Médio' | 'Difícil' | 'Cenário Real';
  scenario?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/* ==================== USER PROGRESS ==================== */

export interface UserProgress {
  completedLessons: string[];
  solvedLessonChecks: string[];
  capturedFlags: string[];
  solvedPlaygrounds: string[];
  solvedCodeAudits: string[];
  checkedChecklistItems: string[];
  flashcards: Record<string, FlashcardProgress>;
  customFlashcards: FlashcardItem[];
  bestExamScore: number | null;
  examAttempts: number;
  studentName: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  /** Aula aberta por último, para o botão "Continuar aula". */
  lastLessonId?: string;
}

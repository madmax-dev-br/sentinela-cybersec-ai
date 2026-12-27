import React from 'react';
import { ArrowRight, Bot, ChevronRight, ClipboardCheck, GraduationCap, Layers, Terminal } from 'lucide-react';
import { NavSection, UserProgress } from '../types/course';
import { allLessons, courseModules, formatDuration, getModuleDurationMin, totalCourseDurationMin } from '../data/curriculum';
import { stages } from '../data/stages';
import { vmEnvironments } from '../data/vmEnvironments';
import { defaultFlashcards } from '../data/flashcardsData';
import { productionChecklist } from '../data/examAndChecklistData';
import { getRankInfo } from '../utils/storage';
import { getNextLesson } from '../utils/nextLesson';
import { LessonTrack } from './LessonTrack';
import { ProgressBar } from './ProgressBar';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (section: NavSection, payload?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ progress, onNavigate }) => {
  const rank = getRankInfo(progress.xp);
  const totalFlags = vmEnvironments.reduce((acc, vm) => acc + vm.objectives.length, 0);
  const now = Date.now();
  const cards = [...defaultFlashcards, ...progress.customFlashcards];
  const reviewed = cards.filter((c) => progress.flashcards[c.id]);
  const dueReviews = reviewed.filter((c) => progress.flashcards[c.id].nextReviewAt <= now).length;
  const next = getNextLesson(progress);
  const done = progress.completedLessons.length;
  const started = done > 0 || progress.lastLessonId !== undefined;
  const finished = done >= allLessons.length;

  const practice: { icon: React.ReactNode; title: string; detail: string; go: () => void }[] = [
    {
      icon: <Layers className="w-5 h-5" />,
      title: 'Flashcards',
      detail: reviewed.length
        ? dueReviews
          ? `${dueReviews} para revisar hoje`
          : 'Revisões em dia'
        : `${cards.length} cartões para começar`,
      go: () => onNavigate('flashcards'),
    },
    {
      icon: <Terminal className="w-5 h-5" />,
      title: 'Máquina virtual',
      detail: `${progress.capturedFlags.length} de ${totalFlags} desafios resolvidos`,
      go: () => onNavigate('vm-lab'),
    },
    {
      icon: <Bot className="w-5 h-5" />,
      title: 'Laboratório de IA',
      detail: 'Ataque e proteja um assistente simulado',
      go: () => onNavigate('ai-playground'),
    },
    {
      icon: <ClipboardCheck className="w-5 h-5" />,
      title: 'Checklist de produção',
      detail: `${progress.checkedChecklistItems.length} de ${productionChecklist.length} itens marcados`,
      go: () => onNavigate('cheatsheet'),
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      title: 'Exame e certificado',
      detail: progress.bestExamScore !== null ? `Melhor nota: ${progress.bestExamScore}%` : 'Aprovação com 75%',
      go: () => onNavigate('exam'),
    },
  ];

  return (
    <div className="space-y-10">
      <section className="bg-night text-white rounded-2xl p-6 sm:p-10 space-y-9 border border-night dark:border-night-line">
        <div className="space-y-5 max-w-3xl">
          <h1 className="font-display text-[2rem] sm:text-5xl font-semibold leading-[1.08]">
            {finished
              ? 'Você concluiu todas as aulas.'
              : started
              ? next.title
              : 'Aprenda cibersegurança do zero até a segurança de IA.'}
          </h1>
          <p className="text-lg text-night-soft leading-relaxed max-w-[62ch]">
            {finished
              ? 'Falta só o exame, se você ainda não fez. Os flashcards ajudam a manter o que aprendeu.'
              : started
              ? `Aula ${next.moduleNumber}.${courseModules.find((m) => m.id === next.moduleId)!.lessons.findIndex((l) => l.id === next.id) + 1}, no módulo ${next.moduleTitle}. Leva cerca de ${next.durationMin} minutos.`
              : `${allLessons.length} aulas em português, com casos reais, laboratórios no navegador e certificado. São ${formatDuration(totalCourseDurationMin)} no seu ritmo, de graça.`}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={() => (finished ? onNavigate('exam') : onNavigate('curriculum', next.id))}
              className="px-6 py-3 bg-beacon hover:bg-beacon-hover text-on-beacon text-base font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {finished ? 'Ir para o exame' : started ? 'Continuar aula' : 'Começar a primeira aula'}
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('curriculum')}
              className="px-6 py-3 border border-night-line hover:border-night-soft text-white text-base font-medium transition-colors cursor-pointer"
            >
              Ver todas as aulas
            </button>
          </div>
        </div>
        <div className="space-y-4">
          <LessonTrack completed={progress.completedLessons} currentId={next.id} />
          <p className="text-sm text-night-soft">
            <strong className="text-white">{done} de {allLessons.length} aulas</strong> concluídas. Cada traço é uma aula.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <section className="lg:col-span-2 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-ink">Sua trilha</h2>
          <ol className="panel divide-y divide-line overflow-hidden">
            {stages.map((stage) => {
              const lessons = stage.modules.flatMap((m) => m.lessons);
              const stageDone = lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
              const here = !finished && lessons.some((l) => l.id === next.id);
              return (
                <li key={stage.id}>
                  <button
                    onClick={() => onNavigate('curriculum', `etapa:${stage.id}`)}
                    className="w-full text-left p-5 hover:bg-sunk transition-colors flex items-start gap-4 group cursor-pointer rounded-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 w-3.5 h-3.5 rounded-full shrink-0 border-2 ${
                        stageDone === lessons.length
                          ? 'bg-ok border-ok'
                          : here
                          ? 'bg-beacon border-ink dark:border-beacon'
                          : 'border-line-strong'
                      }`}
                    />
                    <span className="flex-1 min-w-0 space-y-2">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="text-lg font-bold text-ink group-hover:text-link">{stage.title}</span>
                        <span className="text-sm text-muted tabular-nums">
                          {stageDone} de {lessons.length} aulas, {formatDuration(stage.modules.reduce((n, m) => n + getModuleDurationMin(m), 0))}
                        </span>
                      </span>
                      <span className="block text-[15px] text-soft leading-relaxed">{stage.description}</span>
                      <ProgressBar value={stageDone} max={lessons.length} />
                    </span>
                    <ChevronRight className="w-5 h-5 text-muted mt-1 shrink-0" />
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-ink">Praticar</h2>
            <ul className="panel divide-y divide-line overflow-hidden">
              {practice.map((p) => (
                <li key={p.title}>
                  <button
                    onClick={p.go}
                    className="w-full text-left px-5 py-4 hover:bg-sunk transition-colors flex items-center gap-4 group cursor-pointer rounded-none"
                  >
                    <span className="text-link shrink-0">{p.icon}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-base font-bold text-ink group-hover:text-link">{p.title}</span>
                      <span className="block text-sm text-soft">{p.detail}</span>
                    </span>
                    <ChevronRight className="w-5 h-5 text-muted shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-ink">Nível {rank.level}: {rank.title}</h2>
            <ProgressBar value={rank.pct} max={100} />
            <p className="text-sm text-soft">
              {progress.xp} pontos. {rank.pct < 100 && `O próximo nível começa em ${rank.nextLevelXp}.`}
              {progress.streakDays > 1 && ` Você estuda há ${progress.streakDays} dias seguidos.`}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

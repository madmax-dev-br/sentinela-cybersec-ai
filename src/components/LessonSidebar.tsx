import React from 'react';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import { CourseModule } from '../types/course';
import { ProgressBar } from './ProgressBar';

interface LessonSidebarProps {
  module: CourseModule;
  lessonId: string;
  completed: string[];
  onOpenLesson: (lessonId: string | null) => void;
}

/** Sumário do módulo: coluna fixa no computador, lista que abre no celular. */
export const LessonSidebar: React.FC<LessonSidebarProps> = ({ module, lessonId, completed, onOpenLesson }) => {
  const done = module.lessons.filter((l) => completed.includes(l.id)).length;

  const list = (
    <ol className="space-y-0.5">
      {module.lessons.map((l, i) => {
        const active = l.id === lessonId;
        const isDone = completed.includes(l.id);
        return (
          <li key={l.id}>
            <button
              onClick={() => onOpenLesson(l.id)}
              aria-current={active ? 'page' : undefined}
              className={`w-full text-left px-3 py-2.5 text-[15px] leading-snug flex items-start gap-3 cursor-pointer ${
                active ? 'bg-surface text-ink font-bold shadow-[inset_4px_0_0_var(--color-beacon)]' : 'text-soft hover:text-ink hover:bg-track'
              }`}
            >
              <span className="w-8 shrink-0 tabular-nums text-sm pt-px">
                {isDone ? <Check className="w-4 h-4 text-ok mt-0.5" aria-label="Concluída" /> : `${module.number}.${i + 1}`}
              </span>
              <span>{l.title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );

  return (
    <nav aria-label={`Aulas do módulo ${module.number}`} className="mb-8 lg:mb-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto space-y-4 lg:pr-1">
      <button
        onClick={() => onOpenLesson(null)}
        className="text-link hover:underline text-[15px] inline-flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Todas as aulas
      </button>
      <div className="space-y-2">
        <p className="font-display text-lg font-semibold text-ink leading-snug">{module.title}</p>
        <ProgressBar value={done} max={module.lessons.length} />
        <p className="text-sm text-soft">{done} de {module.lessons.length} aulas concluídas</p>
      </div>
      <div className="hidden lg:block">{list}</div>
      <details className="lg:hidden panel group" key={lessonId}>
        <summary className="px-4 py-3 text-[15px] font-bold text-ink cursor-pointer list-none flex items-center justify-between">
          Aulas deste módulo <ChevronDown className="w-5 h-5 text-muted group-open:rotate-180 transition-transform" />
        </summary>
        <div className="p-2 border-t border-line">{list}</div>
      </details>
    </nav>
  );
};

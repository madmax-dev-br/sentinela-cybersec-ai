import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { CourseModule, UserProgress } from '../types/course';
import { allLessons, courseModules, formatDuration, getModuleDurationMin, totalCourseDurationMin } from '../data/curriculum';
import { stages } from '../data/stages';
import { getNextLesson } from '../utils/nextLesson';
import { ProgressBar } from './ProgressBar';

interface CourseCatalogProps {
  progress: UserProgress;
  stageId?: string;
  onOpenLesson: (lessonId: string) => void;
}

/** Busca sem diferenciar acentos nem maiúsculas. */
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ progress, stageId, onOpenLesson }) => {
  const next = getNextLesson(progress);
  const [search, setSearch] = useState('');
  const [onlyAi, setOnlyAi] = useState(false);
  const [open, setOpen] = useState<string[]>(() => [
    stageId ? stages.find((s) => s.id === stageId)?.modules[0].id ?? next.moduleId : next.moduleId,
  ]);

  useEffect(() => {
    if (stageId) document.getElementById(`etapa-${stageId}`)?.scrollIntoView();
  }, [stageId]);

  const query = plain(search.trim());
  const matchesModule = (m: CourseModule) => plain([m.title, m.subtitle, ...m.tags].join(' ')).includes(query);
  const visibleLessons = (m: CourseModule) =>
    !query || matchesModule(m) ? m.lessons : m.lessons.filter((l) => plain(`${l.title} ${l.summary}`).includes(query));

  const shown = stages
    .map((s) => ({ ...s, modules: s.modules.filter((m) => (!onlyAi || m.aiFocus) && visibleLessons(m).length > 0) }))
    .filter((s) => s.modules.length > 0);

  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="space-y-5">
        <h1 className="font-display text-3xl sm:text-[2.6rem] leading-[1.1] font-semibold text-ink">Todas as aulas</h1>
        <p className="text-lg text-soft">
          {courseModules.length} módulos, {allLessons.length} aulas, {formatDuration(totalCourseDurationMin)}. Siga a ordem ou vá direto ao que precisa.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="relative flex-1 min-w-60">
            <Search className="w-5 h-5 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar aula"
              placeholder="Buscar aula: phishing, LGPD, nuvem"
              className="w-full bg-surface border border-line-strong pl-11 pr-4 py-3 text-base text-ink placeholder:text-muted"
            />
          </div>
          <label className="inline-flex items-center gap-2.5 text-base text-body cursor-pointer">
            <input type="checkbox" checked={onlyAi} onChange={(e) => setOnlyAi(e.target.checked)} className="w-4.5 h-4.5 accent-link" />
            Só segurança de IA
          </label>
        </div>
      </header>

      {shown.length === 0 && (
        <p className="panel p-6 text-base text-body">
          Nenhuma aula encontrada{search.trim() && ` para “${search.trim()}”`}. Tente uma palavra mais curta{onlyAi && ' ou desmarque “Só segurança de IA”'}.
        </p>
      )}

      {shown.map((stage) => (
        <section key={stage.id} id={`etapa-${stage.id}`} className="space-y-4 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-ink">{stage.title}</h2>
            <p className="text-base text-soft">{stage.description}</p>
          </div>
          <div className="panel divide-y divide-line overflow-hidden">
            {stage.modules.map((mod) => {
              const done = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
              const expanded = Boolean(query) || open.includes(mod.id);
              return (
                <div key={mod.id}>
                  <h3>
                    <button
                      onClick={() => toggle(mod.id)}
                      aria-expanded={expanded}
                      className="w-full text-left px-4 sm:px-5 py-4 flex items-start gap-3 sm:gap-4 hover:bg-sunk cursor-pointer rounded-none"
                    >
                      <span className="w-7 shrink-0 tabular-nums text-base font-bold text-muted pt-0.5">{mod.number}</span>
                      <span className="flex-1 min-w-0 space-y-2">
                        <span className="block text-lg font-bold text-ink leading-snug">{mod.title}</span>
                        <span className="flex items-center gap-3 text-sm font-normal text-soft tabular-nums">
                          <span className="w-24 shrink-0">
                            <ProgressBar value={done} max={mod.lessons.length} />
                          </span>
                          {done} de {mod.lessons.length} aulas, {formatDuration(getModuleDurationMin(mod))}
                        </span>
                      </span>
                      <ChevronDown className={`w-5 h-5 text-muted mt-1 shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {expanded && (
                    <div className="pb-4 px-4 sm:px-5 sm:pl-16">
                      <p className="text-[15px] text-soft pb-2 leading-relaxed">{mod.subtitle}</p>
                      <ol>
                        {visibleLessons(mod).map((lesson) => {
                          const isDone = progress.completedLessons.includes(lesson.id);
                          const isNext = lesson.id === next.id && !isDone;
                          return (
                            <li key={lesson.id}>
                              <button
                                onClick={() => onOpenLesson(lesson.id)}
                                className="w-full text-left -mx-3 px-3 py-2.5 flex items-start gap-3 text-base hover:bg-sunk group cursor-pointer"
                              >
                                <span className="w-10 shrink-0 tabular-nums text-[15px] text-muted">
                                  {mod.number}.{mod.lessons.indexOf(lesson) + 1}
                                </span>
                                <span className="flex-1 min-w-0 text-ink group-hover:text-link leading-snug">
                                  {lesson.title}
                                  {isNext && (
                                    <span className="ml-2 inline-block px-2 rounded-md bg-beacon text-on-beacon text-sm font-bold">Continuar aqui</span>
                                  )}
                                </span>
                                <span className="shrink-0 text-sm text-soft tabular-nums inline-flex items-center gap-1.5 pt-0.5">
                                  {isDone && <Check className="w-4 h-4 text-ok" aria-label="Concluída" />}
                                  {lesson.durationMin} min
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

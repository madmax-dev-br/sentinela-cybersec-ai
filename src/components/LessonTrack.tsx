import React from 'react';
import { stages } from '../data/stages';

/** O curso inteiro em uma faixa: cada traço é uma aula. Amarelo é feita; o traço alto é onde a pessoa está. */
export const LessonTrack: React.FC<{ completed: string[]; currentId: string }> = ({ completed, currentId }) => {
  const done = new Set(completed);
  const total = stages.reduce((n, s) => n + s.modules.reduce((k, m) => k + m.lessons.length, 0), 0);
  return (
    <div role="img" aria-label={`${completed.length} de ${total} aulas concluídas`}>
      <div className="flex flex-wrap gap-x-4 gap-y-3 items-end" aria-hidden="true">
        {stages.map((stage) => (
          <div key={stage.id} className="space-y-1.5" style={{ flexGrow: stage.modules.reduce((n, m) => n + m.lessons.length, 0) }}>
            <div className="flex items-end gap-[3px] h-7">
              {stage.modules.flatMap((m) =>
                m.lessons.map((l) => (
                  <span
                    key={l.id}
                    title={`${m.number}: ${l.title}`}
                    className={`grow min-w-[3px] rounded-full ${
                      l.id === currentId
                        ? 'h-7 bg-white'
                        : done.has(l.id)
                        ? 'h-4 bg-beacon'
                        : 'h-4 bg-night-line'
                    }`}
                  />
                ))
              )}
            </div>
            <div className="text-[13px] text-night-soft whitespace-nowrap">{stage.short}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

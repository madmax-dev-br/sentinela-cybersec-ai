import React, { useState, useEffect } from 'react';
import {
  Check,
  ArrowLeft,
  ArrowRight,
  Copy,
  Terminal,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import { allLessons, courseModules } from '../data/curriculum';
import { NavSection, UserProgress } from '../types/course';
import { FormattedText } from './FormattedText';
import { TerminalLabView } from './TerminalLabView';
import { BrowserLabView, CommonErrors, LabGuide, LessonQuiz, SequenceDiagramView, WorkedExampleView } from './LessonBlocks';
import { shuffleIndices } from '../utils/quiz';
import { CourseCatalog } from './CourseCatalog';
import { LessonSidebar } from './LessonSidebar';

interface CurriculumViewProps {
  initialLessonId?: string;
  progress: UserProgress;
  onCompleteLesson: (lessonId: string) => void;
  onSolveLessonCheck: (lessonId: string) => void;
  onSolveLab: (id: string, xp: number) => void;
  onNavigate: (section: NavSection, payload?: string) => void;
  onOpenLesson: (lessonId: string) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  initialLessonId,
  progress,
  onCompleteLesson,
  onSolveLessonCheck,
  onSolveLab,
  onNavigate,
  onOpenLesson,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    allLessons.some((l) => l.id === initialLessonId) ? initialLessonId! : null
  );
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkSubmitted, setCheckSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [quickCheckOrder, setQuickCheckOrder] = useState<{ lessonId: string; order: number[] } | null>(() => {
    if (!initialLessonId) return null;
    const found = allLessons.find((l) => l.id === initialLessonId);
    return found
      ? { lessonId: found.id, order: shuffleIndices(found.quickCheck.options.length) }
      : null;
  });

  const openLesson = (lessonId: string | null) => {
    setSelectedLessonId(lessonId);
    setSelectedOption(null);
    setCheckSubmitted(false);
    if (lessonId) {
      onOpenLesson(lessonId);
      const found = allLessons.find((l) => l.id === lessonId);
      setQuickCheckOrder(
        found
          ? { lessonId: found.id, order: shuffleIndices(found.quickCheck.options.length) }
          : null
      );
    } else {
      setQuickCheckOrder(null);
    }
  };

  useEffect(() => {
    if (allLessons.some((l) => l.id === initialLessonId)) {
      openLesson(initialLessonId!);
    }
  }, [initialLessonId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [selectedLessonId]);

  const copyCode = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  // ---- EDITORIAL LESSON READER ----
  const activeLessonIdx = selectedLessonId
    ? allLessons.findIndex((l) => l.id === selectedLessonId)
    : -1;

  if (activeLessonIdx !== -1) {
    const idx = activeLessonIdx;
    const lesson = allLessons[idx];
    const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
    const nextLesson = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    const module = courseModules.find((m) => m.id === lesson.moduleId)!;
    const lessonNumber = module.lessons.findIndex((l) => l.id === lesson.id) + 1;
    const isCompleted = progress.completedLessons.includes(lesson.id);
    const isCheckSolved = progress.solvedLessonChecks.includes(lesson.id);
    const optionOrder =
      quickCheckOrder && quickCheckOrder.lessonId === lesson.id
        ? quickCheckOrder.order
        : lesson.quickCheck.options.map((_, i) => i);

    const handleSubmitCheck = () => {
      if (selectedOption === null) return;
      setCheckSubmitted(true);
      if (selectedOption === lesson.quickCheck.correctIndex) {
        onSolveLessonCheck(lesson.id);
      }
    };

    const handleRetryCheck = () => {
      setSelectedOption(null);
      setCheckSubmitted(false);
      setQuickCheckOrder({
        lessonId: lesson.id,
        order: shuffleIndices(lesson.quickCheck.options.length),
      });
    };

    return (
      <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10 items-start">
        <LessonSidebar module={module} lessonId={lesson.id} completed={progress.completedLessons} onOpenLesson={openLesson} />

      <article className="max-w-[46rem] space-y-10 pb-12 min-w-0">
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-soft tabular-nums">
            <span className="font-bold text-ink">Aula {module.number}.{lessonNumber}</span>
            <span>{lesson.durationMin} minutos</span>
            <span>{lesson.difficulty}</span>
            {isCompleted && (
              <span className="text-ok font-bold inline-flex items-center gap-1">
                <Check className="w-4 h-4" /> Concluída
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-[2.6rem] leading-[1.1] text-ink font-semibold">
            {lesson.title}
          </h1>
          <p className="text-lg sm:text-xl text-soft leading-relaxed">
            <FormattedText text={lesson.summary} />
          </p>

          <div className="panel p-5 sm:p-6 space-y-3">
            <h2 className="text-base font-bold text-ink">Nesta aula, você vai</h2>
            <ul className="space-y-2">
              {lesson.objectives.map((obj, i) => (
                <li key={i} className="text-base text-body flex items-start gap-3 leading-relaxed">
                  <Check className="w-4 h-4 text-link shrink-0 mt-1.5" aria-hidden="true" />
                  <span>
                    <FormattedText text={obj} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {(lesson.relatedVmId || lesson.relatedPlaygroundId) && (
            <div className="flex flex-wrap gap-3">
              {lesson.relatedVmId && (
                <button
                  onClick={() => onNavigate('vm-lab', lesson.relatedVmId)}
                  className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 bg-surface border border-line-strong text-ink hover:bg-track cursor-pointer"
                >
                  <Terminal className="w-4 h-4" /> Praticar na máquina virtual
                </button>
              )}
              {lesson.relatedPlaygroundId && (
                <button
                  onClick={() => onNavigate('ai-playground', lesson.relatedPlaygroundId)}
                  className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 bg-surface border border-line-strong text-ink hover:bg-track cursor-pointer"
                >
                  Praticar no laboratório de IA <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </header>

        {/* Body Sections */}
        <div className="space-y-11">
          {lesson.sections.map((sec, sIdx) => (
            <section key={sIdx} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-[1.7rem] leading-tight font-semibold text-ink">
                {sec.heading}
              </h2>
              {sec.body.map((p, pIdx) => (
                <p key={pIdx} className="text-[1.0625rem] text-body leading-[1.75]">
                  <FormattedText text={p} />
                </p>
              ))}

              {sec.diagram && <SequenceDiagramView diagram={sec.diagram} />}

              {sec.bullets && (
                <ul className="space-y-3 pl-6 list-disc marker:text-link">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="pl-1 text-[1.0625rem] text-body leading-[1.7]"
                    >
                      <FormattedText text={b} />
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto panel">
                  <table className="w-full text-left text-[15px]">
                    <thead className="bg-sunk text-ink text-sm">
                      <tr>
                        {sec.table.headers.map((h, i) => (
                          <th key={i} className="px-4 py-3 border-b border-line font-bold">
                            <FormattedText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top ${
                                cIdx === 0
                                  ? 'font-semibold text-ink min-w-32 sm:whitespace-nowrap'
                                  : 'text-body'
                              }`}
                            >
                              <FormattedText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.callout && (
                <aside
                  className={`p-5 rounded-xl border ${
                    sec.callout.type === 'danger'
                      ? 'bg-bad-bg border-bad-line'
                      : sec.callout.type === 'warning'
                      ? 'bg-warn-bg border-warn-line'
                      : sec.callout.type === 'tip'
                      ? 'bg-ok-bg border-ok-line'
                      : 'bg-surface border-line'
                  }`}
                >
                  <div className="text-base font-bold text-ink">
                    <FormattedText text={sec.callout.title} />
                  </div>
                  <p className="text-base text-body mt-1 leading-relaxed">
                    <FormattedText text={sec.callout.text} />
                  </p>
                </aside>
              )}
            </section>
          ))}
        </div>

        {/* Code Comparison (Matte Graphite Diff Surface) */}
        {lesson.codeComparison && (
          <section className="space-y-4 pt-4 border-t border-line">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Comparação de código: {lesson.codeComparison.title}
              </h2>
              <span className="text-xs tabular-nums text-muted">
                {lesson.codeComparison.language}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="bg-term border border-term-line rounded-xl overflow-hidden">
                <div className="px-4 py-2 border-b border-term-line flex items-center justify-between">
                  <span className="text-xs text-[#E06C56]">
                    Vulnerável: {lesson.codeComparison.vulnerableLabel || 'Padrão inseguro'}
                  </span>
                  <button
                    onClick={() => copyCode('vuln', lesson.codeComparison!.vulnerableCode)}
                    className="text-[#8E939D] hover:text-white cursor-pointer"
                    title="Copiar"
                  >
                    {copiedKey === 'vuln' ? <Check className="w-3.5 h-3.5 text-[#56B881]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <pre className="p-4 text-xs font-code text-[#E6E4DF] overflow-x-auto leading-relaxed border-l-2 border-bad">
                  {lesson.codeComparison.vulnerableCode}
                </pre>
              </div>

              <div className="bg-term border border-term-line rounded-xl overflow-hidden">
                <div className="px-4 py-2 border-b border-term-line flex items-center justify-between">
                  <span className="text-xs text-[#56B881]">
                    Seguro: {lesson.codeComparison.secureLabel || 'Padrão recomendado'}
                  </span>
                  <button
                    onClick={() => copyCode('sec', lesson.codeComparison!.secureCode)}
                    className="text-[#8E939D] hover:text-white cursor-pointer"
                    title="Copiar"
                  >
                    {copiedKey === 'sec' ? <Check className="w-3.5 h-3.5 text-[#56B881]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <pre className="p-4 text-xs font-code text-[#E6E4DF] overflow-x-auto leading-relaxed border-l-2 border-ok">
                  {lesson.codeComparison.secureCode}
                </pre>
              </div>
            </div>

            <p className="text-sm text-body panel p-4 leading-relaxed">
              <strong className="text-ink">Nota técnica:</strong>{' '}
              <FormattedText text={lesson.codeComparison.explanation} />
            </p>
          </section>
        )}

        {lesson.workedExample && <WorkedExampleView example={lesson.workedExample} />}
        {lesson.commonErrors && <CommonErrors items={lesson.commonErrors} />}

        {/* Real-World Incident Dossier */}
        <section className="panel p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="text-sm font-bold text-link">
              Caso real, {lesson.realWorldCase.year}
            </span>
            {lesson.realWorldCase.cveOrRef && (
              <span className="text-xs tabular-nums px-2.5 py-1 rounded-md bg-sunk border border-line text-soft">
                {lesson.realWorldCase.cveOrRef}
              </span>
            )}
          </div>

          <h3 className="font-display text-2xl font-semibold text-ink">
            {lesson.realWorldCase.title}
          </h3>

          <div className="grid grid-cols-1 gap-4 text-base">
            <div className="space-y-1">
              <div className="text-xs tabular-nums text-muted">Alvo e impacto</div>
              <p className="text-body leading-relaxed">
                <strong><FormattedText text={lesson.realWorldCase.target} />.</strong>{' '}
                <FormattedText text={lesson.realWorldCase.impact} />
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-xs tabular-nums text-muted">Como aconteceu</div>
              <p className="text-body leading-relaxed">
                <FormattedText text={lesson.realWorldCase.attackVector} />
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-line text-sm text-ink">
            <span className="text-ok font-bold mr-1.5">
              O que aprender:
            </span>
            <FormattedText text={lesson.realWorldCase.lesson} />
          </div>
        </section>

        {lesson.lab && <LabGuide lab={lesson.lab} />}
        {lesson.terminalLab && (
          <TerminalLabView
            key={lesson.terminalLab.id}
            lab={lesson.terminalLab}
            solved={progress.solvedPlaygrounds.includes(lesson.terminalLab.id)}
            onSolve={onSolveLab}
          />
        )}
        {lesson.browserLab && (
          <BrowserLabView
            key={lesson.browserLab.id}
            lab={lesson.browserLab}
            solved={progress.solvedPlaygrounds.includes(lesson.browserLab.id)}
            onSolve={onSolveLab}
          />
        )}

        {/* Inline Verification Exercise */}
        {lesson.extraChecks ? (
          <LessonQuiz
            key={lesson.id}
            questions={[lesson.quickCheck, ...lesson.extraChecks]}
            solved={isCheckSolved}
            onPass={() => onSolveLessonCheck(lesson.id)}
          />
        ) : (
        <section className="panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs tabular-nums text-muted">
              Verificação de Fixação (+40 pts)
            </span>
            {isCheckSolved && (
              <span className="text-xs tabular-nums text-ok font-medium">Resolvido</span>
            )}
          </div>
          <p className="text-[15px] font-semibold text-ink leading-snug">
            <FormattedText text={lesson.quickCheck.question} />
          </p>
          <div className="space-y-2">
            {optionOrder.map((origIdx, displayIdx) => {
              const opt = lesson.quickCheck.options[origIdx];
              const picked = selectedOption === origIdx;
              const isCorrect = origIdx === lesson.quickCheck.correctIndex;
              let cls = 'bg-sunk border-line text-body hover:border-line-strong';
              if (checkSubmitted) {
                if (isCorrect) cls = 'bg-ok-bg border-ok text-ink';
                else if (picked) cls = 'bg-bad-bg border-bad text-ink';
              } else if (picked) {
                cls = 'bg-strong border-strong text-on-strong';
              }
              return (
                <button
                  key={origIdx}
                  onClick={() => !checkSubmitted && setSelectedOption(origIdx)}
                  className={`rounded-lg w-full text-left p-3.5 border text-sm transition-colors cursor-pointer ${cls}`}
                >
                  <span className="tabular-nums text-xs mr-2.5 opacity-75">
                    {String.fromCharCode(65 + displayIdx)}.
                  </span>
                  <FormattedText text={opt} />
                </button>
              );
            })}
          </div>
          {!checkSubmitted ? (
            <button
              onClick={handleSubmitCheck}
              disabled={selectedOption === null}
              className="px-4 py-2 bg-strong hover:bg-strong-hover disabled:opacity-35 text-on-strong text-xs tabular-nums cursor-pointer"
            >
              Verificar resposta
            </button>
          ) : (
            <div className="space-y-3">
              <div
                className={`rounded-lg p-4 border text-sm ${
                  selectedOption === lesson.quickCheck.correctIndex
                    ? 'bg-ok-bg border-ok-line text-ink'
                    : 'bg-bad-bg border-bad-line text-ink'
                }`}
              >
                <strong>
                  {selectedOption === lesson.quickCheck.correctIndex ? 'Correto. ' : 'Incorreto. '}
                </strong>
                <FormattedText text={lesson.quickCheck.explanation} />
              </div>
              {selectedOption !== lesson.quickCheck.correctIndex && (
                <button
                  onClick={handleRetryCheck}
                  className="px-4 py-2 bg-surface border border-line-strong hover:bg-track text-ink text-xs tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Tentar novamente
                </button>
              )}
            </div>
          )}
        </section>
        )}

        {/* Lesson Sources & References */}
        {lesson.sources.length > 0 && (
          <section className="panel p-6 space-y-3">
            <div className="text-xs tabular-nums text-muted">
              Fontes
              {lesson.reviewedAt && `, revisadas em ${lesson.reviewedAt.split('-').reverse().join('/')}`}
            </div>
            <ul className="divide-y divide-line">
              {lesson.sources.map((src) => (
                <li key={src.url} className="py-2.5 first:pt-1 last:pb-0">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 text-sm text-ink hover:text-link transition-colors"
                  >
                    <span className="space-y-0.5 min-w-0">
                      <span className="font-medium block">{src.title}</span>
                      <span className="tabular-nums text-xs text-muted break-all block">
                        {src.url}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-link shrink-0 mt-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="pt-8 border-t border-line space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            {nextLesson ? (
              <button
                onClick={() => {
                  if (!isCompleted) onCompleteLesson(lesson.id);
                  openLesson(nextLesson.id);
                }}
                className="px-6 py-3 bg-beacon hover:bg-beacon-hover text-on-beacon text-base font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                {isCompleted ? 'Próxima aula' : 'Concluir e ir para a próxima'} <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => {
                  if (!isCompleted) onCompleteLesson(lesson.id);
                  onNavigate('exam');
                }}
                className="px-6 py-3 bg-beacon hover:bg-beacon-hover text-on-beacon text-base font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                {isCompleted ? 'Ir para o exame' : 'Concluir e ir para o exame'} <ArrowRight className="w-5 h-5" />
              </button>
            )}
            {!isCompleted && (
              <button
                onClick={() => onCompleteLesson(lesson.id)}
                className="px-5 py-3 bg-surface border border-line-strong hover:bg-track text-ink text-base font-medium cursor-pointer"
              >
                Só concluir
              </button>
            )}
          </div>
          {nextLesson && <p className="text-[15px] text-soft">A seguir: {nextLesson.title}</p>}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            {prevLesson && (
              <button onClick={() => openLesson(prevLesson.id)} className="text-link hover:underline inline-flex items-center gap-1.5 cursor-pointer">
                <ArrowLeft className="w-4 h-4" /> Aula anterior
              </button>
            )}
            <button onClick={() => onNavigate('flashcards', lesson.moduleId)} className="text-link hover:underline cursor-pointer">
              Flashcards deste módulo
            </button>
          </div>
        </footer>
      </article>
      </div>
    );
  }

  return (
    <CourseCatalog
      progress={progress}
      stageId={initialLessonId?.startsWith('etapa:') ? initialLessonId.slice(6) : undefined}
      onOpenLesson={openLesson}
    />
  );
};

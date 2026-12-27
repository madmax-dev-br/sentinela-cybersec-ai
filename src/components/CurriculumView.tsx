import React, { useState, useEffect } from 'react';
import {
  Check,
  ArrowLeft,
  ArrowRight,
  Copy,
  Search,
  Terminal,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import {
  courseModules,
  allLessons,
  getModuleDurationMin,
  totalCourseDurationMin,
  formatDuration,
} from '../data/curriculum';
import { NavSection, UserProgress } from '../types/course';
import { FormattedText } from './FormattedText';
import { TerminalLabView } from './TerminalLabView';
import { BrowserLabView, CommonErrors, LabGuide, LessonQuiz, SequenceDiagramView, WorkedExampleView } from './LessonBlocks';
import { shuffleIndices } from '../utils/quiz';

interface CurriculumViewProps {
  initialLessonId?: string;
  progress: UserProgress;
  onCompleteLesson: (lessonId: string) => void;
  onSolveLessonCheck: (lessonId: string) => void;
  onSolveLab: (id: string, xp: number) => void;
  onNavigate: (section: NavSection, payload?: string) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  initialLessonId,
  progress,
  onCompleteLesson,
  onSolveLessonCheck,
  onSolveLab,
  onNavigate,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(initialLessonId || null);
  const [filter, setFilter] = useState<'all' | 'ai' | 'core'>('all');
  const [search, setSearch] = useState('');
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
    if (initialLessonId) {
      openLesson(initialLessonId);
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
      <article className="max-w-[820px] mx-auto space-y-8 pb-12">
        {/* Breadcrumb & Practice Jumps */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD7] pb-4">
          <button
            onClick={() => openLesson(null)}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#52565E] hover:text-[#141517] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> VOLTAR AO CURRÍCULO
          </button>
          <div className="flex items-center gap-2">
            {lesson.relatedVmId && (
              <button
                onClick={() => onNavigate('vm-lab', lesson.relatedVmId)}
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech px-3 py-1.5 bg-[#141517] text-[#F7F6F2] hover:bg-[#2A2C30] cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" /> PRATICAR NA {lesson.relatedVmId.toUpperCase()}
              </button>
            )}
            {lesson.relatedPlaygroundId && (
              <button
                onClick={() => onNavigate('ai-playground', lesson.relatedPlaygroundId)}
                className="inline-flex items-center gap-1 text-xs font-mono-tech px-3 py-1.5 bg-white border border-[#D4D0C5] text-[#141517] hover:bg-[#EFECE6] cursor-pointer"
              >
                LAB DE IA <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-tech uppercase tracking-wider text-[#5C616B]">
            <span className="text-[#C83E2B] font-medium">MÓDULO {lesson.moduleNumber}</span>
            <span>•</span>
            <span>{lesson.difficulty}</span>
            <span>•</span>
            <span>{lesson.durationMin} MIN DE LEITURA</span>
            {isCompleted && (
              <span className="text-[#1D6F42] font-medium ml-auto inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> CONCLUÍDA
              </span>
            )}
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#141517] font-medium">
            {lesson.title}
          </h1>
          <p className="text-base sm:text-lg text-[#52565E] leading-relaxed">
            <FormattedText text={lesson.summary} />
          </p>

          <div className="bg-white border border-[#E2DFD7] p-5 space-y-2.5">
            <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#5C616B]">
              Objetivos desta lição
            </div>
            <ul className="space-y-1.5">
              {lesson.objectives.map((obj, i) => (
                <li key={i} className="text-sm text-[#2C2F36] flex items-start gap-2.5">
                  <span className="font-mono-tech text-xs text-[#C83E2B] mt-0.5">
                    0{i + 1}.
                  </span>
                  <span>
                    <FormattedText text={obj} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Body Sections */}
        <div className="space-y-8">
          {lesson.sections.map((sec, sIdx) => (
            <section key={sIdx} className="space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#141517] pt-2 border-t border-[#E2DFD7]">
                {sec.heading}
              </h2>
              {sec.body.map((p, pIdx) => (
                <p key={pIdx} className="text-[15px] text-[#2C2F36] leading-[1.75]">
                  <FormattedText text={p} />
                </p>
              ))}

              {sec.diagram && <SequenceDiagramView diagram={sec.diagram} />}

              {sec.bullets && (
                <ul className="space-y-2.5 pl-0">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="p-3.5 bg-white border border-[#E2DFD7] text-sm text-[#2C2F36] leading-relaxed"
                    >
                      <FormattedText text={b} />
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto bg-white border border-[#E2DFD7]">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#EFECE6] text-[#141517] font-mono-tech text-[11px] uppercase tracking-wider">
                      <tr>
                        {sec.table.headers.map((h, i) => (
                          <th key={i} className="px-4 py-3 border-b border-[#E2DFD7] font-medium">
                            <FormattedText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE6]">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top ${
                                cIdx === 0
                                  ? 'font-semibold text-[#141517] min-w-32 sm:whitespace-nowrap'
                                  : 'text-[#3F434B]'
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
                  className={`p-4 border-l-2 bg-white border border-[#E2DFD7] ${
                    sec.callout.type === 'danger'
                      ? 'border-l-[#C83E2B]'
                      : sec.callout.type === 'warning'
                      ? 'border-l-[#B45309]'
                      : sec.callout.type === 'tip'
                      ? 'border-l-[#1D6F42]'
                      : 'border-l-[#141517]'
                  }`}
                >
                  <div className="text-xs font-mono-tech uppercase tracking-wider font-semibold text-[#141517]">
                    <FormattedText text={sec.callout.title} />
                  </div>
                  <p className="text-sm text-[#3F434B] mt-1 leading-relaxed">
                    <FormattedText text={sec.callout.text} />
                  </p>
                </aside>
              )}
            </section>
          ))}
        </div>

        {/* Code Comparison (Matte Graphite Diff Surface) */}
        {lesson.codeComparison && (
          <section className="space-y-4 pt-4 border-t border-[#E2DFD7]">
            <div className="flex items-baseline justify-between">
              <h2 className="font-editorial text-2xl font-medium text-[#141517]">
                Comparação de Código — {lesson.codeComparison.title}
              </h2>
              <span className="text-[11px] font-mono-tech uppercase text-[#5C616B]">
                {lesson.codeComparison.language}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="bg-[#151618] border border-[#2B2D33]">
                <div className="px-4 py-2 border-b border-[#25272C] flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech text-[#E06C56] uppercase tracking-wider">
                    VULNERÁVEL — {lesson.codeComparison.vulnerableLabel || 'Padrão inseguro'}
                  </span>
                  <button
                    onClick={() => copyCode('vuln', lesson.codeComparison!.vulnerableCode)}
                    className="text-[#8E939D] hover:text-white cursor-pointer"
                    title="Copiar"
                  >
                    {copiedKey === 'vuln' ? <Check className="w-3.5 h-3.5 text-[#56B881]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono-tech text-[#E6E4DF] overflow-x-auto leading-relaxed border-l-2 border-[#C83E2B]">
                  {lesson.codeComparison.vulnerableCode}
                </pre>
              </div>

              <div className="bg-[#151618] border border-[#2B2D33]">
                <div className="px-4 py-2 border-b border-[#25272C] flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech text-[#56B881] uppercase tracking-wider">
                    SEGURO — {lesson.codeComparison.secureLabel || 'Padrão recomendado'}
                  </span>
                  <button
                    onClick={() => copyCode('sec', lesson.codeComparison!.secureCode)}
                    className="text-[#8E939D] hover:text-white cursor-pointer"
                    title="Copiar"
                  >
                    {copiedKey === 'sec' ? <Check className="w-3.5 h-3.5 text-[#56B881]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono-tech text-[#E6E4DF] overflow-x-auto leading-relaxed border-l-2 border-[#1D6F42]">
                  {lesson.codeComparison.secureCode}
                </pre>
              </div>
            </div>

            <p className="text-sm text-[#3F434B] bg-white border border-[#E2DFD7] p-4 leading-relaxed">
              <strong className="text-[#141517]">Nota técnica:</strong>{' '}
              <FormattedText text={lesson.codeComparison.explanation} />
            </p>
          </section>
        )}

        {lesson.workedExample && <WorkedExampleView example={lesson.workedExample} />}
        {lesson.commonErrors && <CommonErrors items={lesson.commonErrors} />}

        {/* Real-World Incident Dossier */}
        <section className="bg-white border border-[#D4D0C5] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE6] pb-3">
            <span className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#C83E2B] font-semibold">
              DOSSIÊ DE INCIDENTE REAL // {lesson.realWorldCase.year}
            </span>
            {lesson.realWorldCase.cveOrRef && (
              <span className="text-[11px] font-mono-tech px-2 py-0.5 bg-[#F7F6F2] border border-[#E2DFD7] text-[#141517]">
                {lesson.realWorldCase.cveOrRef}
              </span>
            )}
          </div>

          <h3 className="font-editorial text-2xl font-medium text-[#141517]">
            {lesson.realWorldCase.title}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <div className="text-[11px] font-mono-tech uppercase text-[#5C616B]">Alvo & Impacto</div>
              <p className="text-[#2C2F36] leading-relaxed">
                <strong><FormattedText text={lesson.realWorldCase.target} />.</strong>{' '}
                <FormattedText text={lesson.realWorldCase.impact} />
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-mono-tech uppercase text-[#5C616B]">Vetor Técnico</div>
              <p className="text-[#2C2F36] leading-relaxed">
                <FormattedText text={lesson.realWorldCase.attackVector} />
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#EFECE6] text-sm text-[#141517]">
            <span className="font-mono-tech text-[11px] uppercase text-[#1D6F42] font-semibold mr-2">
              LIÇÃO DEFENSIVA:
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
        <section className="bg-white border border-[#E2DFD7] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#5C616B]">
              Verificação de Fixação (+40 pts)
            </span>
            {isCheckSolved && (
              <span className="text-xs font-mono-tech text-[#1D6F42] font-medium">RESOLVIDO</span>
            )}
          </div>
          <p className="text-[15px] font-semibold text-[#141517] leading-snug">
            <FormattedText text={lesson.quickCheck.question} />
          </p>
          <div className="space-y-2">
            {optionOrder.map((origIdx, displayIdx) => {
              const opt = lesson.quickCheck.options[origIdx];
              const picked = selectedOption === origIdx;
              const isCorrect = origIdx === lesson.quickCheck.correctIndex;
              let cls = 'bg-[#FAF9F6] border-[#E2DFD7] text-[#2C2F36] hover:border-[#ABA69B]';
              if (checkSubmitted) {
                if (isCorrect) cls = 'bg-[#EFF8F2] border-[#1D6F42] text-[#141517]';
                else if (picked) cls = 'bg-[#FDF2F0] border-[#C83E2B] text-[#141517]';
              } else if (picked) {
                cls = 'bg-[#141517] border-[#141517] text-[#F7F6F2]';
              }
              return (
                <button
                  key={origIdx}
                  onClick={() => !checkSubmitted && setSelectedOption(origIdx)}
                  className={`w-full text-left p-3.5 border text-sm transition-colors cursor-pointer ${cls}`}
                >
                  <span className="font-mono-tech text-xs mr-2.5 opacity-75">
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
              className="px-4 py-2 bg-[#141517] hover:bg-[#2A2C30] disabled:opacity-35 text-[#F7F6F2] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
            >
              Verificar resposta
            </button>
          ) : (
            <div className="space-y-3">
              <div
                className={`p-4 border text-sm ${
                  selectedOption === lesson.quickCheck.correctIndex
                    ? 'bg-[#EFF8F2] border-[#B6DEC3] text-[#141517]'
                    : 'bg-[#FDF2F0] border-[#F3D5CF] text-[#141517]'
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
                  className="px-4 py-2 bg-white border border-[#D4D0C5] hover:bg-[#EFECE6] text-[#141517] text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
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
          <section className="bg-white border border-[#E2DFD7] p-6 space-y-3">
            <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#5C616B]">
              Fontes e Referências
              {lesson.reviewedAt && ` • Revisado em ${lesson.reviewedAt.split('-').reverse().join('/')}`}
            </div>
            <ul className="divide-y divide-[#EFECE6]">
              {lesson.sources.map((src) => (
                <li key={src.url} className="py-2.5 first:pt-1 last:pb-0">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 text-sm text-[#141517] hover:text-[#C83E2B] transition-colors"
                  >
                    <span className="space-y-0.5 min-w-0">
                      <span className="font-medium block">{src.title}</span>
                      <span className="font-mono-tech text-[11px] text-[#5C616B] break-all block">
                        {src.url}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#5C616B] group-hover:text-[#C83E2B] shrink-0 mt-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Bottom Navigation */}
        <footer className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2DFD7]">
          <button
            onClick={() => prevLesson && openLesson(prevLesson.id)}
            disabled={!prevLesson}
            className="px-4 py-2.5 bg-white border border-[#D4D0C5] text-[#141517] disabled:opacity-35 text-xs font-mono-tech inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ANTERIOR
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onNavigate('flashcards', lesson.moduleId)}
              className="px-4 py-2.5 bg-white border border-[#D4D0C5] hover:bg-[#EFECE6] text-[#141517] text-xs font-mono-tech cursor-pointer"
            >
              FLASHCARDS DO MÓDULO
            </button>
            <button
              onClick={() => onCompleteLesson(lesson.id)}
              className={`px-4 py-2.5 text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer border ${
                isCompleted
                  ? 'bg-[#EFF8F2] border-[#1D6F42] text-[#1D6F42]'
                  : 'bg-[#141517] border-[#141517] text-[#F7F6F2] hover:bg-[#2A2C30]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              {isCompleted ? 'CONCLUÍDA' : 'CONCLUIR AULA (+80)'}
            </button>
            {nextLesson && (
              <button
                onClick={() => {
                  if (!isCompleted) onCompleteLesson(lesson.id);
                  openLesson(nextLesson.id);
                }}
                className="px-4 py-2.5 bg-[#C83E2B] hover:bg-[#B03423] text-white text-xs font-mono-tech inline-flex items-center gap-1.5 cursor-pointer"
              >
                PRÓXIMA <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </footer>
      </article>
    );
  }

  // ---- CURRICULUM CATALOG MODE ----
  const filteredModules = courseModules.filter((m) => {
    if (filter === 'ai' && !m.aiFocus) return false;
    if (filter === 'core' && m.aiFocus) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q)) ||
        m.lessons.some((l) => l.title.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2DFD7]">
        <div>
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#C83E2B] font-medium">
            Programa Completo • {courseModules.length} Módulos • {allLessons.length} Aulas • {formatDuration(totalCourseDurationMin)} ({totalCourseDurationMin} min)
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#141517] mt-1">
            Currículo de Cibersegurança & IA
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#5C616B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar tema (MCP, PQC, SSRF...)"
              className="bg-white border border-[#D4D0C5] pl-8 pr-3 py-2 text-xs text-[#141517] placeholder:text-[#5C616B] focus:outline-none focus:border-[#141517] w-56"
            />
          </div>
          {(['all', 'ai', 'core'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 text-xs font-mono-tech border cursor-pointer ${
                filter === f
                  ? 'bg-[#141517] border-[#141517] text-[#F7F6F2]'
                  : 'bg-white border-[#D4D0C5] text-[#52565E] hover:text-[#141517]'
              }`}
            >
              {f === 'all'
                ? `TODOS (${courseModules.length})`
                : f === 'ai'
                ? `SEGURANÇA IA (${courseModules.filter((m) => m.aiFocus).length})`
                : `BASE, CLOUD & IDENTIDADE (${courseModules.filter((m) => !m.aiFocus).length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {filteredModules.map((mod) => {
          const doneCount = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
          return (
            <div key={mod.id} className="bg-white border border-[#E2DFD7]">
              <div className="p-6 border-b border-[#EFECE6] flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono-tech text-[#5C616B]">
                    <span className="text-[#141517] font-semibold">MÓDULO {mod.number}</span>
                    {mod.aiFocus && (
                      <span className="px-1.5 py-0.5 bg-[#FDF2F0] text-[#C83E2B] border border-[#F3D5CF]">
                        FOCO EM IA
                      </span>
                    )}
                    <span>•</span>
                    <span>{formatDuration(getModuleDurationMin(mod))}</span>
                  </div>
                  <h2 className="font-editorial text-2xl font-medium text-[#141517]">{mod.title}</h2>
                  <p className="text-sm text-[#52565E] max-w-3xl">{mod.subtitle}</p>
                </div>

                <div className="text-right shrink-0 font-mono-tech text-xs text-[#5C616B]">
                  <span className="text-[#141517] font-semibold">{doneCount}</span> / {mod.lessons.length} AULAS
                </div>
              </div>

              <div className="divide-y divide-[#EFECE6]">
                {mod.lessons.map((lesson, lIdx) => {
                  const done = progress.completedLessons.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => openLesson(lesson.id)}
                      className="w-full text-left px-6 py-4 hover:bg-[#FAF9F6] transition-colors flex items-start justify-between gap-4 group cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="font-mono-tech text-xs text-[#5C616B] pt-0.5">
                          {mod.number}.{lIdx + 1}
                        </span>
                        <div>
                          <div className="text-[15px] font-semibold text-[#141517] group-hover:text-[#C83E2B] transition-colors">
                            {lesson.title}
                          </div>
                          <p className="text-xs text-[#52565E] mt-1 max-w-2xl">{lesson.summary}</p>
                          <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] font-mono-tech text-[#5C616B]">
                            <span>{lesson.durationMin} min</span>
                            <span>•</span>
                            <span>Caso real: {lesson.realWorldCase.title}</span>
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 pt-0.5">
                        {done ? (
                          <span className="text-[11px] font-mono-tech text-[#1D6F42] font-medium inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> FEITA
                          </span>
                        ) : (
                          <ArrowRight className="w-4 h-4 text-[#5C616B] group-hover:text-[#141517]" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

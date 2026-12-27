import React, { useState, useEffect } from 'react';
import { Clock, Play, RotateCcw, Printer, Check, X } from 'lucide-react';
import { examQuestions } from '../data/examAndChecklistData';
import { totalCourseDurationMin, formatDuration } from '../data/curriculum';
import { shuffleIndices } from '../utils/quiz';
import {
  ExamReview,
  buildExamReview,
  clearRunningExam,
  loadExamReview,
  loadRunningExam,
  saveExamReview,
  saveRunningExam,
} from '../utils/examStorage';
import { FormattedText } from './FormattedText';

const EXAM_MINUTES = 80;

interface ExamAndCertViewProps {
  bestScore: number | null;
  studentName: string;
  onUpdateStudentName: (name: string) => void;
  onFinishExam: (scorePct: number) => void;
}

export const ExamAndCertView: React.FC<ExamAndCertViewProps> = ({
  bestScore,
  studentName,
  onUpdateStudentName,
  onFinishExam,
}) => {
  const [phase, setPhase] = useState<'intro' | 'running' | 'results' | 'certificate'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [optionOrders, setOptionOrders] = useState<Record<string, number[]>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60);
  const [review, setReview] = useState<ExamReview | null>(() => loadExamReview());

  const finalizeExam = () => {
    const finished = buildExamReview(answers, examQuestions);
    saveExamReview(finished);
    clearRunningExam();
    setReview(finished);
    onFinishExam(Math.round((finished.correctIds.length / examQuestions.length) * 100));
    setPhase('results');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [phase]);

  // Guarda a prova a cada resposta e a cada segundo. Com o tempo esgotado, corrige.
  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finalizeExam();
      return;
    }
    saveRunningExam({ answers, optionOrders, currentIdx, secondsLeft }, examQuestions);
  }, [phase, answers, optionOrders, currentIdx, secondsLeft]);

  const startExam = () => {
    const freshOrders: Record<string, number[]> = {};
    for (const q of examQuestions) {
      freshOrders[q.id] = shuffleIndices(q.options.length);
    }
    setOptionOrders(freshOrders);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(EXAM_MINUTES * 60);
    setPhase('running');
  };

  const resumeExam = () => {
    const saved = loadRunningExam(examQuestions, EXAM_MINUTES * 60);
    if (!saved) return startExam();
    setOptionOrders(saved.optionOrders);
    setAnswers(saved.answers);
    setCurrentIdx(saved.currentIdx);
    setSecondsLeft(saved.secondsLeft);
    setPhase('running');
  };

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const correctCount = review?.correctIds.length ?? 0;
  const reviewTotal = review ? Object.keys(review.answers).length : examQuestions.length;
  const scorePct = Math.round((correctCount / reviewTotal) * 100);

  if (phase === 'certificate') {
    const todayStr = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    return (
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            onClick={() => setPhase('intro')}
            className="px-4 py-2 bg-white border border-[#D4D0C5] text-xs font-mono-tech text-[#141517] cursor-pointer"
          >
            ← VOLTAR AO EXAME
          </button>
          <div className="flex items-center gap-2">
            <input
              value={studentName}
              onChange={(e) => onUpdateStudentName(e.target.value)}
              placeholder="Seu Nome Completo"
              className="bg-white border border-[#D4D0C5] px-3 py-2 text-sm text-[#141517]"
            />
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-[#141517] text-[#F7F6F2] text-xs font-mono-tech inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> IMPRIMIR / PDF
            </button>
          </div>
        </div>

        {/* Classic Museum-Grade Typographic Certificate */}
        <div className="bg-white border-2 border-[#141517] p-3">
          <div className="border border-[#C9C5BA] p-10 sm:p-16 text-center space-y-7">
            <div className="text-[11px] font-mono-tech uppercase tracking-[0.28em] text-[#C83E2B]">
              SENTINELA • FORMAÇÃO EM SEGURANÇA DIGITAL & IA
            </div>
            <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#141517] tracking-tight">
              Certificado de Conclusão
            </h1>
            <p className="text-sm text-[#52565E]">Certificamos que</p>
            <div className="font-editorial italic text-3xl sm:text-4xl text-[#141517] py-3 border-y border-[#E2DFD7] max-w-xl mx-auto">
              {studentName || 'Especialista em Cibersegurança'}
            </div>
            <p className="text-sm text-[#3F434B] max-w-2xl mx-auto leading-relaxed">
              completou com aprovação o programa integral de <strong>Cibersegurança Moderna & Segurança de IA</strong>{' '}
              (carga horária de <strong>{formatDuration(totalCourseDurationMin)}</strong> / {totalCourseDurationMin} minutos),
              abrangendo Zero Trust, Criptografia Pós-Quântica (NIST PQC), AppSec/APIs, Cloud/Kubernetes, OWASP LLM Top 10 (2026),
              Prompt Injection, Segurança de RAG, Agentes Autônomos & Protocolo MCP, MLOps Supply Chain, Resposta a Incidentes SOC, Identidade e Active Directory, Linux e Windows, Ética, Autorização e Lei.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto pt-4 border-t border-[#E2DFD7] text-xs font-mono-tech">
              <div>
                <div className="text-[#5C616B] text-[10px]">APROVEITAMENTO</div>
                <div className="text-base font-semibold text-[#1D6F42] mt-1">{bestScore ?? 0}%</div>
              </div>
              <div>
                <div className="text-[#5C616B] text-[10px]">CARGA HORÁRIA</div>
                <div className="text-xs font-semibold text-[#141517] mt-1.5">
                  {formatDuration(totalCourseDurationMin)} ({totalCourseDurationMin} min)
                </div>
              </div>
              <div>
                <div className="text-[#5C616B] text-[10px]">DATA DE EMISSÃO</div>
                <div className="text-xs font-semibold text-[#141517] mt-1.5">{todayStr}</div>
              </div>
              <div>
                <div className="text-[#5C616B] text-[10px]">REGISTRO</div>
                <div className="text-xs font-semibold text-[#141517] mt-1.5">SNT-AI-2026</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'intro') {
    const saved = loadRunningExam(examQuestions, EXAM_MINUTES * 60);
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white border border-[#E2DFD7] p-8 sm:p-10 space-y-6">
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#C83E2B] font-medium">
            Avaliação Técnica Final
          </div>
          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#141517]">
              Exame de Certificação em Cibersegurança & IA
            </h1>
            <p className="text-sm text-[#52565E] mt-2 leading-relaxed">
              {examQuestions.length} questões sobre todos os módulos do curso, com cenários e decisões do dia a dia: redes, sistemas,
              criptografia, risco, defesa, resposta a incidentes, pentest, nuvem, sistemas industriais, segurança de IA, ética, lei e governança. Nota mínima de aprovação: <strong className="text-[#141517]">75%</strong>.
            </p>
          </div>

          <div className="grid grid-cols-3 border border-[#E2DFD7] divide-x divide-[#E2DFD7] bg-[#FAF9F6] text-center">
            <div className="p-4">
              <div className="text-xl font-mono-tech font-semibold text-[#141517]">{examQuestions.length}</div>
              <div className="text-[11px] font-mono-tech text-[#5C616B] mt-0.5">QUESTÕES</div>
            </div>
            <div className="p-4">
              <div className="text-xl font-mono-tech font-semibold text-[#141517]">{EXAM_MINUTES} min</div>
              <div className="text-[11px] font-mono-tech text-[#5C616B] mt-0.5">TEMPO</div>
            </div>
            <div className="p-4">
              <div className="text-xl font-mono-tech font-semibold text-[#1D6F42]">
                {bestScore !== null ? `${bestScore}%` : '—'}
              </div>
              <div className="text-[11px] font-mono-tech text-[#5C616B] mt-0.5">MELHOR NOTA</div>
            </div>
          </div>

          {saved ? (
            <div className="p-4 bg-[#FAF9F6] border-l-2 border-[#C83E2B] text-sm text-[#2C2F36] leading-relaxed">
              <strong className="block text-[#141517]">Você tem uma prova em andamento</strong>
              {Object.keys(saved.answers).length} de {examQuestions.length} respondidas, com {formatClock(saved.secondsLeft)} no
              relógio. O tempo está parado até você continuar.
            </div>
          ) : (
            <p className="text-xs text-[#52565E] leading-relaxed">
              A prova fica salva neste navegador. Se você sair ou recarregar a página, o relógio para e você continua depois.
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={saved ? resumeExam : startExam}
              className="px-6 py-2.5 bg-[#141517] hover:bg-[#2A2C30] text-[#F7F6F2] text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> {saved ? 'Continuar Prova' : 'Iniciar Exame'}
            </button>
            {saved && (
              <button
                onClick={startExam}
                className="px-5 py-2.5 bg-white border border-[#D4D0C5] text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Descartar e Recomeçar
              </button>
            )}
            {review && !saved && (
              <button
                onClick={() => setPhase('results')}
                className="px-5 py-2.5 bg-white border border-[#D4D0C5] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
              >
                Ver Último Gabarito ({scorePct}%)
              </button>
            )}
            {bestScore !== null && bestScore >= 75 && (
              <button
                onClick={() => setPhase('certificate')}
                className="px-5 py-2.5 bg-[#EFF8F2] border border-[#1D6F42] text-[#1D6F42] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
              >
                Visualizar Certificado
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const q = examQuestions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const order = optionOrders[q.id] ?? q.options.map((_, i) => i);
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="bg-white border border-[#E2DFD7] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono-tech text-[#52565E]">
            QUESTÃO <strong className="text-[#141517]">{currentIdx + 1}</strong> / {examQuestions.length} • RESPONDIDAS: {answeredCount}
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#C83E2B]">
              <Clock className="w-3.5 h-3.5" /> {formatClock(secondsLeft)}
            </span>
            <button
              onClick={finalizeExam}
              className="px-3.5 py-1.5 bg-[#141517] text-[#F7F6F2] text-xs font-mono-tech cursor-pointer"
            >
              ENTREGAR
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {examQuestions.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentIdx(idx)}
              className={`w-8 h-8 font-mono-tech text-xs border cursor-pointer ${
                idx === currentIdx
                  ? 'bg-[#141517] text-[#F7F6F2] border-[#141517]'
                  : answers[item.id] !== undefined
                  ? 'bg-[#EFECE6] text-[#141517] border-[#C9C5BA]'
                  : 'bg-white text-[#5C616B] border-[#E2DFD7]'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E2DFD7] p-6 sm:p-8 space-y-5">
          <div className="text-[11px] font-mono-tech uppercase text-[#5C616B]">
            {q.domain} • {q.difficulty}
          </div>

          {q.scenario && (
            <div className="p-4 bg-[#FAF9F6] border-l-2 border-[#C83E2B] text-sm text-[#2C2F36] leading-relaxed">
              <strong className="font-mono-tech text-[11px] uppercase text-[#C83E2B] block mb-1">Cenário</strong>
              <FormattedText text={q.scenario} />
            </div>
          )}

          <h2 className="font-editorial text-2xl font-medium text-[#141517] leading-snug">
            <FormattedText text={q.question} />
          </h2>

          <div className="space-y-2">
            {order.map((origIdx, displayIdx) => {
              const opt = q.options[origIdx];
              const selected = answers[q.id] === origIdx;
              return (
                <button
                  key={origIdx}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: origIdx }))}
                  className={`w-full text-left p-4 border text-sm transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#141517] border-[#141517] text-[#F7F6F2]'
                      : 'bg-[#FAF9F6] border-[#E2DFD7] text-[#2C2F36] hover:border-[#ABA69B]'
                  }`}
                >
                  <span className="font-mono-tech text-xs mr-2.5 opacity-75">
                    {String.fromCharCode(65 + displayIdx)}.
                  </span>
                  <FormattedText text={opt} />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#EFECE6]">
            <button
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2 bg-white border border-[#D4D0C5] disabled:opacity-35 text-xs font-mono-tech cursor-pointer"
            >
              ← ANTERIOR
            </button>
            {currentIdx < examQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="px-5 py-2 bg-[#141517] text-[#F7F6F2] text-xs font-mono-tech cursor-pointer"
              >
                PRÓXIMA →
              </button>
            ) : (
              <button
                onClick={finalizeExam}
                className="px-5 py-2 bg-[#C83E2B] text-white text-xs font-mono-tech cursor-pointer"
              >
                FINALIZAR E CORRIGIR
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const passed = scorePct >= 75;
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button
        onClick={() => setPhase('intro')}
        className="px-4 py-2 bg-white border border-[#D4D0C5] text-xs font-mono-tech text-[#141517] cursor-pointer"
      >
        ← VOLTAR AO EXAME
      </button>
      <div
        className={`p-7 border border-l-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white ${
          passed ? 'border-[#E2DFD7] border-l-[#1D6F42]' : 'border-[#E2DFD7] border-l-[#C83E2B]'
        }`}
      >
        <div>
          <div className="text-[11px] font-mono-tech uppercase text-[#5C616B]">Resultado Final{review && ` • ${new Date(review.finishedAt).toLocaleDateString('pt-BR')}`}
          </div>
          <h2 className="font-editorial text-3xl font-medium text-[#141517] mt-1">
            {scorePct}% ({correctCount} de {reviewTotal} acertos)
          </h2>
          <p className="text-sm text-[#52565E] mt-1">
            {passed
              ? 'Aprovado. Seu certificado de conclusão está liberado.'
              : 'Nota abaixo de 75%. Revise o gabarito comentado abaixo e tente novamente.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {passed && (
            <button
              onClick={() => setPhase('certificate')}
              className="px-5 py-2.5 bg-[#1D6F42] text-white text-xs font-mono-tech uppercase cursor-pointer"
            >
              Emitir Certificado
            </button>
          )}
          <button
            onClick={startExam}
            className="px-4 py-2.5 bg-white border border-[#D4D0C5] text-xs font-mono-tech inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> REFAZER
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-editorial text-2xl font-medium text-[#141517]">Gabarito Comentado</h3>
        {examQuestions.filter((q) => review?.answers[q.id] !== undefined).map((q, idx) => {
          const userAns = review?.answers[q.id];
          const ok = review?.correctIds.includes(q.id);
          return (
            <div key={q.id} className="p-5 bg-white border border-[#E2DFD7] space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm font-semibold text-[#141517]">
                  {idx + 1}. <FormattedText text={q.question} />
                </div>
                {ok ? (
                  <Check className="w-4 h-4 text-[#1D6F42] shrink-0" />
                ) : (
                  <X className="w-4 h-4 text-[#C83E2B] shrink-0" />
                )}
              </div>
              <div className="text-xs text-[#52565E]">
                Sua resposta:{' '}
                <strong className={ok ? 'text-[#1D6F42]' : 'text-[#C83E2B]'}>
                  <FormattedText text={userAns ?? '(em branco)'} />
                </strong>
              </div>
              {!ok && (
                <div className="text-xs text-[#1D6F42]">
                  Correta: <strong><FormattedText text={q.options[q.correctIndex]} /></strong>
                </div>
              )}
              <p className="text-xs text-[#3F434B] bg-[#FAF9F6] p-3 border border-[#EFECE6] leading-relaxed">
                <FormattedText text={q.explanation} />
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

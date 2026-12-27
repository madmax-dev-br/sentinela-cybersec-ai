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
            className="px-4 py-2 bg-surface border border-line-strong text-xs tabular-nums text-ink cursor-pointer"
          >
            Voltar ao exame
          </button>
          <div className="flex items-center gap-2">
            <input
              value={studentName}
              onChange={(e) => onUpdateStudentName(e.target.value)}
              placeholder="Seu Nome Completo"
              className="bg-surface border border-line-strong px-3 py-2 text-sm text-ink rounded-lg"
            />
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-strong text-on-strong text-xs tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Imprimir ou salvar PDF
            </button>
          </div>
        </div>

        {/* Classic Museum-Grade Typographic Certificate */}
        <div className="bg-surface border-2 border-strong p-3">
          <div className="border border-line-strong p-10 sm:p-16 text-center space-y-7 rounded-lg">
            <div className="text-xs tabular-nums text-link font-bold">
              Sentinela, formação em segurança digital e IA
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-ink tracking-tight">
              Certificado de Conclusão
            </h1>
            <p className="text-sm text-soft">Certificamos que</p>
            <div className="font-display italic text-3xl sm:text-4xl text-ink py-3 border-y border-line max-w-xl mx-auto">
              {studentName || 'Especialista em Cibersegurança'}
            </div>
            <p className="text-sm text-body max-w-2xl mx-auto leading-relaxed">
              completou com aprovação o programa integral de <strong>Cibersegurança Moderna & Segurança de IA</strong>{' '}
              (carga horária de <strong>{formatDuration(totalCourseDurationMin)}</strong> / {totalCourseDurationMin} minutos),
              abrangendo Zero Trust, Criptografia Pós-Quântica (NIST PQC), AppSec/APIs, Cloud/Kubernetes, OWASP LLM Top 10 (2026),
              Prompt Injection, Segurança de RAG, Agentes Autônomos & Protocolo MCP, MLOps Supply Chain, Resposta a Incidentes SOC, Identidade e Active Directory, Linux e Windows, Ética, Autorização e Lei.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto pt-4 border-t border-line text-xs tabular-nums">
              <div>
                <div className="text-muted text-xs">Aproveitamento</div>
                <div className="text-base font-semibold text-ok mt-1">{bestScore ?? 0}%</div>
              </div>
              <div>
                <div className="text-muted text-xs">Carga horária</div>
                <div className="text-xs font-semibold text-ink mt-1.5">
                  {formatDuration(totalCourseDurationMin)} ({totalCourseDurationMin} min)
                </div>
              </div>
              <div>
                <div className="text-muted text-xs">Data de emissão</div>
                <div className="text-xs font-semibold text-ink mt-1.5">{todayStr}</div>
              </div>
              <div>
                <div className="text-muted text-xs">Registro</div>
                <div className="text-xs font-semibold text-ink mt-1.5">SNT-AI-2026</div>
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
        <div className="panel p-8 sm:p-10 space-y-6">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              Exame de Certificação em Cibersegurança & IA
            </h1>
            <p className="text-sm text-soft mt-2 leading-relaxed">
              {examQuestions.length} questões sobre todos os módulos do curso, com cenários e decisões do dia a dia: redes, sistemas,
              criptografia, risco, defesa, resposta a incidentes, pentest, nuvem, sistemas industriais, segurança de IA, ética, lei e governança. Nota mínima de aprovação: <strong className="text-ink">75%</strong>.
            </p>
          </div>

          <div className="grid grid-cols-3 border border-line divide-x divide-line bg-sunk text-center rounded-lg overflow-hidden">
            <div className="p-4">
              <div className="text-xl tabular-nums font-semibold text-ink">{examQuestions.length}</div>
              <div className="text-xs tabular-nums text-muted mt-0.5">Questões</div>
            </div>
            <div className="p-4">
              <div className="text-xl tabular-nums font-semibold text-ink">{EXAM_MINUTES} min</div>
              <div className="text-xs tabular-nums text-muted mt-0.5">Tempo</div>
            </div>
            <div className="p-4">
              <div className="text-xl tabular-nums font-semibold text-ok">
                {bestScore !== null ? `${bestScore}%` : '—'}
              </div>
              <div className="text-xs tabular-nums text-muted mt-0.5">Melhor nota</div>
            </div>
          </div>

          {saved ? (
            <div className="p-4 bg-sunk border-l-2 border-beacon text-sm text-body leading-relaxed rounded-lg">
              <strong className="block text-ink">Você tem uma prova em andamento</strong>
              {Object.keys(saved.answers).length} de {examQuestions.length} respondidas, com {formatClock(saved.secondsLeft)} no
              relógio. O tempo está parado até você continuar.
            </div>
          ) : (
            <p className="text-xs text-soft leading-relaxed">
              A prova fica salva neste navegador. Se você sair ou recarregar a página, o relógio para e você continua depois.
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={saved ? resumeExam : startExam}
              className="px-6 py-2.5 bg-strong hover:bg-strong-hover text-on-strong text-xs tabular-nums inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> {saved ? 'Continuar prova' : 'Iniciar exame'}
            </button>
            {saved && (
              <button
                onClick={startExam}
                className="px-5 py-2.5 bg-surface border border-line-strong text-xs tabular-nums inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Descartar e recomeçar
              </button>
            )}
            {review && !saved && (
              <button
                onClick={() => setPhase('results')}
                className="px-5 py-2.5 bg-surface border border-line-strong text-xs tabular-nums cursor-pointer"
              >
                Ver último gabarito ({scorePct}%)
              </button>
            )}
            {bestScore !== null && bestScore >= 75 && (
              <button
                onClick={() => setPhase('certificate')}
                className="px-5 py-2.5 bg-ok-bg border border-ok text-ok text-xs tabular-nums cursor-pointer"
              >
                Ver certificado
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
        <div className="panel px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 rounded-lg">
          <div className="text-xs tabular-nums text-soft">
            Questão <strong className="text-ink">{currentIdx + 1}</strong> / {examQuestions.length} • Respondidas: {answeredCount}
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 tabular-nums text-sm font-semibold text-ink">
              <Clock className="w-3.5 h-3.5" /> {formatClock(secondsLeft)}
            </span>
            <button
              onClick={finalizeExam}
              className="px-3.5 py-1.5 bg-strong text-on-strong text-xs tabular-nums cursor-pointer"
            >
              Entregar prova
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {examQuestions.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentIdx(idx)}
              className={`rounded-lg w-8 h-8 tabular-nums text-xs border cursor-pointer ${
                idx === currentIdx
                  ? 'bg-strong text-on-strong border-strong'
                  : answers[item.id] !== undefined
                  ? 'bg-track text-ink border-line-strong'
                  : 'bg-surface text-muted border-line'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div className="panel p-6 sm:p-8 space-y-5">
          <div className="text-xs tabular-nums text-muted">
            {q.domain} • {q.difficulty}
          </div>

          {q.scenario && (
            <div className="p-4 bg-sunk border-l-2 border-beacon text-sm text-body leading-relaxed rounded-lg">
              <strong className="tabular-nums text-xs text-link block mb-1">Cenário</strong>
              <FormattedText text={q.scenario} />
            </div>
          )}

          <h2 className="font-display text-2xl font-semibold text-ink leading-snug">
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
                  className={`rounded-lg w-full text-left p-4 border text-sm transition-colors cursor-pointer ${
                    selected
                      ? 'bg-strong border-strong text-on-strong'
                      : 'bg-sunk border-line text-body hover:border-line-strong'
                  }`}
                >
                  <span className="tabular-nums text-xs mr-2.5 opacity-75">
                    {String.fromCharCode(65 + displayIdx)}.
                  </span>
                  <FormattedText text={opt} />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-line">
            <button
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2 bg-surface border border-line-strong disabled:opacity-35 text-xs tabular-nums cursor-pointer"
            >
              Anterior
            </button>
            {currentIdx < examQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="px-5 py-2 bg-strong text-on-strong text-xs tabular-nums cursor-pointer"
              >
                Próxima
              </button>
            ) : (
              <button
                onClick={finalizeExam}
                className="px-5 py-2 bg-bad-fill text-white text-xs tabular-nums cursor-pointer"
              >
                Finalizar e corrigir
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
        className="px-4 py-2 bg-surface border border-line-strong text-xs tabular-nums text-ink cursor-pointer"
      >
        Voltar ao exame
      </button>
      <div
        className={`rounded-lg p-7 border border-l-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface ${
          passed ? 'border-line border-l-ok' : 'border-line border-l-bad'
        }`}
      >
        <div>
          <div className="text-xs tabular-nums text-muted">Resultado final{review && ` • ${new Date(review.finishedAt).toLocaleDateString('pt-BR')}`}
          </div>
          <h2 className="font-display text-3xl font-medium text-ink mt-1">
            {scorePct}% ({correctCount} de {reviewTotal} acertos)
          </h2>
          <p className="text-sm text-soft mt-1">
            {passed
              ? 'Aprovado. Seu certificado de conclusão está liberado.'
              : 'Nota abaixo de 75%. Revise o gabarito comentado abaixo e tente novamente.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {passed && (
            <button
              onClick={() => setPhase('certificate')}
              className="px-5 py-2.5 bg-ok-fill text-white text-xs tabular-nums cursor-pointer"
            >
              Emitir certificado
            </button>
          )}
          <button
            onClick={startExam}
            className="px-4 py-2.5 bg-surface border border-line-strong text-xs tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Refazer
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-display text-2xl font-semibold text-ink">Gabarito comentado</h3>
        {examQuestions.filter((q) => review?.answers[q.id] !== undefined).map((q, idx) => {
          const userAns = review?.answers[q.id];
          const ok = review?.correctIds.includes(q.id);
          return (
            <div key={q.id} className="p-5 panel space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm font-semibold text-ink">
                  {idx + 1}. <FormattedText text={q.question} />
                </div>
                {ok ? (
                  <Check className="w-4 h-4 text-ok shrink-0" />
                ) : (
                  <X className="w-4 h-4 text-bad shrink-0" />
                )}
              </div>
              <div className="text-xs text-soft">
                Sua resposta:{' '}
                <strong className={ok ? 'text-ok' : 'text-bad'}>
                  <FormattedText text={userAns ?? '(em branco)'} />
                </strong>
              </div>
              {!ok && (
                <div className="text-xs text-ok">
                  Correta: <strong><FormattedText text={q.options[q.correctIndex]} /></strong>
                </div>
              )}
              <p className="text-xs text-body bg-sunk p-3 border border-line leading-relaxed rounded-lg">
                <FormattedText text={q.explanation} />
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

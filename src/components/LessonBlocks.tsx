import React, { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { BrowserLab, LessonCheck, LessonLab, SequenceDiagram, WorkedExample } from '../types/course';
import { shuffleIndices } from '../utils/quiz';
import { FormattedText } from './FormattedText';

const REPO_TREE = 'https://github.com/madmax-dev-br/sentinela-cybersec-ai/tree/main/';
const PASS_RATIO = 0.8;

const TONE = { attack: 'var(--bad)', defense: 'var(--ok)', neutral: 'var(--ink)' };

/** Quebra o rótulo em linhas curtas: SVG não faz isso sozinho. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + ' ' + word : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export const SequenceDiagramView: React.FC<{ diagram: SequenceDiagram }> = ({ diagram }) => {
  const width = 760;
  const col = width / diagram.actors.length;
  const x = (i: number) => col * i + col / 2;
  const LINE = 15;
  let y = 64;
  const rows = diagram.steps.map((s, i) => {
    const span = Math.max(1, Math.abs(s.to - s.from));
    const lines = wrap(`${i + 1}. ${s.label}`, Math.floor((col * span - 14) / 6.6));
    const top = y;
    const arrowY = top + lines.length * LINE + 4;
    y = arrowY + 22;
    return { ...s, lines, top, arrowY };
  });
  const height = y + 4;
  const describe = diagram.steps
    .map((s, i) => `${i + 1}. ${diagram.actors[s.from]} para ${diagram.actors[s.to]}: ${s.label}`)
    .join(' ');

  return (
    <figure className="panel p-4 space-y-3">
      <div className="text-xs tabular-nums text-muted">
        Diagrama: {diagram.title}
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={`Diagrama: ${diagram.title}`}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[640px]"
          role="img"
          aria-label={describe}
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="11"
        >
          {diagram.actors.map((a, i) => (
            <g key={a}>
              <line x1={x(i)} x2={x(i)} y1={44} y2={height} stroke="var(--line-strong)" strokeDasharray="3 4" />
              <rect x={x(i) - col / 2 + 6} y={8} width={col - 12} height={36} rx={6} fill="var(--track)" stroke="var(--line-strong)" />
              {wrap(a, Math.floor((col - 20) / 6.6)).map((l, li, all) => (
                <text key={l} x={x(i)} y={30 + (li - (all.length - 1) / 2) * 13} textAnchor="middle" fill="var(--ink)" fontWeight="600">
                  {l}
                </text>
              ))}
            </g>
          ))}
          {rows.map((r, i) => {
            const color = TONE[r.tone ?? 'neutral'];
            const self = r.from === r.to;
            const x1 = x(r.from);
            const x2 = x(r.to);
            const dir = x2 > x1 ? 1 : -1;
            const mid = (x1 + x2) / 2;
            return (
              <g key={i}>
                {r.lines.map((l, li) => {
                  const cy = r.top + li * LINE;
                  const w = l.length * 6.6 + 6;
                  return (
                    <g key={li}>
                      <rect x={mid - w / 2} y={cy - 10} width={w} height={LINE} fill="var(--surface)" />
                      <text x={mid} y={cy + 1} textAnchor="middle" fill={color}>
                        {l}
                      </text>
                    </g>
                  );
                })}
                {self ? (
                  <rect x={x1 - 5} y={r.arrowY - 7} width={10} height={10} fill={color} />
                ) : (
                  <>
                    <line x1={x1} x2={x2 - dir * 8} y1={r.arrowY} y2={r.arrowY} stroke={color} strokeWidth="1.5" />
                    <path d={`M${x2 - dir * 9} ${r.arrowY - 5} L${x2} ${r.arrowY} L${x2 - dir * 9} ${r.arrowY + 5} Z`} fill={color} />
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="text-xs text-soft leading-relaxed">
        <FormattedText text={diagram.caption} />
      </figcaption>
    </figure>
  );
};

const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
  <pre className="p-4 bg-term text-xs font-code text-[#E6E4DF] overflow-x-auto leading-relaxed rounded-lg">{code}</pre>
);

const Steps: React.FC<{ steps: { text: string; code?: string }[] }> = ({ steps }) => (
  <ol className="space-y-4">
    {steps.map((s, i) => (
      <li key={i} className="space-y-2">
        <p className="text-sm text-body leading-relaxed">
          <span className="tabular-nums text-sm font-semibold text-link mr-2">{i + 1}.</span>
          <FormattedText text={s.text} />
        </p>
        {s.code && <CodeBlock code={s.code} />}
      </li>
    ))}
  </ol>
);

export const WorkedExampleView: React.FC<{ example: WorkedExample }> = ({ example }) => (
  <section className="space-y-4 pt-4 border-t border-line">
    <h2 className="font-display text-2xl font-semibold text-ink">Exemplo resolvido: {example.title}</h2>
    <p className="text-[15px] text-body leading-[1.75]">
      <FormattedText text={example.intro} />
    </p>
    <Steps steps={example.steps} />
    <p className="text-sm text-body panel p-4 leading-relaxed">
      <strong className="text-ink">Conclusão:</strong> <FormattedText text={example.conclusion} />
    </p>
  </section>
);

export const CommonErrors: React.FC<{ items: { error: string; consequence: string; detection: string }[] }> = ({ items }) => (
  <section className="space-y-4 pt-4 border-t border-line">
    <h2 className="font-display text-2xl font-semibold text-ink">Erros comuns e como detectar</h2>
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li key={it.error} className="p-4 bg-surface border border-line text-sm text-body leading-relaxed space-y-1 rounded-lg">
          <p className="font-semibold text-ink">
            <FormattedText text={it.error} />
          </p>
          <p>
            <FormattedText text={it.consequence} />
          </p>
          <p>
            <span className="tabular-nums text-xs text-ok font-semibold mr-2">Como detectar:</span>
            <FormattedText text={it.detection} />
          </p>
        </li>
      ))}
    </ul>
  </section>
);

export const LabGuide: React.FC<{ lab: LessonLab }> = ({ lab }) => (
  <section className="panel p-6 space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-xs tabular-nums">
      <span className="text-link font-semibold">Laboratório {lab.id}</span>
      <span className="text-muted">
        {lab.minutes} min • {lab.requirement}
      </span>
    </div>
    <h2 className="font-display text-2xl font-semibold text-ink">{lab.title}</h2>
    <p className="text-sm text-body leading-relaxed">
      <FormattedText text={lab.goal} />
    </p>
    <p className="text-sm text-body leading-relaxed p-3 bg-sunk border-l-2 border-warn rounded-lg">
      <strong>Antes de começar:</strong> <FormattedText text={lab.safety} />
    </p>
    <Steps steps={lab.steps} />
    <p className="text-sm text-body leading-relaxed">
      <strong>Entrega:</strong> <FormattedText text={lab.deliverable} />
    </p>
    <a
      href={REPO_TREE + lab.path}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs tabular-nums px-3 py-2 bg-strong text-on-strong hover:bg-strong-hover"
    >
      Arquivos do laboratório <ArrowUpRight className="w-3.5 h-3.5" />
    </a>
  </section>
);

const LAB_XP = 120;

export const BrowserLabView: React.FC<{ lab: BrowserLab; solved: boolean; onSolve: (id: string, xp: number) => void }> = ({
  lab,
  solved,
  onSolve,
}) => {
  const newOrders = () =>
    lab.items.map((it) => (lab.fixedOrder ? it.options.map((_, i) => i) : shuffleIndices(it.options.length)));
  const [orders, setOrders] = useState(newOrders);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const total = lab.items.length;
  const answered = Object.keys(answers).length;
  const correct = lab.items.filter((it, i) => answers[i] === it.correctIndex).length;
  const passed = correct >= lab.passCount;
  const documentText = lab.document
    ? `${lab.document}\n\n${lab.items.map((it, i) => `${i + 1}. ${it.title}\n${it.options[it.correctIndex]}`).join('\n\n')}\n`
    : '';

  const submit = () => {
    setSubmitted(true);
    if (passed) onSolve(lab.id, LAB_XP);
  };
  const retry = () => {
    setOrders(newOrders());
    setAnswers({});
    setSubmitted(false);
    setCopied(false);
  };

  return (
    <section className="panel p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-xs tabular-nums">
        <span className="text-link font-semibold">Laboratório {lab.label}</span>
        <span className="text-muted">
          {lab.minutes} min • no navegador • acerte {lab.passCount} de {total} (+{LAB_XP} pts)
          {solved && <strong className="text-ok ml-2">Concluído</strong>}
        </span>
      </div>
      <h2 className="font-display text-2xl font-semibold text-ink">{lab.title}</h2>
      <p className="text-sm text-body leading-relaxed">
        <FormattedText text={lab.goal} />
      </p>

      {lab.items.map((it, qi) => {
        const right = answers[qi] === it.correctIndex;
        return (
          <fieldset key={it.title} className="min-w-0 space-y-2.5 pt-5 border-t border-line" disabled={submitted}>
            <legend className="sr-only">{it.title}</legend>
            <p className="text-sm text-ink leading-relaxed">
              <strong className="block text-[15px] mb-1">
                {qi + 1}. {it.title}
              </strong>
              <FormattedText text={it.prompt} />
            </p>
            <div className={lab.fixedOrder ? 'grid grid-cols-1 sm:grid-cols-3 gap-2' : 'space-y-2'}>
              {orders[qi].map((orig) => {
                const picked = answers[qi] === orig;
                let cls = picked
                  ? 'bg-strong border-strong text-on-strong'
                  : 'bg-sunk border-line text-body hover:border-line-strong';
                if (submitted) {
                  if (orig === it.correctIndex) cls = 'bg-ok-bg border-ok text-ink';
                  else if (picked) cls = 'bg-bad-bg border-bad text-ink';
                  else cls = 'bg-sunk border-line text-body';
                }
                return (
                  <button
                    key={orig}
                    type="button"
                    aria-pressed={picked}
                    onClick={() => setAnswers((prev) => ({ ...prev, [qi]: orig }))}
                    className={`rounded-lg w-full text-left p-3 border text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <FormattedText text={it.options[orig]} />
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="text-sm text-body p-3 bg-sunk border border-line leading-relaxed rounded-lg">
                <strong>{right ? 'Correto. ' : 'Incorreto. '}</strong>
                <FormattedText text={it.explanation} />
              </p>
            )}
          </fieldset>
        );
      })}

      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          disabled={answered < total}
          className="px-4 py-2 bg-strong hover:bg-strong-hover disabled:opacity-35 text-on-strong text-xs tabular-nums cursor-pointer"
        >
          Conferir laboratório ({answered}/{total})
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-4" role="status">
          <span className={`text-sm font-semibold ${passed ? 'text-ok' : 'text-bad'}`}>
            {correct} de {total} acertos. {passed ? 'Laboratório concluído.' : `Faltou chegar a ${lab.passCount}.`}
          </span>
          <button
            type="button"
            onClick={retry}
            className="px-4 py-2 bg-surface border border-line-strong hover:bg-track text-ink text-xs tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Refazer laboratório
          </button>
        </div>
      )}

      {submitted && passed && lab.document && (
        <div className="space-y-3 pt-5 border-t border-line">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[15px] font-semibold text-ink">Documento montado</h3>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(documentText).then(() => setCopied(true), () => setCopied(false))}
              className="px-4 py-2 bg-surface border border-line-strong hover:bg-track text-ink text-xs tabular-nums cursor-pointer rounded-lg"
            >
              {copied ? 'Copiado' : 'Copiar'}
            </button>
          </div>
          <pre className="p-4 bg-sunk border border-line text-xs font-code text-body whitespace-pre-wrap leading-relaxed rounded-lg">
            {documentText}
          </pre>
          <p className="text-xs text-soft leading-relaxed">
            Modelo para estudo. Em um trabalho real, o contrato e as regras passam pelo jurídico das duas partes.
          </p>
        </div>
      )}
    </section>
  );
};

export const LessonQuiz: React.FC<{ questions: LessonCheck[]; solved: boolean; onPass: () => void }> = ({
  questions,
  solved,
  onPass,
}) => {
  const newOrders = () => questions.map((q) => shuffleIndices(q.options.length));
  const [orders, setOrders] = useState(newOrders);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const correct = questions.filter((q, i) => answers[i] === q.correctIndex).length;
  const needed = Math.ceil(questions.length * PASS_RATIO);
  const passed = correct >= needed;
  const answered = Object.keys(answers).length;

  const submit = () => {
    setSubmitted(true);
    if (passed) onPass();
  };
  const retry = () => {
    setOrders(newOrders());
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="panel p-6 space-y-7">
      <div className="flex items-center justify-between gap-3 text-xs tabular-nums text-muted">
        <span>
          Questões da aula • acerte {needed} de {questions.length} (+40 pts)
        </span>
        {solved && <span className="text-ok font-medium">Resolvido</span>}
      </div>

      {questions.map((q, qi) => (
        <fieldset key={q.question} className="min-w-0 space-y-2.5" disabled={submitted}>
          <legend className="text-[15px] font-semibold text-ink leading-snug mb-2.5">
            {qi + 1}. <FormattedText text={q.question} />
          </legend>
          {q.codeSnippet && <CodeBlock code={q.codeSnippet} />}
          {orders[qi].map((orig, shown) => {
            const picked = answers[qi] === orig;
            let cls = picked
              ? 'bg-strong border-strong text-on-strong'
              : 'bg-sunk border-line text-body hover:border-line-strong';
            if (submitted) {
              if (orig === q.correctIndex) cls = 'bg-ok-bg border-ok text-ink';
              else if (picked) cls = 'bg-bad-bg border-bad text-ink';
              else cls = 'bg-sunk border-line text-body';
            }
            return (
              <button
                key={orig}
                type="button"
                aria-pressed={picked}
                onClick={() => setAnswers((prev) => ({ ...prev, [qi]: orig }))}
                className={`rounded-lg w-full text-left p-3.5 border text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
              >
                <span className="tabular-nums text-xs mr-2.5 opacity-75">{String.fromCharCode(65 + shown)}.</span>
                <FormattedText text={q.options[orig]} />
              </button>
            );
          })}
          {submitted && (
            <p className="text-sm text-body p-3.5 bg-sunk border border-line leading-relaxed rounded-lg">
              <strong>{answers[qi] === q.correctIndex ? 'Correto. ' : 'Incorreto. '}</strong>
              <FormattedText text={q.explanation} />
            </p>
          )}
        </fieldset>
      ))}

      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          disabled={answered < questions.length}
          className="px-4 py-2 bg-strong hover:bg-strong-hover disabled:opacity-35 text-on-strong text-xs tabular-nums cursor-pointer"
        >
          Corrigir ({answered}/{questions.length} respondidas)
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-4" role="status">
          <span className={`text-sm font-semibold ${passed ? 'text-ok' : 'text-bad'}`}>
            {correct} de {questions.length} acertos. {passed ? 'Aula aprovada.' : `Faltou chegar a ${needed}.`}
          </span>
          <button
            type="button"
            onClick={retry}
            className="px-4 py-2 bg-surface border border-line-strong hover:bg-track text-ink text-xs tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Refazer
          </button>
        </div>
      )}
    </section>
  );
};

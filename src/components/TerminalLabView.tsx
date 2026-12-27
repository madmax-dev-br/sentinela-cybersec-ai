import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { TerminalLab } from '../types/course';
import { completeLine, runShell, SHELL_HOME, SHELL_USER, ShellState } from '../utils/miniShell';
import { FormattedText } from './FormattedText';

const LAB_XP = 150;
const MAX_ENTRIES = 200;

interface Entry {
  prompt: string;
  cmd: string;
  out: string;
  err: string;
}

const normalize = (s: string) => s.trim().toLowerCase();

function loadDone(key: string, total: number): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(saved) ? saved.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < total) : [];
  } catch {
    return [];
  }
}

export const TerminalLabView: React.FC<{ lab: TerminalLab; solved: boolean; onSolve: (id: string, xp: number) => void }> = ({
  lab,
  solved,
  onSolve,
}) => {
  const storageKey = `sentinela-etapas-${lab.id}`;
  const total = lab.challenges.length;
  const [shell, setShell] = useState<ShellState>({ cwd: SHELL_HOME, root: lab.root });
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyPos, setHistoryPos] = useState(0);
  const [done, setDone] = useState<number[]>(() => loadDone(storageKey, total));
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [wrong, setWrong] = useState<number | null>(null);
  const [hints, setHints] = useState<number[]>([]);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    screenRef.current?.scrollTo({ top: screenRef.current.scrollHeight });
  }, [entries]);

  const prompt = `${SHELL_USER}@web01:${shell.cwd.replace(SHELL_HOME, '~')}$`;

  const execute = () => {
    const result = runShell(input, shell);
    setShell(result.state);
    setEntries((prev) =>
      result.clear ? [] : [...prev, { prompt, cmd: input, out: result.out, err: result.err }].slice(-MAX_ENTRIES)
    );
    if (input.trim()) {
      setHistory((prev) => [...prev, input]);
      setHistoryPos(history.length + 1);
    }
    setInput('');
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const pos = Math.max(0, Math.min(history.length, historyPos + (e.key === 'ArrowUp' ? -1 : 1)));
      setHistoryPos(pos);
      setInput(history[pos] ?? '');
    } else if (e.key === 'Tab' && !e.shiftKey && input.trim()) {
      // Com o campo vazio, Tab segue para o próximo elemento: o teclado não fica preso no terminal.
      e.preventDefault();
      setInput(completeLine(input, shell));
    }
  };

  const verify = (i: number) => {
    const c = lab.challenges[i];
    const ok = c.check ? c.check(shell.root) : normalize(answers[i] ?? '') === normalize(c.answer ?? '');
    setWrong(ok ? null : i);
    if (!ok || done.includes(i)) return;
    const next = [...done, i];
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Sem espaço ou sem permissão: o progresso vale só nesta visita.
    }
    if (next.length === total) onSolve(lab.id, LAB_XP);
  };

  return (
    <section className="bg-white border border-[#D4D0C5] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE6] pb-3 text-[11px] font-mono-tech uppercase">
        <span className="tracking-[0.14em] text-[#C83E2B] font-semibold">Laboratório {lab.label}</span>
        <span className="text-[#5C616B]">
          {lab.minutes} min • no navegador • {done.length} de {total} (+{LAB_XP} pts)
          {solved && <strong className="text-[#1D6F42] ml-2">CONCLUÍDO</strong>}
        </span>
      </div>
      <h2 className="font-editorial text-2xl font-medium text-[#141517]">{lab.title}</h2>
      <p className="text-sm text-[#2C2F36] leading-relaxed">
        <FormattedText text={lab.goal} />
      </p>

      <div className="bg-[#151618] border border-[#2B2D33] sm:sticky sm:top-20 z-10">
        <div className="px-4 py-2 border-b border-[#25272C] flex items-center justify-between text-[11px] font-mono-tech text-[#B9BDC6]">
          <span>web01 — terminal simulado</span>
          <button
            type="button"
            onClick={() => {
              setShell({ cwd: SHELL_HOME, root: lab.root });
              setEntries([]);
            }}
            className="hover:text-white cursor-pointer uppercase"
          >
            Reiniciar
          </button>
        </div>
        <div
          ref={screenRef}
          role="log"
          aria-label="Saída do terminal"
          tabIndex={0}
          className="h-64 overflow-auto p-4 text-xs font-mono-tech text-[#E6E4DF] leading-relaxed"
          onClick={() => !window.getSelection()?.toString() && inputRef.current?.focus()}
        >
          <p className="text-[#B9BDC6]">Digite help para ver os comandos. Tab completa, setas repetem.</p>
          {entries.map((e, i) => (
            <div key={i}>
              <div className="break-all">
                <span className="text-[#56B881]">{e.prompt}</span> {e.cmd}
              </div>
              {e.out && <pre className="whitespace-pre">{e.out}</pre>}
              {e.err && <pre className="whitespace-pre-wrap text-[#F0907E]">{e.err}</pre>}
            </div>
          ))}
        </div>
        <form
          className="flex items-center gap-2 px-4 py-2.5 border-t border-[#25272C] text-xs font-mono-tech"
          onSubmit={(e) => {
            e.preventDefault();
            execute();
          }}
        >
          <span className="text-[#56B881] shrink-0 max-w-[45%] truncate">{prompt}</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Comando"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent text-white text-base sm:text-xs outline-none"
          />
          <button type="submit" className="text-[#B9BDC6] hover:text-white uppercase cursor-pointer">
            Enviar
          </button>
        </form>
      </div>

      <ol className="space-y-3">
        {lab.challenges.map((c, i) => {
          const ok = done.includes(i);
          return (
            <li key={c.title} className={`p-4 border space-y-3 ${ok ? 'border-[#1D6F42] bg-[#EFF8F2]' : 'border-[#E2DFD7] bg-[#FAF9F6]'}`}>
              <div className="text-sm text-[#141517] leading-relaxed">
                <strong className="flex items-center gap-2 text-[15px] mb-1">
                  {i + 1}. {c.title}
                  {ok && <Check className="w-4 h-4 text-[#1D6F42]" aria-label="Resolvido" />}
                </strong>
                <FormattedText text={c.prompt} />
              </div>
              {!ok && (
                <form
                  className="flex flex-wrap items-center gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    verify(i);
                  }}
                >
                  {!c.check && (
                    <input
                      value={answers[i] ?? ''}
                      onChange={(e) => {
                        setAnswers((prev) => ({ ...prev, [i]: e.target.value }));
                        if (wrong === i) setWrong(null);
                      }}
                      aria-label={`Resposta do desafio ${i + 1}`}
                      placeholder="Sua resposta"
                      autoCapitalize="none"
                      autoComplete="off"
                      spellCheck={false}
                      className="flex-1 min-w-40 bg-white border border-[#ABA69B] px-3 py-2 text-base sm:text-xs font-mono-tech text-[#141517]"
                    />
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#141517] hover:bg-[#2A2C30] text-[#F7F6F2] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
                  >
                    {c.check ? 'Verificar arquivo' : 'Conferir'}
                  </button>
                  {!hints.includes(i) && (
                    <button
                      type="button"
                      onClick={() => setHints((prev) => [...prev, i])}
                      className="px-3 py-2 text-xs font-mono-tech uppercase text-[#52565E] hover:text-[#141517] cursor-pointer"
                    >
                      Dica
                    </button>
                  )}
                </form>
              )}
              {wrong === i && !ok && (
                <p role="status" className="text-sm text-[#C83E2B]">
                  Ainda não. Confira o resultado no terminal e tente de novo.
                </p>
              )}
              {hints.includes(i) && !ok && (
                <p className="text-sm text-[#2C2F36] leading-relaxed">
                  <strong>Dica: </strong>
                  <FormattedText text={c.hint} />
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {done.length === total && (
        <p role="status" className="text-sm font-semibold text-[#1D6F42]">
          Todos os desafios resolvidos. Laboratório concluído.
        </p>
      )}
    </section>
  );
};

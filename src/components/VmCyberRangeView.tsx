import React, { useState, useEffect, useRef } from 'react';
import {
  RotateCcw,
  Check,
  X,
  Box,
  Copy,
} from 'lucide-react';
import { vmEnvironments } from '../data/vmEnvironments';
import {
  createInitialVmState,
  executeVmCommand,
  getAutocompleteSuggestions,
  VmRuntimeState,
} from '../utils/vmShellEngine';
import { FormattedText } from './FormattedText';

interface VmCyberRangeViewProps {
  initialVmId?: string;
  capturedFlags: string[];
  onCaptureFlag: (flag: string, xp: number) => void;
}

interface TermLine {
  id: number;
  kind: 'boot' | 'cmd' | 'out';
  prompt?: string;
  text: string;
}

export const VmCyberRangeView: React.FC<VmCyberRangeViewProps> = ({
  initialVmId,
  capturedFlags,
  onCaptureFlag,
}) => {
  const [selectedVmId, setSelectedVmId] = useState<string>(
    initialVmId && vmEnvironments.some((v) => v.id === initialVmId) ? initialVmId : vmEnvironments[0].id
  );
  const vm = vmEnvironments.find((v) => v.id === selectedVmId) || vmEnvironments[0];

  const [vmState, setVmState] = useState<VmRuntimeState>(() => createInitialVmState(vm));
  const [lines, setLines] = useState<TermLine[]>([]);
  const [input, setInput] = useState('');
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [manualFlag, setManualFlag] = useState('');
  const [flagFeedback, setFlagFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [openHintId, setOpenHintId] = useState<string | null>(null);
  const [openWalkId, setOpenWalkId] = useState<string | null>(null);
  const [sideTab, setSideTab] = useState<'missions' | 'network'>('missions');
  const [showDockerModal, setShowDockerModal] = useState(false);
  const [copiedDocker, setCopiedDocker] = useState(false);

  const lineIdRef = useRef(1);
  const termEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const bootVm = (targetVm: typeof vm) => {
    const fresh = createInitialVmState(targetVm);
    setVmState(fresh);
    setHistoryIdx(-1);
    setFlagFeedback(null);
    const bootLines: TermLine[] = [
      { id: lineIdRef.current++, kind: 'boot', text: `=== ${targetVm.osBanner} ===` },
      { id: lineIdRef.current++, kind: 'boot', text: `Host: ${targetVm.hostname} | IP: ${targetVm.ip} | User: ${targetVm.username}` },
      ...targetVm.bootLogs.map((b) => ({ id: lineIdRef.current++, kind: 'boot' as const, text: b })),
      { id: lineIdRef.current++, kind: 'boot', text: '' },
    ];
    setLines(bootLines);
  };

  useEffect(() => {
    if (initialVmId && vmEnvironments.some((v) => v.id === initialVmId)) {
      setSelectedVmId(initialVmId);
    }
  }, [initialVmId]);

  useEffect(() => {
    bootVm(vm);
  }, [selectedVmId]);

  useEffect(() => {
    // Rola só o terminal: scrollIntoView moveria a página inteira.
    const screen = termEndRef.current?.parentElement;
    screen?.scrollTo({ top: screen.scrollHeight });
  }, [lines]);

  const promptStr = `${vm.username}@${vm.hostname}:${vmState.cwd.replace(`/home/${vm.username}`, '~')}$`;

  const runCommand = (rawCmd: string) => {
    const cmdText = rawCmd.trim();
    const res = executeVmCommand(cmdText, vm, vmState);
    setVmState(res.nextState);
    setHistoryIdx(-1);
    setInput('');

    if (res.clear) {
      setLines([]);
    } else {
      const appended: TermLine[] = [
        { id: lineIdRef.current++, kind: 'cmd', prompt: promptStr, text: cmdText },
        ...res.output.map((o) => ({ id: lineIdRef.current++, kind: 'out' as const, text: o })),
      ];
      setLines((prev) => [...prev, ...appended]);
    }

    if (res.discoveredFlags.length > 0) {
      res.discoveredFlags.forEach((f) => {
        const obj = vm.objectives.find((o) => o.flag === f);
        if (obj && !capturedFlags.includes(f)) {
          onCaptureFlag(f, obj.xp);
          setFlagFeedback({
            ok: true,
            msg: `Flag capturada automaticamente: ${obj.title} (+${obj.xp} pts).`,
          });
        }
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (vmState.history.length === 0) return;
      const nextIdx = historyIdx === -1 ? vmState.history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(vmState.history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      if (historyIdx >= vmState.history.length - 1) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(vmState.history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const matches = getAutocompleteSuggestions(input, vm, vmState);
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        setLines((prev) => [
          ...prev,
          { id: lineIdRef.current++, kind: 'out', text: matches.join('   ') },
        ]);
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setLines([]);
    }
  };

  const submitManualFlag = () => {
    const trimmed = manualFlag.trim();
    if (!trimmed) return;
    const obj = vm.objectives.find((o) => o.flag === trimmed);
    if (!obj) {
      setFlagFeedback({ ok: false, msg: 'Flag inválida para esta VM. Verifique o formato FLAG{...}.' });
      return;
    }
    if (capturedFlags.includes(obj.flag)) {
      setFlagFeedback({ ok: true, msg: 'Esta flag já foi validada anteriormente.' });
    } else {
      onCaptureFlag(obj.flag, obj.xp);
      setFlagFeedback({ ok: true, msg: `Objetivo concluído: ${obj.title} (+${obj.xp} pts).` });
    }
    setManualFlag('');
  };

  const renderLineColor = (text: string) => {
    if (text.includes('FLAG{')) return 'text-[#6EE7B7] font-semibold';
    if (text.includes('[CRÍTICO') || text.includes('[ ALERT ]') || text.includes('VULNERÁVEL') || text.includes('EXPOSTO'))
      return 'text-[#F0715B]';
    if (text.includes('[ WARN ]') || text.includes('ALERTA')) return 'text-[#EAB308]';
    if (text.includes('[  OK  ]') || text.includes('[BLUE TEAM]') || text.includes('[SEGURO]') || text.includes('[UFW]') || text.includes('[IAM]'))
      return 'text-[#56B881]';
    if (text.startsWith('===') || text.startsWith('╔') || text.startsWith('║') || text.startsWith('╠') || text.startsWith('╚'))
      return 'text-[#A8B1BE]';
    return 'text-[#DEDCD6]';
  };

  const vmSolvedCount = vm.objectives.filter((o) => capturedFlags.includes(o.flag)).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-line">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            Máquina Virtual Interativa
          </h1>
          <p className="text-sm text-soft mt-1">
            Audite APIs, servidores MCP, modelos Pickle e logs SIEM diretamente no terminal. Suporta pipes, grep, Tab e histórico.
          </p>
        </div>

        <button
          onClick={() => setShowDockerModal(true)}
          className="self-start lg:self-auto px-4 py-2 bg-surface hover:bg-track border border-line-strong text-ink text-xs tabular-nums inline-flex items-center gap-2 cursor-pointer"
        >
          <Box className="w-3.5 h-3.5" /> Docker no seu computador (opcional)
        </button>
      </div>

      {/* Horizontal Machine Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-line bg-surface divide-y sm:divide-y-0 sm:divide-x divide-line rounded-lg overflow-hidden">
        {vmEnvironments.map((env) => {
          const solved = env.objectives.filter((o) => capturedFlags.includes(o.flag)).length;
          const active = env.id === selectedVmId;
          return (
            <button
              key={env.id}
              onClick={() => setSelectedVmId(env.id)}
              className={`text-left p-4 transition-colors cursor-pointer relative ${
                active ? 'bg-sunk' : 'hover:bg-sunk/60'
              }`}
            >
              {active && <span className="absolute top-0 inset-x-0 h-[3px] bg-beacon" />}
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className={active ? 'text-link font-semibold' : 'text-muted'}>
                  {env.code}
                </span>
                <span className="text-soft">
                  {solved}/{env.objectives.length} resolvidos
                </span>
              </div>
              <div className="text-sm font-semibold text-ink mt-1.5 leading-snug">
                {env.name}
              </div>
              <div className="text-xs text-muted mt-1">
                {env.focus} • {env.difficulty}
              </div>
            </button>
          );
        })}
      </div>

      {/* Flag notification */}
      {flagFeedback && (
        <div
          className={`rounded-lg px-4 py-3 border text-xs tabular-nums flex items-center justify-between ${
            flagFeedback.ok
              ? 'bg-ok-bg border-ok text-ink'
              : 'bg-bad-bg border-bad text-ink'
          }`}
        >
          <span>{flagFeedback.msg}</span>
          <button onClick={() => setFlagFeedback(null)} className="cursor-pointer opacity-70 hover:opacity-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Split: Matte Graphite Terminal + Editorial Specification Sheet */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Authentic Dark Terminal */}
        <div className="xl:col-span-7 bg-term border border-term-line rounded-xl overflow-hidden flex flex-col">
          {/* Terminal Bar */}
          <div className="px-4 py-2.5 bg-term-raised border-b border-term-line flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 tabular-nums text-xs">
              <span className="w-2 h-2 rounded-full bg-[#56B881]" />
              <span className="text-[#EAE8E3] font-medium">
                {vm.username}@{vm.hostname}
              </span>
              <span className="text-[#9EA3AD]">{vm.ip}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => runCommand('help')}
                className="text-xs font-code px-2.5 py-1 bg-term-raised hover:bg-term-hover text-[#DEDCD6] cursor-pointer"
              >
                help
              </button>
              <button
                onClick={() => bootVm(vm)}
                className="text-xs font-code px-2.5 py-1 bg-term-raised hover:bg-term-hover text-[#DEDCD6] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> reset
              </button>
            </div>
          </div>

          {/* Quick Command Strip */}
          <div className="px-4 py-2 bg-term-deep border-b border-term-line flex flex-wrap items-center gap-1.5 rounded-lg">
            <span className="text-xs font-code uppercase text-[#9EA3AD] mr-1">Atalhos:</span>
            {vm.quickCommands.map((qc) => (
              <button
                key={qc.cmd}
                onClick={() => {
                  runCommand(qc.cmd);
                  inputRef.current?.focus();
                }}
                className="text-xs font-code px-2 py-0.5 bg-term-raised hover:bg-term-hover text-[#C5C8CE] border border-term-line cursor-pointer rounded-lg"
                title={qc.cmd}
              >
                {qc.label}
              </button>
            ))}
          </div>

          {/* Output + Live Prompt */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="p-4 tabular-nums text-xs sm:text-[13px] leading-relaxed h-[470px] overflow-y-auto dark-scroll cursor-text space-y-0.5"
          >
            {lines.map((line) => (
              <div key={line.id} className="whitespace-pre-wrap break-words">
                {line.kind === 'cmd' ? (
                  <div>
                    <span className="text-[#56B881]">{line.prompt}</span>{' '}
                    <span className="text-white">{line.text}</span>
                  </div>
                ) : (
                  <div className={renderLineColor(line.text)}>{line.text || '\u00A0'}</div>
                )}
              </div>
            ))}

            <div className="flex items-center gap-2 pt-1">
              <span className="text-[#56B881] shrink-0">{promptStr}</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoComplete="off"
                placeholder="Digite um comando (Tab autocompleta, ↑/↓ histórico)..."
                className="flex-1 bg-transparent text-white outline-none placeholder:text-[#9EA3AD]"
              />
            </div>
            <div ref={termEndRef} />
          </div>
        </div>

        {/* Paper Specification Sheet: Missions & Topology */}
        <div className="xl:col-span-5 bg-surface border border-line flex flex-col rounded-lg">
          <div className="px-5 pt-4 border-b border-line flex items-center justify-between">
            <div className="flex gap-5">
              <button
                onClick={() => setSideTab('missions')}
                className={`pb-3 text-xs tabular-nums border-b-2 cursor-pointer ${
                  sideTab === 'missions'
                    ? 'border-strong text-ink font-semibold'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                Missões ({vmSolvedCount}/{vm.objectives.length})
              </button>
              <button
                onClick={() => setSideTab('network')}
                className={`pb-3 text-xs tabular-nums border-b-2 cursor-pointer ${
                  sideTab === 'network'
                    ? 'border-strong text-ink font-semibold'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                Topologia ({vm.hosts.length})
              </button>
            </div>
            <span className="text-xs tabular-nums text-muted pb-3">{vm.code}</span>
          </div>

          {sideTab === 'missions' ? (
            <div className="p-5 space-y-4">
              <p className="text-xs text-body leading-relaxed bg-sunk p-3.5 border border-line rounded-lg">
                <strong className="text-ink block tabular-nums text-xs mb-1">
                  Briefing
                </strong>
                {vm.briefing}
              </p>

              <div className="divide-y divide-line max-h-[340px] overflow-y-auto pr-1">
                {vm.objectives.map((obj) => {
                  const done = capturedFlags.includes(obj.flag);
                  return (
                    <div key={obj.id} className="py-3.5 first:pt-1 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-semibold text-ink flex items-start gap-2">
                          <span
                            className={`rounded mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 ${
                              done
                                ? 'bg-ok-fill border-ok text-white'
                                : 'border-line-strong bg-surface'
                            }`}
                          >
                            {done && <Check className="w-3 h-3" />}
                          </span>
                          <span><FormattedText text={obj.title} /></span>
                        </div>
                        <span className="text-xs tabular-nums text-muted shrink-0">
                          +{obj.xp} PTS
                        </span>
                      </div>
                      <p className="text-xs text-soft pl-6 leading-relaxed"><FormattedText text={obj.description} /></p>
                      <div className="flex items-center gap-3 pl-6 pt-1 text-xs tabular-nums">
                        <button
                          onClick={() => setOpenHintId(openHintId === obj.id ? null : obj.id)}
                          className="text-soft hover:text-ink underline underline-offset-2 cursor-pointer"
                        >
                          {openHintId === obj.id ? 'Ocultar dica' : 'Dica'}
                        </button>
                        <button
                          onClick={() => setOpenWalkId(openWalkId === obj.id ? null : obj.id)}
                          className="text-link hover:underline underline-offset-2 cursor-pointer"
                        >
                          {openWalkId === obj.id ? 'Ocultar solução' : 'Passo a passo'}
                        </button>
                      </div>

                      {openHintId === obj.id && (
                        <div className="ml-6 p-2.5 bg-sunk border-l-2 border-strong text-xs text-body rounded-lg">
                          <FormattedText text={obj.hint} />
                        </div>
                      )}
                      {openWalkId === obj.id && (
                        <div className="ml-6 p-2.5 bg-bad-bg border-l-2 border-bad text-xs text-body">
                          <FormattedText text={obj.walkthrough} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Manual Flag Submit */}
              <div className="pt-3 border-t border-line space-y-2">
                <div className="text-xs tabular-nums text-muted">
                  Validação manual (o terminal também captura sozinho)
                </div>
                <div className="flex gap-2">
                  <input
                    value={manualFlag}
                    onChange={(e) => setManualFlag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && submitManualFlag()}
                    placeholder="FLAG{...}"
                    className="flex-1 bg-sunk border border-line-strong px-3 py-2 text-xs tabular-nums text-ink focus:outline-none focus:border-strong rounded-lg"
                  />
                  <button
                    onClick={submitManualFlag}
                    className="px-4 py-2 bg-strong hover:bg-strong-hover text-on-strong text-xs tabular-nums cursor-pointer"
                  >
                    Validar
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-5 space-y-4">
              {vm.hosts.map((host) => (
                <div key={host.ip} className="border border-line p-4 space-y-2.5 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="tabular-nums text-xs font-semibold text-ink">
                      {host.hostname}
                    </span>
                    <span className="tabular-nums text-xs text-link">{host.ip}</span>
                  </div>
                  <div className="text-xs text-soft">
                    {host.role} — {host.os}
                  </div>
                  <div className="divide-y divide-line border-t border-line pt-1">
                    {host.ports.map((p) => (
                      <div
                        key={p.port}
                        className="flex items-center justify-between text-xs tabular-nums py-1.5"
                      >
                        <span className="text-ink">:{p.port} ({p.service})</span>
                        <span className="text-soft">{p.version}</span>
                        <span className={p.status === 'open' ? 'text-ok' : 'text-warn'}>
                          {p.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Docker Real Local Modal */}
      {showDockerModal && (
        <div className="fixed inset-0 z-50 bg-[#070D1C]/70 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-surface border border-line-strong max-w-xl w-full p-6 space-y-4 shadow-xl rounded-lg">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-display text-xl font-medium text-ink">
                Executar Laboratório Real via Docker Local
              </h3>
              <button onClick={() => setShowDockerModal(false)} className="text-muted hover:text-ink cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-body leading-relaxed">
              O diretório <code className="text-ink bg-page px-1">docker-lab/</code> sobe um container Linux não-root, isolado em rede interna e exposto apenas em <code className="text-ink bg-page px-1">127.0.0.1:8888</code>.
            </p>
            <div className="relative">
              <pre className="p-4 bg-term text-[#DEDCD6] font-code text-xs overflow-x-auto leading-relaxed rounded-lg">
{`cd docker-lab
docker compose up --build -d

# Acessar shell real do container:
docker exec -it aegis-cyber-lab /bin/bash

# Comparar RAG sem ACL vs com Pre-Filter ACL:
curl -s "http://127.0.0.1:8888/rag/search?secure=false" | jq
curl -s "http://127.0.0.1:8888/rag/search?secure=true" -H "X-User-Role: public" | jq`}
              </pre>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText('cd docker-lab && docker compose up --build -d');
                  setCopiedDocker(true);
                  setTimeout(() => setCopiedDocker(false), 1800);
                }}
                className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-term-raised text-[#EAE8E3] text-xs font-code inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedDocker ? <Check className="w-3 h-3 text-[#56B881]" /> : <Copy className="w-3 h-3" />}
                {copiedDocker ? 'Copiado' : 'Copiar'}
              </button>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setShowDockerModal(false)}
                className="px-4 py-2 bg-strong text-on-strong text-xs tabular-nums cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

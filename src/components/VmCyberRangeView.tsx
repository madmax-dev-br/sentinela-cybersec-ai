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
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2DFD7]">
        <div>
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#C83E2B] font-medium">
            Cyber Range • Sandbox Linux & AI Security
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#141517] mt-1">
            Máquina Virtual Interativa
          </h1>
          <p className="text-sm text-[#52565E] mt-1">
            Audite APIs, servidores MCP, modelos Pickle e logs SIEM diretamente no terminal. Suporta pipes, grep, Tab e histórico.
          </p>
        </div>

        <button
          onClick={() => setShowDockerModal(true)}
          className="self-start lg:self-auto px-4 py-2 bg-white hover:bg-[#EFECE6] border border-[#D4D0C5] text-[#141517] text-xs font-mono-tech inline-flex items-center gap-2 cursor-pointer"
        >
          <Box className="w-3.5 h-3.5" /> DOCKER REAL LOCAL (OPCIONAL)
        </button>
      </div>

      {/* Horizontal Machine Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2DFD7] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2DFD7]">
        {vmEnvironments.map((env) => {
          const solved = env.objectives.filter((o) => capturedFlags.includes(o.flag)).length;
          const active = env.id === selectedVmId;
          return (
            <button
              key={env.id}
              onClick={() => setSelectedVmId(env.id)}
              className={`text-left p-4 transition-colors cursor-pointer relative ${
                active ? 'bg-[#FAF9F6]' : 'hover:bg-[#FAF9F6]/60'
              }`}
            >
              {active && <span className="absolute top-0 inset-x-0 h-[2px] bg-[#C83E2B]" />}
              <div className="flex items-center justify-between text-[11px] font-mono-tech">
                <span className={active ? 'text-[#C83E2B] font-semibold' : 'text-[#5C616B]'}>
                  {env.code}
                </span>
                <span className="text-[#52565E]">
                  {solved}/{env.objectives.length} FLAGS
                </span>
              </div>
              <div className="text-sm font-semibold text-[#141517] mt-1.5 leading-snug">
                {env.name}
              </div>
              <div className="text-[11px] text-[#5C616B] mt-1">
                {env.focus} • {env.difficulty}
              </div>
            </button>
          );
        })}
      </div>

      {/* Flag notification */}
      {flagFeedback && (
        <div
          className={`px-4 py-3 border text-xs font-mono-tech flex items-center justify-between ${
            flagFeedback.ok
              ? 'bg-[#EFF8F2] border-[#1D6F42] text-[#141517]'
              : 'bg-[#FDF2F0] border-[#C83E2B] text-[#141517]'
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
        <div className="xl:col-span-7 bg-[#151618] border border-[#282A2F] flex flex-col">
          {/* Terminal Bar */}
          <div className="px-4 py-2.5 bg-[#1B1D21] border-b border-[#282A2F] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 font-mono-tech text-xs">
              <span className="w-2 h-2 rounded-full bg-[#56B881]" />
              <span className="text-[#EAE8E3] font-medium">
                {vm.username}@{vm.hostname}
              </span>
              <span className="text-[#9EA3AD]">{vm.ip}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => runCommand('help')}
                className="text-[11px] font-mono-tech px-2.5 py-1 bg-[#23252A] hover:bg-[#2E3138] text-[#DEDCD6] cursor-pointer"
              >
                help
              </button>
              <button
                onClick={() => bootVm(vm)}
                className="text-[11px] font-mono-tech px-2.5 py-1 bg-[#23252A] hover:bg-[#2E3138] text-[#DEDCD6] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> reset
              </button>
            </div>
          </div>

          {/* Quick Command Strip */}
          <div className="px-4 py-2 bg-[#111214] border-b border-[#24262B] flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono-tech uppercase text-[#9EA3AD] mr-1">Atalhos:</span>
            {vm.quickCommands.map((qc) => (
              <button
                key={qc.cmd}
                onClick={() => {
                  runCommand(qc.cmd);
                  inputRef.current?.focus();
                }}
                className="text-[11px] font-mono-tech px-2 py-0.5 bg-[#1D1F23] hover:bg-[#292C33] text-[#C5C8CE] border border-[#2C2F36] cursor-pointer"
                title={qc.cmd}
              >
                {qc.label}
              </button>
            ))}
          </div>

          {/* Output + Live Prompt */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="p-4 font-mono-tech text-xs sm:text-[13px] leading-relaxed h-[470px] overflow-y-auto dark-scroll cursor-text space-y-0.5"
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
        <div className="xl:col-span-5 bg-white border border-[#E2DFD7] flex flex-col">
          <div className="px-5 pt-4 border-b border-[#E2DFD7] flex items-center justify-between">
            <div className="flex gap-5">
              <button
                onClick={() => setSideTab('missions')}
                className={`pb-3 text-xs font-mono-tech uppercase tracking-wider border-b-2 cursor-pointer ${
                  sideTab === 'missions'
                    ? 'border-[#141517] text-[#141517] font-semibold'
                    : 'border-transparent text-[#5C616B] hover:text-[#141517]'
                }`}
              >
                Missões ({vmSolvedCount}/{vm.objectives.length})
              </button>
              <button
                onClick={() => setSideTab('network')}
                className={`pb-3 text-xs font-mono-tech uppercase tracking-wider border-b-2 cursor-pointer ${
                  sideTab === 'network'
                    ? 'border-[#141517] text-[#141517] font-semibold'
                    : 'border-transparent text-[#5C616B] hover:text-[#141517]'
                }`}
              >
                Topologia ({vm.hosts.length})
              </button>
            </div>
            <span className="text-[11px] font-mono-tech text-[#5C616B] pb-3">{vm.code}</span>
          </div>

          {sideTab === 'missions' ? (
            <div className="p-5 space-y-4">
              <p className="text-xs text-[#3F434B] leading-relaxed bg-[#FAF9F6] p-3.5 border border-[#EFECE6]">
                <strong className="text-[#141517] block font-mono-tech text-[11px] uppercase mb-1">
                  Briefing
                </strong>
                {vm.briefing}
              </p>

              <div className="divide-y divide-[#EFECE6] max-h-[340px] overflow-y-auto pr-1">
                {vm.objectives.map((obj) => {
                  const done = capturedFlags.includes(obj.flag);
                  return (
                    <div key={obj.id} className="py-3.5 first:pt-1 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-semibold text-[#141517] flex items-start gap-2">
                          <span
                            className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 ${
                              done
                                ? 'bg-[#1D6F42] border-[#1D6F42] text-white'
                                : 'border-[#C9C5BA] bg-white'
                            }`}
                          >
                            {done && <Check className="w-3 h-3" />}
                          </span>
                          <span><FormattedText text={obj.title} /></span>
                        </div>
                        <span className="text-[10px] font-mono-tech text-[#5C616B] shrink-0">
                          +{obj.xp} PTS
                        </span>
                      </div>
                      <p className="text-xs text-[#52565E] pl-6 leading-relaxed"><FormattedText text={obj.description} /></p>
                      <div className="flex items-center gap-3 pl-6 pt-1 text-[11px] font-mono-tech">
                        <button
                          onClick={() => setOpenHintId(openHintId === obj.id ? null : obj.id)}
                          className="text-[#52565E] hover:text-[#141517] underline underline-offset-2 cursor-pointer"
                        >
                          {openHintId === obj.id ? 'Ocultar dica' : 'Dica'}
                        </button>
                        <button
                          onClick={() => setOpenWalkId(openWalkId === obj.id ? null : obj.id)}
                          className="text-[#C83E2B] hover:underline underline-offset-2 cursor-pointer"
                        >
                          {openWalkId === obj.id ? 'Ocultar solução' : 'Passo a passo'}
                        </button>
                      </div>

                      {openHintId === obj.id && (
                        <div className="ml-6 p-2.5 bg-[#FAF9F6] border-l-2 border-[#141517] text-[11px] text-[#2C2F36]">
                          <FormattedText text={obj.hint} />
                        </div>
                      )}
                      {openWalkId === obj.id && (
                        <div className="ml-6 p-2.5 bg-[#FDF2F0] border-l-2 border-[#C83E2B] text-[11px] text-[#2C2F36]">
                          <FormattedText text={obj.walkthrough} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Manual Flag Submit */}
              <div className="pt-3 border-t border-[#E2DFD7] space-y-2">
                <div className="text-[11px] font-mono-tech text-[#5C616B]">
                  VALIDAÇÃO MANUAL (CAPTURA AUTOMÁTICA ATIVA NO TERMINAL)
                </div>
                <div className="flex gap-2">
                  <input
                    value={manualFlag}
                    onChange={(e) => setManualFlag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && submitManualFlag()}
                    placeholder="FLAG{...}"
                    className="flex-1 bg-[#FAF9F6] border border-[#D4D0C5] px-3 py-2 text-xs font-mono-tech text-[#141517] focus:outline-none focus:border-[#141517]"
                  />
                  <button
                    onClick={submitManualFlag}
                    className="px-4 py-2 bg-[#141517] hover:bg-[#2A2C30] text-[#F7F6F2] text-xs font-mono-tech cursor-pointer"
                  >
                    VALIDAR
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-5 space-y-4">
              {vm.hosts.map((host) => (
                <div key={host.ip} className="border border-[#E2DFD7] p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-[#141517]">
                      {host.hostname}
                    </span>
                    <span className="font-mono-tech text-xs text-[#C83E2B]">{host.ip}</span>
                  </div>
                  <div className="text-xs text-[#52565E]">
                    {host.role} — {host.os}
                  </div>
                  <div className="divide-y divide-[#EFECE6] border-t border-[#EFECE6] pt-1">
                    {host.ports.map((p) => (
                      <div
                        key={p.port}
                        className="flex items-center justify-between text-xs font-mono-tech py-1.5"
                      >
                        <span className="text-[#141517]">:{p.port} ({p.service})</span>
                        <span className="text-[#52565E]">{p.version}</span>
                        <span className={p.status === 'open' ? 'text-[#1D6F42]' : 'text-[#B45309]'}>
                          {p.status.toUpperCase()}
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
        <div className="fixed inset-0 z-50 bg-[#141517]/60 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#D4D0C5] max-w-xl w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
              <h3 className="font-editorial text-xl font-medium text-[#141517]">
                Executar Laboratório Real via Docker Local
              </h3>
              <button onClick={() => setShowDockerModal(false)} className="text-[#5C616B] hover:text-[#141517] cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#3F434B] leading-relaxed">
              O diretório <code className="text-[#141517] bg-[#F7F6F2] px-1">docker-lab/</code> sobe um container Linux não-root, isolado em rede interna e exposto apenas em <code className="text-[#141517] bg-[#F7F6F2] px-1">127.0.0.1:8888</code>.
            </p>
            <div className="relative">
              <pre className="p-4 bg-[#151618] text-[#DEDCD6] font-mono-tech text-xs overflow-x-auto leading-relaxed">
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
                className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-[#25272C] text-[#EAE8E3] text-[11px] font-mono-tech inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedDocker ? <Check className="w-3 h-3 text-[#56B881]" /> : <Copy className="w-3 h-3" />}
                {copiedDocker ? 'Copiado' : 'Copiar'}
              </button>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setShowDockerModal(false)}
                className="px-4 py-2 bg-[#141517] text-[#F7F6F2] text-xs font-mono-tech cursor-pointer"
              >
                FECHAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

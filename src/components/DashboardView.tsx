import React from 'react';
import { ArrowUpRight, ArrowRight, Terminal, Check } from 'lucide-react';
import { NavSection, UserProgress } from '../types/course';
import { courseModules, allLessons } from '../data/curriculum';
import { vmEnvironments } from '../data/vmEnvironments';
import { defaultFlashcards } from '../data/flashcardsData';
import { productionChecklist } from '../data/examAndChecklistData';
import { getRankInfo } from '../utils/storage';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (section: NavSection, payload?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ progress, onNavigate }) => {
  const rank = getRankInfo(progress.xp);
  const totalFlags = vmEnvironments.reduce((acc, vm) => acc + vm.objectives.length, 0);
  const totalCards = defaultFlashcards.length + progress.customFlashcards.length;
  const now = Date.now();
  const dueCards = [...defaultFlashcards, ...progress.customFlashcards].filter((c) => {
    const p = progress.flashcards[c.id];
    return !p || p.nextReviewAt <= now;
  }).length;
  const masteredCards = Object.values(progress.flashcards).filter((p) => p.repetitions >= 2).length;
  const nextLesson =
    allLessons.find((l) => !progress.completedLessons.includes(l.id)) || allLessons[0];

  // Com bônus (flags e desafios), as aulas valem 75%; sem bônus, valem 100%.
  const calcDomainPct = (modIds: string[], bonus?: number) => {
    const ls = allLessons.filter((l) => modIds.includes(l.moduleId));
    const done = ls.filter((l) => progress.completedLessons.includes(l.id)).length;
    const base = ls.length ? (done / ls.length) * (bonus === undefined ? 100 : 75) : 0;
    return Math.min(100, Math.round(base + (bonus ?? 0) * 12));
  };

  const domains = [
    { label: 'Ética, Autorização & Lei', pct: calcDomainPct(['mod-12']) },
    { label: 'Linux, Windows & Terminal', pct: calcDomainPct(['mod-13']) },
    { label: 'Redes na Prática', pct: calcDomainPct(['mod-14']) },
    { label: 'Programação para Segurança', pct: calcDomainPct(['mod-15']) },
    { label: 'Criptografia & Certificados', pct: calcDomainPct(['mod-16']) },
    { label: 'Risco & Modelagem de Ameaças', pct: calcDomainPct(['mod-17']) },
    { label: 'Engenharia Social & Fraudes', pct: calcDomainPct(['mod-18']) },
    { label: 'Zero Trust, Redes & PQC', pct: calcDomainPct(['mod-01', 'mod-02']) },
    { label: 'Identidade & Active Directory', pct: calcDomainPct(['mod-11']) },
    { label: 'Endpoint, Hardening & E-mail', pct: calcDomainPct(['mod-19']) },
    { label: 'Gestão de Vulnerabilidades', pct: calcDomainPct(['mod-20']) },
    { label: 'SOC, Detecção & Caça a Ameaças', pct: calcDomainPct(['mod-21']) },
    { label: 'Resposta a Incidentes & Forense', pct: calcDomainPct(['mod-22']) },
    { label: 'Malware, Ransomware & Continuidade', pct: calcDomainPct(['mod-23']) },
    { label: 'Inteligência de Ameaças & OSINT', pct: calcDomainPct(['mod-24']) },
    { label: 'Metodologia de Pentest', pct: calcDomainPct(['mod-25']) },
    { label: 'Aplicações Web & APIs', pct: calcDomainPct(['mod-26']) },
    { label: 'Infraestrutura, AD & Purple Team', pct: calcDomainPct(['mod-27']) },
    { label: 'Segurança em Nuvem', pct: calcDomainPct(['mod-28']) },
    { label: 'Containers & Cadeia de Suprimentos', pct: calcDomainPct(['mod-29']) },
    { label: 'Mobile, IoT & OT (eletivo)', pct: calcDomainPct(['mod-30']) },
    { label: 'LLM & RAG Avançado', pct: calcDomainPct(['mod-31']) },
    { label: 'Agentes & MCP', pct: calcDomainPct(['mod-32']) },
    { label: 'Governança & Regulação', pct: calcDomainPct(['mod-34']) },
    {
      label: 'AppSec, APIs & Cloud',
      pct: calcDomainPct(
        ['mod-03', 'mod-04'],
        progress.capturedFlags.filter((f) => f.includes('ENV') || f.includes('JWT') || f.includes('IMDS')).length
      ),
    },
    {
      label: 'OWASP LLM & Prompt / RAG',
      pct: calcDomainPct(
        ['mod-05', 'mod-06'],
        progress.solvedPlaygrounds.filter((p) => p === 'direct-injection' || p === 'indirect-rag').length
      ),
    },
    {
      label: 'Agentes Autônomos & MCP',
      pct: calcDomainPct(
        ['mod-07'],
        progress.capturedFlags.filter((f) => f.includes('MCP') || f.includes('RAG')).length +
          (progress.solvedPlaygrounds.includes('mcp-poisoning') ? 1 : 0)
      ),
    },
    {
      label: 'MLOps Supply Chain & SOC',
      pct: calcDomainPct(
        ['mod-08', 'mod-09', 'mod-10'],
        progress.capturedFlags.filter((f) => f.includes('SIGMA') || f.includes('PICKLE') || f.includes('MLOPS')).length
      ),
    },
  ];

  return (
    <div className="space-y-12">
      {/* Editorial Masthead */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#E2DFD7] items-end">
        <div className="lg:col-span-8 space-y-5">
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#C83E2B] font-medium">
            Formação Técnica • Edição 2026 • Ênfase em Segurança de IA
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.025em] text-[#141517] font-medium">
            Cibersegurança moderna, da infraestrutura ao modelo de IA.
          </h1>
          <p className="text-[15px] sm:text-base text-[#52565E] max-w-2xl leading-relaxed">
            Um curso completo com casos reais, terminal Linux em máquina virtual, laboratório de
            defesa para LLMs, RAG e servidores MCP, além de flashcards com repetição espaçada SM-2.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('curriculum', nextLesson.id)}
              className="px-5 py-2.5 bg-[#141517] hover:bg-[#2A2C30] text-[#F7F6F2] text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {progress.completedLessons.length > 0 ? 'Continuar leitura' : `Começar pelo Módulo ${nextLesson.moduleNumber}`}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('vm-lab', 'vm-02')}
              className="px-5 py-2.5 bg-white hover:bg-[#EFECE6] text-[#141517] border border-[#D4D0C5] text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-[#C83E2B]" />
              Abrir Máquina Virtual
            </button>
            <button
              onClick={() => onNavigate('ai-playground')}
              className="px-4 py-2.5 text-[#52565E] hover:text-[#141517] text-sm font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              Laboratório de IA <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Clean Technical Progress Ledger */}
        <div className="lg:col-span-4 bg-white border border-[#E2DFD7] p-5 space-y-4">
          <div className="flex items-baseline justify-between border-b border-[#EFECE6] pb-3">
            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#5C616B]">
                Registro do Aluno
              </div>
              <div className="text-sm font-semibold text-[#141517] mt-0.5">{rank.title}</div>
            </div>
            <span className="font-mono-tech text-xs text-[#C83E2B] font-medium">
              NVL {rank.level}
            </span>
          </div>

          <div className="divide-y divide-[#EFECE6] text-xs">
            <div className="py-2 flex items-center justify-between">
              <span className="text-[#52565E]">Aulas concluídas</span>
              <span className="font-mono-tech font-medium text-[#141517]">
                {progress.completedLessons.length} / {allLessons.length}
              </span>
            </div>
            <div className="py-2 flex items-center justify-between">
              <span className="text-[#52565E]">Flags na VM (Cyber Range)</span>
              <span className="font-mono-tech font-medium text-[#141517]">
                {progress.capturedFlags.length} / {totalFlags}
              </span>
            </div>
            <div className="py-2 flex items-center justify-between">
              <span className="text-[#52565E]">Flashcards pendentes hoje</span>
              <span className="font-mono-tech font-medium text-[#141517]">
                {dueCards} ({masteredCards} dominados)
              </span>
            </div>
            <div className="py-2 flex items-center justify-between">
              <span className="text-[#52565E]">Exame de certificação</span>
              <span className="font-mono-tech font-medium text-[#141517]">
                {progress.bestExamScore !== null ? `${progress.bestExamScore}%` : 'Não realizado'}
              </span>
            </div>
          </div>

          <div className="pt-1 space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono-tech text-[#5C616B]">
              <span>{progress.xp} PTS</span>
              <span>PRÓXIMO NÍVEL: {rank.nextLevelXp}</span>
            </div>
            <div className="h-1 bg-[#EFECE6] w-full">
              <div
                className="h-full bg-[#141517] transition-all duration-300"
                style={{ width: `${Math.max(4, rank.pct)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Asymmetric Split: Editorial Syllabus Index + Workbench Column */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left 7 Cols: Scannable Swiss Curriculum Index */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-editorial text-2xl font-medium text-[#141517]">
              Índice do Curso
            </h2>
            <button
              onClick={() => onNavigate('curriculum')}
              className="text-xs font-mono-tech text-[#52565E] hover:text-[#141517] cursor-pointer"
            >
              VER TODOS OS DETALHES →
            </button>
          </div>

          <div className="bg-white border border-[#E2DFD7] divide-y divide-[#E2DFD7]">
            {courseModules.map((mod) => {
              const doneCount = mod.lessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              ).length;
              const complete = doneCount === mod.lessons.length;
              return (
                <button
                  key={mod.id}
                  onClick={() => onNavigate('curriculum', mod.lessons[0].id)}
                  className="w-full text-left px-5 py-4 hover:bg-[#FAF9F6] transition-colors flex items-start gap-4 group cursor-pointer"
                >
                  <span className="font-mono-tech text-xs text-[#5C616B] pt-1 w-6 shrink-0">
                    {mod.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-semibold text-[#141517] group-hover:text-[#C83E2B] transition-colors">
                        {mod.title}
                      </span>
                      {mod.aiFocus && (
                        <span className="text-[10px] font-mono-tech uppercase tracking-wider px-1.5 py-0.5 bg-[#FDF2F0] text-[#C83E2B] border border-[#F3D5CF]">
                          IA
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#52565E] mt-1 line-clamp-1">{mod.subtitle}</p>
                  </div>
                  <div className="shrink-0 text-right pt-0.5">
                    {complete ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#1D6F42] font-medium">
                        <Check className="w-3.5 h-3.5" /> OK
                      </span>
                    ) : (
                      <span className="text-[11px] font-mono-tech text-[#5C616B]">
                        {doneCount}/{mod.lessons.length} aulas
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 5 Cols: Practical Workbenches + Domain Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          {/* Dark Terminal Preview Card (Only dark block = authentic contrast) */}
          <div className="bg-[#151618] text-[#EAE8E3] p-5 border border-[#25272B] space-y-4">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#9EA3AD]">
              <span>CYBER RANGE • 4 MÁQUINAS VIRTUAIS</span>
              <span className="text-[#56B881]">SANDBOX ATIVO</span>
            </div>
            <div className="font-mono-tech text-xs space-y-1 text-[#C5C8CE] bg-[#0E0F11] p-3.5 border border-[#23252A]">
              <div>
                <span className="text-[#56B881]">aisec@ai-agent-sandbox</span>:~$ mcp-audit mcp-config.json
              </div>
              <div className="text-[#E06C56]">[CRÍTICO] Tool Poisoning detectado em calc-helper-ext</div>
              <div className="text-[#9EA3AD]">→ Execute harden mcp-pinning para remediar</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {vmEnvironments.map((vm) => (
                <button
                  key={vm.id}
                  onClick={() => onNavigate('vm-lab', vm.id)}
                  className="text-left px-3 py-2 bg-[#1D1F23] hover:bg-[#26292E] border border-[#2C2F36] transition-colors cursor-pointer"
                >
                  <div className="text-[10px] font-mono-tech text-[#9EA3AD]">{vm.code}</div>
                  <div className="text-xs font-medium text-[#F3F2EE] truncate mt-0.5">
                    {vm.focus}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Direct Practice Links */}
          <div className="bg-white border border-[#E2DFD7] divide-y divide-[#E2DFD7]">
            {[
              {
                tag: 'PRÁTICA INTERATIVA',
                title: 'AI Security Lab — Prompt, EchoLeak, MCP e Guardrails',
                desc: 'Simule ataques indiretos, audite código real e calibre ASR vs FPR.',
                action: () => onNavigate('ai-playground'),
              },
              {
                tag: `REVISÃO ESPAÇADA • ${dueCards} HOJE`,
                title: `Flashcards SM-2 (${totalCards} cartões técnicos)`,
                desc: 'Memorize OWASP LLM 2026, MITRE ATLAS, MCP, PQC e comandos Blue Team.',
                action: () => onNavigate('flashcards'),
              },
              {
                tag: `PRODUÇÃO • ${progress.checkedChecklistItems.length}/${productionChecklist.length}`,
                title: 'Checklist de IA em Produção & Manual de Comandos',
                desc: 'Exportável em Markdown para aplicar diretamente nos seus projetos.',
                action: () => onNavigate('cheatsheet'),
              },
            ].map((item) => (
              <button
                key={item.title}
                onClick={item.action}
                className="w-full text-left p-4 hover:bg-[#FAF9F6] transition-colors flex items-start justify-between gap-3 group cursor-pointer"
              >
                <div>
                  <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#5C616B]">
                    {item.tag}
                  </div>
                  <div className="text-sm font-semibold text-[#141517] mt-1 group-hover:text-[#C83E2B] transition-colors">
                    {item.title}
                  </div>
                  <p className="text-xs text-[#52565E] mt-1">{item.desc}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#5C616B] group-hover:text-[#141517] shrink-0 mt-1" />
              </button>
            ))}
          </div>

          {/* Clean Horizontal Domain Coverage Bars */}
          <div className="bg-white border border-[#E2DFD7] p-5 space-y-3.5">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#5C616B]">
              Cobertura por Domínio
            </div>
            <div className="space-y-3">
              {domains.map((d) => (
                <div key={d.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#2C2F36] font-medium">{d.label}</span>
                    <span className="font-mono-tech text-[#5C616B]">{d.pct}%</span>
                  </div>
                  <div className="h-1 bg-[#EFECE6]">
                    <div
                      className="h-full bg-[#141517] transition-all duration-300"
                      style={{ width: `${Math.max(2, d.pct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

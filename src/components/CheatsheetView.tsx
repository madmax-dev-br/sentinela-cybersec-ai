import React, { useState } from 'react';
import { Download, Copy, Check, Search } from 'lucide-react';
import { productionChecklist, commandCheatSheet } from '../data/examAndChecklistData';
import { FormattedText } from './FormattedText';

interface CheatsheetViewProps {
  checkedItems: string[];
  onToggleChecklistItem: (id: string) => void;
}

export const CheatsheetView: React.FC<CheatsheetViewProps> = ({
  checkedItems,
  onToggleChecklistItem,
}) => {
  const [tab, setTab] = useState<'checklist' | 'commands'>('checklist');
  const [search, setSearch] = useState('');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const domains = Array.from(new Set(productionChecklist.map((i) => i.domain)));
  const completionPct = Math.round((checkedItems.length / productionChecklist.length) * 100);

  const exportMarkdown = () => {
    const lines = [
      '# Checklist de Segurança em Produção — Cibersegurança Moderna & IA (Sentinela)',
      `Progresso: ${checkedItems.length}/${productionChecklist.length} (${completionPct}%)\n`,
    ];
    for (const d of domains) {
      lines.push(`## ${d}`);
      for (const item of productionChecklist.filter((i) => i.domain === d)) {
        const mark = checkedItems.includes(item.id) ? 'x' : ' ';
        lines.push(`- [${mark}] **[${item.severity}] ${item.title}** — ${item.detail}`);
      }
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sentinela-ai-security-checklist.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2DFD7]">
        <div>
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#C83E2B] font-medium">
            Manual Operacional de Engenharia
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#141517] mt-1">
            Checklist de Produção & Referência Rápida
          </h1>
        </div>

        <div className="flex border border-[#D4D0C5]">
          <button
            onClick={() => setTab('checklist')}
            className={`px-4 py-2 text-xs font-mono-tech cursor-pointer ${
              tab === 'checklist' ? 'bg-[#141517] text-[#F7F6F2]' : 'bg-white text-[#52565E]'
            }`}
          >
            CHECKLIST ({completionPct}%)
          </button>
          <button
            onClick={() => setTab('commands')}
            className={`px-4 py-2 text-xs font-mono-tech cursor-pointer ${
              tab === 'commands' ? 'bg-[#141517] text-[#F7F6F2]' : 'bg-white text-[#52565E]'
            }`}
          >
            COMANDOS CLI
          </button>
        </div>
      </div>

      {tab === 'checklist' ? (
        <div className="space-y-6">
          <div className="bg-white border border-[#E2DFD7] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[240px] space-y-2">
              <div className="flex justify-between text-xs font-mono-tech">
                <span className="text-[#52565E]">PRONTIDÃO PARA PRODUÇÃO</span>
                <span className="text-[#141517] font-semibold">
                  {checkedItems.length} / {productionChecklist.length} ({completionPct}%)
                </span>
              </div>
              <div className="h-1.5 bg-[#EFECE6]">
                <div className="h-full bg-[#141517] transition-all" style={{ width: `${completionPct}%` }} />
              </div>
            </div>
            <button
              onClick={exportMarkdown}
              className="px-4 py-2 bg-[#141517] hover:bg-[#2A2C30] text-[#F7F6F2] text-xs font-mono-tech inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> EXPORTAR (.MD)
            </button>
          </div>

          {domains.map((domain) => {
            const items = productionChecklist.filter((i) => i.domain === domain);
            return (
              <div key={domain} className="bg-white border border-[#E2DFD7]">
                <div className="px-5 py-3.5 border-b border-[#EFECE6] bg-[#FAF9F6]">
                  <h2 className="text-xs font-mono-tech uppercase tracking-wider font-semibold text-[#141517]">
                    {domain}
                  </h2>
                </div>
                <div className="divide-y divide-[#EFECE6]">
                  {items.map((item) => {
                    const checked = checkedItems.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => onToggleChecklistItem(item.id)}
                        className="w-full text-left px-5 py-4 hover:bg-[#FAF9F6] flex items-start gap-3.5 transition-colors cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-[#1D6F42] border-[#1D6F42] text-white'
                              : 'border-[#C9C5BA] bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm font-semibold ${
                                checked ? 'text-[#5C616B] line-through' : 'text-[#141517]'
                              }`}
                            >
                              <FormattedText text={item.title} />
                            </span>
                            <span
                              className={`text-[10px] font-mono-tech px-1.5 py-0.5 border ${
                                item.severity === 'Crítico'
                                  ? 'bg-[#FDF2F0] text-[#C83E2B] border-[#F3D5CF]'
                                  : item.severity === 'Alto'
                                  ? 'bg-[#FEF9EE] text-[#B45309] border-[#F3E2BA]'
                                  : 'bg-[#F7F6F2] text-[#52565E] border-[#E2DFD7]'
                              }`}
                            >
                              {item.severity.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs text-[#52565E] mt-1 leading-relaxed"><FormattedText text={item.detail} /></p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="relative max-w-md">
            <Search className="w-3.5 h-3.5 text-[#5C616B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar comando (nmap, promptfoo, snyk-agent-scan, sigma)..."
              className="w-full bg-white border border-[#D4D0C5] pl-9 pr-3 py-2 text-xs text-[#141517] placeholder:text-[#5C616B] focus:outline-none focus:border-[#141517]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {commandCheatSheet.map((group) => {
              const filtered = group.commands.filter(
                (c) =>
                  !search.trim() ||
                  c.cmd.toLowerCase().includes(search.toLowerCase()) ||
                  c.desc.toLowerCase().includes(search.toLowerCase())
              );
              if (filtered.length === 0) return null;
              return (
                <div key={group.category} className="bg-white border border-[#E2DFD7] p-5 space-y-3">
                  <h2 className="text-xs font-mono-tech uppercase tracking-wider font-semibold text-[#C83E2B]">
                    {group.category}
                  </h2>
                  <div className="space-y-2.5">
                    {filtered.map((item) => (
                      <div key={item.cmd} className="border border-[#E2DFD7]">
                        <div className="bg-[#151618] px-3 py-2 flex items-center justify-between gap-2">
                          <code className="text-xs font-mono-tech text-[#EAE8E3] break-all">
                            $ {item.cmd}
                          </code>
                          <button
                            onClick={() => {
                              navigator.clipboard?.writeText(item.cmd);
                              setCopiedCmd(item.cmd);
                              setTimeout(() => setCopiedCmd(null), 1500);
                            }}
                            className="text-[#A3A8B2] hover:text-white shrink-0 cursor-pointer"
                            title="Copiar comando"
                          >
                            {copiedCmd === item.cmd ? (
                              <Check className="w-3.5 h-3.5 text-[#56B881]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <p className="text-xs text-[#52565E] p-2.5 bg-[#FAF9F6]"><FormattedText text={item.desc} /></p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-line">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            Checklist de Produção & Referência Rápida
          </h1>
        </div>

        <div className="flex border border-line-strong rounded-lg overflow-hidden">
          <button
            onClick={() => setTab('checklist')}
            className={`px-4 py-2 text-xs tabular-nums cursor-pointer ${
              tab === 'checklist' ? 'bg-strong text-on-strong' : 'bg-surface text-soft'
            }`}
          >
            Checklist ({completionPct}%)
          </button>
          <button
            onClick={() => setTab('commands')}
            className={`px-4 py-2 text-xs tabular-nums cursor-pointer ${
              tab === 'commands' ? 'bg-strong text-on-strong' : 'bg-surface text-soft'
            }`}
          >
            Comandos
          </button>
        </div>
      </div>

      {tab === 'checklist' ? (
        <div className="space-y-6">
          <div className="panel p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[240px] space-y-2">
              <div className="flex justify-between text-xs tabular-nums">
                <span className="text-soft">Prontidão para produção</span>
                <span className="text-ink font-semibold">
                  {checkedItems.length} / {productionChecklist.length} ({completionPct}%)
                </span>
              </div>
              <div className="h-1.5 bg-track">
                <div className="h-full bg-strong transition-all" style={{ width: `${completionPct}%` }} />
              </div>
            </div>
            <button
              onClick={exportMarkdown}
              className="px-4 py-2 bg-strong hover:bg-strong-hover text-on-strong text-xs tabular-nums inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Exportar em Markdown
            </button>
          </div>

          {domains.map((domain) => {
            const items = productionChecklist.filter((i) => i.domain === domain);
            return (
              <div key={domain} className="bg-surface border border-line rounded-lg">
                <div className="px-5 py-3.5 border-b border-line bg-sunk">
                  <h2 className="text-xs tabular-nums font-semibold text-ink">
                    {domain}
                  </h2>
                </div>
                <div className="divide-y divide-line">
                  {items.map((item) => {
                    const checked = checkedItems.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => onToggleChecklistItem(item.id)}
                        className="w-full text-left px-5 py-4 hover:bg-sunk flex items-start gap-3.5 transition-colors cursor-pointer rounded-none"
                      >
                        <span
                          className={`rounded mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-ok-fill border-ok text-white'
                              : 'border-line-strong bg-surface'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm font-semibold ${
                                checked ? 'text-muted line-through' : 'text-ink'
                              }`}
                            >
                              <FormattedText text={item.title} />
                            </span>
                            <span
                              className={`rounded text-xs tabular-nums px-1.5 py-0.5 border ${
                                item.severity === 'Crítico'
                                  ? 'bg-bad-bg text-bad border-bad-line'
                                  : item.severity === 'Alto'
                                  ? 'bg-warn-bg text-warn border-warn-line'
                                  : 'bg-page text-soft border-line'
                              }`}
                            >
                              {item.severity}
                            </span>
                          </div>
                          <p className="text-xs text-soft mt-1 leading-relaxed"><FormattedText text={item.detail} /></p>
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
            <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar comando (nmap, promptfoo, snyk-agent-scan, sigma)..."
              className="w-full bg-surface border border-line-strong pl-9 pr-3 py-2 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-strong rounded-lg"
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
                <div key={group.category} className="panel p-5 space-y-3">
                  <h2 className="text-xs tabular-nums font-semibold text-ink">
                    {group.category}
                  </h2>
                  <div className="space-y-2.5">
                    {filtered.map((item) => (
                      <div key={item.cmd} className="border border-line rounded-lg">
                        <div className="bg-term px-3 py-2 flex items-center justify-between gap-2 rounded-lg">
                          <code className="text-xs font-code text-[#EAE8E3] break-all">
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
                        <p className="text-xs text-soft p-2.5 bg-sunk rounded-lg"><FormattedText text={item.desc} /></p>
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

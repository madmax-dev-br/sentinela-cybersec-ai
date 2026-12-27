import React, { useState, useEffect, useMemo } from 'react';
import { RotateCw, Plus, Search, Grid, Play, X, Trash2 } from 'lucide-react';
import { FlashcardItem, FlashcardProgress } from '../types/course';
import { defaultFlashcards } from '../data/flashcardsData';
import { courseModules } from '../data/curriculum';
import { formatNextIntervalPreview } from '../utils/sm2';
import { FormattedText } from './FormattedText';

interface FlashcardsViewProps {
  initialModuleFilter?: string;
  flashcardProgress: Record<string, FlashcardProgress>;
  customFlashcards: FlashcardItem[];
  onRateCard: (cardId: string, rating: 1 | 2 | 3 | 4) => void;
  onAddCustomCard: (card: FlashcardItem) => void;
  onDeleteCustomCard: (cardId: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  initialModuleFilter,
  flashcardProgress,
  customFlashcards,
  onRateCard,
  onAddCustomCard,
  onDeleteCustomCard,
}) => {
  const [mode, setMode] = useState<'study' | 'browse'>('study');
  const [moduleFilter, setModuleFilter] = useState<string>(initialModuleFilter || 'all');
  const [statusFilter, setStatusFilter] = useState<'due' | 'all' | 'mastered'>('due');
  const [search, setSearch] = useState('');
  const [flipped, setFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newExample, setNewExample] = useState('');
  const [newModuleId, setNewModuleId] = useState('mod-05');

  useEffect(() => {
    if (initialModuleFilter && initialModuleFilter.startsWith('mod-')) {
      setModuleFilter(initialModuleFilter);
      setStatusFilter('all');
    }
  }, [initialModuleFilter]);

  const allCards = useMemo(() => [...customFlashcards, ...defaultFlashcards], [customFlashcards]);
  const now = Date.now();

  const filteredCards = useMemo(() => {
    return allCards.filter((card) => {
      if (moduleFilter !== 'all' && card.moduleId !== moduleFilter) return false;
      const prog = flashcardProgress[card.id];
      if (statusFilter === 'due' && prog && prog.nextReviewAt > now) return false;
      if (statusFilter === 'mastered' && (!prog || prog.repetitions < 2)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          card.front.toLowerCase().includes(q) ||
          card.back.toLowerCase().includes(q) ||
          card.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [allCards, moduleFilter, statusFilter, search, flashcardProgress, now]);

  const safeIndex = filteredCards.length > 0 ? cardIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIndex];

  const handleRate = (rating: 1 | 2 | 3 | 4) => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);
    setFlipped(false);
    if (statusFilter !== 'due') {
      setCardIndex((prev) => (prev + 1) % Math.max(1, filteredCards.length));
    }
  };

  useEffect(() => {
    if (mode !== 'study' || showAddModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        handleRate(Number(e.key) as 1 | 2 | 3 | 4);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, flipped, showAddModal, activeCard]);

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    const mod = courseModules.find((m) => m.id === newModuleId);
    onAddCustomCard({
      id: `custom-${Date.now()}`,
      moduleId: newModuleId,
      category: mod ? `M${mod.number} • Personalizado` : 'Personalizado',
      difficulty: 'Prático',
      front: newFront.trim(),
      back: newBack.trim(),
      example: newExample.trim() || undefined,
      tags: ['Personalizado'],
      custom: true,
    });
    setNewFront('');
    setNewBack('');
    setNewExample('');
    setShowAddModal(false);
  };

  const totalDue = allCards.filter((c) => {
    const p = flashcardProgress[c.id];
    return !p || p.nextReviewAt <= now;
  }).length;
  const totalMastered = allCards.filter((c) => (flashcardProgress[c.id]?.repetitions ?? 0) >= 2).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-line">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            Flashcards de Retenção
          </h1>
          <p className="text-sm text-soft mt-1">
            Estude com fichas de revisão espaçada cobrindo OWASP LLM 2026, MITRE ATLAS, MCP, PQC, AppSec e Blue Team.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setMode(mode === 'study' ? 'browse' : 'study')}
            className="px-3.5 py-2 bg-surface border border-line-strong hover:bg-track text-ink text-xs tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
          >
            {mode === 'study' ? <Grid className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {mode === 'study' ? 'Ver todos em grade' : 'Modo estudo'}
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 bg-strong hover:bg-strong-hover text-on-strong text-xs tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Nova ficha
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="panel p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setCardIndex(0);
              setFlipped(false);
            }}
            className="bg-sunk border border-line-strong px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-strong rounded-lg"
          >
            <option value="all">Todos os Módulos ({allCards.length})</option>
            {courseModules.map((m) => (
              <option key={m.id} value={m.id}>
                M{m.number} — {m.title.slice(0, 38)}
              </option>
            ))}
          </select>

          <div className="flex border border-line-strong rounded-lg overflow-hidden">
            {[
              { id: 'due' as const, label: `Revisar (${totalDue})` },
              { id: 'all' as const, label: `Todos (${allCards.length})` },
              { id: 'mastered' as const, label: `Dominados (${totalMastered})` },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => {
                  setStatusFilter(st.id);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className={`px-3 py-1.5 text-xs tabular-nums cursor-pointer ${
                  statusFilter === st.id
                    ? 'bg-strong text-on-strong'
                    : 'bg-surface text-soft hover:text-ink'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCardIndex(0);
            }}
            placeholder="Filtrar tag ou termo..."
            className="bg-sunk border border-line-strong pl-8 pr-3 py-1.5 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-strong w-48 rounded-lg"
          />
        </div>
      </div>

      {/* STUDY MODE — Physical Index Card */}
      {mode === 'study' ? (
        activeCard ? (
          <div className="max-w-[760px] mx-auto space-y-5 pt-2">
            <div className="flex items-center justify-between text-xs tabular-nums text-muted">
              <span>
                Ficha {safeIndex + 1} de {filteredCards.length}, {activeCard.category}
              </span>
              <span>Espaço vira, 1 a 4 avalia</span>
            </div>

            <div
              onClick={() => setFlipped((f) => !f)}
              className="perspective-1200 cursor-pointer select-none"
            >
              <div
                className={`relative w-full min-h-[340px] transition-transform duration-500 transform-style-3d ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT — Crisp Ruled Index Card */}
                <div className="absolute inset-0 backface-hidden bg-surface border border-line-strong border-t-4 border-t-beacon rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-[0_6px_24px_rgba(20,21,23,0.06)]">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className="text-link font-semibold">
                      Pergunta • {activeCard.difficulty}
                    </span>
                    <div className="flex gap-1.5">
                      {activeCard.tags.slice(0, 3).map((t) => (
                        <span key={t} className="px-1.5 py-0.5 bg-page border border-line text-soft rounded-lg">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="my-auto py-6 text-center">
                    <h2 className="font-display text-2xl sm:text-[28px] leading-snug text-ink font-medium">
                      <FormattedText text={activeCard.front} />
                    </h2>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-xs tabular-nums text-muted">
                    <RotateCw className="w-3 h-3" />
                    Clique ou aperte espaço para virar
                  </div>
                </div>

                {/* BACK */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-sunk border border-strong border-t-4 border-t-ok rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-[0_6px_24px_rgba(20,21,23,0.08)] overflow-y-auto">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className="text-ok font-semibold ">
                      Resposta
                    </span>
                    <span className="text-muted">{activeCard.category}</span>
                  </div>

                  <div className="space-y-3 my-4">
                    <p className="text-base sm:text-[17px] text-ink whitespace-pre-line leading-relaxed">
                      <FormattedText text={activeCard.back} />
                    </p>
                    {activeCard.example && (
                      <div className="p-3 bg-term text-[#DEDCD6] text-xs font-code rounded-lg">
                        <span className="text-[#56B881]">Exemplo:</span> {activeCard.example}
                      </div>
                    )}
                    {activeCard.tip && (
                      <div className="p-3 bg-surface border-l-2 border-bad text-xs text-body">
                        <strong className="text-ink">Nota prática:</strong>{' '}
                        <FormattedText text={activeCard.tip} />
                      </div>
                    )}
                  </div>

                  <div className="text-center text-xs tabular-nums text-muted">
                    Diga abaixo se foi fácil lembrar para agendar a próxima revisão
                  </div>
                </div>
              </div>
            </div>

            {flipped ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { rating: 1 as const, label: '1. Errei', border: 'border-bad hover:bg-bad-bg' },
                  { rating: 2 as const, label: '2. Difícil', border: 'border-warn hover:bg-warn-bg' },
                  { rating: 3 as const, label: '3. Bom', border: 'border-strong hover:bg-track' },
                  { rating: 4 as const, label: '4. Fácil', border: 'border-ok hover:bg-ok-bg' },
                ].map((btn) => (
                  <button
                    key={btn.rating}
                    onClick={() => handleRate(btn.rating)}
                    className={`rounded-lg p-3 bg-surface border ${btn.border} text-center transition-colors cursor-pointer`}
                  >
                    <div className="text-xs font-semibold text-ink">{btn.label}</div>
                    <div className="text-xs tabular-nums text-muted mt-0.5">
                      {formatNextIntervalPreview(flashcardProgress[activeCard.id], btn.rating)}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => setFlipped(true)}
                  className="px-6 py-2.5 bg-strong hover:bg-strong-hover text-on-strong text-xs tabular-nums cursor-pointer"
                >
                  Mostrar Resposta (Espaço)
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-xl mx-auto text-center p-10 panel space-y-4">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Fila de revisão concluída
            </h2>
            <p className="text-sm text-soft">
              Todas as fichas agendadas para hoje neste filtro foram revisadas. Altere o filtro para "Todos" caso queira praticar novamente agora.
            </p>
            <button
              onClick={() => setStatusFilter('all')}
              className="px-5 py-2.5 bg-strong text-on-strong text-xs tabular-nums cursor-pointer"
            >
              Estudar todos os cartões
            </button>
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCards.map((card) => {
            const prog = flashcardProgress[card.id];
            const mastered = (prog?.repetitions ?? 0) >= 2;
            return (
              <div key={card.id} className="p-4 bg-surface border border-line flex flex-col justify-between space-y-3 rounded-lg">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className="text-muted">{card.category}</span>
                    <div className="flex items-center gap-2">
                      <span className={mastered ? 'text-ok font-semibold' : 'text-warn'}>
                        {mastered ? 'Dominado' : 'Revisar'}
                      </span>
                      {card.custom && (
                        <button onClick={() => onDeleteCustomCard(card.id)} className="text-bad cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-ink">
                    <FormattedText text={card.front} />
                  </h3>
                  <p className="text-xs text-soft whitespace-pre-line leading-relaxed border-t border-line pt-2">
                    <FormattedText text={card.back} />
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {card.tags.map((t) => (
                    <span key={t} className="text-xs tabular-nums px-1.5 py-0.5 bg-page text-soft">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Card Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#070D1C]/70 backdrop-blur-[2px] flex items-center justify-center p-4">
          <form onSubmit={handleCreateCard} className="bg-surface border border-line-strong max-w-lg w-full p-6 space-y-4 shadow-xl rounded-lg">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-display text-xl font-medium text-ink">Nova Ficha de Estudo</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-muted hover:text-ink cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs tabular-nums text-muted block mb-1">Módulo</label>
                <select
                  value={newModuleId}
                  onChange={(e) => setNewModuleId(e.target.value)}
                  className="w-full bg-sunk border border-line-strong px-3 py-2 text-sm text-ink rounded-lg"
                >
                  {courseModules.map((m) => (
                    <option key={m.id} value={m.id}>
                      M{m.number} — {m.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs tabular-nums text-muted block mb-1">Frente (Pergunta)</label>
                <textarea
                  required
                  rows={2}
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  className="w-full bg-sunk border border-line-strong p-3 text-sm text-ink rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs tabular-nums text-muted block mb-1">Verso (Resposta)</label>
                <textarea
                  required
                  rows={3}
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  className="w-full bg-sunk border border-line-strong p-3 text-sm text-ink rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs tabular-nums text-muted block mb-1">Exemplo / Comando (Opcional)</label>
                <input
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  className="w-full bg-sunk border border-line-strong px-3 py-2 text-sm text-ink rounded-lg"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-surface border border-line-strong text-xs tabular-nums cursor-pointer">
                Cancelar
              </button>
              <button type="submit" className="px-4 py-2 bg-strong text-on-strong text-xs tabular-nums cursor-pointer">
                Salvar ficha
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

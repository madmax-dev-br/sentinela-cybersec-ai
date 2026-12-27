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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2DFD7]">
        <div>
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#C83E2B] font-medium">
            Repetição Espaçada SM-2 • {allCards.length} Fichas Técnicas
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#141517] mt-1">
            Flashcards de Retenção
          </h1>
          <p className="text-sm text-[#52565E] mt-1">
            Estude com fichas de revisão espaçada cobrindo OWASP LLM 2026, MITRE ATLAS, MCP, PQC, AppSec e Blue Team.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setMode(mode === 'study' ? 'browse' : 'study')}
            className="px-3.5 py-2 bg-white border border-[#D4D0C5] hover:bg-[#EFECE6] text-[#141517] text-xs font-mono-tech inline-flex items-center gap-1.5 cursor-pointer"
          >
            {mode === 'study' ? <Grid className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {mode === 'study' ? 'VER TODOS EM GRADE' : 'MODO ESTUDO'}
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 bg-[#141517] hover:bg-[#2A2C30] text-[#F7F6F2] text-xs font-mono-tech inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> NOVA FICHA
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-[#E2DFD7] p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setCardIndex(0);
              setFlipped(false);
            }}
            className="bg-[#FAF9F6] border border-[#D4D0C5] px-3 py-1.5 text-xs text-[#141517] focus:outline-none focus:border-[#141517]"
          >
            <option value="all">Todos os Módulos ({allCards.length})</option>
            {courseModules.map((m) => (
              <option key={m.id} value={m.id}>
                M{m.number} — {m.title.slice(0, 38)}
              </option>
            ))}
          </select>

          <div className="flex border border-[#D4D0C5]">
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
                className={`px-3 py-1.5 text-xs font-mono-tech cursor-pointer ${
                  statusFilter === st.id
                    ? 'bg-[#141517] text-[#F7F6F2]'
                    : 'bg-white text-[#52565E] hover:text-[#141517]'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#5C616B] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCardIndex(0);
            }}
            placeholder="Filtrar tag ou termo..."
            className="bg-[#FAF9F6] border border-[#D4D0C5] pl-8 pr-3 py-1.5 text-xs text-[#141517] placeholder:text-[#5C616B] focus:outline-none focus:border-[#141517] w-48"
          />
        </div>
      </div>

      {/* STUDY MODE — Physical Index Card */}
      {mode === 'study' ? (
        activeCard ? (
          <div className="max-w-[760px] mx-auto space-y-5 pt-2">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#5C616B]">
              <span>
                FICHA {safeIndex + 1} DE {filteredCards.length} • {activeCard.category.toUpperCase()}
              </span>
              <span>ATALHOS: [ESPAÇO] VIRAR • [1–4] AVALIAR</span>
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
                <div className="absolute inset-0 backface-hidden bg-white border border-[#D4D0C5] border-t-2 border-t-[#C83E2B] index-card-lines p-8 sm:p-10 flex flex-col justify-between shadow-[0_6px_24px_rgba(20,21,23,0.06)]">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech">
                    <span className="text-[#C83E2B] font-semibold uppercase tracking-wider">
                      PERGUNTA • {activeCard.difficulty}
                    </span>
                    <div className="flex gap-1.5">
                      {activeCard.tags.slice(0, 3).map((t) => (
                        <span key={t} className="px-1.5 py-0.5 bg-[#F7F6F2] border border-[#E2DFD7] text-[#52565E]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="my-auto py-6 text-center">
                    <h2 className="font-editorial text-2xl sm:text-[28px] leading-snug text-[#141517] font-medium">
                      <FormattedText text={activeCard.front} />
                    </h2>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono-tech text-[#5C616B]">
                    <RotateCw className="w-3 h-3" />
                    CLIQUE OU PRESSIONE ESPAÇO PARA VIRAR A FICHA
                  </div>
                </div>

                {/* BACK */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#FAF9F6] border border-[#141517] border-t-2 border-t-[#141517] p-8 sm:p-10 flex flex-col justify-between shadow-[0_6px_24px_rgba(20,21,23,0.08)] overflow-y-auto">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech">
                    <span className="text-[#1D6F42] font-semibold uppercase tracking-wider">
                      RESPOSTA TÉCNICA
                    </span>
                    <span className="text-[#5C616B]">{activeCard.category}</span>
                  </div>

                  <div className="space-y-3 my-4">
                    <p className="text-base sm:text-[17px] text-[#141517] whitespace-pre-line leading-relaxed">
                      <FormattedText text={activeCard.back} />
                    </p>
                    {activeCard.example && (
                      <div className="p-3 bg-[#151618] text-[#DEDCD6] text-xs font-mono-tech">
                        <span className="text-[#56B881]">Exemplo:</span> {activeCard.example}
                      </div>
                    )}
                    {activeCard.tip && (
                      <div className="p-3 bg-white border-l-2 border-[#C83E2B] text-xs text-[#3F434B]">
                        <strong className="text-[#141517]">Nota prática:</strong>{' '}
                        <FormattedText text={activeCard.tip} />
                      </div>
                    )}
                  </div>

                  <div className="text-center text-[11px] font-mono-tech text-[#5C616B]">
                    AVALIE SUA MEMORIZAÇÃO ABAIXO PARA AGENDAR A PRÓXIMA REVISÃO
                  </div>
                </div>
              </div>
            </div>

            {flipped ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { rating: 1 as const, label: '1. Errei', border: 'border-[#C83E2B] hover:bg-[#FDF2F0]' },
                  { rating: 2 as const, label: '2. Difícil', border: 'border-[#B45309] hover:bg-[#FEF9EE]' },
                  { rating: 3 as const, label: '3. Bom', border: 'border-[#141517] hover:bg-[#EFECE6]' },
                  { rating: 4 as const, label: '4. Fácil', border: 'border-[#1D6F42] hover:bg-[#EFF8F2]' },
                ].map((btn) => (
                  <button
                    key={btn.rating}
                    onClick={() => handleRate(btn.rating)}
                    className={`p-3 bg-white border ${btn.border} text-center transition-colors cursor-pointer`}
                  >
                    <div className="text-xs font-semibold text-[#141517]">{btn.label}</div>
                    <div className="text-[11px] font-mono-tech text-[#5C616B] mt-0.5">
                      {formatNextIntervalPreview(flashcardProgress[activeCard.id], btn.rating)}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => setFlipped(true)}
                  className="px-6 py-2.5 bg-[#141517] hover:bg-[#2A2C30] text-[#F7F6F2] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
                >
                  Mostrar Resposta (Espaço)
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-xl mx-auto text-center p-10 bg-white border border-[#E2DFD7] space-y-4">
            <h2 className="font-editorial text-2xl font-medium text-[#141517]">
              Fila de revisão concluída
            </h2>
            <p className="text-sm text-[#52565E]">
              Todas as fichas agendadas para hoje neste filtro foram revisadas. Altere o filtro para "Todos" caso queira praticar novamente agora.
            </p>
            <button
              onClick={() => setStatusFilter('all')}
              className="px-5 py-2.5 bg-[#141517] text-[#F7F6F2] text-xs font-mono-tech cursor-pointer"
            >
              ESTUDAR TODOS OS CARTÕES
            </button>
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCards.map((card) => {
            const prog = flashcardProgress[card.id];
            const mastered = (prog?.repetitions ?? 0) >= 2;
            return (
              <div key={card.id} className="p-4 bg-white border border-[#E2DFD7] flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono-tech">
                    <span className="text-[#5C616B] uppercase">{card.category}</span>
                    <div className="flex items-center gap-2">
                      <span className={mastered ? 'text-[#1D6F42] font-semibold' : 'text-[#B45309]'}>
                        {mastered ? 'DOMINADO' : 'REVISAR'}
                      </span>
                      {card.custom && (
                        <button onClick={() => onDeleteCustomCard(card.id)} className="text-[#C83E2B] cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-[#141517]">
                    <FormattedText text={card.front} />
                  </h3>
                  <p className="text-xs text-[#52565E] whitespace-pre-line leading-relaxed border-t border-[#EFECE6] pt-2">
                    <FormattedText text={card.back} />
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {card.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono-tech px-1.5 py-0.5 bg-[#F7F6F2] text-[#52565E]">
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
        <div className="fixed inset-0 z-50 bg-[#141517]/60 backdrop-blur-[2px] flex items-center justify-center p-4">
          <form onSubmit={handleCreateCard} className="bg-white border border-[#D4D0C5] max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
              <h3 className="font-editorial text-xl font-medium text-[#141517]">Nova Ficha de Estudo</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#5C616B] hover:text-[#141517] cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-mono-tech uppercase text-[#5C616B] block mb-1">Módulo</label>
                <select
                  value={newModuleId}
                  onChange={(e) => setNewModuleId(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#D4D0C5] px-3 py-2 text-sm text-[#141517]"
                >
                  {courseModules.map((m) => (
                    <option key={m.id} value={m.id}>
                      M{m.number} — {m.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-mono-tech uppercase text-[#5C616B] block mb-1">Frente (Pergunta)</label>
                <textarea
                  required
                  rows={2}
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#D4D0C5] p-3 text-sm text-[#141517]"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono-tech uppercase text-[#5C616B] block mb-1">Verso (Resposta)</label>
                <textarea
                  required
                  rows={3}
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#D4D0C5] p-3 text-sm text-[#141517]"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono-tech uppercase text-[#5C616B] block mb-1">Exemplo / Comando (Opcional)</label>
                <input
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#D4D0C5] px-3 py-2 text-sm text-[#141517]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-white border border-[#D4D0C5] text-xs font-mono-tech cursor-pointer">
                CANCELAR
              </button>
              <button type="submit" className="px-4 py-2 bg-[#141517] text-[#F7F6F2] text-xs font-mono-tech cursor-pointer">
                SALVAR FICHA
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

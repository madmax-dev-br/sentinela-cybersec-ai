import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { FlashcardItem, NavSection, UserProgress } from './types/course';
import { getInitialProgress, saveProgress } from './utils/storage';
import { rateFlashcardSM2 } from './utils/sm2';
import { vmEnvironments } from './data/vmEnvironments';
import { DashboardView } from './components/DashboardView';
import { CurriculumView } from './components/CurriculumView';
import { VmCyberRangeView } from './components/VmCyberRangeView';
import { AiPlaygroundView } from './components/AiPlaygroundView';
import { FlashcardsView } from './components/FlashcardsView';
import { ExamAndCertView } from './components/ExamAndCertView';
import { CheatsheetView } from './components/CheatsheetView';

export function App() {
  const [section, setSection] = useState<NavSection>('dashboard');
  const [navPayload, setNavPayload] = useState<string | undefined>(undefined);
  // Muda a cada navegação: clicar em "Currículo" com uma aula aberta volta para a lista.
  const [navCount, setNavCount] = useState(0);
  const [progress, setProgress] = useState<UserProgress>(() => getInitialProgress());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [section, navPayload]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleNavigate = (target: NavSection, payload?: string) => {
    setSection(target);
    setNavPayload(payload);
    setNavCount((n) => n + 1);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleCompleteLesson = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      showToast('Aula registrada como concluída (+80 pts)');
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        xp: prev.xp + 80,
      };
    });
  };

  const handleSolveLessonCheck = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.solvedLessonChecks.includes(lessonId)) return prev;
      showToast('Exercício verificado (+40 pts)');
      return {
        ...prev,
        solvedLessonChecks: [...prev.solvedLessonChecks, lessonId],
        xp: prev.xp + 40,
      };
    });
  };

  const handleCaptureFlag = (flag: string, xp: number) => {
    setProgress((prev) => {
      if (prev.capturedFlags.includes(flag)) return prev;
      showToast(`Flag validada na VM (+${xp} pts)`);
      return {
        ...prev,
        capturedFlags: [...prev.capturedFlags, flag],
        xp: prev.xp + xp,
      };
    });
  };

  const handleSolvePlayground = (id: string, xp: number) => {
    setProgress((prev) => {
      if (prev.solvedPlaygrounds.includes(id)) return prev;
      showToast(`Laboratório concluído (+${xp} pts)`);
      return {
        ...prev,
        solvedPlaygrounds: [...prev.solvedPlaygrounds, id],
        xp: prev.xp + xp,
      };
    });
  };

  const handleSolveCodeAudit = (id: string, xp: number) => {
    setProgress((prev) => {
      if (prev.solvedCodeAudits.includes(id)) return prev;
      showToast(`Auditoria de código aprovada (+${xp} pts)`);
      return {
        ...prev,
        solvedCodeAudits: [...prev.solvedCodeAudits, id],
        xp: prev.xp + xp,
      };
    });
  };

  const handleRateFlashcard = (cardId: string, rating: 1 | 2 | 3 | 4) => {
    setProgress((prev) => {
      const updatedCard = rateFlashcardSM2(cardId, prev.flashcards[cardId], rating);
      return {
        ...prev,
        flashcards: { ...prev.flashcards, [cardId]: updatedCard },
        xp: prev.xp + (rating >= 3 ? 10 : 5),
      };
    });
  };

  const handleAddCustomCard = (card: FlashcardItem) => {
    setProgress((prev) => ({
      ...prev,
      customFlashcards: [card, ...prev.customFlashcards],
      xp: prev.xp + 15,
    }));
    showToast('Cartão adicionado ao baralho (+15 pts)');
  };

  const handleDeleteCustomCard = (cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      customFlashcards: prev.customFlashcards.filter((c) => c.id !== cardId),
    }));
  };

  const handleFinishExam = (scorePct: number) => {
    setProgress((prev) => {
      const isNewBest = prev.bestExamScore === null || scorePct > prev.bestExamScore;
      const bonus = scorePct >= 75 && (prev.bestExamScore ?? 0) < 75 ? 400 : 50;
      showToast(
        scorePct >= 75
          ? `Aprovado no exame com ${scorePct}% (+${bonus} pts)`
          : `Exame concluído com ${scorePct}% (+${bonus} pts)`
      );
      return {
        ...prev,
        bestExamScore: isNewBest ? scorePct : prev.bestExamScore,
        examAttempts: prev.examAttempts + 1,
        xp: prev.xp + bonus,
      };
    });
  };

  const handleToggleChecklistItem = (id: string) => {
    setProgress((prev) => {
      const exists = prev.checkedChecklistItems.includes(id);
      return {
        ...prev,
        checkedChecklistItems: exists
          ? prev.checkedChecklistItems.filter((x) => x !== id)
          : [...prev.checkedChecklistItems, id],
      };
    });
  };

  const totalFlags = vmEnvironments.reduce((acc, vm) => acc + vm.objectives.length, 0);

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'dashboard', label: 'Início' },
    { id: 'curriculum', label: 'Currículo' },
    { id: 'vm-lab', label: 'Máquina Virtual' },
    { id: 'ai-playground', label: 'Lab de IA' },
    { id: 'flashcards', label: 'Flashcards' },
    { id: 'exam', label: 'Exame' },
    { id: 'cheatsheet', label: 'Referência' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#141517] flex flex-col">
      {/* Top Editorial Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#E2DFD7] no-print">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <button
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 group"
          >
            <span className="w-6 h-6 bg-[#141517] text-[#F7F6F2] flex items-center justify-center font-mono-tech text-xs font-semibold tracking-tighter">
              S/
            </span>
            <span className="font-semibold tracking-[-0.02em] text-[15px] text-[#141517]">
              Sentinela
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono-tech text-[#5C616B] border-l border-[#D8D4CA] pl-2.5">
              SEC & IA
            </span>
          </button>

          {/* Horizontal Nav Links */}
          <nav className="hidden md:flex items-center h-full gap-0.5 shrink-0">
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`relative h-full px-2.5 lg:px-3 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer flex items-center focus:outline-none focus-visible:underline ${
                    active
                      ? 'text-[#141517]'
                      : 'text-[#52565E] hover:text-[#141517]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#141517]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Minimal Tabular Telemetry */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono-tech text-[#52565E]">
              <span>
                FLAGS <strong className="text-[#141517]">{progress.capturedFlags.length}/{totalFlags}</strong>
              </span>
              <span className="text-[#D2CEC4]">|</span>
              <span>
                <strong className="text-[#141517]">{progress.xp}</strong> PTS
              </span>
            </div>

            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-1.5 text-[#141517] border border-[#E2DFD7] bg-white cursor-pointer"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E2DFD7] px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full text-left px-3 py-2 text-sm font-medium cursor-pointer ${
                  section === item.id
                    ? 'bg-[#F7F6F2] text-[#141517] border-l-2 border-[#C83E2B]'
                    : 'text-[#52565E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Active Page Content */}
      <main className="flex-1 max-w-[1260px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {section === 'dashboard' && (
          <DashboardView progress={progress} onNavigate={handleNavigate} />
        )}
        {section === 'curriculum' && (
          <CurriculumView
            key={navCount}
            initialLessonId={navPayload}
            progress={progress}
            onCompleteLesson={handleCompleteLesson}
            onSolveLessonCheck={handleSolveLessonCheck}
            onSolveLab={handleSolvePlayground}
            onNavigate={handleNavigate}
          />
        )}
        {section === 'vm-lab' && (
          <VmCyberRangeView
            initialVmId={navPayload}
            capturedFlags={progress.capturedFlags}
            onCaptureFlag={handleCaptureFlag}
          />
        )}
        {section === 'ai-playground' && (
          <AiPlaygroundView
            initialTab={navPayload}
            solvedPlaygrounds={progress.solvedPlaygrounds}
            solvedCodeAudits={progress.solvedCodeAudits}
            onSolvePlayground={handleSolvePlayground}
            onSolveCodeAudit={handleSolveCodeAudit}
          />
        )}
        {section === 'flashcards' && (
          <FlashcardsView
            initialModuleFilter={navPayload}
            flashcardProgress={progress.flashcards}
            customFlashcards={progress.customFlashcards}
            onRateCard={handleRateFlashcard}
            onAddCustomCard={handleAddCustomCard}
            onDeleteCustomCard={handleDeleteCustomCard}
          />
        )}
        {section === 'exam' && (
          <ExamAndCertView
            bestScore={progress.bestExamScore}
            studentName={progress.studentName}
            onUpdateStudentName={(name) =>
              setProgress((prev) => ({ ...prev, studentName: name }))
            }
            onFinishExam={handleFinishExam}
          />
        )}
        {section === 'cheatsheet' && (
          <CheatsheetView
            checkedItems={progress.checkedChecklistItems}
            onToggleChecklistItem={handleToggleChecklistItem}
          />
        )}
      </main>

      {/* Subtle Editorial Footer */}
      <footer className="border-t border-[#E2DFD7] py-6 mt-12 no-print">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5C616B] font-mono-tech">
          <span>SENTINELA // MANUAL INTERATIVO DE CIBERSEGURANÇA & SEGURANÇA DE IA</span>
          <span>ED. 2026 • OWASP LLM 2026 • MITRE ATLAS • NIST PQC</span>
        </div>
      </footer>

      {/* Crisp Ink Notification Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-[#141517] text-[#F7F6F2] text-xs font-mono-tech border border-[#2C2E33] shadow-lg no-print">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;

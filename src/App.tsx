import React, { useCallback, useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { FlashcardItem, NavSection, UserProgress } from './types/course';
import { getInitialProgress, saveProgress } from './utils/storage';
import { rateFlashcardSM2 } from './utils/sm2';
import { applyTheme, chooseTheme, currentTheme, followSystemTheme } from './utils/theme';
import { useCloudSync } from './cloud/useCloudSync';
import { AccountMenu } from './components/AccountMenu';
import { Logo } from './components/Logo';
import { DashboardView } from './components/DashboardView';
import { CurriculumView } from './components/CurriculumView';
import { VmCyberRangeView } from './components/VmCyberRangeView';
import { AiPlaygroundView } from './components/AiPlaygroundView';
import { FlashcardsView } from './components/FlashcardsView';
import { ExamAndCertView } from './components/ExamAndCertView';
import { CheatsheetView } from './components/CheatsheetView';
import { PrivacyView } from './components/PrivacyView';

/** O aviso de privacidade tem endereço próprio, para poder ser enviado como link. */
const PRIVACY_HASH = '#privacidade';
const atPrivacy = () => window.location.hash === PRIVACY_HASH;

export function App() {
  const [section, setSection] = useState<NavSection>(() => (atPrivacy() ? 'privacy' : 'dashboard'));
  const [navPayload, setNavPayload] = useState<string | undefined>(undefined);
  // Muda a cada navegação: clicar em "Currículo" com uma aula aberta volta para a lista.
  const [navCount, setNavCount] = useState(0);
  const [progress, setProgress] = useState<UserProgress>(() => getInitialProgress());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [theme, setTheme] = useState(currentTheme);
  const cloud = useCloudSync(progress, setProgress);

  useEffect(() => applyTheme(theme), [theme]);
  useEffect(() => followSystemTheme(setTheme), []);

  useEffect(() => {
    const onHash = () => {
      setSection((prev) => (atPrivacy() ? 'privacy' : prev === 'privacy' ? 'dashboard' : prev));
      setNavPayload(undefined);
      setMobileMenuOpen(false);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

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
    if (atPrivacy()) history.replaceState(null, '', window.location.pathname + window.location.search);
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

  const handleOpenLesson = useCallback((lessonId: string) => {
    setProgress((prev) => (prev.lastLessonId === lessonId ? prev : { ...prev, lastLessonId: lessonId }));
  }, []);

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

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'dashboard', label: 'Início' },
    { id: 'curriculum', label: 'Aulas' },
    { id: 'vm-lab', label: 'Máquina virtual' },
    { id: 'ai-playground', label: 'Lab de IA' },
    { id: 'flashcards', label: 'Flashcards' },
    { id: 'exam', label: 'Exame' },
    { id: 'cheatsheet', label: 'Referência' },
  ];

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    chooseTheme(next);
    setTheme(next);
  };

  return (
    <div className="min-h-screen bg-page text-ink flex flex-col">
      <header className="sticky top-0 z-40 bg-surface border-b border-line no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button onClick={() => handleNavigate('dashboard')} className="flex items-center gap-2.5 cursor-pointer shrink-0">
            <Logo className="w-9 h-9" />
            <span className="font-display font-bold text-xl text-ink">Sentinela</span>
          </button>

          <nav aria-label="Seções do curso" className="hidden lg:flex items-center h-full shrink-0">
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`h-full px-3 text-[15px] whitespace-nowrap cursor-pointer rounded-none border-b-4 border-t-4 border-t-transparent ${
                    active ? 'text-ink font-bold border-b-beacon' : 'text-soft hover:text-ink border-b-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 inline-flex items-center justify-center text-ink hover:bg-track cursor-pointer"
              aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
              title={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <AccountMenu cloud={cloud} onSignedOut={() => handleNavigate('dashboard')} />
            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-ink hover:bg-track cursor-pointer"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav aria-label="Seções do curso" className="lg:hidden border-t border-line p-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                aria-current={section === item.id ? 'page' : undefined}
                className={`w-full text-left px-4 py-3 text-base cursor-pointer ${
                  section === item.id
                    ? 'bg-sunk text-ink font-bold shadow-[inset_4px_0_0_var(--color-beacon)]'
                    : 'text-soft'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Active Page Content */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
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
            onOpenLesson={handleOpenLesson}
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
        {section === 'privacy' && <PrivacyView />}
      </main>

      <footer className="border-t border-line py-8 mt-12 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-sm text-soft flex flex-wrap justify-between gap-x-6 gap-y-3">
          <p>Sentinela, curso aberto de cibersegurança e segurança de IA. Edição de 2026.</p>
          <a href={PRIVACY_HASH} className="text-link underline underline-offset-2">Aviso de privacidade</a>
        </div>
      </footer>

      {/* Aviso rápido */}
      {toast && (
        <div role="status" className="fixed bottom-5 right-5 left-5 sm:left-auto z-50 px-5 py-3 rounded-xl bg-night text-white text-[15px] border border-night-line shadow-xl no-print">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;

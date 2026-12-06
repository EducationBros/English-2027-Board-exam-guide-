import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ALL_CHAPTERS } from './data/chaptersIndex';
import Header, { AppTab } from './components/Header';
import DashboardView from './components/DashboardView';
import MasterNotesView from './components/MasterNotesView';
import GrammarMasterclassView from './components/GrammarMasterclassView';
import PyqPredictionsView from './components/PyqPredictionsView';
import MockExamView from './components/MockExamView';
import GeminiChatbot from './components/GeminiChatbot';

const LIGHT_WALLPAPER = '/src/assets/images/wallpaper_literary_light_1796486636376.jpg';
const DARK_WALLPAPER = '/src/assets/images/wallpaper_literary_dark_1796486636738.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(ALL_CHAPTERS[0].id);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ef184_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [revisedIds, setRevisedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ef184_revised');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [quizScores, setQuizScores] = useState<Record<string, { score: number; total: number }>>(
    () => {
      try {
        const saved = localStorage.getItem('ef184_scores');
        return saved ? (JSON.parse(saved) as Record<string, { score: number; total: number }>) : {};
      } catch {
        return {};
      }
    }
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ef184_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem('ef184_revised', JSON.stringify(revisedIds));
    } catch {
      // ignore storage errors
    }
  }, [revisedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('ef184_scores', JSON.stringify(quizScores));
    } catch {
      // ignore storage errors
    }
  }, [quizScores]);

  const handleOpenChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setActiveTab('notes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleRevised = (chapterId: string) => {
    setRevisedIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleRecordQuizScore = (chapterId: string, score: number, total: number) => {
    setQuizScores((prev) => ({ ...prev, [chapterId]: { score, total } }));
    if (score >= 4 && !revisedIds.includes(chapterId)) {
      setRevisedIds((prev) => [...prev, chapterId]);
    }
  };

  const activeChapter = ALL_CHAPTERS.find((c) => c.id === selectedChapterId);

  return (
    <div className="min-h-screen relative text-stone-900 dark:text-slate-100 transition-colors duration-200">
      {/* Dual Bespoke English Literature Wallpaper Layer (Light & Dark) */}
      <div className="no-print fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <img
          src={isDark ? DARK_WALLPAPER : LIGHT_WALLPAPER}
          alt={
            isDark
              ? 'Midnight classical English literature library study wallpaper'
              : 'Sunlit colorful English literature desk and books wallpaper'
          }
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-opacity duration-300"
        />
        {/* Measured scrim keeping wallpaper clearly visible while guaranteeing surface contrast */}
        <div
          className={
            isDark
              ? 'absolute inset-0 bg-gradient-to-b from-[#070d14]/40 via-[#070d14]/30 to-[#070d14]/55'
              : 'absolute inset-0 bg-gradient-to-b from-stone-50/30 via-stone-100/20 to-stone-900/20'
          }
        />
      </div>

      {/* Top 3-Zone Navigation Bar */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Workspace Sub-Bar with Syllabus Context & Dark/Light Mode Switch */}
      <div className="no-print border-b border-stone-200/75 dark:border-slate-700/60 bg-stone-50/80 dark:bg-[#09111a]/80 backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono-tabular text-stone-700 dark:text-slate-300 truncate">
            NCERT Class X English · CBSE 2026–27 Examination System · 80 Marks Theory / 20 Internal
          </div>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Switch to Sunlit Light Mode' : 'Switch to Midnight Dark Mode'}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-slate-600 bg-white/85 dark:bg-slate-900/90 text-xs font-semibold text-stone-800 dark:text-amber-100 hover:bg-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-300" />
                <span>Sunlit Paper</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-teal-800" />
                <span>Midnight Study</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content Canvas with generous outer margin so wallpapers remain visible */}
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24">
        {activeTab === 'dashboard' && (
          <DashboardView
            revisedIds={revisedIds}
            quizScores={quizScores}
            onOpenChapter={handleOpenChapter}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'notes' && (
          <MasterNotesView
            selectedChapterId={selectedChapterId}
            onSelectChapter={(id) => {
              setSelectedChapterId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            revisedIds={revisedIds}
            onToggleRevised={handleToggleRevised}
            quizScores={quizScores}
            onRecordQuizScore={handleRecordQuizScore}
          />
        )}

        {activeTab === 'grammar' && <GrammarMasterclassView />}

        {activeTab === 'pyq' && <PyqPredictionsView />}

        {activeTab === 'mock' && <MockExamView />}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-stone-200/80 dark:border-slate-800/80 bg-stone-50/85 dark:bg-[#09111a]/88 backdrop-blur-md">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-600 dark:text-slate-400">
          <span>English Folio 184 · 2026–27 NCERT &amp; CBSE Class 10 Board Revision Studio</span>
          <span>28 Prescribed Texts · 10-Year Archive (2016–2026) · 80-Mark Mock Paper</span>
        </div>
      </footer>

      {/* Context-Aware Multi-Turn Gemini Tutor Chatbot */}
      <GeminiChatbot
        activeTab={activeTab}
        activeChapterTitle={activeTab === 'notes' ? activeChapter?.title : undefined}
        activeBook={activeTab === 'notes' ? activeChapter?.book : undefined}
        masteredCount={revisedIds.length}
        quizAttemptsCount={Object.keys(quizScores).length}
      />
    </div>
  );
}

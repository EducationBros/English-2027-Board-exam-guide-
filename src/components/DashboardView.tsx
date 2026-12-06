import { ArrowRight, BookOpen, CheckCircle2, Clock, FileText, Headphones } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/chaptersIndex';
import { ChapterNote } from '../types/english';
import { AppTab } from './Header';
import RevisionProgressTracker from './RevisionProgressTracker';

interface DashboardViewProps {
  revisedIds: string[];
  quizScores: Record<string, { score: number; total: number }>;
  onOpenChapter: (chapterId: string) => void;
  onNavigateTab: (tab: AppTab) => void;
}

export default function DashboardView({
  revisedIds,
  quizScores,
  onOpenChapter,
  onNavigateTab
}: DashboardViewProps) {
  const drillsAttempted = Object.keys(quizScores).length;
  const totalCorrect = Object.values(quizScores).reduce((acc, s) => acc + s.score, 0);
  const totalQuestions = Object.values(quizScores).reduce((acc, s) => acc + s.total, 0);
  const accuracyPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const flaggedWeakCount = Object.values(quizScores).filter((s) => s.score < 4).length;

  const proseChapters = ALL_CHAPTERS.filter((c) => c.bookKey === 'first-flight-prose');
  const poemChapters = ALL_CHAPTERS.filter((c) => c.bookKey === 'first-flight-poems');
  const footprintsChapters = ALL_CHAPTERS.filter((c) => c.bookKey === 'footprints');

  const renderChapterColumn = (title: string, subtitle: string, items: ChapterNote[]) => (
    <div className="rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white/88 dark:bg-slate-900/82 backdrop-blur-md p-5 sm:p-6 flex flex-col">
      <div className="pb-4 mb-4 border-b border-stone-200 dark:border-slate-800 flex items-baseline justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-50">
            {title}
          </h3>
          <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
        </div>
        <span className="font-mono-tabular text-xs font-medium text-teal-800 dark:text-emerald-300">
          {items.filter((i) => revisedIds.includes(i.id)).length}/{items.length}
        </span>
      </div>
      <div className="space-y-1.5 flex-1">
        {items.map((ch) => {
          const isRevised = revisedIds.includes(ch.id);
          const quiz = quizScores[ch.id];
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onOpenChapter(ch.id)}
              className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-stone-100/90 dark:hover:bg-slate-800/80 transition-colors flex items-center justify-between gap-3 group cursor-pointer"
            >
              <div className="min-w-0 flex items-center gap-2.5">
                <span className="font-mono-tabular text-xs text-stone-400 dark:text-slate-500 w-5 shrink-0">
                  {String(ch.order).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-stone-800 dark:text-slate-200 group-hover:text-teal-800 dark:group-hover:text-emerald-300 truncate">
                  {ch.title}
                </span>
              </div>
              <div className="flex items-center gap-2.5 shrink-0 text-xs text-stone-500 dark:text-slate-400">
                {quiz && (
                  <span className="font-mono-tabular">
                    {quiz.score}/{quiz.total}
                  </span>
                )}
                {isRevised && (
                  <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-emerald-400" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Main Hero Split Container */}
      <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/90 dark:bg-[#0d1620]/88 backdrop-blur-md shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Hero Copy + Actions */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-stone-200 dark:border-slate-800">
            <div className="space-y-4">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                CBSE Subject Code 184 · 2026–27 Prescribed NCERT Syllabus · 80 Marks Theory
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] font-bold font-editorial text-stone-950 dark:text-amber-50 [text-wrap:balance] max-w-2xl">
                Class 10 English Board Mastery System
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-stone-600 dark:text-slate-300 max-w-xl">
                Printable one-page master notes across all 28 NCERT texts, synchronized audio narration with ambient study soundscapes, 10-year board papers including 2026, and an official 80-mark 2027 mock studio.
              </p>
            </div>

            {/* Book Covers + Primary CTAs */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenChapter(ALL_CHAPTERS[0].id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-teal-800 text-white hover:bg-teal-900 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Begin Chapter 01
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('grammar')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-teal-700/60 dark:border-emerald-500/60 bg-teal-50 dark:bg-emerald-950/40 text-teal-900 dark:text-emerald-300 hover:bg-teal-100 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Grammar Master (250+ Qs)
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('pyq')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-stone-300 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  10-Year PYQs &amp; 2027 Forecast
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('mock')}
                  className="text-sm font-medium text-teal-800 dark:text-emerald-300 underline underline-offset-4 hover:text-teal-950 dark:hover:text-emerald-200 px-2 py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open 80-Mark Mock Paper
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenChapter('ff-1-letter-to-god')}
                  className="flex items-center gap-3.5 p-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/70 hover:border-teal-700/50 dark:hover:border-emerald-400/50 transition-colors text-left cursor-pointer"
                >
                  <img
                    src="/src/assets/images/cover_first_flight_1796486637216.jpg"
                    alt="First Flight NCERT textbook visual"
                    referrerPolicy="no-referrer"
                    className="w-12 h-16 object-cover rounded-md shrink-0 border border-stone-200 dark:border-slate-700"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-900 dark:text-slate-100 truncate">
                      First Flight
                    </div>
                    <div className="text-xs text-stone-500 dark:text-slate-400">
                      9 Prose · 10 Poems
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChapter('fwf-20-triumph-of-surgery')}
                  className="flex items-center gap-3.5 p-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/70 hover:border-teal-700/50 dark:hover:border-emerald-400/50 transition-colors text-left cursor-pointer"
                >
                  <img
                    src="/src/assets/images/cover_footprints_1796486637231.jpg"
                    alt="Footprints Without Feet textbook visual"
                    referrerPolicy="no-referrer"
                    className="w-12 h-16 object-cover rounded-md shrink-0 border border-stone-200 dark:border-slate-700"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-900 dark:text-slate-100 truncate">
                      Footprints Without Feet
                    </div>
                    <div className="text-xs text-stone-500 dark:text-slate-400">
                      9 Supplementary Texts
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: 2027 CBSE Code 184 Blueprint */}
          <div className="lg:col-span-5 p-6 sm:p-10 bg-stone-50/75 dark:bg-slate-900/65 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-base font-semibold text-stone-900 dark:text-amber-50 pb-3 border-b border-stone-200 dark:border-slate-800">
                2027 CBSE Code 184 Blueprint (80 Marks)
              </h2>
              <div className="space-y-5 mt-5">
                {[
                  {
                    label: 'Section A · Reading Skills (Discursive + Case-Based)',
                    marks: '20 Marks · 25%',
                    pct: '25%',
                    color: 'bg-teal-700 dark:bg-emerald-400'
                  },
                  {
                    label: 'Section B · Writing Skills & Grammar (10M + 5M + 5M)',
                    marks: '20 Marks · 25%',
                    pct: '25%',
                    color: 'bg-amber-600 dark:bg-amber-400'
                  },
                  {
                    label: 'Section C · Literature (RTC + 3M Short + 6M Long)',
                    marks: '40 Marks · 50%',
                    pct: '50%',
                    color: 'bg-rose-700 dark:bg-rose-400'
                  }
                ].map((row) => (
                  <div key={row.label} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                      <span className="font-medium text-stone-800 dark:text-slate-200">
                        {row.label}
                      </span>
                      <span className="font-mono-tabular font-semibold text-stone-900 dark:text-slate-100 shrink-0">
                        {row.marks}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                      <div className={`h-full ${row.color}`} style={{ width: row.pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-200 dark:border-slate-800 grid grid-cols-3 gap-3 text-xs">
              <button
                type="button"
                onClick={() => onNavigateTab('notes')}
                className="p-2.5 rounded-lg border border-stone-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors text-left cursor-pointer"
              >
                <Headphones className="w-4 h-4 text-teal-800 dark:text-emerald-300 mb-1" />
                <div className="font-semibold text-stone-900 dark:text-slate-100">Audio Notes</div>
                <div className="text-stone-500 dark:text-slate-400">28 Transcripts</div>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('mock')}
                className="p-2.5 rounded-lg border border-stone-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors text-left cursor-pointer"
              >
                <Clock className="w-4 h-4 text-amber-700 dark:text-amber-300 mb-1" />
                <div className="font-semibold text-stone-900 dark:text-slate-100">2027 Mock</div>
                <div className="text-stone-500 dark:text-slate-400">80-Mark Paper</div>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('pyq')}
                className="p-2.5 rounded-lg border border-stone-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-colors text-left cursor-pointer"
              >
                <FileText className="w-4 h-4 text-rose-700 dark:text-rose-300 mb-1" />
                <div className="font-semibold text-stone-900 dark:text-slate-100">PYQ Vault</div>
                <div className="text-stone-500 dark:text-slate-400">2016–2026</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white/88 dark:bg-[#0d1620]/85 backdrop-blur-md p-5">
          <div className="text-xs text-stone-500 dark:text-slate-400">Chapters Mastered</div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold font-mono-tabular text-stone-950 dark:text-white">
            {String(revisedIds.length).padStart(2, '0')} / 28
          </div>
          <div className="mt-2 pt-2 border-t border-stone-200/80 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
            Across 3 CBSE Literature Units
          </div>
        </div>

        <div className="rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white/88 dark:bg-[#0d1620]/85 backdrop-blur-md p-5">
          <div className="text-xs text-stone-500 dark:text-slate-400">5-MCQ Drills Attempted</div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold font-mono-tabular text-stone-950 dark:text-white">
            {String(drillsAttempted).padStart(2, '0')} / 28
          </div>
          <div className="mt-2 pt-2 border-t border-stone-200/80 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
            Board-pattern RTC &amp; A/R drills
          </div>
        </div>

        <div className="rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white/88 dark:bg-[#0d1620]/85 backdrop-blur-md p-5">
          <div className="text-xs text-stone-500 dark:text-slate-400">MCQ Accuracy Score</div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold font-mono-tabular text-stone-950 dark:text-white">
            {totalQuestions > 0 ? `${accuracyPct}%` : '0 / 1'}
          </div>
          <div className="mt-2 pt-2 border-t border-stone-200/80 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
            {totalQuestions > 0
              ? `${totalCorrect} of ${totalQuestions} correct`
              : 'Complete a drill to score'}
          </div>
        </div>

        <div className="rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white/88 dark:bg-[#0d1620]/85 backdrop-blur-md p-5">
          <div className="text-xs text-stone-500 dark:text-slate-400">Flagged Weak Texts</div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold font-mono-tabular text-stone-950 dark:text-white">
            {String(flaggedWeakCount).padStart(2, '0')}
          </div>
          <div className="mt-2 pt-2 border-t border-stone-200/80 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
            Texts scoring below 4/5
          </div>
        </div>
      </section>

      {/* Visual Revision Percentage Completion Tracker */}
      <RevisionProgressTracker
        allChapters={ALL_CHAPTERS}
        revisedIds={revisedIds}
        onOpenChapter={onOpenChapter}
      />

      {/* Complete 28-Text Curriculum Index */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-teal-800 dark:text-emerald-300" />
            <h2 className="text-xl sm:text-2xl font-bold font-editorial text-stone-950 dark:text-amber-50 drop-shadow-sm">
              All 28 Prescribed Texts (2026–27 Order)
            </h2>
          </div>
          <span className="text-xs font-medium text-stone-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-slate-700">
            Click any chapter or poem to open its One-Page Master Sheet &amp; Audio Studio
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {renderChapterColumn('First Flight · Prose', '9 Prescribed Chapters', proseChapters)}
          {renderChapterColumn('First Flight · Poems', '10 Prescribed Poems', poemChapters)}
          {renderChapterColumn('Footprints Without Feet', '9 Supplementary Stories', footprintsChapters)}
        </div>
      </section>
    </div>
  );
}

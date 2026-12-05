import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Headphones,
  Printer,
  RotateCcw,
  Search
} from 'lucide-react';
import { ALL_CHAPTERS } from '../data/chaptersIndex';
import { BookKey, ChapterNote } from '../types/english';
import AudioStudyPlayer from './AudioStudyPlayer';

interface MasterNotesViewProps {
  selectedChapterId: string;
  onSelectChapter: (id: string) => void;
  revisedIds: string[];
  onToggleRevised: (id: string) => void;
  quizScores: Record<string, { score: number; total: number }>;
  onRecordQuizScore: (chapterId: string, score: number, total: number) => void;
}

export default function MasterNotesView({
  selectedChapterId,
  onSelectChapter,
  revisedIds,
  onToggleRevised,
  quizScores,
  onRecordQuizScore
}: MasterNotesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBook, setFilterBook] = useState<'all' | BookKey>('all');
  const [showAudioStudio, setShowAudioStudio] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedChapters, setRevealedChapters] = useState<Record<string, boolean>>({});

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_CHAPTERS.filter((ch) => {
      if (filterBook !== 'all' && ch.bookKey !== filterBook) return false;
      if (!q) return true;
      const haystack = [
        ch.title,
        ch.author,
        ch.settingLocation,
        ch.summary60s,
        ch.examCallout.quoteOrTheme,
        ...ch.vaultItems.map((v) => `${v.name} ${v.boardInsight}`),
        ...ch.highYieldNotes.flatMap((n) => [n.heading, ...n.points])
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, filterBook]);

  const currentChapter: ChapterNote =
    ALL_CHAPTERS.find((c) => c.id === selectedChapterId) ?? ALL_CHAPTERS[0];

  const currentIdx = ALL_CHAPTERS.findIndex((c) => c.id === currentChapter.id);
  const prevChapter = currentIdx > 0 ? ALL_CHAPTERS[currentIdx - 1] : null;
  const nextChapter = currentIdx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[currentIdx + 1] : null;

  const isRevised = revisedIds.includes(currentChapter.id);
  const isRevealed = Boolean(revealedChapters[currentChapter.id]);

  const countByBook = (key: BookKey) => {
    const group = ALL_CHAPTERS.filter((c) => c.bookKey === key);
    const done = group.filter((c) => revisedIds.includes(c.id)).length;
    return `${done}/${group.length} revised`;
  };

  const handleSelectOption = (mcqId: string, optionIdx: number) => {
    if (isRevealed) return;
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: optionIdx }));
  };

  const handleRevealAnswers = () => {
    let score = 0;
    currentChapter.mcqs.forEach((m) => {
      if (selectedAnswers[m.id] === m.correctIndex) score += 1;
    });
    setRevealedChapters((prev) => ({ ...prev, [currentChapter.id]: true }));
    onRecordQuizScore(currentChapter.id, score, currentChapter.mcqs.length);
  };

  const handleResetDrill = () => {
    const cleared = { ...selectedAnswers };
    currentChapter.mcqs.forEach((m) => {
      delete cleared[m.id];
    });
    setSelectedAnswers(cleared);
    setRevealedChapters((prev) => ({ ...prev, [currentChapter.id]: false }));
  };

  const attemptedCount = currentChapter.mcqs.filter(
    (m) => typeof selectedAnswers[m.id] === 'number'
  ).length;

  const activeScore = quizScores[currentChapter.id];

  return (
    <div className="space-y-6">
      {/* Studio Search & Book Progress Card (Inspired by Screenshot 1) */}
      <section className="no-print rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/92 dark:bg-[#0d1620]/88 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
              CBSE Class 10 English (Code 184) · 2026–27 Rationalised NCERT Edition
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-950 dark:text-amber-50 mt-1">
              One-Page Master Notes &amp; Audio Studio
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAudioStudio((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showAudioStudio
                  ? 'bg-teal-800 text-white border-teal-800 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-500'
                  : 'border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              {showAudioStudio ? 'Hide Audio Studio' : 'Open Audio Studio'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Sheet
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapters, quotes, poetic devices, characters, or settings (e.g. 'epistemology', 'Coorg', 'oxymoron')..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 dark:bg-slate-900/90 border border-stone-200 dark:border-slate-700 text-sm text-stone-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-700 dark:focus:border-emerald-400"
          />
        </div>

        {/* Book Filter & Progress Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
          <button
            type="button"
            onClick={() => setFilterBook('all')}
            className={`px-3.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
              filterBook === 'all'
                ? 'bg-stone-900 text-white border-stone-900 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
                : 'border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/60 text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-semibold">All 28 Prescribed Texts</div>
            <div className="text-[11px] opacity-80 font-mono-tabular mt-0.5">
              {revisedIds.length}/28 revised
            </div>
          </button>

          <button
            type="button"
            onClick={() => setFilterBook('first-flight-prose')}
            className={`px-3.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
              filterBook === 'first-flight-prose'
                ? 'bg-teal-800 text-white border-teal-800 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-500'
                : 'border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/60 text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-semibold">First Flight · Prose</div>
            <div className="text-[11px] opacity-80 font-mono-tabular mt-0.5">
              {countByBook('first-flight-prose')}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setFilterBook('first-flight-poems')}
            className={`px-3.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
              filterBook === 'first-flight-poems'
                ? 'bg-amber-700 text-white border-amber-700 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
                : 'border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/60 text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-semibold">First Flight · Poems</div>
            <div className="text-[11px] opacity-80 font-mono-tabular mt-0.5">
              {countByBook('first-flight-poems')}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setFilterBook('footprints')}
            className={`px-3.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
              filterBook === 'footprints'
                ? 'bg-rose-800 text-white border-rose-800 dark:bg-rose-400 dark:text-slate-950 dark:border-rose-400'
                : 'border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/60 text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-semibold">Footprints Without Feet</div>
            <div className="text-[11px] opacity-80 font-mono-tabular mt-0.5">
              {countByBook('footprints')}
            </div>
          </button>
        </div>

        {/* Chapter Dropdown Selector Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-200 dark:border-slate-800">
          <label
            htmlFor="chapter-select"
            className="text-xs font-semibold text-stone-600 dark:text-slate-300 shrink-0"
          >
            Chapter / Poem:
          </label>
          <select
            id="chapter-select"
            value={currentChapter.id}
            onChange={(e) => onSelectChapter(e.target.value)}
            className="flex-1 min-w-[240px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-300 dark:border-slate-700 text-sm font-medium text-stone-900 dark:text-slate-100"
          >
            {filteredChapters.length === 0 ? (
              <option value={currentChapter.id}>No matches found for "{searchQuery}"</option>
            ) : (
              filteredChapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {String(ch.order).padStart(2, '0')}. {ch.title} ({ch.book} · {ch.category})
                </option>
              ))
            )}
          </select>

          <button
            type="button"
            onClick={() => onToggleRevised(currentChapter.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isRevised
                ? 'bg-teal-50 dark:bg-emerald-950/60 border-teal-700/50 dark:border-emerald-400/50 text-teal-800 dark:text-emerald-300'
                : 'border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isRevised ? 'Revised' : 'Mark Revised'}
          </button>
        </div>
      </section>

      {/* Audio Generator & Synchronized Transcript Studio */}
      {showAudioStudio && <AudioStudyPlayer chapter={currentChapter} />}

      {/* Printable One-Page Master Revision Sheet */}
      <article className="print-sheet rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/94 dark:bg-[#0d1620]/90 backdrop-blur-md p-6 sm:p-10 shadow-sm space-y-8">
        {/* Exact Blueprint Heading */}
        <header className="pb-6 border-b border-stone-200 dark:border-slate-800 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            <span className="font-mono-tabular font-semibold text-teal-800 dark:text-emerald-300">
              Text {String(currentChapter.order).padStart(2, '0')} of 28
            </span>
            <span aria-hidden="true">·</span>
            <span>Author: {currentChapter.author}</span>
            <span aria-hidden="true">·</span>
            <span>Setting: {currentChapter.settingLocation}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-950 dark:text-amber-50 [text-wrap:balance]">
            {currentChapter.title} — {currentChapter.book} &amp; {currentChapter.category} (2027 CBSE Syllabus)
          </h2>
        </header>

        {/* Section 1: 60-Second Plot / Essence Summary */}
        <section className="space-y-3">
          <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
            ⚡ 60-Second Plot / Essence Summary
          </h3>
          <p className="text-[15px] leading-relaxed text-stone-700 dark:text-slate-300 max-w-4xl">
            {currentChapter.summary60s}
          </p>
        </section>

        <hr className="border-stone-200 dark:border-slate-800" />

        {/* Section 2: One-Page High-Yield Notes */}
        <section className="space-y-5">
          <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
            📌 One-Page High-Yield Notes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentChapter.highYieldNotes.map((block) => (
              <div
                key={block.heading}
                className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-4 space-y-2.5"
              >
                <h4 className="text-sm font-semibold text-teal-900 dark:text-emerald-300">
                  {block.heading}
                </h4>
                <ul className="space-y-2 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
                  {block.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-stone-400 dark:text-slate-500 mt-0.5 shrink-0">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-stone-200 dark:border-slate-800" />

        {/* Section 3: Characters, Themes & Poetic Devices (Board Focus) */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
            🎭 {currentChapter.vaultTitle}
          </h3>

          <div className="overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-stone-100/90 dark:bg-slate-900/90 border-b border-stone-200 dark:border-slate-800 text-xs font-semibold text-stone-600 dark:text-slate-300">
                  <th className="py-3 px-4">Element / Character</th>
                  <th className="py-3 px-4">Role / Device Type</th>
                  <th className="py-3 px-4">Board Exam Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-slate-800">
                {currentChapter.vaultItems.map((item) => (
                  <tr
                    key={item.name}
                    className="bg-white/60 dark:bg-slate-900/40 hover:bg-stone-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-3 px-4 font-semibold text-stone-900 dark:text-slate-100 whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="py-3 px-4 text-xs text-stone-600 dark:text-slate-400 whitespace-nowrap">
                      {item.roleOrType}
                    </td>
                    <td className="py-3 px-4 text-stone-700 dark:text-slate-300">
                      {item.boardInsight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Central Theme / Exam Quote Callout (Hairline border, no thick left bar) */}
          <blockquote className="rounded-xl border border-amber-300/70 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/25 p-4 sm:p-5">
            <div className="text-xs font-semibold text-amber-900 dark:text-amber-300 mb-1">
              {currentChapter.examCallout.label}
            </div>
            <p className="text-sm sm:text-[15px] italic leading-relaxed text-stone-800 dark:text-amber-50/90">
              {currentChapter.examCallout.quoteOrTheme}
            </p>
          </blockquote>
        </section>

        <hr className="border-stone-200 dark:border-slate-800" />

        {/* Section 4: 30-Second Easy Recap */}
        <section className="space-y-3">
          <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
            🧠 30-Second Easy Recap
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {currentChapter.recap30s.map((line, i) => (
              <div
                key={i}
                className="rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60 px-4 py-3 text-sm text-stone-800 dark:text-slate-200"
              >
                <span className="font-mono-tabular text-xs font-semibold text-teal-800 dark:text-emerald-300 mr-2">
                  0{i + 1}.
                </span>
                {line}
              </div>
            ))}
          </div>
        </section>

        <hr className="border-stone-200 dark:border-slate-800" />

        {/* Section 5: 5-MCQ Board Drill */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
                📝 5-MCQ Board Drill
              </h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                Attempt all 5 Board-style questions first, then reveal the Answer Key &amp; 1-line explanations below.
              </p>
            </div>
            {activeScore && (
              <div className="font-mono-tabular text-sm font-semibold text-teal-800 dark:text-emerald-300">
                Last Score: {activeScore.score} / {activeScore.total}
              </div>
            )}
          </div>

          <div className="space-y-5">
            {currentChapter.mcqs.map((mcq, qIdx) => {
              const userChoice = selectedAnswers[mcq.id];
              return (
                <div
                  key={mcq.id}
                  className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/65 dark:bg-slate-900/55 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                    <span className="font-mono-tabular font-semibold text-stone-900 dark:text-slate-100">
                      Q{qIdx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{mcq.type}</span>
                  </div>

                  {mcq.extract && (
                    <div className="rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm italic text-stone-700 dark:text-slate-300">
                      {mcq.extract}
                    </div>
                  )}

                  {mcq.assertion && mcq.reason && (
                    <div className="rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-sm space-y-1.5 text-stone-800 dark:text-slate-200">
                      <div>
                        <strong className="font-semibold">Assertion (A):</strong> {mcq.assertion}
                      </div>
                      <div>
                        <strong className="font-semibold">Reason (R):</strong> {mcq.reason}
                      </div>
                    </div>
                  )}

                  <p className="text-sm font-medium text-stone-900 dark:text-slate-100">
                    {mcq.prompt}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {mcq.options.map((opt, oIdx) => {
                      const isSelected = userChoice === oIdx;
                      const isCorrect = mcq.correctIndex === oIdx;
                      let stateStyle =
                        'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-stone-800 dark:text-slate-200 hover:border-teal-700/60 dark:hover:border-emerald-400/60';
                      if (isRevealed) {
                        if (isCorrect) {
                          stateStyle =
                            'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-medium';
                        } else if (isSelected && !isCorrect) {
                          stateStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                        }
                      } else if (isSelected) {
                        stateStyle =
                          'border-teal-800 dark:border-emerald-400 bg-teal-50/80 dark:bg-emerald-950/40 text-teal-950 dark:text-emerald-100 font-medium';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelectOption(mcq.id, oIdx)}
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${stateStyle}`}
                        >
                          <span className="font-mono-tabular font-semibold shrink-0">
                            ({String.fromCharCode(65 + oIdx)})
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Submit / Answer Key Bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
              Selected {attemptedCount} of {currentChapter.mcqs.length} questions
            </div>
            <div className="flex items-center gap-2.5">
              {isRevealed && (
                <button
                  type="button"
                  onClick={handleResetDrill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retry Drill
                </button>
              )}
              <button
                type="button"
                onClick={handleRevealAnswers}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-800 text-white hover:bg-teal-900 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                {isRevealed ? 'Answer Key Revealed' : 'Submit & Reveal Answer Key'}
              </button>
            </div>
          </div>

          {/* Separate Bottom Answer Key + 1-Line Explanations Block */}
          {isRevealed && (
            <div className="rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-100/90 dark:bg-slate-900/90 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-200 dark:border-slate-800">
                <h4 className="text-sm font-semibold text-stone-900 dark:text-amber-100">
                  Answer Key &amp; 1-Line Board Explanations
                </h4>
                {activeScore && (
                  <span className="font-mono-tabular text-xs font-semibold text-teal-800 dark:text-emerald-300">
                    Score: {activeScore.score}/{activeScore.total}
                  </span>
                )}
              </div>
              <ol className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-slate-300">
                {currentChapter.mcqs.map((m, idx) => (
                  <li key={m.id} className="flex items-start gap-2">
                    <span className="font-mono-tabular font-semibold text-stone-900 dark:text-slate-100 shrink-0">
                      Q{idx + 1} ({String.fromCharCode(65 + m.correctIndex)}):
                    </span>
                    <span>{m.explanation}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        {/* Bottom Prev / Next Chapter Navigation */}
        <footer className="no-print pt-6 border-t border-stone-200 dark:border-slate-800 flex items-center justify-between gap-4">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(prevChapter.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-300 dark:border-slate-700 text-xs sm:text-sm font-medium text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[180px] sm:max-w-xs">{prevChapter.title}</span>
            </button>
          ) : (
            <span />
          )}

          {nextChapter && (
            <button
              type="button"
              onClick={() => onSelectChapter(nextChapter.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-900 text-white hover:bg-stone-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span className="truncate max-w-[180px] sm:max-w-xs">Next: {nextChapter.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}

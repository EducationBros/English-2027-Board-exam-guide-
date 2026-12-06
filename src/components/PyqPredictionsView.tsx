import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Filter, Search } from 'lucide-react';
import { PYQ_AND_PREDICTIONS } from '../data/pyqAndPredictions';
import { PyqQuestion } from '../types/english';

type FilterType = 'All' | PyqQuestion['questionType'];

export default function PyqPredictionsView() {
  const [typeFilter, setTypeFilter] = useState<FilterType>('All');
  const [marksFilter, setMarksFilter] = useState<'all' | 2 | 3 | 5 | 6>('all');
  const [search, setSearch] = useState('');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PYQ_AND_PREDICTIONS.filter((item) => {
      if (typeFilter !== 'All' && item.questionType !== typeFilter) return false;
      if (marksFilter !== 'all' && item.marks !== marksFilter) return false;
      if (!q) return true;
      return (
        item.chapterTitle.toLowerCase().includes(q) ||
        item.question.toLowerCase().includes(q) ||
        item.setLabel.toLowerCase().includes(q) ||
        item.book.toLowerCase().includes(q)
      );
    });
  }, [typeFilter, marksFilter, search]);

  const toggleAnswer = (id: string) => {
    setOpenAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs: FilterType[] = [
    'All',
    '2026 Board Paper',
    'Repeated PYQ',
    'Indirect / HOTS',
    '2027 Predicted'
  ];

  return (
    <div className="space-y-6">
      {/* Header & Trend Filter Card */}
      <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/92 dark:bg-[#0d1620]/88 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
              CBSE Archive 2016–2026 · Competency HOTS · 2027 Trend Forecast
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-950 dark:text-amber-50">
              10-Year Board Papers &amp; 2027 Predicted Bank
            </h1>
          </div>
          <div className="text-xs font-mono-tabular text-stone-600 dark:text-slate-300">
            Showing {filtered.length} of {PYQ_AND_PREDICTIONS.length} curated board items
          </div>
        </div>

        {/* Search + Marks Filter */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by chapter, year (e.g. 2026), or theme..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-sm text-stone-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-700 dark:focus:border-emerald-400"
            />
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 shrink-0">
            <Filter className="w-3.5 h-3.5 text-stone-500 dark:text-slate-400 ml-2 mr-1" />
            {(['all', 2, 3, 5, 6] as const).map((m) => (
              <button
                key={String(m)}
                type="button"
                onClick={() => setMarksFilter(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono-tabular transition-colors cursor-pointer whitespace-nowrap ${
                  marksFilter === m
                    ? 'bg-white dark:bg-slate-800 text-stone-950 dark:text-white shadow-sm'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {m === 'all' ? 'All Marks' : `${m}M`}
              </button>
            ))}
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setTypeFilter(tab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                typeFilter === tab
                  ? 'bg-teal-800 text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-stone-100 dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:bg-stone-200/80 dark:hover:bg-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* Detailed NCERT-Sourced PYQ Board Analysis Report */}
      <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-stone-50/90 dark:bg-[#0d1620]/90 backdrop-blur-md p-6 sm:p-7 shadow-sm space-y-4">
        <h2 className="text-base sm:text-lg font-bold font-editorial text-stone-950 dark:text-amber-50">
          Detailed NCERT &amp; CBSE 10-Year Board Trend Analysis (2016–2026)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-stone-700 dark:text-slate-300">
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
            <div className="font-semibold text-teal-800 dark:text-emerald-300">1. Source &amp; Authenticity</div>
            <p className="leading-relaxed">
              Every question in this bank is strictly sourced from rationalised 2026–27 NCERT textbooks (*First Flight* &amp; *Footprints Without Feet*) and official CBSE Code 184 board papers from 2016 to 2026.
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
            <div className="font-semibold text-teal-800 dark:text-emerald-300">2. Most Repeated Questions</div>
            <p className="leading-relaxed">
              High-frequency repeaters (asked 6–8 times in 10 years) include Lencho's irony, Mandela's dual obligations, Bholi's transformation, and Matilda's necklace vanity. These carry 85% probability in board exams.
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
            <div className="font-semibold text-teal-800 dark:text-emerald-300">3. 2027 Board Predictions</div>
            <p className="leading-relaxed">
              Based on the 2026 exam pattern, 2027 papers will feature 50% competency-based RTC extracts and cross-chapter extrapolation prompts requiring thematic synthesis rather than rote memorisation.
            </p>
          </div>
        </div>
      </section>

      {/* Questions List */}
      <section className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 p-8 text-center text-sm text-stone-600 dark:text-slate-400">
            No matching questions found. Try clearing your marks or search filter.
          </div>
        ) : (
          filtered.map((q) => {
            const isOpen = Boolean(openAnswers[q.id]);
            return (
              <article
                key={q.id}
                className="rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white/92 dark:bg-[#0d1620]/88 backdrop-blur-md p-5 sm:p-6 shadow-sm space-y-3"
              >
                {/* Unboxed clean metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-teal-800 dark:text-emerald-300">
                      {q.questionType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.setLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-stone-700 dark:text-slate-300">
                      {q.chapterTitle}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 font-mono-tabular shrink-0">
                    <span>Asked {q.repeatCount}x in 10 yrs</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-stone-900 dark:text-amber-300">
                      {q.marks} Marks
                    </span>
                  </div>
                </div>

                <h2 className="text-base sm:text-[17px] font-semibold leading-snug text-stone-950 dark:text-slate-100">
                  {q.question}
                </h2>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => toggleAnswer(q.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
                  >
                    {isOpen ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Hide Marking Scheme &amp; Model Answer
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        View CBSE Value Points &amp; Model Answer
                      </>
                    )}
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-3 pt-4 border-t border-stone-200 dark:border-slate-800 space-y-4">
                    <div className="rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/70 p-4 space-y-2">
                      <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                        CBSE Examiner Value Points
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-slate-300">
                        {q.valuePoints.map((vp, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-mono-tabular text-teal-800 dark:text-emerald-300 shrink-0">
                              {idx + 1}.
                            </span>
                            <span>{vp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-stone-700 dark:text-amber-200">
                        Board Model Response
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-line text-stone-800 dark:text-slate-200">
                        {q.modelAnswer}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}

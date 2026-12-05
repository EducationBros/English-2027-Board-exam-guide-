import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  MapPin,
  Pause,
  Play,
  RotateCcw
} from 'lucide-react';
import { MOCK_EXAM_2027, MockObjectiveSubQ, MockSubjectiveQuestion } from '../data/mockExam2027';
import { LITERARY_MAP_PINS } from '../data/literaryAtlas';

type SectionView = 'all' | 'A' | 'B' | 'C' | 'map';

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export default function MockExamView() {
  const [sectionView, setSectionView] = useState<SectionView>('all');
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({});
  const [revealedRubrics, setRevealedRubrics] = useState<Record<string, boolean>>({});
  const [selectedLetterOpt, setSelectedLetterOpt] = useState<'q4-a' | 'q4-b'>('q4-a');
  const [selectedAnalyticalOpt, setSelectedAnalyticalOpt] = useState<'q5-a' | 'q5-b'>('q5-a');
  const [selectedQ10Opt, setSelectedQ10Opt] = useState<'q10-a' | 'q10-b'>('q10-a');
  const [selectedQ11Opt, setSelectedQ11Opt] = useState<'q11-a' | 'q11-b'>('q11-a');
  const [examSubmitted, setExamSubmitted] = useState(false);

  // Map-Based Drill inside Mock
  const [selectedMapPinId, setSelectedMapPinId] = useState(LITERARY_MAP_PINS[1].id);
  const activeMapPin =
    LITERARY_MAP_PINS.find((p) => p.id === selectedMapPinId) ?? LITERARY_MAP_PINS[0];

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const formatClock = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const toggleRubric = (id: string) => {
    setRevealedRubrics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Compute auto-gradable objective score (Section A MCQs + Grammar + Q6/Q7 MCQs)
  const objectiveItems: { id: string; correctIndex: number }[] = [
    ...MOCK_EXAM_2027.sectionA.q1.questions
      .filter((q) => q.kind === 'mcq' && typeof q.correctIndex === 'number')
      .map((q) => ({ id: q.id, correctIndex: q.correctIndex! })),
    ...MOCK_EXAM_2027.sectionA.q2.questions
      .filter((q) => q.kind === 'mcq' && typeof q.correctIndex === 'number')
      .map((q) => ({ id: q.id, correctIndex: q.correctIndex! })),
    ...MOCK_EXAM_2027.sectionB.grammar
      .filter((g) => typeof g.correctIndex === 'number')
      .map((g) => ({ id: g.id, correctIndex: g.correctIndex! })),
    ...MOCK_EXAM_2027.sectionC.q6ExtractProse.questions
      .filter((q) => q.kind === 'mcq' && typeof q.correctIndex === 'number')
      .map((q) => ({ id: q.id, correctIndex: q.correctIndex! })),
    ...MOCK_EXAM_2027.sectionC.q7ExtractPoetry.questions
      .filter((q) => q.kind === 'mcq' && typeof q.correctIndex === 'number')
      .map((q) => ({ id: q.id, correctIndex: q.correctIndex! }))
  ];

  const objectiveCorrect = objectiveItems.filter(
    (item) => mcqSelections[item.id] === item.correctIndex
  ).length;

  const grammarAttemptedCount = MOCK_EXAM_2027.sectionB.grammar.filter(
    (g) => typeof mcqSelections[g.id] === 'number'
  ).length;

  const renderObjectiveSubQ = (q: MockObjectiveSubQ) => {
    const picked = mcqSelections[q.id];
    const showAns = examSubmitted || revealedRubrics[q.id];
    return (
      <div
        key={q.id}
        className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-4 space-y-3"
      >
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-mono-tabular font-semibold text-stone-700 dark:text-slate-300">
            ({q.label}) {q.kind === 'mcq' ? 'Objective MCQ' : 'Short Answer'}
          </span>
          <span className="font-mono-tabular font-semibold text-amber-800 dark:text-amber-300">
            {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
          </span>
        </div>

        <p className="text-sm font-medium text-stone-900 dark:text-slate-100">{q.prompt}</p>

        {q.kind === 'mcq' && q.options ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {q.options.map((opt, idx) => {
              const selected = picked === idx;
              const correct = q.correctIndex === idx;
              let cls =
                'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:border-teal-700/50';
              if (showAns) {
                if (correct) {
                  cls =
                    'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-medium';
                } else if (selected && !correct) {
                  cls =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                }
              } else if (selected) {
                cls =
                  'border-teal-800 dark:border-emerald-400 bg-teal-50/80 dark:bg-emerald-950/40 text-teal-950 dark:text-emerald-100 font-medium';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMcqSelections((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                >
                  <span className="font-mono-tabular font-semibold mr-2">
                    ({String.fromCharCode(65 + idx)})
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            <textarea
              rows={2}
              value={writtenAnswers[q.id] ?? ''}
              onChange={(e) =>
                setWrittenAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
              }
              placeholder="Write your 2-mark response (30–40 words)..."
              className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-stone-900 dark:text-slate-100 focus:outline-none focus:border-teal-700 dark:focus:border-emerald-400"
            />
            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
              <span className="font-mono-tabular">
                Word count: {countWords(writtenAnswers[q.id] ?? '')} words
              </span>
              <button
                type="button"
                onClick={() => toggleRubric(q.id)}
                className="text-teal-800 dark:text-emerald-300 font-semibold hover:underline cursor-pointer"
              >
                {showAns ? 'Hide Key' : 'Check Model Answer'}
              </button>
            </div>
          </div>
        )}

        {showAns && (
          <div className="pt-2 border-t border-stone-200 dark:border-slate-800 text-xs text-stone-700 dark:text-slate-300">
            <strong className="font-semibold text-stone-900 dark:text-slate-100">
              Marking Key:
            </strong>{' '}
            {q.modelAnswer}
          </div>
        )}
      </div>
    );
  };

  const renderSubjectiveBlock = (q: MockSubjectiveQuestion) => {
    const text = writtenAnswers[q.id] ?? '';
    const open = examSubmitted || revealedRubrics[q.id];
    return (
      <div
        key={q.id}
        className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-4 sm:p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
          <div>
            <span className="font-mono-tabular font-semibold text-stone-900 dark:text-slate-100">
              {q.num}
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{q.chapterRef}</span>
          </div>
          <div className="font-mono-tabular font-semibold text-amber-800 dark:text-amber-300">
            {q.marks} Marks · {q.wordLimit}
          </div>
        </div>

        <p className="text-sm font-medium text-stone-900 dark:text-slate-100 leading-relaxed">
          {q.prompt}
        </p>

        <textarea
          rows={q.marks >= 5 ? 5 : 3}
          value={text}
          onChange={(e) => setWrittenAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
          placeholder={`Type your ${q.marks}-mark answer (${q.wordLimit})...`}
          className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-stone-900 dark:text-slate-100 focus:outline-none focus:border-teal-700 dark:focus:border-emerald-400"
        />

        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
            Words written: {countWords(text)} (Target: {q.wordLimit})
          </span>
          <button
            type="button"
            onClick={() => toggleRubric(q.id)}
            className="inline-flex items-center gap-1 font-semibold text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {open ? 'Hide Rubric & Model Answer' : 'View Rubric & Model Answer'}
          </button>
        </div>

        {open && (
          <div className="pt-3 border-t border-stone-200 dark:border-slate-800 space-y-2.5 text-xs sm:text-sm">
            <div>
              <span className="font-semibold text-stone-900 dark:text-amber-200">
                Value Points:
              </span>{' '}
              <span className="text-stone-700 dark:text-slate-300">
                {q.rubricPoints.join(' · ')}
              </span>
            </div>
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 text-stone-800 dark:text-slate-200 leading-relaxed">
              {q.modelAnswer}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Exam Control & Timer Bar */}
      <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/94 dark:bg-[#0d1620]/90 backdrop-blur-md p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
              Official Pattern · Sections A (20M) + B (20M) + C (40M) · Includes 2M, 3M, 5M, 6M &amp; Map-Based Literature
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-950 dark:text-amber-50">
              {MOCK_EXAM_2027.title}
            </h1>
          </div>

          {/* Interactive 3-Hour Exam Timer */}
          <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 px-4 py-2.5 shrink-0">
            <Clock className="w-4 h-4 text-teal-800 dark:text-emerald-300" />
            <span className="font-mono-tabular text-lg font-bold text-stone-950 dark:text-white">
              {formatClock(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((prev) => !prev)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-800 text-white hover:bg-teal-900 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 cursor-pointer"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {timerRunning ? 'Pause' : 'Start Timer'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(180 * 60);
              }}
              aria-label="Reset 3-hour timer"
              className="p-1.5 rounded-lg border border-stone-300 dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Section Filter Bar & Submit Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'Full 80M Paper' },
                { id: 'A', label: 'Sec A · Reading (20M)' },
                { id: 'B', label: 'Sec B · Writing & Grammar (20M)' },
                { id: 'C', label: 'Sec C · Literature (40M)' },
                { id: 'map', label: 'Map-Based Drill (2M/3M/5M)' }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSectionView(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  sectionView === tab.id
                    ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'bg-stone-100 dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setExamSubmitted(true);
              setTimerRunning(false);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-rose-700 text-white hover:bg-rose-800 dark:bg-rose-500 dark:hover:bg-rose-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            {examSubmitted ? 'Paper Evaluated Below' : 'Submit & Grade Mock Paper'}
          </button>
        </div>

        {examSubmitted && (
          <div className="rounded-xl border border-teal-700/40 dark:border-emerald-400/40 bg-teal-50/80 dark:bg-emerald-950/40 p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-stone-900 dark:text-emerald-100">
              <strong className="font-semibold">Objective Auto-Score:</strong>{' '}
              <span className="font-mono-tabular font-bold">
                {objectiveCorrect} / {objectiveItems.length}
              </span>{' '}
              correct across Reading MCQs, Grammar, and Extract MCQs. All 2M, 3M, 5M &amp; 6M marking rubrics are now unlocked below for self-evaluation.
            </div>
          </div>
        )}
      </section>

      {/* SECTION A: READING SKILLS (20 MARKS) */}
      {(sectionView === 'all' || sectionView === 'A') && (
        <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/94 dark:bg-[#0d1620]/90 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-8">
          <div className="pb-4 border-b border-stone-200 dark:border-slate-800">
            <h2 className="text-xl sm:text-2xl font-bold font-editorial text-stone-950 dark:text-amber-50">
              Section A: Reading Skills (20 Marks)
            </h2>
          </div>

          {/* Q1 Discursive Passage */}
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
              <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
                {MOCK_EXAM_2027.sectionA.q1.title}
              </h3>
              <span className="font-mono-tabular">{MOCK_EXAM_2027.sectionA.q1.wordCountInfo}</span>
            </div>

            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-5 space-y-3 text-sm sm:text-[15px] leading-relaxed text-stone-800 dark:text-slate-200">
              {MOCK_EXAM_2027.sectionA.q1.passage.map((p, idx) => (
                <p key={idx}>
                  <span className="font-mono-tabular text-xs font-semibold text-stone-400 mr-2">
                    [{idx + 1}]
                  </span>
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {MOCK_EXAM_2027.sectionA.q1.questions.map(renderObjectiveSubQ)}
            </div>
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q2 Case-Based Factual Passage with SVG Chart */}
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
              <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
                {MOCK_EXAM_2027.sectionA.q2.title}
              </h3>
              <span className="font-mono-tabular">{MOCK_EXAM_2027.sectionA.q2.wordCountInfo}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-6 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-5 space-y-3 text-sm sm:text-[15px] leading-relaxed text-stone-800 dark:text-slate-200">
                {MOCK_EXAM_2027.sectionA.q2.passage.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="lg:col-span-6 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-5 flex flex-col justify-between gap-4">
                <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                  12-Week Class 10 Study Mode Survey (n = 1,200)
                </div>
                <div className="space-y-3">
                  {MOCK_EXAM_2027.sectionA.q2.surveyData.map((row) => (
                    <div key={row.method} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-stone-800 dark:text-slate-200">
                          {row.method}
                        </span>
                        <span className="font-mono-tabular text-stone-600 dark:text-slate-300">
                          +{row.gain} pts · {row.retention}% retention
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-teal-700 dark:bg-emerald-400"
                          style={{ width: `${row.retention}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {MOCK_EXAM_2027.sectionA.q2.questions.map(renderObjectiveSubQ)}
            </div>
          </div>
        </section>
      )}

      {/* SECTION B: WRITING SKILLS & GRAMMAR (20 MARKS) */}
      {(sectionView === 'all' || sectionView === 'B') && (
        <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/94 dark:bg-[#0d1620]/90 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-8">
          <div className="pb-4 border-b border-stone-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-bold font-editorial text-stone-950 dark:text-amber-50">
              Section B: Writing Skills &amp; Grammar (20 Marks)
            </h2>
            <span className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
              Grammar attempted: {grammarAttemptedCount}/12 (Attempt ANY 10)
            </span>
          </div>

          {/* Q3 Grammar */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
              Q3. Grammar Tasks — Attempt ANY 10 out of 12 (10 Marks)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {MOCK_EXAM_2027.sectionB.grammar.map((g) => {
                const picked = mcqSelections[g.id];
                const showAns = examSubmitted || revealedRubrics[g.id];
                return (
                  <div
                    key={g.id}
                    className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
                      <span className="font-mono-tabular font-semibold">
                        Q3.{g.num} · {g.topic}
                      </span>
                      <span className="font-mono-tabular">1 Mark</span>
                    </div>
                    <p className="text-sm font-medium text-stone-900 dark:text-slate-100">
                      {g.prompt}
                    </p>
                    <div className="grid grid-cols-1 gap-1.5">
                      {g.options?.map((opt, idx) => {
                        const selected = picked === idx;
                        const correct = g.correctIndex === idx;
                        let cls =
                          'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:border-teal-700/50';
                        if (showAns) {
                          if (correct) {
                            cls =
                              'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-medium';
                          } else if (selected && !correct) {
                            cls =
                              'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                          }
                        } else if (selected) {
                          cls =
                            'border-teal-800 dark:border-emerald-400 bg-teal-50/80 dark:bg-emerald-950/40 text-teal-950 dark:text-emerald-100 font-medium';
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setMcqSelections((prev) => ({ ...prev, [g.id]: idx }))
                            }
                            className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${cls}`}
                          >
                            ({String.fromCharCode(65 + idx)}) {opt}
                          </button>
                        );
                      })}
                    </div>
                    {showAns && (
                      <p className="text-xs text-stone-600 dark:text-slate-300 pt-1">
                        {g.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q4 Formal Letter (5 Marks) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
                Q4. Formal Letter Writing — Attempt ANY 1 out of 2 (5 Marks)
              </h3>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800">
                {MOCK_EXAM_2027.sectionB.writingLetterChoices.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedLetterOpt(ch.id as 'q4-a' | 'q4-b')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                      selectedLetterOpt === ch.id
                        ? 'bg-teal-800 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-stone-600 dark:text-slate-400'
                    }`}
                  >
                    {ch.choiceLabel}
                  </button>
                ))}
              </div>
            </div>

            {MOCK_EXAM_2027.sectionB.writingLetterChoices
              .filter((c) => c.id === selectedLetterOpt)
              .map((c) => {
                const open = examSubmitted || revealedRubrics[c.id];
                const text = writtenAnswers[c.id] ?? '';
                return (
                  <div
                    key={c.id}
                    className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-5 space-y-3"
                  >
                    <div className="flex justify-between text-xs font-mono-tabular text-amber-800 dark:text-amber-300 font-semibold">
                      <span>{c.title}</span>
                      <span>5 Marks · {c.wordLimit}</span>
                    </div>
                    <p className="text-sm text-stone-900 dark:text-slate-100">{c.prompt}</p>
                    <textarea
                      rows={7}
                      value={text}
                      onChange={(e) =>
                        setWrittenAnswers((prev) => ({ ...prev, [c.id]: e.target.value }))
                      }
                      placeholder="Draft your formal letter (100–120 words)..."
                      className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-stone-900 dark:text-slate-100"
                    />
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
                        Word count: {countWords(text)} (Target: 100–120)
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleRubric(c.id)}
                        className="font-semibold text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
                      >
                        {open ? 'Hide Sample Letter' : 'View Marking Rubric & Sample Letter'}
                      </button>
                    </div>
                    {open && (
                      <div className="pt-3 border-t border-stone-200 dark:border-slate-800 space-y-2.5 text-xs sm:text-sm">
                        <ul className="space-y-1 text-stone-700 dark:text-slate-300">
                          {c.rubricPoints.map((r, i) => (
                            <li key={i}>• {r}</li>
                          ))}
                        </ul>
                        <pre className="whitespace-pre-wrap font-sans rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 text-stone-800 dark:text-slate-200 leading-relaxed">
                          {c.sampleAnswer}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q5 Analytical Paragraph (5 Marks — includes Map-Based Analytical Paragraph!) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
                Q5. Analytical Paragraph (Map / Chart Based) — Attempt ANY 1 of 2 (5 Marks)
              </h3>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800">
                {MOCK_EXAM_2027.sectionB.writingAnalyticalChoices.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedAnalyticalOpt(ch.id as 'q5-a' | 'q5-b')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                      selectedAnalyticalOpt === ch.id
                        ? 'bg-teal-800 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-stone-600 dark:text-slate-400'
                    }`}
                  >
                    {ch.choiceLabel.split(' · ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {MOCK_EXAM_2027.sectionB.writingAnalyticalChoices
              .filter((c) => c.id === selectedAnalyticalOpt)
              .map((c) => {
                const open = examSubmitted || revealedRubrics[c.id];
                const text = writtenAnswers[c.id] ?? '';
                return (
                  <div
                    key={c.id}
                    className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-5 space-y-3"
                  >
                    <div className="flex justify-between text-xs font-mono-tabular text-amber-800 dark:text-amber-300 font-semibold">
                      <span>{c.choiceLabel}</span>
                      <span>5 Marks · {c.wordLimit}</span>
                    </div>
                    <p className="text-sm text-stone-900 dark:text-slate-100">{c.prompt}</p>
                    <textarea
                      rows={6}
                      value={text}
                      onChange={(e) =>
                        setWrittenAnswers((prev) => ({ ...prev, [c.id]: e.target.value }))
                      }
                      placeholder="Write a single cohesive analytical paragraph (100–120 words)..."
                      className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-stone-900 dark:text-slate-100"
                    />
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
                        Word count: {countWords(text)} (Target: 100–120)
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleRubric(c.id)}
                        className="font-semibold text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
                      >
                        {open ? 'Hide Sample Paragraph' : 'View Marking Rubric & Sample Paragraph'}
                      </button>
                    </div>
                    {open && (
                      <div className="pt-3 border-t border-stone-200 dark:border-slate-800 space-y-2.5 text-xs sm:text-sm">
                        <ul className="space-y-1 text-stone-700 dark:text-slate-300">
                          {c.rubricPoints.map((r, i) => (
                            <li key={i}>• {r}</li>
                          ))}
                        </ul>
                        <p className="rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 text-stone-800 dark:text-slate-200 leading-relaxed">
                          {c.sampleAnswer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {/* SECTION C: LITERATURE (40 MARKS) */}
      {(sectionView === 'all' || sectionView === 'C') && (
        <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/94 dark:bg-[#0d1620]/90 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-8">
          <div className="pb-4 border-b border-stone-200 dark:border-slate-800">
            <h2 className="text-xl sm:text-2xl font-bold font-editorial text-stone-950 dark:text-amber-50">
              Section C: Literature (40 Marks)
            </h2>
          </div>

          {/* Q6 Prose RTC */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
              {MOCK_EXAM_2027.sectionC.q6ExtractProse.title}
            </h3>
            <blockquote className="rounded-xl border border-amber-300/60 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/25 p-4 text-sm sm:text-[15px] italic text-stone-800 dark:text-amber-50/90">
              {MOCK_EXAM_2027.sectionC.q6ExtractProse.extract}
            </blockquote>
            <div className="grid grid-cols-1 gap-3.5">
              {MOCK_EXAM_2027.sectionC.q6ExtractProse.questions.map(renderObjectiveSubQ)}
            </div>
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q7 Poetry RTC */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
              {MOCK_EXAM_2027.sectionC.q7ExtractPoetry.title}
            </h3>
            <blockquote className="rounded-xl border border-amber-300/60 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/25 p-4 text-sm sm:text-[15px] italic text-stone-800 dark:text-amber-50/90">
              {MOCK_EXAM_2027.sectionC.q7ExtractPoetry.extract}
            </blockquote>
            <div className="grid grid-cols-1 gap-3.5">
              {MOCK_EXAM_2027.sectionC.q7ExtractPoetry.questions.map(renderObjectiveSubQ)}
            </div>
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q8 First Flight 3-Mark Short Answers (4 of 5 = 12M) */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
              Q8. Short Answer Questions — First Flight (Attempt ANY 4 of 5 · 4 × 3 = 12 Marks)
            </h3>
            <div className="space-y-4">
              {MOCK_EXAM_2027.sectionC.q8FirstFlightShort.map(renderSubjectiveBlock)}
            </div>
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q9 Footprints 3-Mark Short Answers (2 of 3 = 6M) */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
              Q9. Short Answer Questions — Footprints Without Feet (Attempt ANY 2 of 3 · 2 × 3 = 6 Marks)
            </h3>
            <div className="space-y-4">
              {MOCK_EXAM_2027.sectionC.q9FootprintsShort.map(renderSubjectiveBlock)}
            </div>
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q10 Long Answer First Flight (6M) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
                Q10. Long Answer Question — First Flight (Attempt 1 of 2 · 6 Marks)
              </h3>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800">
                {MOCK_EXAM_2027.sectionC.q10FirstFlightLong.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedQ10Opt(c.id as 'q10-a' | 'q10-b')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                      selectedQ10Opt === c.id
                        ? 'bg-teal-800 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-stone-600 dark:text-slate-400'
                    }`}
                  >
                    {c.num}
                  </button>
                ))}
              </div>
            </div>
            {MOCK_EXAM_2027.sectionC.q10FirstFlightLong
              .filter((c) => c.id === selectedQ10Opt)
              .map(renderSubjectiveBlock)}
          </div>

          <hr className="border-stone-200 dark:border-slate-800" />

          {/* Q11 Long Answer Footprints (6M) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold font-editorial text-stone-900 dark:text-amber-100">
                Q11. Long Answer Question — Footprints Without Feet (Attempt 1 of 2 · 6 Marks)
              </h3>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800">
                {MOCK_EXAM_2027.sectionC.q11FootprintsLong.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedQ11Opt(c.id as 'q11-a' | 'q11-b')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                      selectedQ11Opt === c.id
                        ? 'bg-teal-800 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-stone-600 dark:text-slate-400'
                    }`}
                  >
                    {c.num}
                  </button>
                ))}
              </div>
            </div>
            {MOCK_EXAM_2027.sectionC.q11FootprintsLong
              .filter((c) => c.id === selectedQ11Opt)
              .map(renderSubjectiveBlock)}
          </div>
        </section>
      )}

      {/* DEDICATED MAP-BASED LITERARY DRILL SECTION */}
      {(sectionView === 'all' || sectionView === 'map') && (
        <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/94 dark:bg-[#0d1620]/90 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-5">
          <div className="pb-4 border-b border-stone-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-editorial text-stone-950 dark:text-amber-50">
                Map-Based Literature &amp; Setting Drill (2-Mark, 3-Mark &amp; 5-Mark)
              </h2>
              <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                Practice pinpointing prescribed NCERT settings across India &amp; the World and writing analytical answers tied to geography.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {LITERARY_MAP_PINS.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedMapPinId(pin.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  pin.id === activeMapPin.id
                    ? 'bg-teal-800 text-white border-teal-800 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-500'
                    : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-700 dark:text-slate-300'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {pin.placeName.split(' (')[0]}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/65 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-teal-800 dark:text-emerald-300">
                {activeMapPin.region} Map · {activeMapPin.book} · {activeMapPin.chapterTitle}
              </span>
              <span className="font-mono-tabular font-semibold text-amber-800 dark:text-amber-300">
                2 Marks Practice
              </span>
            </div>
            <p className="text-sm font-medium text-stone-900 dark:text-slate-100">
              {activeMapPin.boardQuestion2M}
            </p>
            <textarea
              rows={3}
              value={writtenAnswers[`map-${activeMapPin.id}`] ?? ''}
              onChange={(e) =>
                setWrittenAnswers((prev) => ({
                  ...prev,
                  [`map-${activeMapPin.id}`]: e.target.value
                }))
              }
              placeholder="Write your 2-mark map-based literary answer..."
              className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-stone-900 dark:text-slate-100"
            />
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
                Words: {countWords(writtenAnswers[`map-${activeMapPin.id}`] ?? '')}
              </span>
              <button
                type="button"
                onClick={() => toggleRubric(`map-${activeMapPin.id}`)}
                className="font-semibold text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
              >
                {revealedRubrics[`map-${activeMapPin.id}`] || examSubmitted
                  ? 'Hide Answer Key'
                  : 'Verify 2-Mark Answer'}
              </button>
            </div>
            {(revealedRubrics[`map-${activeMapPin.id}`] || examSubmitted) && (
              <p className="pt-2 border-t border-stone-200 dark:border-slate-800 text-sm text-stone-700 dark:text-slate-300">
                {activeMapPin.boardAnswer2M}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

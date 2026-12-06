/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { BookOpen, CheckCircle2, XCircle, Award, RotateCcw, HelpCircle } from 'lucide-react';
import { GRAMMAR_GUIDES, GRAMMAR_QUESTIONS, GrammarTopicGuide } from '../data/grammarMasterclassData';

export default function GrammarMasterclassView() {
  const [activeTopic, setActiveTopic] = useState<GrammarTopicGuide['id']>('Tenses');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState<Record<string, boolean>>({});
  const [filterMode, setFilterMode] = useState<'all' | 'unattempted' | 'incorrect'>('all');

  const topicQuestions = useMemo(() => {
    return GRAMMAR_QUESTIONS.filter((q) => q.topic === activeTopic);
  }, [activeTopic]);

  const currentGuide = GRAMMAR_GUIDES.find((g) => g.id === activeTopic)!;

  const filteredQuestions = useMemo(() => {
    return topicQuestions.filter((q) => {
      const answered = selectedAnswers[q.id] !== undefined;
      const isCorrect = selectedAnswers[q.id] === q.correctIndex;
      if (filterMode === 'unattempted') return !answered;
      if (filterMode === 'incorrect') return answered && !isCorrect;
      return true;
    });
  }, [topicQuestions, selectedAnswers, filterMode]);

  const stats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    topicQuestions.forEach((q) => {
      if (selectedAnswers[q.id] !== undefined) {
        attempted++;
        if (selectedAnswers[q.id] === q.correctIndex) {
          correct++;
        }
      }
    });
    return { attempted, correct, total: topicQuestions.length };
  }, [topicQuestions, selectedAnswers]);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setShowResults((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleResetTopic = () => {
    const ids = topicQuestions.map((q) => q.id);
    setSelectedAnswers((prev) => {
      const copy = { ...prev };
      ids.forEach((id) => delete copy[id]);
      return copy;
    });
    setShowResults((prev) => {
      const copy = { ...prev };
      ids.forEach((id) => delete copy[id]);
      return copy;
    });
  };

  return (
    <div className="space-y-6">
      {/* Hero Header Card */}
      <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/92 dark:bg-[#0d1620]/88 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 dark:bg-emerald-950/80 text-teal-900 dark:text-emerald-300 border border-teal-200 dark:border-emerald-800">
              <BookOpen className="w-3.5 h-3.5" /> CBSE Class 10 Code 184 Section B Grammar
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-950 dark:text-amber-50">
              Grammar Masterclass &amp; 250+ Question Practice Bank
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 max-w-3xl">
              Master Tenses, Modals, Subject-Verb Concord, Reported Speech, and Determiners with expert board rules, common pitfalls, and 50 targeted practice questions per topic.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 p-4 text-center shrink-0">
            <div className="text-xs text-stone-500 dark:text-slate-400">Topic Progress</div>
            <div className="text-2xl font-bold font-mono-tabular text-teal-800 dark:text-emerald-300">
              {stats.correct} / {stats.total}
            </div>
            <div className="text-[11px] text-stone-500 dark:text-slate-400">
              ({stats.attempted} attempted)
            </div>
          </div>
        </div>

        {/* Topic Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200 dark:border-slate-800">
          {GRAMMAR_GUIDES.map((guide) => {
            const isActive = activeTopic === guide.id;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => {
                  setActiveTopic(guide.id);
                  setFilterMode('all');
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-teal-800 text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm'
                    : 'bg-stone-100 dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:bg-stone-200/80 dark:hover:bg-slate-800'
                }`}
              >
                {guide.title.split(' ')[0]} {guide.title.split(' ')[1] || ''}
              </button>
            );
          })}
        </div>
      </section>

      {/* Masterclass Study Guide & Rules */}
      <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/92 dark:bg-[#0d1620]/88 backdrop-blur-md p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-editorial text-stone-950 dark:text-amber-50">
              {currentGuide.title} — Master Rules &amp; Board Blueprint
            </h2>
            <p className="text-xs text-teal-800 dark:text-emerald-300 font-mono-tabular mt-0.5">
              CBSE Examination Weightage: {currentGuide.cbseWeightage}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetTopic}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-xs font-semibold text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset {activeTopic} Practice
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/70 p-5 space-y-3">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-amber-200 flex items-center gap-2">
              <Award className="w-4 h-4 text-teal-700 dark:text-emerald-400" /> Core CBSE Board Rules
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
              {currentGuide.coreRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono-tabular text-teal-800 dark:text-emerald-300 shrink-0 font-bold">
                    {idx + 1}.
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/70 p-5 space-y-3">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-amber-200 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-700 dark:text-amber-400" /> Common Traps &amp; Pitfalls
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
              {currentGuide.commonTraps.map((trap, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono-tabular text-amber-800 dark:text-amber-300 shrink-0 font-bold">
                    ⚠️
                  </span>
                  <span>{trap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Question Bank (50 Questions per topic) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <h3 className="text-base font-bold font-editorial text-stone-900 dark:text-amber-50">
            {activeTopic} Practice Bank (50 Curated Board Questions)
          </h3>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-stone-200/85 dark:bg-slate-900 border border-stone-300 dark:border-slate-800">
            {(['all', 'unattempted', 'incorrect'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize cursor-pointer transition-colors ${
                  filterMode === mode
                    ? 'bg-white dark:bg-slate-800 text-stone-950 dark:text-white shadow-sm'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900 p-8 text-center text-sm text-stone-600 dark:text-slate-400">
            No questions match this filter for {activeTopic}. Try selecting 'All'.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((q, index) => {
              const selectedIdx = selectedAnswers[q.id];
              const isAnswered = selectedIdx !== undefined;
              const isCorrect = selectedIdx === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/92 dark:bg-[#0d1620]/88 backdrop-blur-md p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                    <span className="font-semibold text-teal-800 dark:text-emerald-300">
                      {activeTopic} · Question {index + 1} of {topicQuestions.length}
                    </span>
                    {isAnswered && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          isCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-rose-50 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                    )}
                  </div>

                  <h4 className="text-base sm:text-[17px] font-semibold leading-snug text-stone-950 dark:text-slate-100">
                    {q.question}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {q.options.map((opt, optIdx) => {
                      let btnStyle =
                        'border-stone-200 dark:border-slate-700 bg-stone-50/80 dark:bg-slate-900/80 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800';

                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (optIdx === selectedIdx && !isCorrect) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`text-left p-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                        >
                          <span>
                            <span className="font-mono-tabular font-bold mr-2 text-stone-400 dark:text-slate-500">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            {opt}
                          </span>
                          {isAnswered && optIdx === q.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showResults[q.id] && (
                    <div className="mt-3 p-3.5 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/90 text-xs sm:text-sm space-y-1">
                      <div className="font-semibold text-stone-900 dark:text-amber-200 flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-teal-700 dark:text-emerald-400" /> Explanation &amp; Rule:
                      </div>
                      <p className="text-stone-700 dark:text-slate-300 leading-relaxed">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

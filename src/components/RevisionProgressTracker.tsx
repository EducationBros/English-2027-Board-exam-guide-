import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ChapterNote } from '../types/english';

interface RevisionProgressTrackerProps {
  allChapters: ChapterNote[];
  revisedIds: string[];
  onOpenChapter: (chapterId: string) => void;
}

export default function RevisionProgressTracker({
  allChapters,
  revisedIds,
  onOpenChapter
}: RevisionProgressTrackerProps) {
  const totalCount = allChapters.length;
  const revisedSet = new Set(revisedIds);
  const completedCount = allChapters.filter((c) => revisedSet.has(c.id)).length;
  const overallPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (overallPct / 100) * circumference;

  const units = [
    {
      label: 'First Flight · Prose',
      items: allChapters.filter((c) => c.bookKey === 'first-flight-prose'),
      barClass: 'bg-teal-700 dark:bg-emerald-400'
    },
    {
      label: 'First Flight · Poems',
      items: allChapters.filter((c) => c.bookKey === 'first-flight-poems'),
      barClass: 'bg-amber-600 dark:bg-amber-400'
    },
    {
      label: 'Footprints Without Feet',
      items: allChapters.filter((c) => c.bookKey === 'footprints'),
      barClass: 'bg-rose-700 dark:bg-rose-400'
    }
  ];

  const nextUnrevised = allChapters.find((c) => !revisedSet.has(c.id));

  return (
    <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/90 dark:bg-[#0d1620]/88 backdrop-blur-md p-6 sm:p-7 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Circular Percentage Gauge + Summary */}
        <div className="lg:col-span-5 flex items-center gap-5 sm:gap-6 lg:pr-6 lg:border-r border-stone-200 dark:border-slate-800">
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                strokeWidth="8"
                className="stroke-stone-200 dark:stroke-slate-800"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="stroke-teal-700 dark:stroke-emerald-400 transition-[stroke-dashoffset] duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold font-mono-tabular text-stone-950 dark:text-white leading-none">
                {overallPct}%
              </span>
              <span className="text-[11px] font-medium text-stone-500 dark:text-slate-400 mt-1">
                Revised
              </span>
            </div>
          </div>

          <div className="min-w-0 space-y-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-editorial text-stone-950 dark:text-amber-50">
                Syllabus Revision Progress
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 mt-0.5">
                <span className="font-mono-tabular font-semibold text-stone-900 dark:text-white">
                  {completedCount} of {totalCount}
                </span>{' '}
                prescribed texts marked revised
              </p>
            </div>

            {nextUnrevised ? (
              <button
                type="button"
                onClick={() => onOpenChapter(nextUnrevised.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
              >
                <span className="truncate max-w-[220px]">
                  Next up: {String(nextUnrevised.order).padStart(2, '0')}. {nextUnrevised.title}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>All 28 prescribed texts revised</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Unit-by-Unit Progress Bars */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {units.map((u) => {
            const done = u.items.filter((c) => revisedSet.has(c.id)).length;
            const total = u.items.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <div
                key={u.label}
                className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-900/60 p-4 space-y-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-800 dark:text-slate-200 truncate">
                    {u.label}
                  </span>
                  <span className="text-xs font-mono-tabular font-semibold text-stone-900 dark:text-white shrink-0">
                    {pct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full ${u.barClass} transition-[width] duration-300`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                  {done} / {total} chapters revised
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

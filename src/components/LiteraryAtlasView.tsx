import { useState } from 'react';
import { Eye, MapPin } from 'lucide-react';
import { LITERARY_MAP_PINS } from '../data/literaryAtlas';
import { LiteraryMapPin } from '../types/english';

export default function LiteraryAtlasView() {
  const [region, setRegion] = useState<'India' | 'World'>('India');
  const pins = LITERARY_MAP_PINS.filter((p) => p.region === region);
  const [selectedPinId, setSelectedPinId] = useState<string>(LITERARY_MAP_PINS[0].id);
  const [showAnswer, setShowAnswer] = useState<Record<string, boolean>>({});

  const activePin: LiteraryMapPin =
    pins.find((p) => p.id === selectedPinId) ?? pins[0];

  const handleRegionSwitch = (next: 'India' | 'World') => {
    setRegion(next);
    const firstPin = LITERARY_MAP_PINS.find((p) => p.region === next);
    if (firstPin) setSelectedPinId(firstPin.id);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white/92 dark:bg-[#0d1620]/88 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
              CBSE Class 10 Prescribed Geography · Analytical &amp; 2-Mark Setting Drills
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-950 dark:text-amber-50 mt-1">
              Literary Geography &amp; Map Mastery
            </h1>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800">
            {(['India', 'World'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRegionSwitch(r)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  region === r
                    ? 'bg-teal-800 text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                {r} Literary Map
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive SVG Cartographic Map Canvas */}
          <div className="lg:col-span-7 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-100/90 dark:bg-slate-950/80 p-4 relative overflow-hidden min-h-[360px] flex items-center justify-center">
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full max-h-[420px]"
              role="img"
              aria-label={`${region} Literary Settings Interactive Map`}
            >
              {/* Subtle Longitude / Latitude Cartographic Grid */}
              <defs>
                <pattern id="atlasGrid" width="80" height="80" patternUnits="userSpaceOnUse">
                  <path
                    d="M 80 0 L 0 0 0 80"
                    fill="none"
                    stroke="currentColor"
                    className="text-stone-300/60 dark:text-slate-800/80"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="800" height="500" fill="url(#atlasGrid)" />

              {region === 'India' ? (
                /* Stylized India Silhouette */
                <g className="fill-amber-100/80 dark:fill-slate-800/90 stroke-stone-400 dark:stroke-slate-600" strokeWidth="2">
                  <path d="M 330 45 L 405 60 L 430 120 L 505 160 L 590 155 L 665 135 L 700 175 L 635 225 L 595 215 L 540 250 L 495 310 L 405 405 L 350 470 L 295 435 L 250 365 L 210 295 L 160 255 L 185 205 L 245 180 L 265 120 L 300 75 Z" />
                  {/* River Ganges line */}
                  <path
                    d="M 325 140 Q 430 175 565 215"
                    fill="none"
                    stroke="currentColor"
                    className="text-teal-600/60 dark:text-emerald-400/40"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                  {/* Brahmaputra line */}
                  <path
                    d="M 675 150 Q 615 170 570 205"
                    fill="none"
                    stroke="currentColor"
                    className="text-teal-600/60 dark:text-emerald-400/40"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                </g>
              ) : (
                /* Stylized World Continents Silhouette */
                <g className="fill-amber-100/75 dark:fill-slate-800/85 stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.8">
                  {/* North America */}
                  <path d="M 90 100 L 235 85 L 260 175 L 195 235 L 135 205 L 85 155 Z" />
                  {/* South America */}
                  <path d="M 210 265 L 285 290 L 260 420 L 215 445 L 195 340 Z" />
                  {/* Europe */}
                  <path d="M 355 95 L 455 85 L 465 165 L 365 175 Z" />
                  {/* Africa */}
                  <path d="M 365 195 L 465 200 L 485 305 L 435 405 L 390 365 L 355 265 Z" />
                  {/* Asia */}
                  <path d="M 465 80 L 685 95 L 705 225 L 575 265 L 485 210 Z" />
                  {/* Australia */}
                  <path d="M 615 335 L 710 340 L 705 415 L 620 405 Z" />
                  {/* Literary Flight Path: Paris -> London / Basra */}
                  <path
                    d="M 380 140 Q 430 165 480 195"
                    fill="none"
                    stroke="currentColor"
                    className="text-amber-600/60 dark:text-amber-400/50"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                </g>
              )}

              {/* Interactive Location Pins */}
              {pins.map((pin) => {
                const cx = (pin.xPercent / 100) * 800;
                const cy = (pin.yPercent / 100) * 500;
                const isSelected = pin.id === activePin.id;
                return (
                  <g
                    key={pin.id}
                    onClick={() => setSelectedPinId(pin.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 18 : 13}
                      className={
                        isSelected
                          ? 'fill-teal-700/20 dark:fill-emerald-400/25'
                          : 'fill-amber-500/15 dark:fill-amber-400/15'
                      }
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 9 : 6.5}
                      className={
                        isSelected
                          ? 'fill-teal-800 dark:fill-emerald-400 stroke-white dark:stroke-slate-950'
                          : 'fill-amber-700 dark:fill-amber-300 stroke-white dark:stroke-slate-950'
                      }
                      strokeWidth="2"
                    />
                    <text
                      x={cx}
                      y={cy - 15}
                      textAnchor="middle"
                      className="text-[12px] font-semibold fill-stone-900 dark:fill-slate-100 select-none"
                    >
                      {pin.placeName.split(' (')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Panel: Selected Pin Literary Analysis & 2M Board Map Question */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/85 dark:bg-slate-900/75 p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-teal-800 dark:text-emerald-300">
                    {activePin.book} · {activePin.chapterTitle}
                  </div>
                  <h2 className="text-xl font-bold font-editorial text-stone-950 dark:text-amber-50 mt-0.5 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0" />
                    {activePin.placeName}
                  </h2>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-stone-700 dark:text-slate-300">
                {activePin.significance}
              </p>

              {/* 2-Mark Map-Based Board Question */}
              <div className="rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-800 dark:text-slate-200">
                    Map-Based Board Question
                  </span>
                  <span className="font-mono-tabular font-semibold text-amber-800 dark:text-amber-300">
                    2 Marks
                  </span>
                </div>
                <p className="text-sm font-medium text-stone-900 dark:text-slate-100">
                  {activePin.boardQuestion2M}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setShowAnswer((prev) => ({
                      ...prev,
                      [activePin.id]: !prev[activePin.id]
                    }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {showAnswer[activePin.id] ? 'Hide Answer' : 'Reveal 2-Mark Answer'}
                </button>

                {showAnswer[activePin.id] && (
                  <p className="pt-2 border-t border-stone-200 dark:border-slate-800 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-slate-300">
                    {activePin.boardAnswer2M}
                  </p>
                )}
              </div>
            </div>

            {/* Quick Location Selector Strip */}
            <div className="pt-3 border-t border-stone-200 dark:border-slate-800 space-y-2">
              <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
                All {region} Prescribed Settings ({pins.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {pins.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPinId(p.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      p.id === activePin.id
                        ? 'bg-stone-900 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-teal-700/50'
                    }`}
                  >
                    {p.placeName.split(' (')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

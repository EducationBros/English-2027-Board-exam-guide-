import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX
} from 'lucide-react';
import { ChapterNote } from '../types/english';
import { AmbienceMode, ambienceEngine } from '../utils/audioEngine';

interface AudioStudyPlayerProps {
  chapter: ChapterNote;
}

const AMBIENCE_OPTIONS: { id: AmbienceMode; label: string }[] = [
  { id: 'off', label: 'No Background' },
  { id: 'piano', label: 'Warm Study Pad' },
  { id: 'rain', label: 'Library Rain' },
  { id: 'fireplace', label: 'Quiet Fireplace' }
];

export default function AudioStudyPlayer({ chapter }: AudioStudyPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSegmentIdx, setActiveSegmentIdx] = useState<number>(0);
  const [rate, setRate] = useState<number>(1.0);
  const [ambience, setAmbience] = useState<AmbienceMode>('piano');
  const [bgVolume, setBgVolume] = useState<number>(0.22);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);

  const cancelledRef = useRef(false);

  // Build full chapter transcript including high-yield notes for complete audio coverage
  const fullTranscriptSegments = useMemo(() => {
    const base = [...chapter.audioSegments];
    const detailedNotesText = chapter.highYieldNotes
      .map((sec) => `${sec.heading}. ${sec.points.join(' ')}`)
      .join(' ');
    return [
      base[0],
      {
        section: 'Detailed High-Yield Notes',
        text: detailedNotesText
      },
      ...base.slice(1)
    ].filter(Boolean);
  }, [chapter]);

  // Load available browser TTS voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechError('Text-to-Speech is unavailable in this browser. You can still read or download the full audio transcript below.');
      return;
    }

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      const englishVoices = list.filter((v) => v.lang.toLowerCase().startsWith('en'));
      const finalVoices = englishVoices.length > 0 ? englishVoices : list;
      setVoices(finalVoices);
      if (finalVoices.length > 0 && !selectedVoiceURI) {
        const preferred =
          finalVoices.find((v) => v.lang === 'en-IN' || v.lang === 'en-GB') ?? finalVoices[0];
        setSelectedVoiceURI(preferred.voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoiceURI]);

  // Stop speech when chapter changes
  useEffect(() => {
    stopAllNarration();
    setActiveSegmentIdx(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      ambienceEngine.stop();
    };
  }, []);

  const syncAmbience = (shouldPlay: boolean, mode = ambience, vol = bgVolume) => {
    if (shouldPlay && mode !== 'off') {
      ambienceEngine.start(mode, vol);
    } else {
      ambienceEngine.stop();
    }
  };

  const speakSegmentAt = (index: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (index >= fullTranscriptSegments.length) {
      setIsPlaying(false);
      setIsPaused(false);
      setActiveSegmentIdx(0);
      ambienceEngine.stop();
      return;
    }

    setActiveSegmentIdx(index);
    const segment = fullTranscriptSegments[index];
    const utterance = new SpeechSynthesisUtterance(`${segment.section}. ${segment.text}`);
    utterance.rate = rate;
    const chosenVoice = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    utterance.onend = () => {
      if (!cancelledRef.current) {
        speakSegmentAt(index + 1);
      }
    };
    utterance.onerror = () => {
      if (!cancelledRef.current) {
        setIsPlaying(false);
        setIsPaused(false);
        ambienceEngine.stop();
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  const handlePlayOrResume = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    setSpeechError(null);

    if (isPlaying && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      syncAmbience(true);
      return;
    }

    cancelledRef.current = false;
    window.speechSynthesis.cancel();
    setIsPlaying(true);
    setIsPaused(false);
    syncAmbience(true);
    speakSegmentAt(activeSegmentIdx);
  };

  const handlePause = () => {
    if (!isPlaying || isPaused) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
    ambienceEngine.stop();
  };

  const stopAllNarration = () => {
    cancelledRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    ambienceEngine.stop();
    setIsPlaying(false);
    setIsPaused(false);
  };

  const handleAmbienceChange = (nextMode: AmbienceMode) => {
    setAmbience(nextMode);
    if (isPlaying && !isPaused) {
      syncAmbience(true, nextMode, bgVolume);
    } else if (nextMode === 'off') {
      ambienceEngine.stop();
    }
  };

  const handleTestAmbience = () => {
    if (ambienceEngine.getMode() !== 'off') {
      ambienceEngine.stop();
    } else {
      const target = ambience === 'off' ? 'piano' : ambience;
      setAmbience(target);
      ambienceEngine.start(target, bgVolume);
    }
  };

  const handleDownloadTranscript = () => {
    const content = [
      `${chapter.title} — ${chapter.book} (${chapter.category})`,
      `Author: ${chapter.author} | 2026–27 CBSE Syllabus`,
      '============================================================',
      '',
      ...fullTranscriptSegments.map((seg) => `[${seg.section.toUpperCase()}]\n${seg.text}\n`),
      '============================================================',
      'Generated by English Folio 184 · CBSE Class 10 Board Mastery'
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chapter.id}-audio-transcript.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="no-print rounded-xl border border-stone-200 dark:border-slate-700/80 bg-stone-100/85 dark:bg-slate-900/75 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-800/10 dark:bg-emerald-500/15 text-teal-800 dark:text-emerald-300 flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
              Audio Notes &amp; Synchronized Transcript
            </h3>
            <p className="text-xs text-stone-600 dark:text-slate-400">
              Listen with ambient study soundscape to strengthen auditory recall
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isPlaying || isPaused ? (
            <button
              type="button"
              onClick={handlePlayOrResume}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-800 text-white hover:bg-teal-900 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {isPaused ? 'Resume Audio' : 'Generate & Play Audio'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5" />
              Pause
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              stopAllNarration();
              setActiveSegmentIdx(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-stone-200/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" />
            Stop
          </button>

          <button
            type="button"
            onClick={() => {
              stopAllNarration();
              setActiveSegmentIdx(0);
              setTimeout(() => {
                cancelledRef.current = false;
                setIsPlaying(true);
                setIsPaused(false);
                syncAmbience(true);
                speakSegmentAt(0);
              }, 80);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-stone-200/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>

          <button
            type="button"
            onClick={handleDownloadTranscript}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-stone-200/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Transcript (.txt)
          </button>
        </div>
      </div>

      {/* Controls Row: Speed, Voice, Background Soundscape & Volume */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-stone-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-medium text-stone-600 dark:text-slate-400 mb-1.5">
            Narration Speed
          </label>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-200/80 dark:bg-slate-800">
            {[0.85, 1.0, 1.15].map((speed) => (
              <button
                key={speed}
                type="button"
                onClick={() => setRate(speed)}
                className={`flex-1 py-1.5 text-xs font-mono-tabular font-medium rounded-md transition-colors cursor-pointer ${
                  rate === speed
                    ? 'bg-white dark:bg-slate-700 text-stone-950 dark:text-white shadow-sm'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-stone-600 dark:text-slate-400 mb-1.5">
            Narrator Voice
          </label>
          <select
            value={selectedVoiceURI}
            onChange={(e) => setSelectedVoiceURI(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-800 border border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-100"
          >
            {voices.length === 0 ? (
              <option value="">System Default Voice</option>
            ) : (
              voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-stone-600 dark:text-slate-400">
              Background Audio ({Math.round(bgVolume * 100)}%)
            </label>
            <button
              type="button"
              onClick={handleTestAmbience}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 dark:text-emerald-300 hover:underline cursor-pointer"
            >
              {ambience === 'off' ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              Preview Music
            </button>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={ambience}
              onChange={(e) => handleAmbienceChange(e.target.value as AmbienceMode)}
              className="flex-1 px-2.5 py-2 rounded-lg text-xs bg-white dark:bg-slate-800 border border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-100"
            >
              {AMBIENCE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="range"
              min={0}
              max={0.6}
              step={0.02}
              aria-label="Background music volume"
              value={bgVolume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setBgVolume(v);
                ambienceEngine.setVolume(v);
              }}
              className="w-20 accent-teal-800 dark:accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {speechError && (
        <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg px-3 py-2">
          {speechError}
        </p>
      )}

      {/* Synchronized Transcribed Audio Script */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
          <span>Synchronized Transcribed Audio Script (click any section to jump)</span>
          <span className="font-mono-tabular">
            Part {activeSegmentIdx + 1} / {fullTranscriptSegments.length}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-1">
          {fullTranscriptSegments.map((seg, idx) => {
            const active = idx === activeSegmentIdx;
            return (
              <button
                key={`${chapter.id}-seg-${idx}`}
                type="button"
                onClick={() => {
                  cancelledRef.current = false;
                  if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                  setActiveSegmentIdx(idx);
                  setIsPlaying(true);
                  setIsPaused(false);
                  syncAmbience(true);
                  speakSegmentAt(idx);
                }}
                className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-800 border-teal-700/60 dark:border-emerald-400/60 shadow-sm'
                    : 'bg-white/60 dark:bg-slate-900/50 border-stone-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`text-xs font-semibold ${
                      active
                        ? 'text-teal-800 dark:text-emerald-300'
                        : 'text-stone-700 dark:text-slate-300'
                    }`}
                  >
                    {seg.section}
                  </span>
                  {active && isPlaying && !isPaused && (
                    <span className="text-[11px] font-medium text-teal-800 dark:text-emerald-300">
                      Speaking now
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                  {seg.text}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

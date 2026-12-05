import { useEffect, useRef, useState } from 'react';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface GeminiChatbotProps {
  activeTab: string;
  activeChapterTitle?: string;
  activeBook?: string;
  masteredCount: number;
  quizAttemptsCount: number;
}

export default function GeminiChatbot({
  activeTab,
  activeChapterTitle,
  activeBook,
  masteredCount,
  quizAttemptsCount
}: GeminiChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Hello! I am your Class 10 CBSE English Board Tutor. Ask me to quiz you on any chapter, check a 2M/3M/5M/6M draft answer, explain poetic devices, or build a step-by-step revision schedule.'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    if (!textOverride) setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          context: {
            activeTab,
            activeChapterTitle,
            activeBook,
            masteredCount,
            quizAttemptsCount
          }
        })
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Could not receive a response from the Gemini assistant.');
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply! }]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Network error connecting to Gemini.');
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    activeChapterTitle
      ? `Quiz me on "${activeChapterTitle}" with one 3-mark Board question`
      : 'Quiz me with a 3-mark Board question',
    'Plan a 7-day CBSE English revision schedule for me',
    'Explain poetic devices in Fire and Ice & The Trees'
  ];

  return (
    <div className="no-print fixed bottom-5 right-5 z-50">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-teal-800 text-white hover:bg-teal-900 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 shadow-lg border border-white/15 text-sm font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Board Study Tutor</span>
        </button>
      ) : (
        <div className="w-[340px] sm:w-[400px] h-[520px] max-h-[82vh] rounded-2xl border border-stone-300 dark:border-slate-700 bg-white/95 dark:bg-[#0d1620]/95 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 border-b border-stone-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-stone-50 dark:bg-slate-900/90">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-stone-950 dark:text-amber-50 truncate">
                Board Study Tutor
              </div>
              <div className="text-[11px] text-stone-500 dark:text-slate-400 truncate">
                Context: {activeChapterTitle ?? activeTab}
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                title="Reset conversation"
                onClick={() => {
                  setMessages([
                    {
                      role: 'model',
                      text: 'Conversation reset. What chapter, grammar topic, or mock answer would you like to work on next?'
                    }
                  ]);
                  setError(null);
                }}
                className="p-1.5 rounded-lg text-stone-500 dark:text-slate-400 hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                title="Close tutor"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 dark:text-slate-400 hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-teal-800 text-white dark:bg-amber-400 dark:text-slate-950 font-medium'
                      : 'bg-stone-100 dark:bg-slate-800/90 text-stone-800 dark:text-slate-200 border border-stone-200 dark:border-slate-700'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl px-3.5 py-2 text-xs bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300 border border-stone-200 dark:border-slate-700">
                  Thinking through CBSE notes...
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                {error}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Starter Prompts */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 border-t border-stone-200 dark:border-slate-800 flex flex-wrap gap-1.5 bg-stone-50/70 dark:bg-slate-900/50">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => void sendMessage(p)}
                  className="text-left text-[11px] px-2.5 py-1 rounded-md border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:border-teal-700/60 cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="p-3 border-t border-stone-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-[#0d1620]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a doubt, request a quiz, or plan study..."
              className="flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm bg-stone-50 dark:bg-slate-900 border border-stone-300 dark:border-slate-700 text-stone-900 dark:text-slate-100 focus:outline-none focus:border-teal-700 dark:focus:border-emerald-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-lg bg-teal-800 text-white hover:bg-teal-900 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

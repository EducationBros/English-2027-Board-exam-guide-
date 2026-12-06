import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppTab = 'dashboard' | 'notes' | 'grammar' | 'pyq' | 'mock';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'notes', label: 'Master Notes' },
  { id: 'grammar', label: 'Grammar Master' },
  { id: 'pyq', label: 'PYQ & Trends' },
  { id: 'mock', label: '2027 Mock' }
];

export default function Header({ activeTab, onSelectTab }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: AppTab) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-stone-200/80 dark:border-slate-700/70 bg-stone-50/90 dark:bg-[#0c141d]/90 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="text-lg sm:text-xl font-bold tracking-tight font-editorial text-stone-900 dark:text-amber-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
        >
          English Folio 184
        </button>

        {/* Zone 2: Concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-teal-800 dark:text-emerald-300 font-semibold'
                    : 'text-stone-600 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[1px] h-0.5 bg-teal-700 dark:bg-emerald-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('mock')}
            className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-teal-800 text-white hover:bg-teal-900 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start 2027 Mock
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-[#0c141d] px-4 py-3 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeTab === item.id
                  ? 'bg-teal-50 dark:bg-emerald-950/60 text-teal-900 dark:text-emerald-300'
                  : 'text-stone-700 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

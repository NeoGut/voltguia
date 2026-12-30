import React from 'react';
import {
  Activity,
  BookOpen,
  Calculator,
  FolderKanban,
  Palette,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_TEXT } from '../../data/i18n';
import type { NavTab } from '../../types';

const NAV_ITEMS: Array<{ id: NavTab; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }> = [
  { id: 'phases', icon: Palette },
  { id: 'calculators', icon: Calculator },
  { id: 'guides', icon: BookOpen },
  { id: 'diagnostics', icon: Activity },
  { id: 'projects', icon: FolderKanban },
];

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, lang } = useApp();
  const labels = UI_TEXT[lang].nav;

  return (
    <nav
      className="no-print fixed bottom-0 left-0 right-0 z-40 border-t nav-safe-bottom backdrop-blur-lg"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 94%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
      aria-label={UI_TEXT[lang].a11y.mainNav}
    >
      <div className="mx-auto grid max-w-4xl grid-cols-5">
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              id={`nav-tab-${id}`}
              onClick={() => {
                setActiveTab(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 py-2 transition-colors active:scale-95"
              style={{
                color: isActive ? 'var(--accent-text)' : 'var(--text-muted)',
              }}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && (
                <span
                  className="absolute top-0 h-[3px] w-10 rounded-b-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.9} />
              <span className="truncate text-[11px] font-semibold leading-none tracking-tight">
                {labels[id]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

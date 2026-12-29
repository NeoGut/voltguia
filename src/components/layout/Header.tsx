import React from 'react';
import { Moon, ShieldAlert, Sun, Wifi, WifiOff, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_TEXT } from '../../data/i18n';

export const Header: React.FC = () => {
  const { lang, toggleLang, theme, toggleTheme, isOnline, swReady, setShowSafetyModal } = useApp();
  const t = UI_TEXT[lang];

  return (
    <header
      className="no-print sticky top-0 z-40 border-b backdrop-blur-md pt-safe-top"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 90%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-3 sm:px-4">
        {/* Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface-2)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <Zap className="h-5 w-5" style={{ color: 'var(--accent)' }} strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-base font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {t.appName}
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                style={{
                  backgroundColor: isOnline ? (swReady ? 'var(--ok-soft)' : 'var(--info-soft)') : 'var(--warn-soft)',
                  color: isOnline ? (swReady ? 'var(--ok)' : 'var(--info)') : 'var(--warn)',
                }}
                title={swReady ? t.offlineReady : isOnline ? t.online : t.offline}
              >
                {isOnline ? <Wifi className="h-2.5 w-2.5" /> : <WifiOff className="h-2.5 w-2.5" />}
                {isOnline ? (swReady ? 'OFFLINE ✓' : 'LIVE') : 'OFFLINE'}
              </span>
            </div>
            <p className="truncate text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {t.appTagline}
            </p>
          </div>
        </div>

        {/* Actions: Safety, Language ES/EN, Theme */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowSafetyModal(true)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border transition-colors active:scale-95"
            style={{
              backgroundColor: 'var(--danger-soft)',
              borderColor: 'transparent',
              color: 'var(--danger)',
            }}
            aria-label={t.safety.title}
            title={t.safety.title}
          >
            <ShieldAlert className="h-5 w-5" />
          </button>

          <button
            type="button"
            id="lang-toggle-btn"
            onClick={toggleLang}
            className="flex h-11 min-w-[52px] items-center justify-center rounded-xl border px-2.5 text-xs font-bold tracking-wider transition-colors active:scale-95"
            style={{
              backgroundColor: 'var(--bg-surface-2)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
            aria-label="Toggle language ES/EN"
          >
            {lang === 'es' ? 'ES | EN' : 'EN | ES'}
          </button>

          <button
            type="button"
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-xl border transition-colors active:scale-95"
            style={{
              backgroundColor: 'var(--bg-surface-2)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};

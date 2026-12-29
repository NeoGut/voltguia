import React from 'react';
import { AlertTriangle, ShieldAlert, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_TEXT } from '../../data/i18n';

export const SafetyInlineNote: React.FC<{ showCallPro?: boolean }> = ({ showCallPro = false }) => {
  const { lang } = useApp();
  const s = UI_TEXT[lang].safety;

  return (
    <div
      className="flex items-start gap-3 rounded-xl border p-3.5 text-xs leading-relaxed"
      style={{
        backgroundColor: showCallPro ? 'var(--danger-soft)' : 'var(--bg-surface-2)',
        borderColor: showCallPro ? 'color-mix(in srgb, var(--danger) 40%, transparent)' : 'var(--border-subtle)',
        color: 'var(--text-secondary)',
      }}
    >
      {showCallPro ? (
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} />
      ) : (
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--warn)' }} />
      )}
      <div className="space-y-1">
        <p>{s.short}</p>
        {showCallPro && (
          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
            {s.callPro}
          </p>
        )}
      </div>
    </div>
  );
};

export const SafetyModal: React.FC = () => {
  const { showSafetyModal, setShowSafetyModal, lang } = useApp();
  const s = UI_TEXT[lang].safety;

  if (!showSafetyModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center"
      onClick={() => setShowSafetyModal(false)}
    >
      <div
        className="surface-card w-full max-w-md p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="safety-modal-title"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
            >
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h2 id="safety-modal-title" className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              {s.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowSafetyModal(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--text-secondary)' }}
            aria-label={UI_TEXT[lang].common.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {s.short}
        </p>

        <div
          className="rounded-xl p-3.5 text-sm font-medium leading-relaxed"
          style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--text-primary)' }}
        >
          {s.callPro}
        </div>

        <button
          type="button"
          onClick={() => setShowSafetyModal(false)}
          className="touch-btn touch-btn-primary w-full"
        >
          {s.acknowledge}
        </button>
      </div>
    </div>
  );
};

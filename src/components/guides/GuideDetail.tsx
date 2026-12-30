import React, { useState } from 'react';
import { ArrowLeft, CheckSquare, Clock, ShieldAlert, Square, Wrench } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { DiyGuide } from '../../types';
import { InteractiveDiagram } from './InteractiveDiagrams';

interface Props {
  guide: DiyGuide;
  onBack: () => void;
}

export const GuideDetail: React.FC<Props> = ({ guide, onBack }) => {
  const { lang } = useApp();
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const allChecked = guide.safetyChecks.every((_, idx) => Boolean(checked[idx]));
  const toggleCheck = (idx: number) =>
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const diffLabel = {
    easy: lang === 'es' ? 'Fácil' : 'Beginner',
    moderate: lang === 'es' ? 'Intermedio' : 'Moderate',
    caution: lang === 'es' ? 'Precaución' : 'Caution',
  }[guide.difficulty];

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="touch-btn touch-btn-secondary px-4 text-xs"
      >
        <ArrowLeft className="h-4 w-4" />
        {lang === 'es' ? 'Todas las guías' : 'All guides'}
      </button>

      <div className="surface-card p-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wide">
          <span className="rounded-md px-2 py-0.5" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}>
            {diffLabel}
          </span>
          <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
            <Clock className="h-3.5 w-3.5" /> {guide.minutes} min
          </span>
        </div>
        <h2 className="text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
          {guide.title[lang]}
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {guide.subtitle[lang]}
        </p>
      </div>

      {/* Mandatory Safety Checklist */}
      <div
        className="surface-card p-4 space-y-2.5 border"
        style={{
          borderColor: allChecked ? 'var(--ok)' : 'color-mix(in srgb, var(--danger) 50%, transparent)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: allChecked ? 'var(--ok)' : 'var(--danger)' }}>
            {lang === 'es' ? 'Checklist obligatorio antes de empezar' : 'Mandatory Pre-Work Safety Checklist'}
          </h3>
          <span className="font-mono-num text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
            {Object.values(checked).filter(Boolean).length}/{guide.safetyChecks.length}
          </span>
        </div>

        <div className="space-y-2">
          {guide.safetyChecks.map((item, idx) => {
            const done = Boolean(checked[idx]);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCheck(idx)}
                className="flex min-h-[48px] w-full items-start gap-3 rounded-xl border p-3 text-left text-xs transition-colors"
                style={{
                  backgroundColor: done ? 'var(--ok-soft)' : 'var(--bg-surface-2)',
                  borderColor: done ? 'var(--ok)' : 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                {done ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--ok)' }} />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                )}
                <span className="leading-relaxed">{item[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive SVG Diagram */}
      <div className="surface-card p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          {lang === 'es' ? 'Diagrama interactivo' : 'Interactive diagram'}
        </h3>
        <InteractiveDiagram guide={guide} />
      </div>

      {/* Tools & Materials */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="surface-card p-4 space-y-2">
          <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            <Wrench className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            {lang === 'es' ? 'Herramientas necesarias' : 'Tools required'}
          </h3>
          <ul className="space-y-1 text-xs list-disc pl-4" style={{ color: 'var(--text-secondary)' }}>
            {guide.tools.map((tool, i) => (
              <li key={i}>{tool[lang]}</li>
            ))}
          </ul>
        </div>
        <div className="surface-card p-4 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'es' ? 'Materiales' : 'Materials'}
          </h3>
          <ul className="space-y-1 text-xs list-disc pl-4" style={{ color: 'var(--text-secondary)' }}>
            {guide.materials.map((m, i) => (
              <li key={i}>{m[lang]}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Step-by-step instructions */}
      <div className="surface-card p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          {lang === 'es' ? 'Pasos detallados' : 'Step-by-step instructions'}
        </h3>
        <div className="space-y-3">
          {guide.steps.map((st, idx) => (
            <div key={idx} className="surface-sub flex gap-3 p-3.5">
              <span
                className="font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--on-accent)' }}
              >
                {idx + 1}
              </span>
              <div className="space-y-1">
                <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {st.title[lang]}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {st.body[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stop warning */}
      <div
        className="flex items-start gap-3 rounded-2xl border p-4"
        style={{ backgroundColor: 'var(--danger-soft)', borderColor: 'color-mix(in srgb, var(--danger) 45%, transparent)' }}
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--danger)' }} />
        <div className="space-y-0.5">
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--danger)' }}>
            {lang === 'es' ? 'Detente y llama a un electricista con licencia' : 'Stop and call a licensed electrician'}
          </p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
            {guide.stopWarning[lang]}
          </p>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { AlertOctagon, ChevronRight, Clock, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMMON_ERRORS, DIY_GUIDES, RED_FLAGS } from '../../data/guidesData';
import type { DiyGuide } from '../../types';
import { SafetyInlineNote } from '../common/SafetyBanner';
import { GuideDetail } from './GuideDetail';

export const GuidesModule: React.FC = () => {
  const { lang } = useApp();
  const [selectedGuide, setSelectedGuide] = useState<DiyGuide | null>(null);
  const [subView, setSubView] = useState<'guides' | 'errors' | 'redflags'>('guides');

  if (selectedGuide) {
    return (
      <section className="space-y-4">
        <GuideDetail guide={selectedGuide} onBack={() => setSelectedGuide(null)} />
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {lang === 'es' ? 'Academia y Guías Paso a Paso (DIY)' : 'Step-by-Step DIY Electrical Guides'}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {lang === 'es'
            ? 'Instalaciones básicas seguras con diagramas interactivos y lenguaje sencillo.'
            : 'Safe basic installations with interactive diagrams and plain language.'}
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border p-1.5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
        {(
          [
            { id: 'guides', label: lang === 'es' ? 'Guías (6)' : 'Guides (6)' },
            { id: 'errors', label: lang === 'es' ? 'Errores' : 'Mistakes' },
            { id: 'redflags', label: lang === 'es' ? 'Alertas' : 'Red Flags' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubView(tab.id)}
            className="min-h-[46px] rounded-xl text-xs font-bold transition-colors"
            style={{
              backgroundColor: subView === tab.id ? 'var(--bg-surface-3)' : 'transparent',
              color: subView === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subView === 'guides' && (
        <div className="space-y-2.5">
          {DIY_GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setSelectedGuide(g);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="surface-card flex w-full items-center justify-between gap-3 p-4 text-left transition-colors active:scale-[0.99]"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span
                    className="rounded px-1.5 py-0.5"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                  >
                    {g.difficulty === 'easy'
                      ? lang === 'es' ? 'Fácil' : 'Easy'
                      : lang === 'es' ? 'Intermedio' : 'Moderate'}
                  </span>
                  <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Clock className="h-3 w-3" /> {g.minutes} min
                  </span>
                </div>
                <p className="text-sm font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {g.title[lang]}
                </p>
                <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {g.subtitle[lang]}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
            </button>
          ))}
        </div>
      )}

      {subView === 'errors' && (
        <div className="space-y-2.5">
          {COMMON_ERRORS.map((err) => (
            <div key={err.id} className="surface-card p-4 space-y-1.5">
              <div className="flex items-start gap-2.5">
                <AlertOctagon
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: err.severity === 'critical' ? 'var(--danger)' : 'var(--warn)' }}
                />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {err.title[lang]}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {err.whatHappens[lang]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {subView === 'redflags' && (
        <div className="surface-card p-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-6 w-6 shrink-0" style={{ color: 'var(--danger)' }} />
            <div>
              <h2 className="text-sm font-bold" style={{ color: 'var(--danger)' }}>
                {lang === 'es' ? 'Señales de alerta: DETENTE' : 'Stop immediately & call a licensed electrician'}
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {lang === 'es' ? 'No intentes reparar esto sin licencia profesional.' : 'Do not DIY any of the conditions below.'}
              </p>
            </div>
          </div>

          <ul className="space-y-2">
            {RED_FLAGS.map((rf, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl p-3 text-xs font-medium leading-relaxed"
                style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--text-primary)' }}
              >
                <span className="font-mono-num font-black" style={{ color: 'var(--danger)' }}>!</span>
                <span>{rf[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <SafetyInlineNote showCallPro />
    </section>
  );
};

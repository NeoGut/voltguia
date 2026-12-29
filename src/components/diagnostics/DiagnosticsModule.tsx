import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Search, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NMB_COLORS, QUICK_GLOSSARY, TESTER_PATTERNS } from '../../data/guidesData';
import { SafetyInlineNote } from '../common/SafetyBanner';

type DiagTab = 'tester' | 'nmb' | 'glossary';

export const DiagnosticsModule: React.FC = () => {
  const { lang } = useApp();
  const [subTab, setSubTab] = useState<DiagTab>('tester');
  // 3-light outlet tester: [Amber Left, Amber Center, Red Right]
  const [lights, setLights] = useState<[boolean, boolean, boolean]>([true, true, false]);
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const toggleLight = (idx: 0 | 1 | 2) => {
    setLights((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const match = useMemo(() => {
    return TESTER_PATTERNS.find(
      (p) =>
        p.lights[0] === lights[0] &&
        p.lights[1] === lights[1] &&
        p.lights[2] === lights[2]
    );
  }, [lights]);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return QUICK_GLOSSARY;
    return QUICK_GLOSSARY.filter(
      (g) =>
        g.termEs.toLowerCase().includes(q) ||
        g.termEn.toLowerCase().includes(q) ||
        g.shortDef[lang].toLowerCase().includes(q)
    );
  }, [glossaryQuery, lang]);

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {lang === 'es' ? 'Diagnóstico Rápido y Códigos NM-B' : 'Outlet Diagnostics & NM-B Guide'}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {lang === 'es'
            ? 'Decodificador de tester de 3 luces, colores de cable Romex y glosario rápido.'
            : '3-light receptacle tester decoder, Romex jacket colors, and quick glossary.'}
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border p-1.5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
        {(
          [
            { id: 'tester', label: lang === 'es' ? 'Tester 3 luces' : '3-Light Tester' },
            { id: 'nmb', label: 'NM-B Romex' },
            { id: 'glossary', label: lang === 'es' ? 'Glosario' : 'Glossary' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className="min-h-[46px] rounded-xl text-xs font-bold"
            style={{
              backgroundColor: subTab === tab.id ? 'var(--bg-surface-3)' : 'transparent',
              color: subTab === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3-LIGHT OUTLET TESTER DECODER */}
      {subTab === 'tester' && (
        <div className="space-y-4">
          <div className="surface-card p-5 space-y-4">
            <p className="text-center text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es'
                ? 'Toca las luces que ves encendidas en tu probador de enchufes:'
                : 'Tap the indicator lights illuminated on your outlet tester:'}
            </p>

            {/* Physical Tester Body */}
            <div className="mx-auto max-w-[280px] rounded-3xl border-2 p-5 shadow-inner" style={{ backgroundColor: '#141920', borderColor: '#334155' }}>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { idx: 0 as const, color: '#facc15', glow: 'rgba(250,204,21,0.65)', label: lang === 'es' ? 'ÁMBAR 1' : 'AMBER 1' },
                  { idx: 1 as const, color: '#facc15', glow: 'rgba(250,204,21,0.65)', label: lang === 'es' ? 'ÁMBAR 2' : 'AMBER 2' },
                  { idx: 2 as const, color: '#ef4444', glow: 'rgba(239,68,68,0.65)', label: lang === 'es' ? 'ROJA' : 'RED' },
                ].map((led) => {
                  const on = lights[led.idx];
                  return (
                    <button
                      key={led.idx}
                      type="button"
                      onClick={() => toggleLight(led.idx)}
                      className="flex flex-col items-center gap-2 focus:outline-none active:scale-95"
                      aria-pressed={on}
                    >
                      <span
                        className="h-14 w-14 rounded-full border-2 transition-all duration-150"
                        style={{
                          backgroundColor: on ? led.color : '#26303d',
                          borderColor: on ? '#ffffff' : '#475569',
                          boxShadow: on ? `0 0 22px ${led.glow}` : 'none',
                        }}
                      />
                      <span className="text-[10px] font-bold tracking-wider" style={{ color: on ? '#f8fafc' : '#64748b' }}>
                        {led.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick pattern presets */}
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {TESTER_PATTERNS.map((p) => {
                const isActive = match?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setLights(p.lights)}
                    className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-2 text-[11px] font-bold"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                      borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                      color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
                    }}
                  >
                    <span className="flex gap-1">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.lights[0] ? '#facc15' : '#334155' }} />
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.lights[1] ? '#facc15' : '#334155' }} />
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.lights[2] ? '#ef4444' : '#334155' }} />
                    </span>
                    <span className="truncate">{p.name[lang].split('(')[0].trim()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Diagnosis Card */}
          <div className="surface-card overflow-hidden">
            {match ? (
              <>
                <div
                  className="flex items-center gap-2.5 px-4 py-3.5 font-bold text-sm"
                  style={{
                    backgroundColor:
                      match.status === 'ok'
                        ? 'var(--ok-soft)'
                        : match.status === 'warn'
                        ? 'var(--warn-soft)'
                        : 'var(--danger-soft)',
                    color:
                      match.status === 'ok'
                        ? 'var(--ok)'
                        : match.status === 'warn'
                        ? 'var(--warn)'
                        : 'var(--danger)',
                  }}
                >
                  {match.status === 'ok' ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                  ) : match.status === 'warn' ? (
                    <AlertTriangle className="h-5 w-5 shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0" />
                  )}
                  <span>{match.name[lang]}</span>
                </div>
                <div className="p-4 space-y-2.5 text-xs leading-relaxed">
                  <p style={{ color: 'var(--text-primary)' }}>
                    <strong>{lang === 'es' ? 'Diagnóstico: ' : 'Meaning: '}</strong>
                    {match.cause[lang]}
                  </p>
                  <p className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--accent-text)' }}>
                      {lang === 'es' ? 'Qué revisar primero: ' : 'Check first: '}
                    </strong>
                    {match.checkFirst[lang]}
                  </p>
                </div>
              </>
            ) : (
              <div className="p-4 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                {lang === 'es'
                  ? 'Combinación poco común o falla múltiple (ej. neutro abierto + inversión). Verifica con multímetro digital o llama a un electricista.'
                  : 'Uncommon combination / multiple fault. Verify directly with a digital multimeter or call a licensed electrician.'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* NM-B ROMEX COLOR COMPARISON */}
      {subTab === 'nmb' && (
        <div className="space-y-2.5">
          {NMB_COLORS.map((c) => {
            const swatchBg =
              c.jacketColor === 'white'
                ? '#f1f5f9'
                : c.jacketColor === 'yellow'
                ? '#facc15'
                : c.jacketColor === 'orange'
                ? '#ea580c'
                : '#161b22';
            const swatchText = c.jacketColor === 'white' || c.jacketColor === 'yellow' ? '#0f172a' : '#f8fafc';
            return (
              <div key={c.awg} className="surface-card overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3" style={{ backgroundColor: swatchBg, color: swatchText }}>
                  <div>
                    <p className="font-mono-num text-lg font-black">{c.awg}</p>
                    <p className="text-xs font-semibold opacity-90">{c.label[lang]}</p>
                  </div>
                  <span className="font-mono-num rounded-lg bg-black/20 px-3 py-1.5 text-base font-black">
                    {c.jacketColor === 'black' ? '40–55 A' : `${c.amps} A`}
                  </span>
                </div>
                <div className="p-3.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {c.typicalUse[lang]}
                </div>
              </div>
            );
          })}
          <p className="px-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {lang === 'es'
              ? 'Nota: cables NM-B antiguos (antes de 2001) pueden ser todos de chaqueta blanca incluso en 12 AWG o 10 AWG. ¡Lee siempre el texto impreso en la cubierta!'
              : 'Note: Older pre-2001 NM-B cables may have white jackets even for 12 AWG or 10 AWG. Always verify the printed stamp on the sheathing!'}
          </p>
        </div>
      )}

      {/* QUICK GLOSSARY */}
      {subTab === 'glossary' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={lang === 'es' ? 'Buscar término (GFCI, neutro, AWG...)' : 'Search term (GFCI, neutral, AWG...)'}
              className="touch-input pl-10"
            />
          </div>
          <div className="space-y-2">
            {filteredGlossary.map((item) => (
              <div key={item.id} className="surface-card p-3.5 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {lang === 'es' ? item.termEs : item.termEn}
                  </h3>
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--accent-text)' }}>
                    {lang === 'es' ? item.termEn : item.termEs}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.shortDef[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <SafetyInlineNote />
    </section>
  );
};

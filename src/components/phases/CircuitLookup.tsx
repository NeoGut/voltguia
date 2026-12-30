import React, { useMemo, useState } from 'react';
import { AlertTriangle, ChevronLeft, ChevronRight, Minus, Plus, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ELECTRICAL_SYSTEMS, WIRE_COLORS } from '../../data/electrical';
import { UI_TEXT } from '../../data/i18n';
import { getCircuitAssignment } from '../../utils/phaseLogic';
import { WireBadge, WireSwatch } from '../common/WireBadge';

const QUICK_CIRCUITS = [1, 2, 3, 4, 5, 6, 12, 15, 24, 42];

export const CircuitLookup: React.FC = () => {
  const { lang, standard, systemId, activeColors, activeProfile } = useApp();
  const t = UI_TEXT[lang].phases;
  const sys = ELECTRICAL_SYSTEMS[systemId];

  const [circuitInput, setCircuitInput] = useState<string>('3');
  const circuitNum = useMemo(() => {
    const n = parseInt(circuitInput, 10);
    if (Number.isNaN(n)) return 1;
    return Math.max(1, Math.min(1000, n));
  }, [circuitInput]);

  const assignment = useMemo(
    () => getCircuitAssignment(circuitNum, systemId, standard, activeColors),
    [circuitNum, systemId, standard, activeColors]
  );

  const hotMeta = WIRE_COLORS[assignment.hotColor];
  const step = (delta: number) => {
    const next = Math.max(1, Math.min(1000, circuitNum + delta));
    setCircuitInput(String(next));
  };

  // Nearby circuits preview (previous/next on same side & bus row)
  const neighbors = useMemo(() => {
    const start = Math.max(1, circuitNum - 2);
    const list: number[] = [];
    for (let c = start; c <= Math.min(1000, start + 5); c++) list.push(c);
    return list;
  }, [circuitNum]);

  return (
    <div className="space-y-4">
      {/* Input card */}
      <div className="surface-card p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="circuit-lookup-input"
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.circuitNumber}
          </label>
          {activeProfile && activeProfile.systemId === systemId && (
            <span
              className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
            >
              {activeProfile.name}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            className="touch-btn touch-btn-secondary w-14 shrink-0"
            aria-label={UI_TEXT[lang].a11y.circuitMinus}
          >
            <Minus className="h-5 w-5" />
          </button>

          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              id="circuit-lookup-input"
              type="number"
              inputMode="numeric"
              min={1}
              max={1000}
              value={circuitInput}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '') {
                  setCircuitInput('');
                  return;
                }
                const num = parseInt(v, 10);
                if (!Number.isNaN(num)) {
                  setCircuitInput(String(Math.min(1000, Math.max(0, num))));
                }
              }}
              onBlur={() => {
                if (circuitInput === '' || parseInt(circuitInput, 10) < 1) {
                  setCircuitInput('1');
                }
              }}
              className="touch-input font-mono-num pl-10 text-center text-2xl font-bold tracking-tight"
              style={{ minHeight: '56px' }}
              placeholder="1–1000"
            />
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            className="touch-btn touch-btn-secondary w-14 shrink-0"
            aria-label={UI_TEXT[lang].a11y.circuitPlus}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        {/* Quick jumps */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {QUICK_CIRCUITS.map((c) => {
            const active = c === circuitNum;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCircuitInput(String(c))}
                className="font-mono-num min-h-[40px] shrink-0 rounded-lg border px-3 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-surface-2)',
                  color: active ? 'var(--on-accent)' : 'var(--text-secondary)',
                  borderColor: active ? 'transparent' : 'var(--border-subtle)',
                }}
              >
                #{c}
              </button>
            );
          })}
        </div>
      </div>

      {/* High-leg Delta Warning */}
      {assignment.isHighLeg && (
        <div
          className="flex items-start gap-3 rounded-2xl border p-4"
          style={{
            backgroundColor: 'rgba(234, 88, 12, 0.16)',
            borderColor: 'rgba(251, 146, 60, 0.5)',
          }}
        >
          <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0" style={{ color: '#fb923c' }} />
          <div>
            <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {lang === 'es' ? '¡PELIGRO: FASE HIGH-LEG (PIERNA ALTA)!' : 'DANGER: HIGH-LEG (WILD LEG) PHASE!'}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t.highLegBanner}
            </p>
          </div>
        </div>
      )}

      {/* Primary Result Readout */}
      <div className="surface-card overflow-hidden">
        {/* Color hero band reflecting actual hot conductor */}
        <div
          className="flex items-center justify-between px-4 py-5 border-b"
          style={{
            backgroundColor: hotMeta.hex,
            borderColor: 'var(--border-subtle)',
            color: hotMeta.textOnColor,
          }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
              {t.phaseLabel} · {standard}
            </p>
            <div className="mt-0.5 flex items-baseline gap-2.5">
              <span className="font-mono-num text-4xl font-black tracking-tight">
                {assignment.phaseLabel}
              </span>
              <span className="text-lg font-bold opacity-95">
                {hotMeta.label[lang]}
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
              CKT
            </p>
            <p className="font-mono-num text-4xl font-black leading-none">
              {assignment.circuit}
            </p>
          </div>
        </div>

        {/* Conductor details */}
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <WireBadge colorId={assignment.hotColor} lang={lang} subLabel={t.hotWire} />
            <WireBadge colorId={assignment.neutralColor} lang={lang} subLabel={t.neutralWire} />
            <WireBadge colorId={assignment.groundColor} lang={lang} subLabel={t.groundWire} />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="surface-sub flex items-center justify-between p-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                  {t.panelSide}
                </p>
                <p className="mt-0.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {assignment.side === 'left' ? t.leftSide : t.rightSide}
                </p>
              </div>
              {assignment.side === 'left' ? (
                <ChevronLeft className="h-5 w-5" style={{ color: 'var(--accent)' }} />
              ) : (
                <ChevronRight className="h-5 w-5" style={{ color: 'var(--accent)' }} />
              )}
            </div>

            <div className="surface-sub p-3">
              <p className="text-[11px] font-medium uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                {t.busRow}
              </p>
              <p className="font-mono-num mt-0.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                #{assignment.row} · {sys.voltageLabel}
              </p>
            </div>
          </div>

          {/* Code reference note */}
          <p className="text-xs leading-relaxed pt-1" style={{ color: 'var(--text-muted)' }}>
            {standard === 'NEC' ? sys.necRef[lang] : sys.iecRef[lang]}
          </p>
        </div>
      </div>

      {/* Nearby circuits strip */}
      <div className="surface-card p-3.5 space-y-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          {lang === 'es' ? 'Circuitos cercanos en la barra' : 'Adjacent circuits on bus'}
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {neighbors.map((n) => {
            const a = getCircuitAssignment(n, systemId, standard, activeColors);
            const active = n === circuitNum;
            return (
              <button
                key={n}
                type="button"
                onClick={() => setCircuitInput(String(n))}
                className="flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-1.5 transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                  borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                }}
              >
                <span className="font-mono-num text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  #{n}
                </span>
                <div className="flex items-center gap-1">
                  <WireSwatch colorId={a.hotColor} size="sm" />
                  <span className="text-[11px] font-bold" style={{ color: 'var(--text-secondary)' }}>
                    {a.phaseLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

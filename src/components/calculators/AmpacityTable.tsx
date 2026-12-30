import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WIRE_SPECS } from '../../data/necTables';

const BREAKER_FILTERS = [0, 15, 20, 30, 40, 50, 60, 70, 100, 125, 150, 200];

export const AmpacityTable: React.FC = () => {
  const { lang } = useApp();
  const [material, setMaterial] = useState<'cu' | 'al'>('cu');
  const [minAmps, setMinAmps] = useState<number>(0);

  const filtered = useMemo(() => {
    return WIRE_SPECS.filter((w) => {
      if (minAmps === 0) return true;
      const val = material === 'cu' ? w.cu75 : w.al75;
      return val !== null && val >= minAmps;
    });
  }, [material, minAmps]);

  return (
    <div className="space-y-4">
      <div className="surface-card p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {lang === 'es' ? 'Tabla NEC 310.16 — Ampacidad' : 'NEC Table 310.16 — Ampacity'}
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {lang === 'es'
                ? 'Máx. 3 conductores portadores de corriente a 30°C (86°F).'
                : 'Up to 3 current-carrying conductors in raceway at 30°C (86°F).'}
            </p>
          </div>
          <div className="grid grid-cols-2 rounded-xl border p-1" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
            {(['cu', 'al'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMaterial(m)}
                className="min-h-[40px] rounded-lg px-3 text-xs font-bold"
                style={{
                  backgroundColor: material === m ? 'var(--accent)' : 'transparent',
                  color: material === m ? 'var(--on-accent)' : 'var(--text-secondary)',
                }}
              >
                {m === 'cu' ? (lang === 'es' ? 'Cobre' : 'Cu') : 'Al'}
              </button>
            ))}
          </div>
        </div>

        {/* Breaker Amp filter */}
        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            {lang === 'es' ? 'Filtrar por amperaje mínimo del breaker' : 'Filter by breaker rating'}
          </p>
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {BREAKER_FILTERS.map((amp) => {
              const active = minAmps === amp;
              return (
                <button
                  key={amp}
                  type="button"
                  onClick={() => setMinAmps(amp)}
                  className="font-mono-num min-h-[42px] shrink-0 rounded-lg border px-3 text-xs font-bold"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
                  }}
                >
                  {amp === 0 ? (lang === 'es' ? 'Todos' : 'All') : `${amp}A+`}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr
                className="border-b text-[11px] uppercase tracking-wider"
                style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <th className="px-3.5 py-3 font-bold">AWG / kcmil</th>
                <th className="px-3 py-3 text-center font-bold">60°C<br /><span className="font-normal opacity-75">NM-B / UF</span></th>
                <th className="px-3 py-3 text-center font-bold" style={{ color: 'var(--accent-text)' }}>75°C<br /><span className="font-normal opacity-75">THWN / XHHW</span></th>
                <th className="px-3 py-3 text-center font-bold">90°C<br /><span className="font-normal opacity-75">THHN / XHHW-2</span></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((w, idx) => {
                const c60 = material === 'cu' ? w.cu60 : w.al60;
                const c75 = material === 'cu' ? w.cu75 : w.al75;
                const c90 = material === 'cu' ? w.cu90 : w.al90;
                const isFirstMatch = minAmps > 0 && idx === 0;
                return (
                  <tr
                    key={w.awg}
                    className="border-b last:border-b-0"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: isFirstMatch ? 'var(--accent-soft)' : 'transparent',
                    }}
                  >
                    <td className="font-mono-num px-3.5 py-3 font-bold" style={{ color: 'var(--text-primary)' }}>
                      {w.awg}
                      {isFirstMatch && (
                        <span className="ml-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase" style={{ backgroundColor: 'var(--accent)', color: 'var(--on-accent)' }}>
                          MIN
                        </span>
                      )}
                    </td>
                    <td className="font-mono-num px-3 py-3 text-center" style={{ color: 'var(--text-secondary)' }}>
                      {c60 ? `${c60} A` : '—'}
                    </td>
                    <td className="font-mono-num px-3 py-3 text-center font-black" style={{ color: 'var(--accent-text)' }}>
                      {c75 ? `${c75} A` : '—'}
                    </td>
                    <td className="font-mono-num px-3 py-3 text-center" style={{ color: 'var(--text-secondary)' }}>
                      {c90 ? `${c90} A` : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs leading-relaxed px-1" style={{ color: 'var(--text-muted)' }}>
        {lang === 'es'
          ? 'Regla NEC 240.4(D) conductores pequeños (Cobre): 14 AWG máx. 15A · 12 AWG máx. 20A · 10 AWG máx. 30A. Para terminales estándar ≤ 100A suele aplicar columna de 60°C o 75°C según marcación (NEC 110.14(C)).'
          : 'NEC 240.4(D) small conductor limit (Copper): 14 AWG max 15A · 12 AWG max 20A · 10 AWG max 30A. Verify terminal temperature rating (60°C / 75°C) per NEC 110.14(C).'}
      </p>
    </div>
  );
};

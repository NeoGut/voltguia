import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { sanitizeNumericInput, solveOhmsLaw } from '../../utils/calculations';

type Field = 'v' | 'i' | 'r' | 'p';

export const OhmsLawCalc: React.FC = () => {
  const { lang } = useApp();
  const [phase, setPhase] = useState<'dc' | 'ac1' | 'ac3'>('ac1');
  const [pfStr, setPfStr] = useState('0.9');
  const [powerUnit, setPowerUnit] = useState<'W' | 'kW'>('W');

  const [values, setValues] = useState<Record<Field, string>>({
    v: '120',
    i: '',
    r: '',
    p: '1800',
  });
  const [lockedOrder, setLockedOrder] = useState<Field[]>(['v', 'p']);

  const pf = useMemo(() => {
    const parsed = parseFloat(pfStr);
    if (Number.isNaN(parsed) || parsed <= 0) return 1;
    return Math.min(1, Math.max(0.1, parsed));
  }, [pfStr]);

  const handleFieldChange = (field: Field, raw: string) => {
    const val = sanitizeNumericInput(raw, true);
    setValues((prev) => ({ ...prev, [field]: val }));
    setLockedOrder((prev) => {
      const cleaned = prev.filter((f) => f !== field);
      if (val.trim() === '' || Number(val) <= 0) return cleaned;
      return [...cleaned, field].slice(-2);
    });
  };

  const solved = useMemo(() => {
    if (lockedOrder.length < 2) return null;
    const raw = (f: Field) => {
      if (!lockedOrder.includes(f)) return null;
      const n = parseFloat(values[f]);
      if (Number.isNaN(n) || n <= 0) return null;
      if (f === 'p' && powerUnit === 'kW') return n * 1000;
      return n;
    };
    return solveOhmsLaw({
      v: raw('v'),
      i: raw('i'),
      r: raw('r'),
      p: raw('p'),
      phase,
      pf,
    });
  }, [values, lockedOrder, phase, pf, powerUnit]);

  const formatNum = (n: number | undefined) => {
    if (n === undefined || !Number.isFinite(n)) return '—';
    return n >= 1000 ? n.toFixed(1) : n >= 10 ? n.toFixed(2) : n.toFixed(3);
  };

  const isAC = phase !== 'dc';
  const rShort = isAC ? 'Z' : 'R';
  const rLabel = isAC
    ? lang === 'es'
      ? 'Impedancia Z (R/Z)'
      : 'Impedance Z (R/Z)'
    : lang === 'es'
    ? 'Resistencia (R)'
    : 'Resistance (R)';

  const fields: Array<{ key: Field; label: string; unit: string; color: string }> = [
    { key: 'v', label: lang === 'es' ? 'Voltaje (V)' : 'Voltage (V)', unit: 'V', color: '#f59e0b' },
    { key: 'i', label: lang === 'es' ? 'Corriente (I)' : 'Current (I)', unit: 'A', color: '#38bdf8' },
    { key: 'r', label: rLabel, unit: 'Ω', color: '#22c55e' },
    { key: 'p', label: lang === 'es' ? 'Potencia (P)' : 'Power (P)', unit: powerUnit, color: '#fb7185' },
  ];

  const reset = () => {
    setValues({ v: '', i: '', r: '', p: '' });
    setLockedOrder([]);
  };

  return (
    <div className="space-y-4">
      {/* Mode & PF */}
      <div className="surface-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="grid grid-cols-3 gap-1 rounded-xl border p-1 flex-1" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
            {(
              [
                { id: 'dc', label: 'DC' },
                { id: 'ac1', label: 'AC 1Φ' },
                { id: 'ac3', label: 'AC 3Φ' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPhase(m.id)}
                className="min-h-[42px] rounded-lg px-2 text-xs font-bold"
                style={{
                  backgroundColor: phase === m.id ? 'var(--accent)' : 'transparent',
                  color: phase === m.id ? 'var(--on-accent)' : 'var(--text-secondary)',
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={reset}
            className="touch-btn touch-btn-secondary px-3 text-xs shrink-0"
            aria-label={lang === 'es' ? 'Reiniciar calculadora' : 'Reset calculator'}
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {isAC && (
            <div className="flex items-center gap-2">
              <label htmlFor="ohm-pf-input" className="text-xs font-semibold whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                FP (PF):
              </label>
              <input
                id="ohm-pf-input"
                type="text"
                inputMode="decimal"
                value={pfStr}
                onChange={(e) => setPfStr(sanitizeNumericInput(e.target.value, true))}
                placeholder="0.9"
                className="touch-input font-mono-num text-center font-bold px-2"
                style={{ width: '78px', flex: '0 0 78px', minHeight: '42px' }}
              />
            </div>
          )}

          <div className="flex items-center gap-1.5 ml-auto">
            {(['W', 'kW'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setPowerUnit(u)}
                className="min-h-[40px] rounded-lg border px-3 text-xs font-bold"
                style={{
                  backgroundColor: powerUnit === u ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                  borderColor: powerUnit === u ? 'var(--accent)' : 'var(--border-subtle)',
                  color: powerUnit === u ? 'var(--accent-text)' : 'var(--text-secondary)',
                }}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Power Wheel + Inputs */}
      <div className="surface-card p-4 space-y-4">
        <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
          {lang === 'es'
            ? 'Introduce 2 valores positivos y los otros 2 se calculan automáticamente.'
            : 'Enter any 2 positive values and the remaining 2 calculate automatically.'}
        </p>

        {/* Compact SVG Ohm's Law / Power Wheel */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 220 220"
            className="h-44 w-44"
            role="img"
            aria-label={lang === 'es' ? 'Rueda de Ley de Ohm' : "Ohm's law wheel"}
          >
            <circle cx="110" cy="110" r="102" fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="110" y1="8" x2="110" y2="212" stroke="var(--border-subtle)" strokeWidth="2" />
            <line x1="8" y1="110" x2="212" y2="110" stroke="var(--border-subtle)" strokeWidth="2" />
            <circle cx="110" cy="110" r="30" fill="var(--bg-canvas)" stroke="var(--border-strong)" strokeWidth="2" />
            <text x="110" y="114" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="800">
              {phase === 'dc' ? 'DC' : phase === 'ac1' ? 'AC 1Φ' : 'AC 3Φ'}
            </text>

            {/* Quadrant Readouts */}
            <text x="64" y="64" textAnchor="middle" fill="#f59e0b" fontSize="16" fontWeight="800">V</text>
            <text x="64" y="82" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
              {solved ? formatNum(solved.v) : '—'}
            </text>

            <text x="156" y="64" textAnchor="middle" fill="#38bdf8" fontSize="16" fontWeight="800">I</text>
            <text x="156" y="82" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
              {solved ? formatNum(solved.i) : '—'}
            </text>

            <text x="64" y="150" textAnchor="middle" fill="#22c55e" fontSize="16" fontWeight="800">{rShort}</text>
            <text x="64" y="168" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
              {solved ? formatNum(solved.r) : '—'}
            </text>

            <text x="156" y="150" textAnchor="middle" fill="#fb7185" fontSize="16" fontWeight="800">P</text>
            <text x="156" y="168" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
              {solved ? formatNum(powerUnit === 'kW' ? solved.p / 1000 : solved.p) : '—'}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {fields.map((f) => {
            const isInput = lockedOrder.includes(f.key);
            const computedVal = solved
              ? f.key === 'p' && powerUnit === 'kW'
                ? solved.p / 1000
                : solved[f.key]
              : undefined;

            return (
              <div
                key={f.key}
                className="rounded-xl border p-3 space-y-1.5"
                style={{
                  backgroundColor: isInput ? 'var(--bg-surface-2)' : 'var(--bg-canvas)',
                  borderColor: isInput ? f.color : 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-xs font-bold" style={{ color: f.color }}>
                    {f.label}
                  </span>
                  <span
                    className="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase"
                    style={{
                      backgroundColor: isInput ? 'var(--bg-surface-3)' : 'var(--ok-soft)',
                      color: isInput ? 'var(--text-secondary)' : 'var(--ok)',
                    }}
                  >
                    {isInput ? (lang === 'es' ? 'Dato' : 'In') : (lang === 'es' ? 'Calc' : 'Out')}
                  </span>
                </div>
                <input
                  type="text"
                  inputMode="decimal"
                  value={isInput ? values[f.key] : computedVal !== undefined ? formatNum(computedVal) : ''}
                  onChange={(e) => handleFieldChange(f.key, e.target.value)}
                  placeholder="0"
                  className="font-mono-num w-full bg-transparent text-xl font-black outline-none"
                  style={{ color: 'var(--text-primary)' }}
                />
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {f.unit}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Info, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WIRE_SPECS } from '../../data/necTables';
import { calcVoltageDrop, sanitizeNumericInput } from '../../utils/calculations';

const PRESET_VOLTAGES = [120, 208, 240, 277, 480];

export const VoltageDropCalc: React.FC = () => {
  const { lang } = useApp();
  const [voltageStr, setVoltageStr] = useState('120');
  const [phase, setPhase] = useState<1 | 3>(1);
  const [currentStr, setCurrentStr] = useState('16');
  const [distanceStr, setDistanceStr] = useState('100');
  const [unit, setUnit] = useState<'ft' | 'm'>('ft');
  const [material, setMaterial] = useState<'cu' | 'al'>('cu');
  const [awg, setAwg] = useState('12');

  const voltage = parseFloat(voltageStr) || 0;
  const current = parseFloat(currentStr) || 0;
  const distance = parseFloat(distanceStr) || 0;

  const res = useMemo(
    () => calcVoltageDrop({ voltage, phase, current, distance, unit, material, awg }),
    [voltage, phase, current, distance, unit, material, awg]
  );

  const statusMeta = {
    invalid: {
      bg: 'var(--info-soft)',
      color: 'var(--info)',
      icon: Info,
      label:
        lang === 'es'
          ? 'Ingresa valores mayores a 0 (V, A y distancia)'
          : 'Enter values greater than 0 (V, A & distance)',
    },
    ok: {
      bg: 'var(--ok-soft)',
      color: 'var(--ok)',
      icon: CheckCircle2,
      label: lang === 'es' ? 'Óptimo (≤ 3%)' : 'Compliant (≤ 3%)',
    },
    warn: {
      bg: 'var(--warn-soft)',
      color: 'var(--warn)',
      icon: AlertTriangle,
      label: lang === 'es' ? 'Aceptable alimentador (3–5%)' : 'Caution / Feeder (3–5%)',
    },
    danger: {
      bg: 'var(--danger-soft)',
      color: 'var(--danger)',
      icon: XCircle,
      label: lang === 'es' ? 'Excesivo (> 5%)' : 'Excessive (> 5%)',
    },
  }[res.status];

  const Icon = statusMeta.icon;

  return (
    <div className="space-y-4">
      <div className="surface-card p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Voltaje (V)' : 'Voltage (V)'}
            </label>
            <input
              id="vd-voltage-input"
              type="text"
              inputMode="decimal"
              min="0"
              value={voltageStr}
              onChange={(e) => setVoltageStr(sanitizeNumericInput(e.target.value, true))}
              placeholder="120"
              className="touch-input font-mono-num font-bold"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Corriente (A)' : 'Current (A)'}
            </label>
            <input
              id="vd-current-input"
              type="text"
              inputMode="decimal"
              min="0"
              value={currentStr}
              onChange={(e) => setCurrentStr(sanitizeNumericInput(e.target.value, true))}
              placeholder="16"
              className="touch-input font-mono-num font-bold"
            />
          </div>
        </div>

        {/* Voltage quick presets */}
        <div className="flex flex-wrap gap-1.5">
          {PRESET_VOLTAGES.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setVoltageStr(String(v));
                if (v === 208 || v === 480) setPhase(3);
                if (v === 120 || v === 240 || v === 277) setPhase(1);
              }}
              className="font-mono-num min-h-[40px] rounded-lg border px-3 text-xs font-bold"
              style={{
                backgroundColor: voltage === v ? 'var(--accent)' : 'var(--bg-surface-2)',
                color: voltage === v ? 'var(--on-accent)' : 'var(--text-secondary)',
                borderColor: voltage === v ? 'transparent' : 'var(--border-subtle)',
              }}
            >
              {v}V
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Sistema' : 'Phase'}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {([1, 3] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPhase(p)}
                  className="min-h-[48px] rounded-xl border text-sm font-bold"
                  style={{
                    backgroundColor: phase === p ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                    borderColor: phase === p ? 'var(--accent)' : 'var(--border-subtle)',
                    color: phase === p ? 'var(--accent-text)' : 'var(--text-secondary)',
                  }}
                >
                  {p}Φ
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Conductor' : 'Material'}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(['cu', 'al'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMaterial(m)}
                  className="min-h-[48px] rounded-xl border text-sm font-bold"
                  style={{
                    backgroundColor: material === m ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                    borderColor: material === m ? 'var(--accent)' : 'var(--border-subtle)',
                    color: material === m ? 'var(--accent-text)' : 'var(--text-secondary)',
                  }}
                >
                  {m === 'cu' ? (lang === 'es' ? 'Cobre' : 'Copper') : 'Alum.'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Distancia (solo ida)' : 'One-way distance'}
            </label>
            <div className="flex gap-2">
              <input
                id="vd-distance-input"
                type="text"
                inputMode="decimal"
                min="0"
                value={distanceStr}
                onChange={(e) => setDistanceStr(sanitizeNumericInput(e.target.value, true))}
                placeholder="100"
                className="touch-input font-mono-num flex-1 font-bold"
              />
              <div className="grid grid-cols-2 gap-1 shrink-0">
                {(['ft', 'm'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className="min-h-[48px] w-12 rounded-xl border text-xs font-bold uppercase"
                    style={{
                      backgroundColor: unit === u ? 'var(--accent)' : 'var(--bg-surface-2)',
                      color: unit === u ? 'var(--on-accent)' : 'var(--text-secondary)',
                      borderColor: unit === u ? 'transparent' : 'var(--border-subtle)',
                    }}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Calibre del cable (AWG / kcmil)' : 'Wire size (AWG / kcmil)'}
            </label>
            <select
              value={awg}
              onChange={(e) => setAwg(e.target.value)}
              className="touch-input font-mono-num font-bold"
            >
              {WIRE_SPECS.map((w) => (
                <option key={w.awg} value={w.awg}>
                  {w.awg} {Number(w.awg) >= 250 ? 'kcmil' : 'AWG'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results with traffic light */}
      <div className="surface-card overflow-hidden">
        <div
          className="flex items-center justify-between gap-2 px-4 py-3.5"
          style={{ backgroundColor: statusMeta.bg, color: statusMeta.color }}
        >
          <div className="flex items-center gap-2 font-bold text-sm">
            <Icon className="h-5 w-5 shrink-0" />
            <span>{statusMeta.label}</span>
          </div>
          {res.status !== 'invalid' && (
            <span className="font-mono-num text-2xl font-black">
              {res.dropPercent.toFixed(2)}%
            </span>
          )}
        </div>

        <div className="p-4 space-y-3">
          {res.status === 'invalid' ? (
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es'
                ? 'Verifica que voltaje, corriente y distancia sean números positivos mayores a 0 para calcular la caída de tensión.'
                : 'Make sure voltage, current, and distance are positive numbers greater than 0 to compute voltage drop.'}
            </p>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2">
                <div className="surface-sub p-3 text-center">
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'es' ? 'Caída' : 'Drop'}
                  </p>
                  <p className="font-mono-num mt-0.5 text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                    {res.dropVolts.toFixed(2)}V
                  </p>
                </div>
                <div className="surface-sub p-3 text-center">
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'es' ? 'Voltaje final' : 'End volts'}
                  </p>
                  <p className="font-mono-num mt-0.5 text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                    {res.endVoltage.toFixed(1)}V
                  </p>
                </div>
                <div className="surface-sub p-3 text-center">
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'es' ? 'Límite 3%' : '3% Limit'}
                  </p>
                  <p className="font-mono-num mt-0.5 text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                    {(voltage * 0.03).toFixed(1)}V
                  </p>
                </div>
              </div>

              {res.recommendedAwg && (
                <div className="flex items-center justify-between gap-2 rounded-xl p-3" style={{ backgroundColor: 'var(--accent-soft)' }}>
                  <div className="text-xs leading-snug" style={{ color: 'var(--text-primary)' }}>
                    <span className="font-bold">
                      {lang === 'es' ? 'Sugerencia NEC (≤ 3%): ' : 'NEC Suggestion (≤ 3%): '}
                    </span>
                    {lang === 'es'
                      ? `Subir a calibre ${res.recommendedAwg} ${Number(res.recommendedAwg) >= 250 ? 'kcmil' : 'AWG'}.`
                      : `Upsize to ${res.recommendedAwg} ${Number(res.recommendedAwg) >= 250 ? 'kcmil' : 'AWG'}.`}
                  </div>
                  <button
                    type="button"
                    onClick={() => setAwg(res.recommendedAwg!)}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-lg px-3 text-xs font-bold"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--on-accent)' }}
                  >
                    {res.recommendedAwg}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </>
          )}

          <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {lang === 'es'
              ? 'NEC 210.19 FPN: ≤ 3% recomendado en circuito derivado y ≤ 5% total (alimentador + derivado). Fórmula con K=12.9 (Cu) / K=21.2 (Al) a ~75°C.'
              : 'NEC 210.19 Info Note: ≤ 3% recommended for branch circuits, ≤ 5% combined (feeder + branch). Uses K=12.9 (Cu) / K=21.2 (Al) at ~75°C.'}
          </p>
        </div>
      </div>
    </div>
  );
};

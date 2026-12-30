import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Minus, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { STANDARD_BOXES, WIRE_SPECS } from '../../data/necTables';

const BOX_AWGS = ['14', '12', '10', '8', '6'];

export const BoxFillCalc: React.FC = () => {
  const { lang } = useApp();
  const [boxId, setBoxId] = useState('single_20');
  const [awg, setAwg] = useState('12');
  const [conductors, setConductors] = useState(4);
  const [devices, setDevices] = useState(1);
  const [grounds, setGrounds] = useState(2);
  const [hasClamps, setHasClamps] = useState(true);
  const [hasFittings, setHasFittings] = useState(false);

  const selectedBox = STANDARD_BOXES.find((b) => b.id === boxId) ?? STANDARD_BOXES[1];
  const wireSpec = WIRE_SPECS.find((w) => w.awg === awg) ?? WIRE_SPECS[1];

  const calc = useMemo(() => {
    const volUnit = wireSpec.boxVolCuIn;
    const condVol = conductors * volUnit;
    const devVol = devices * 2 * volUnit; // NEC 314.16(B)(4): 2x per yoke
    const gndAllowance = grounds === 0 ? 0 : grounds <= 4 ? 1 : 1 + (grounds - 4) * 0.25; // NEC 2020/2023 update
    const gndVol = gndAllowance * volUnit;
    const clampVol = hasClamps ? volUnit : 0;
    const fitVol = hasFittings ? volUnit : 0;
    const totalUsed = condVol + devVol + gndVol + clampVol + fitVol;
    const pct = (totalUsed / selectedBox.volumeCuIn) * 100;

    return {
      volUnit,
      condVol,
      devVol,
      gndVol,
      clampVol,
      fitVol,
      totalUsed,
      pct,
      fits: totalUsed <= selectedBox.volumeCuIn,
    };
  }, [wireSpec, conductors, devices, grounds, hasClamps, hasFittings, selectedBox]);

  const CounterRow = ({
    label,
    sub,
    value,
    onChange,
  }: {
    label: string;
    sub: string;
    value: number;
    onChange: (n: number) => void;
  }) => (
    <div className="surface-sub flex items-center justify-between gap-2 p-2.5 pl-3">
      <div className="min-w-0">
        <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{label}</p>
        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{sub}</p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          className="touch-btn touch-btn-secondary h-11 w-11 min-h-0"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="font-mono-num w-8 text-center text-base font-black" style={{ color: 'var(--text-primary)' }}>
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(30, value + 1))}
          className="touch-btn touch-btn-secondary h-11 w-11 min-h-0"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="surface-card p-4 space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Caja eléctrica seleccionada' : 'Selected electrical box'}
            </label>
            <select
              value={boxId}
              onChange={(e) => setBoxId(e.target.value)}
              className="touch-input font-bold"
            >
              {STANDARD_BOXES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label[lang]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Calibre principal (AWG)' : 'Primary wire gauge (AWG)'}
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {BOX_AWGS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAwg(a)}
                  className="font-mono-num min-h-[48px] rounded-xl border text-xs font-bold"
                  style={{
                    backgroundColor: awg === a ? 'var(--accent)' : 'var(--bg-surface-2)',
                    color: awg === a ? 'var(--on-accent)' : 'var(--text-secondary)',
                    borderColor: awg === a ? 'transparent' : 'var(--border-subtle)',
                  }}
                >
                  #{a}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <CounterRow
            label={lang === 'es' ? 'Conductores aislados' : 'Insulated conductors'}
            sub={`${conductors} × ${calc.volUnit} in³ = ${calc.condVol.toFixed(2)} in³`}
            value={conductors}
            onChange={setConductors}
          />
          <CounterRow
            label={lang === 'es' ? 'Dispositivos (tomas/apagadores)' : 'Devices (yokes)'}
            sub={lang === 'es' ? `2× c/u = ${calc.devVol.toFixed(2)} in³` : `2× each = ${calc.devVol.toFixed(2)} in³`}
            value={devices}
            onChange={setDevices}
          />
          <CounterRow
            label={lang === 'es' ? 'Cables de tierra' : 'Ground wires'}
            sub={lang === 'es' ? `Hasta 4 cuentan como 1 = ${calc.gndVol.toFixed(2)} in³` : `1–4 count as 1 = ${calc.gndVol.toFixed(2)} in³`}
            value={grounds}
            onChange={setGrounds}
          />

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setHasClamps((v) => !v)}
              className="touch-btn border text-xs px-3"
              style={{
                backgroundColor: hasClamps ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                borderColor: hasClamps ? 'var(--accent)' : 'var(--border-subtle)',
                color: hasClamps ? 'var(--accent-text)' : 'var(--text-secondary)',
              }}
            >
              {hasClamps ? '✓ ' : ''}{lang === 'es' ? 'Grapas internas (+1)' : 'Internal clamps (+1)'}
            </button>
            <button
              type="button"
              onClick={() => setHasFittings((v) => !v)}
              className="touch-btn border text-xs px-3"
              style={{
                backgroundColor: hasFittings ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                borderColor: hasFittings ? 'var(--accent)' : 'var(--border-subtle)',
                color: hasFittings ? 'var(--accent-text)' : 'var(--text-secondary)',
              }}
            >
              {hasFittings ? '✓ ' : ''}{lang === 'es' ? 'Perno / Soporte (+1)' : 'Stud / Hanger (+1)'}
            </button>
          </div>
        </div>
      </div>

      {/* Verdict */}
      <div className="surface-card p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {calc.fits ? (
              <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--ok)' }} />
            ) : (
              <AlertTriangle className="h-5 w-5" style={{ color: 'var(--danger)' }} />
            )}
            <div>
              <p className="text-sm font-bold" style={{ color: calc.fits ? 'var(--ok)' : 'var(--danger)' }}>
                {calc.fits
                  ? lang === 'es' ? 'Cabe según NEC 314.16' : 'Fits per NEC 314.16'
                  : lang === 'es' ? 'Excede capacidad de la caja' : 'Exceeds box volume'}
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {selectedBox.volumeCuIn.toFixed(1)} in³ {lang === 'es' ? 'disponibles' : 'available'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="font-mono-num text-2xl font-black" style={{ color: calc.fits ? 'var(--text-primary)' : 'var(--danger)' }}>
              {calc.totalUsed.toFixed(2)}
            </span>
            <span className="ml-1 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>in³</span>
          </div>
        </div>

        <div className="h-4 w-full overflow-hidden rounded-full border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${Math.min(100, calc.pct)}%`,
              backgroundColor: calc.fits ? 'var(--ok)' : 'var(--danger)',
            }}
          />
        </div>
      </div>
    </div>
  );
};

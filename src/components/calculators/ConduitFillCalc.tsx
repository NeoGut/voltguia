import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CONDUIT_SIZES, type ConduitSize, type ConduitType, WIRE_SPECS } from '../../data/necTables';
import { calcConduitFill, sanitizeNumericInput } from '../../utils/calculations';

interface WireRow {
  id: string;
  awg: string;
  countStr: string;
}

const CONDUIT_TYPES: Array<{ id: ConduitType; label: string }> = [
  { id: 'EMT', label: 'EMT' },
  { id: 'PVC40', label: 'PVC Sch 40' },
  { id: 'PVC80', label: 'PVC Sch 80' },
  { id: 'IMC', label: 'IMC' },
  { id: 'RMC', label: 'RMC' },
];

export const ConduitFillCalc: React.FC = () => {
  const { lang } = useApp();
  const [conduitType, setConduitType] = useState<ConduitType>('EMT');
  const [conduitSize, setConduitSize] = useState<ConduitSize>('3/4"');
  const [insulation, setInsulation] = useState<'THHN' | 'XHHW'>('THHN');
  const [rows, setRows] = useState<WireRow[]>([
    { id: 'r1', awg: '12', countStr: '6' },
    { id: 'r2', awg: '10', countStr: '1' },
  ]);

  const parsedEntries = useMemo(
    () => rows.map((r) => ({ awg: r.awg, count: parseInt(r.countStr, 10) || 0 })),
    [rows]
  );

  const res = useMemo(
    () => calcConduitFill(conduitType, conduitSize, insulation, parsedEntries),
    [conduitType, conduitSize, insulation, parsedEntries]
  );

  const addRow = () =>
    setRows((prev) => [...prev, { id: `r_${Date.now()}`, awg: '12', countStr: '1' }]);

  const updateRow = (id: string, patch: Partial<WireRow>) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const removeRow = (id: string) =>
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));

  return (
    <div className="space-y-4">
      <div className="surface-card p-4 space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Tipo de tubería' : 'Conduit type'}
            </label>
            <select
              value={conduitType}
              onChange={(e) => setConduitType(e.target.value as ConduitType)}
              className="touch-input font-bold"
            >
              {CONDUIT_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Diámetro comercial' : 'Trade size'}
            </label>
            <select
              value={conduitSize}
              onChange={(e) => setConduitSize(e.target.value as ConduitSize)}
              className="touch-input font-mono-num font-bold"
            >
              {CONDUIT_SIZES.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Aislamiento' : 'Insulation'}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(['THHN', 'XHHW'] as const).map((ins) => (
                <button
                  key={ins}
                  type="button"
                  onClick={() => setInsulation(ins)}
                  className="min-h-[48px] rounded-xl border text-xs font-bold"
                  style={{
                    backgroundColor: insulation === ins ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                    borderColor: insulation === ins ? 'var(--accent)' : 'var(--border-subtle)',
                    color: insulation === ins ? 'var(--accent-text)' : 'var(--text-secondary)',
                  }}
                >
                  {ins}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Conductor rows */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'es' ? 'Conductores en el tubo' : 'Conductors in raceway'}
            </span>
            <button
              type="button"
              onClick={addRow}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg px-2.5 text-xs font-bold"
              style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--accent-text)' }}
            >
              <Plus className="h-4 w-4" />
              {lang === 'es' ? 'Agregar' : 'Add'}
            </button>
          </div>

          {rows.map((r) => (
            <div key={r.id} className="flex items-center gap-2">
              <select
                value={r.awg}
                onChange={(e) => updateRow(r.id, { awg: e.target.value })}
                className="touch-input font-mono-num font-bold"
                style={{ flex: '1 1 auto', minWidth: '110px', width: 'auto' }}
                aria-label={lang === 'es' ? 'Calibre AWG' : 'AWG wire size'}
              >
                {WIRE_SPECS.map((w) => (
                  <option key={w.awg} value={w.awg}>
                    {w.awg} {Number(w.awg) >= 250 ? 'kcmil' : 'AWG'} ({insulation === 'THHN' ? w.areaTHHN : w.areaXHHW} in²)
                  </option>
                ))}
              </select>
              <input
                type="text"
                inputMode="numeric"
                min="0"
                maxLength={2}
                value={r.countStr}
                onChange={(e) =>
                  updateRow(r.id, { countStr: sanitizeNumericInput(e.target.value, false) })
                }
                placeholder="0"
                className="touch-input font-mono-num text-center font-bold px-2"
                style={{ width: '68px', flex: '0 0 68px' }}
                aria-label={lang === 'es' ? 'Cantidad de conductores' : 'Conductor count'}
              />
              <button
                type="button"
                onClick={() => removeRow(r.id)}
                disabled={rows.length === 1}
                className="touch-btn w-12 shrink-0 disabled:opacity-30"
                style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)', flex: '0 0 48px' }}
                aria-label={lang === 'es' ? 'Eliminar fila' : 'Remove row'}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Gauge readout */}
      <div className="surface-card p-4 space-y-3">
        {res.totalWireCount === 0 ? (
          <div className="flex items-center gap-2.5 text-sm font-semibold" style={{ color: 'var(--info)' }}>
            <Info className="h-5 w-5 shrink-0" />
            <span>
              {lang === 'es'
                ? 'Agrega al menos 1 conductor para calcular el llenado.'
                : 'Add at least 1 conductor to calculate conduit fill.'}
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {res.overfilled ? (
                  <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: 'var(--danger)' }} />
                ) : (
                  <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--ok)' }} />
                )}
                <div>
                  <p className="text-sm font-bold" style={{ color: res.overfilled ? 'var(--danger)' : 'var(--ok)' }}>
                    {res.overfilled
                      ? lang === 'es'
                        ? `Excede el máximo permitido (${res.maxAllowedPct}%)`
                        : `Overfills conduit (max ${res.maxAllowedPct}%)`
                      : lang === 'es'
                      ? `Permitido por NEC (máx. ${res.maxAllowedPct}%)`
                      : `NEC Compliant (max ${res.maxAllowedPct}%)`}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {res.totalWireCount} {lang === 'es' ? 'conductores' : 'conductors'} · {res.usedArea.toFixed(4)} / {res.conduitArea.toFixed(3)} in²
                  </p>
                </div>
              </div>
              <span className="font-mono-num text-3xl font-black" style={{ color: res.overfilled ? 'var(--danger)' : 'var(--text-primary)' }}>
                {res.fillPercent.toFixed(1)}%
              </span>
            </div>

            {/* Visual fill bar with threshold marker */}
            <div className="relative h-5 w-full overflow-hidden rounded-full border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, res.fillPercent)}%`,
                  backgroundColor: res.overfilled ? 'var(--danger)' : 'var(--ok)',
                }}
              />
              <div
                className="absolute top-0 bottom-0 w-0.5"
                style={{ left: `${res.maxAllowedPct}%`, backgroundColor: 'var(--accent)' }}
                title={`NEC Max ${res.maxAllowedPct}%`}
              />
            </div>
          </>
        )}

        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {lang === 'es'
            ? 'NEC Cap. 9 Tabla 1: 1 conductor = 53% · 2 conductores = 31% · 3 o más = 40%.'
            : 'NEC Ch. 9 Table 1: 1 wire = 53% · 2 wires = 31% · 3+ wires = 40%.'}
        </p>
      </div>
    </div>
  );
};

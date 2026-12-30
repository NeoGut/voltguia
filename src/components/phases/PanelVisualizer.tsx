import React, { useMemo, useState } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PANEL_SIZES, WIRE_COLORS } from '../../data/electrical';
import { UI_TEXT } from '../../data/i18n';
import type { PanelCircuitEntry, PanelSize } from '../../types';
import { buildPanelRows, getCircuitAssignment } from '../../utils/phaseLogic';
import { readStorage, writeStorage } from '../../utils/storage';
import { WireSwatch } from '../common/WireBadge';

const QUICK_PANEL_KEY = 'voltguia_quick_panel_v1';
const AMP_OPTIONS = [15, 20, 25, 30, 40, 50, 60, 70, 80, 100, 125, 150, 200];

interface QuickPanelState {
  spaces: PanelSize;
  circuits: Record<number, PanelCircuitEntry>;
}

export const PanelVisualizer: React.FC = () => {
  const { lang, standard, systemId, activeColors } = useApp();
  const t = UI_TEXT[lang].phases;

  const [panelState, setPanelState] = useState<QuickPanelState>(() =>
    readStorage<QuickPanelState>(QUICK_PANEL_KEY, {
      spaces: 24,
      circuits: {
        1: { circuit: 1, label: lang === 'es' ? 'Cocina GFCI' : 'Kitchen GFCI', amperage: 20, poles: 1 },
        2: { circuit: 2, label: lang === 'es' ? 'A/C Unidad Ext.' : 'A/C Condenser', amperage: 30, poles: 2 },
        4: { circuit: 4, label: lang === 'es' ? 'A/C Unidad Ext.' : 'A/C Condenser', amperage: 30, poles: 2, linkedParent: 2 },
        3: { circuit: 3, label: lang === 'es' ? 'Iluminación Sala' : 'Living Lights', amperage: 15, poles: 1 },
      },
    })
  );

  const [editingCircuit, setEditingCircuit] = useState<number | null>(null);
  const [draftLabel, setDraftLabel] = useState('');
  const [draftAmps, setDraftAmps] = useState(20);
  const [draftPoles, setDraftPoles] = useState<1 | 2 | 3>(1);
  const [draftNotes, setDraftNotes] = useState('');

  const persist = (next: QuickPanelState) => {
    setPanelState(next);
    writeStorage(QUICK_PANEL_KEY, next);
  };

  const rows = useMemo(() => buildPanelRows(panelState.spaces), [panelState.spaces]);

  const openEditor = (circuit: number) => {
    const existing = panelState.circuits[circuit];
    const target = existing?.linkedParent ?? circuit;
    const entry = panelState.circuits[target];
    setEditingCircuit(target);
    setDraftLabel(entry?.label ?? '');
    setDraftAmps(entry?.amperage ?? 20);
    setDraftPoles(entry?.poles ?? 1);
    setDraftNotes(entry?.notes ?? '');
  };

  const clearBreakerChain = (circuits: Record<number, PanelCircuitEntry>, rootCkt: number) => {
    const next = { ...circuits };
    const existing = next[rootCkt];
    if (existing) {
      for (let i = 0; i < existing.poles; i++) {
        const slot = rootCkt + i * 2;
        if (i === 0 || next[slot]?.linkedParent === rootCkt) {
          delete next[slot];
        }
      }
    }
    // Also clean any stray linked children referencing rootCkt
    Object.keys(next).forEach((k) => {
      const c = Number(k);
      if (next[c]?.linkedParent === rootCkt) delete next[c];
    });
    return next;
  };

  const handleSave = () => {
    if (editingCircuit === null) return;
    const cleaned = clearBreakerChain(panelState.circuits, editingCircuit);
    const label = draftLabel.trim() || `${lang === 'es' ? 'Circuito' : 'Circuit'} ${editingCircuit}`;

    cleaned[editingCircuit] = {
      circuit: editingCircuit,
      label,
      amperage: draftAmps,
      poles: draftPoles,
      notes: draftNotes.trim() || undefined,
    };

    for (let i = 1; i < draftPoles; i++) {
      const slot = editingCircuit + i * 2;
      if (slot <= panelState.spaces) {
        cleaned[slot] = {
          circuit: slot,
          label,
          amperage: draftAmps,
          poles: draftPoles,
          linkedParent: editingCircuit,
        };
      }
    }

    persist({ ...panelState, circuits: cleaned });
    setEditingCircuit(null);
  };

  const handleClear = () => {
    if (editingCircuit === null) return;
    const cleaned = clearBreakerChain(panelState.circuits, editingCircuit);
    persist({ ...panelState, circuits: cleaned });
    setEditingCircuit(null);
  };

  const renderSlot = (circuit: number) => {
    const assignment = getCircuitAssignment(circuit, systemId, standard, activeColors);
    const entry = panelState.circuits[circuit];
    const isLinked = Boolean(entry?.linkedParent);
    const hotMeta = WIRE_COLORS[assignment.hotColor];

    return (
      <button
        key={circuit}
        type="button"
        onClick={() => openEditor(circuit)}
        className="flex min-h-[54px] w-full items-center gap-2 rounded-xl border px-2 py-1.5 text-left transition-colors active:scale-[0.99]"
        style={{
          backgroundColor: isLinked ? 'var(--bg-surface-3)' : 'var(--bg-surface-2)',
          borderColor: assignment.isHighLeg
            ? 'rgba(251, 146, 60, 0.55)'
            : entry
            ? 'var(--border-strong)'
            : 'var(--border-subtle)',
        }}
      >
        {/* Phase color bar */}
        <span
          className="h-9 w-2 shrink-0 rounded-full border"
          style={{
            backgroundColor: hotMeta.hex,
            borderColor: hotMeta.borderHex,
          }}
        />

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="font-mono-num text-xs font-black" style={{ color: 'var(--text-primary)' }}>
              {circuit}
            </span>
            <span
              className="rounded px-1 py-0.2 text-[10px] font-bold"
              style={{
                backgroundColor: assignment.isHighLeg ? 'rgba(234, 88, 12, 0.25)' : 'var(--bg-surface-3)',
                color: assignment.isHighLeg ? '#fb923c' : 'var(--text-secondary)',
              }}
            >
              {assignment.phaseLabel}
            </span>
            {assignment.isHighLeg && <AlertTriangle className="h-3 w-3 shrink-0" style={{ color: '#fb923c' }} />}
            {entry && (
              <span className="font-mono-num ml-auto text-[10px] font-bold" style={{ color: 'var(--accent-text)' }}>
                {entry.amperage}A{entry.poles > 1 ? ` · ${entry.poles}P` : ''}
              </span>
            )}
          </div>
          <p
            className="truncate text-[11px]"
            style={{ color: entry ? 'var(--text-secondary)' : 'var(--text-muted)' }}
          >
            {entry
              ? isLinked
                ? `↳ #${entry.linkedParent} ${entry.label}`
                : entry.label
              : hotMeta.label[lang]}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Size selector */}
      <div className="surface-card p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            {t.panelSpaces}
          </span>
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {t.tapToEdit}
          </span>
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {PANEL_SIZES.map((sz) => {
            const active = panelState.spaces === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => persist({ ...panelState, spaces: sz })}
                className="font-mono-num min-h-[44px] rounded-lg border text-sm font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-surface-2)',
                  color: active ? 'var(--on-accent)' : 'var(--text-secondary)',
                  borderColor: active ? 'transparent' : 'var(--border-subtle)',
                }}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Physical Panel Grid */}
      <div className="surface-card p-2.5 sm:p-3.5">
        <div className="mb-2 grid grid-cols-2 gap-2 px-1 text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          <span>{t.oddCol}</span>
          <span className="text-right">{t.evenCol}</span>
        </div>
        <div className="space-y-1.5">
          {rows.map(({ row, left, right }) => (
            <div key={row} className="grid grid-cols-2 gap-1.5 sm:gap-2">
              {renderSlot(left)}
              {right <= panelState.spaces ? renderSlot(right) : <div />}
            </div>
          ))}
        </div>
      </div>

      {/* Circuit Editor Bottom Sheet */}
      {editingCircuit !== null && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center"
          onClick={() => setEditingCircuit(null)}
        >
          <div
            className="surface-card w-full max-w-md p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {(() => {
              const a = getCircuitAssignment(editingCircuit, systemId, standard, activeColors);
              return (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <WireSwatch colorId={a.hotColor} size="lg" />
                    <div>
                      <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                        {t.editCircuit} #{editingCircuit}
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {a.phaseLabel} · {WIRE_COLORS[a.hotColor].label[lang]} ·{' '}
                        {a.side === 'left' ? t.leftSide : t.rightSide}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingCircuit(null)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--text-secondary)' }}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              );
            })()}

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {t.label}
                </label>
                <input
                  type="text"
                  value={draftLabel}
                  onChange={(e) => setDraftLabel(e.target.value)}
                  placeholder={t.labelPlaceholder}
                  className="touch-input"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    {t.amperage}
                  </label>
                  <select
                    value={draftAmps}
                    onChange={(e) => setDraftAmps(Number(e.target.value))}
                    className="touch-input font-mono-num"
                  >
                    {AMP_OPTIONS.map((amp) => (
                      <option key={amp} value={amp}>
                        {amp} A
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    {t.poles}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([1, 2, 3] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setDraftPoles(p)}
                        className="min-h-[48px] rounded-xl border text-sm font-bold"
                        style={{
                          backgroundColor: draftPoles === p ? 'var(--accent)' : 'var(--bg-surface-2)',
                          color: draftPoles === p ? 'var(--on-accent)' : 'var(--text-secondary)',
                          borderColor: draftPoles === p ? 'transparent' : 'var(--border-subtle)',
                        }}
                      >
                        {p}P
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {t.notes}
                </label>
                <input
                  type="text"
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                  placeholder="AWG, conduit, GFCI/AFCI..."
                  className="touch-input"
                />
              </div>
            </div>

            <div className="flex gap-2">
              {panelState.circuits[editingCircuit] && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="touch-btn px-3"
                  style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
                  aria-label={t.clear}
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setEditingCircuit(null)}
                className="touch-btn touch-btn-secondary flex-1"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="touch-btn touch-btn-primary flex-1"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

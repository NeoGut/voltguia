import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  EDITABLE_PHASE_COLORS,
  ELECTRICAL_SYSTEMS,
  getDefaultColorsFor,
  getPhaseLabel,
  WIRE_COLORS,
} from '../../data/electrical';
import { UI_TEXT } from '../../data/i18n';
import type { PhaseColorMap, WireColorId } from '../../types';
import { uid } from '../../utils/storage';
import { WireSwatch } from '../common/WireBadge';

export const ProfileManager: React.FC = () => {
  const {
    lang,
    standard,
    systemId,
    profiles,
    activeProfileId,
    activeColors,
    setActiveProfileId,
    saveProfile,
    deleteProfile,
  } = useApp();
  const t = UI_TEXT[lang].phases;
  const sys = ELECTRICAL_SYSTEMS[systemId];

  const [name, setName] = useState('');
  const [draftColors, setDraftColors] = useState<PhaseColorMap>({ ...activeColors });
  const [editingSlot, setEditingSlot] = useState<keyof PhaseColorMap | null>(null);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setDraftColors({ ...activeColors });
  }, [systemId, standard, activeProfileId, activeColors]);

  const slots: Array<{ key: keyof PhaseColorMap; label: string }> = [
    { key: 'A', label: `${lang === 'es' ? 'Fase' : 'Phase'} ${getPhaseLabel('A', standard)}` },
    { key: 'B', label: `${lang === 'es' ? 'Fase' : 'Phase'} ${getPhaseLabel('B', standard)}` },
    ...(sys.phases === 3
      ? [{ key: 'C' as const, label: `${lang === 'es' ? 'Fase' : 'Phase'} ${getPhaseLabel('C', standard)}` }]
      : []),
    { key: 'neutral', label: lang === 'es' ? 'Neutro (N)' : 'Neutral (N)' },
    { key: 'ground', label: lang === 'es' ? 'Tierra (G / PE)' : 'Ground (G / PE)' },
  ];

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    saveProfile({
      id: uid('prof'),
      name: trimmed,
      systemId,
      standard,
      colors: { ...draftColors },
      createdAt: new Date().toISOString(),
    });
    setName('');
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 1800);
  };

  const handleRestoreDefaults = () => {
    const def = getDefaultColorsFor(systemId, standard);
    setDraftColors(def);
    setActiveProfileId(null);
  };

  return (
    <div className="space-y-4">
      {/* Custom color builder */}
      <div className="surface-card p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {t.customizeColors}
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {sys.shortLabel[lang]} · {standard}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRestoreDefaults}
            className="touch-btn touch-btn-secondary px-3 text-xs"
          >
            <RotateCcw className="h-4 w-4" />
            {t.restoreDefaults}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {slots.map(({ key, label }) => {
            const colorId = draftColors[key];
            const isOpen = editingSlot === key;
            return (
              <div key={key} className="space-y-2">
                <button
                  type="button"
                  onClick={() => setEditingSlot(isOpen ? null : key)}
                  className="flex min-h-[54px] w-full items-center justify-between rounded-xl border px-3 py-2 transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface-2)',
                    borderColor: isOpen ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <WireSwatch colorId={colorId} size="md" />
                    <div className="text-left">
                      <p className="text-[11px] font-medium uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                        {label}
                      </p>
                      <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {WIRE_COLORS[colorId].label[lang]}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>
                    {isOpen ? '▲' : lang === 'es' ? 'Cambiar' : 'Edit'}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid grid-cols-5 gap-1.5 rounded-xl border p-2" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)' }}>
                    {EDITABLE_PHASE_COLORS.map((c: WireColorId) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setDraftColors((prev) => ({ ...prev, [key]: c }));
                          setEditingSlot(null);
                        }}
                        className="flex h-11 flex-col items-center justify-center rounded-lg border"
                        style={{
                          borderColor: colorId === c ? 'var(--accent)' : 'var(--border-subtle)',
                          backgroundColor: colorId === c ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                        }}
                        title={WIRE_COLORS[c].label[lang]}
                      >
                        <WireSwatch colorId={c} size="sm" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.profileNamePlaceholder}
            className="touch-input flex-1"
          />
          <button
            type="button"
            onClick={handleSave}
            disabled={!name.trim()}
            className="touch-btn touch-btn-primary px-5 disabled:opacity-45"
          >
            {savedFeedback ? <Check className="h-5 w-5" /> : <Save className="h-5 w-5" />}
            {t.saveProfile}
          </button>
        </div>
      </div>

      {/* Saved profiles list */}
      <div className="surface-card p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'es' ? 'Perfiles guardados' : 'Saved profiles'}
          </h3>
          <button
            type="button"
            onClick={() => setActiveProfileId(null)}
            className="rounded-lg px-2.5 py-1 text-xs font-semibold"
            style={{
              backgroundColor: activeProfileId === null ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
              color: activeProfileId === null ? 'var(--accent-text)' : 'var(--text-secondary)',
            }}
          >
            {t.defaultProfile}
          </button>
        </div>

        {profiles.length === 0 ? (
          <p className="py-4 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
            {lang === 'es'
              ? 'No hay perfiles personalizados todavía.'
              : 'No custom profiles saved yet.'}
          </p>
        ) : (
          <div className="space-y-2">
            {profiles.map((p) => {
              const isActive = activeProfileId === p.id;
              return (
                <div
                  key={p.id}
                  className="surface-sub flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between"
                  style={{
                    borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {p.name}
                      </span>
                      {isActive && (
                        <span
                          className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                        >
                          {t.appliedBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      <span>{ELECTRICAL_SYSTEMS[p.systemId].shortLabel[lang]}</span>
                      <span>·</span>
                      <span>{p.standard}</span>
                      <span className="ml-1 flex items-center gap-1">
                        <WireSwatch colorId={p.colors.A} size="sm" />
                        <WireSwatch colorId={p.colors.B} size="sm" />
                        {ELECTRICAL_SYSTEMS[p.systemId].phases === 3 && (
                          <WireSwatch colorId={p.colors.C} size="sm" />
                        )}
                        <WireSwatch colorId={p.colors.neutral} size="sm" />
                        <WireSwatch colorId={p.colors.ground} size="sm" />
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProfileId(isActive ? null : p.id)}
                      className="touch-btn touch-btn-secondary flex-1 px-4 text-xs sm:flex-none"
                    >
                      {isActive ? (lang === 'es' ? 'Quitar' : 'Unset') : t.applyProfile}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProfile(p.id)}
                      className="touch-btn w-12 shrink-0"
                      style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
                      aria-label={t.delete}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Grid3X3, Search, Sliders } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ELECTRICAL_SYSTEMS, SYSTEM_ORDER } from '../../data/electrical';
import { UI_TEXT } from '../../data/i18n';
import { SafetyInlineNote } from '../common/SafetyBanner';
import { ColorQuickChart } from './ColorQuickChart';
import { CircuitLookup } from './CircuitLookup';
import { PanelVisualizer } from './PanelVisualizer';
import { ProfileManager } from './ProfileManager';

type SubTab = 'lookup' | 'panel' | 'profiles';

export const PhasesModule: React.FC = () => {
  const { lang, standard, setStandard, systemId, setSystemId } = useApp();
  const t = UI_TEXT[lang].phases;
  const [subTab, setSubTab] = useState<SubTab>('lookup');

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {t.heading}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {t.subheading}
        </p>
      </div>

      {/* Visible Visual Color Chart + Reverse Lookup */}
      <ColorQuickChart />

      {/* Standard NEC / IEC Toggle & System Selector */}
      <div className="surface-card p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            {t.standard}
          </span>
          <div
            className="grid grid-cols-2 rounded-xl border p-1"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
          >
            {(['NEC', 'IEC'] as const).map((std) => {
              const active = standard === std;
              return (
                <button
                  key={std}
                  type="button"
                  id={`std-toggle-${std}`}
                  onClick={() => setStandard(std)}
                  className="min-h-[40px] min-w-[78px] rounded-lg px-3 text-xs font-bold tracking-wide transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--on-accent)' : 'var(--text-secondary)',
                  }}
                >
                  {std === 'NEC'
                    ? lang === 'es' ? 'NEC (EE.UU.)' : 'NEC (US)'
                    : 'IEC (Intl)'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SYSTEM_ORDER.map((id) => {
            const sys = ELECTRICAL_SYSTEMS[id];
            const active = systemId === id;
            return (
              <button
                key={id}
                type="button"
                id={`sys-btn-${id}`}
                onClick={() => setSystemId(id)}
                className="min-h-[48px] rounded-xl border px-2.5 py-2 text-left transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                  borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                  color: active ? 'var(--accent-text)' : 'var(--text-primary)',
                }}
              >
                <span className="block text-xs font-bold leading-tight">{sys.shortLabel[lang]}</span>
                <span className="block text-[10px] opacity-80" style={{ color: active ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {sys.hasHighLeg ? 'B = 208V-N ⚠' : sys.voltageLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-navigation */}
      <div
        className="grid grid-cols-3 gap-1.5 rounded-2xl border p-1.5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        {(
          [
            { id: 'lookup', icon: Search, label: t.tabLookup },
            { id: 'panel', icon: Grid3X3, label: t.tabPanel },
            { id: 'profiles', icon: Sliders, label: t.tabProfiles },
          ] as const
        ).map(({ id, icon: Icon, label }) => {
          const active = subTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl text-xs font-bold transition-colors sm:text-sm"
              style={{
                backgroundColor: active ? 'var(--bg-surface-3)' : 'transparent',
                color: active ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {subTab === 'lookup' && <CircuitLookup />}
      {subTab === 'panel' && <PanelVisualizer />}
      {subTab === 'profiles' && <ProfileManager />}

      <SafetyInlineNote />
    </section>
  );
};

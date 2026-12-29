import React, { useState } from 'react';
import {
  Activity,
  Box,
  CircleDot,
  CornerUpRight,
  Gauge,
  TrendingDown,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SafetyInlineNote } from '../common/SafetyBanner';
import { AmpacityTable } from './AmpacityTable';
import { BoxFillCalc } from './BoxFillCalc';
import { ConduitBendingCalc } from './ConduitBendingCalc';
import { ConduitFillCalc } from './ConduitFillCalc';
import { OhmsLawCalc } from './OhmsLawCalc';
import { VoltageDropCalc } from './VoltageDropCalc';

type CalcId = 'vd' | 'amp' | 'fill' | 'ohm' | 'bend' | 'box';

export const CalculatorsModule: React.FC = () => {
  const { lang } = useApp();
  const [active, setActive] = useState<CalcId>('vd');

  const tools: Array<{ id: CalcId; icon: React.ComponentType<{ className?: string }>; label: { es: string; en: string } }> = [
    { id: 'vd', icon: TrendingDown, label: { es: 'Caída V', en: 'V-Drop' } },
    { id: 'amp', icon: Gauge, label: { es: 'Ampacidad', en: 'Ampacity' } },
    { id: 'fill', icon: CircleDot, label: { es: 'Llenado Tubo', en: 'Conduit Fill' } },
    { id: 'ohm', icon: Activity, label: { es: 'Ley de Ohm', en: 'Ohm’s Law' } },
    { id: 'bend', icon: CornerUpRight, label: { es: 'Doblado', en: 'Bending' } },
    { id: 'box', icon: Box, label: { es: 'Caja (Box)', en: 'Box Fill' } },
  ];

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {lang === 'es' ? 'Suite de Calculadoras Eléctricas' : 'Pocket Electrical Calculators'}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {lang === 'es'
            ? 'Basadas en tablas de referencia NEC · 100% disponibles sin señal.'
            : 'Based on NEC reference tables · 100% available offline.'}
        </p>
      </div>

      {/* Horizontal pill switcher */}
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {tools.map(({ id, icon: Icon, label }) => {
          const isAct = active === id;
          return (
            <button
              key={id}
              type="button"
              id={`calc-tab-${id}`}
              onClick={() => setActive(id)}
              className="flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-2 text-center transition-colors"
              style={{
                backgroundColor: isAct ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: isAct ? 'var(--accent)' : 'var(--border-subtle)',
                color: isAct ? 'var(--accent-text)' : 'var(--text-secondary)',
              }}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate text-[11px] font-bold leading-none">{label[lang]}</span>
            </button>
          );
        })}
      </div>

      {active === 'vd' && <VoltageDropCalc />}
      {active === 'amp' && <AmpacityTable />}
      {active === 'fill' && <ConduitFillCalc />}
      {active === 'ohm' && <OhmsLawCalc />}
      {active === 'bend' && <ConduitBendingCalc />}
      {active === 'box' && <BoxFillCalc />}

      <SafetyInlineNote />
    </section>
  );
};

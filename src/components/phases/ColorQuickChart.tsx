import React, { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, Palette, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WIRE_COLORS } from '../../data/electrical';
import type { SystemId, WireColorId } from '../../types';
import { WireSwatch } from '../common/WireBadge';

interface ChartRow {
  id: string;
  systemId?: SystemId;
  std: 'NEC' | 'IEC';
  title: { es: string; en: string };
  badge: string;
  warning?: { es: string; en: string };
  wires: Array<{
    role: { es: string; en: string };
    color: WireColorId;
    note?: { es: string; en: string };
  }>;
}

const REFERENCE_ROWS: ChartRow[] = [
  {
    id: 'nec_120_240',
    systemId: '1ph_120_240',
    std: 'NEC',
    title: { es: '120/240V Monofásico', en: '120/240V Single-Phase' },
    badge: 'NEC 1Φ',
    wires: [
      { role: { es: 'Fase A', en: 'Phase A' }, color: 'black' },
      { role: { es: 'Fase B', en: 'Phase B' }, color: 'red' },
      { role: { es: 'Neutro', en: 'Neutral' }, color: 'white' },
      { role: { es: 'Tierra', en: 'Ground' }, color: 'bare' },
    ],
  },
  {
    id: 'nec_120_208',
    systemId: '3ph_120_208',
    std: 'NEC',
    title: { es: '120/208V Trifásico', en: '120/208V Three-Phase' },
    badge: 'NEC 3Φ',
    wires: [
      { role: { es: 'Fase A', en: 'Phase A' }, color: 'black' },
      { role: { es: 'Fase B', en: 'Phase B' }, color: 'red' },
      { role: { es: 'Fase C', en: 'Phase C' }, color: 'blue' },
      { role: { es: 'Neutro', en: 'Neutral' }, color: 'white' },
      { role: { es: 'Tierra', en: 'Ground' }, color: 'green' },
    ],
  },
  {
    id: 'nec_277_480',
    systemId: '3ph_277_480',
    std: 'NEC',
    title: { es: '277/480V Trifásico', en: '277/480V Three-Phase' },
    badge: 'NEC HV',
    wires: [
      { role: { es: 'Fase A', en: 'Phase A' }, color: 'brown' },
      { role: { es: 'Fase B', en: 'Phase B' }, color: 'orange' },
      { role: { es: 'Fase C', en: 'Phase C' }, color: 'yellow' },
      { role: { es: 'Neutro', en: 'Neutral' }, color: 'gray' },
      { role: { es: 'Tierra', en: 'Ground' }, color: 'green' },
    ],
  },
  {
    id: 'nec_delta',
    systemId: 'delta_high_leg',
    std: 'NEC',
    title: { es: '120/240V Delta High-Leg', en: '120/240V High-Leg Delta' },
    badge: 'NEC Δ',
    warning: {
      es: 'Fase B Naranja = ~208V a neutro (NO usar para cargas de 120V)',
      en: 'Phase B Orange = ~208V to neutral (DO NOT use for 120V loads)',
    },
    wires: [
      { role: { es: 'Fase A', en: 'Phase A' }, color: 'black' },
      { role: { es: 'Fase B ⚠', en: 'Phase B ⚠' }, color: 'orange', note: { es: 'Alta', en: 'Wild' } },
      { role: { es: 'Fase C', en: 'Phase C' }, color: 'blue' },
      { role: { es: 'Neutro', en: 'Neutral' }, color: 'white' },
      { role: { es: 'Tierra', en: 'Ground' }, color: 'green' },
    ],
  },
  {
    id: 'iec_ref',
    std: 'IEC',
    title: { es: 'Referencia IEC (Internacional)', en: 'IEC Reference (International)' },
    badge: 'IEC 60446',
    wires: [
      { role: { es: 'L1', en: 'L1' }, color: 'brown' },
      { role: { es: 'L2', en: 'L2' }, color: 'black' },
      { role: { es: 'L3', en: 'L3' }, color: 'gray' },
      { role: { es: 'Neutro', en: 'Neutral' }, color: 'blue' },
      { role: { es: 'Tierra PE', en: 'Earth PE' }, color: 'green_yellow' },
    ],
  },
];

interface ReverseMatch {
  system: { es: string; en: string };
  std: 'NEC' | 'IEC';
  role: { es: string; en: string };
  caution?: { es: string; en: string };
}

const REVERSE_LOOKUP_COLORS: WireColorId[] = [
  'black',
  'red',
  'blue',
  'brown',
  'orange',
  'yellow',
  'white',
  'gray',
  'green',
];

const REVERSE_DATA: Record<string, { summary: { es: string; en: string }; matches: ReverseMatch[]; warning?: { es: string; en: string } }> = {
  black: {
    summary: { es: 'Conductor vivo (Hot) en EE. UU. / Fase L2 en IEC.', en: 'Primary Hot conductor in US / Line L2 in IEC.' },
    matches: [
      { system: { es: '120/240V 1Φ', en: '120/240V 1Φ' }, std: 'NEC', role: { es: 'Fase A (120V-N)', en: 'Phase A (120V-N)' } },
      { system: { es: '120/208V 3Φ', en: '120/208V 3Φ' }, std: 'NEC', role: { es: 'Fase A (120V-N)', en: 'Phase A (120V-N)' } },
      { system: { es: 'Delta High-Leg', en: 'High-Leg Delta' }, std: 'NEC', role: { es: 'Fase A (120V-N)', en: 'Phase A (120V-N)' } },
      { system: { es: 'IEC 230/400V', en: 'IEC 230/400V' }, std: 'IEC', role: { es: 'Fase L2', en: 'Line L2' } },
    ],
  },
  red: {
    summary: { es: 'Conductor vivo secundario (Fase B / viajero / conmutado).', en: 'Secondary Hot conductor (Phase B / traveler / switched leg).' },
    matches: [
      { system: { es: '120/240V 1Φ', en: '120/240V 1Φ' }, std: 'NEC', role: { es: 'Fase B (120V-N)', en: 'Phase B (120V-N)' } },
      { system: { es: '120/208V 3Φ', en: '120/208V 3Φ' }, std: 'NEC', role: { es: 'Fase B (120V-N)', en: 'Phase B (120V-N)' } },
      { system: { es: 'Residencial /3', en: 'Residential /3' }, std: 'NEC', role: { es: 'Viajero 3-Way / MWBC', en: '3-Way traveler / MWBC' } },
    ],
  },
  blue: {
    summary: { es: '¡CUIDADO! En NEC es Fase C (vivo), pero en IEC es NEUTRO.', en: 'CAUTION! Live Phase C in NEC, but NEUTRAL in IEC!' },
    warning: {
      es: 'En equipos importados o instalaciones IEC el azul es NEUTRO (0V); en EE. UU. (NEC) el azul suele ser Fase C energizada (120V). ¡Verifica siempre con multímetro!',
      en: 'On IEC/European equipment blue is NEUTRAL; in US NEC panels blue is typically energized Phase C (120V). Always verify with a meter!',
    },
    matches: [
      { system: { es: '120/208V 3Φ', en: '120/208V 3Φ' }, std: 'NEC', role: { es: 'Fase C (120V-N)', en: 'Phase C (120V-N)' } },
      { system: { es: 'Delta High-Leg', en: 'High-Leg Delta' }, std: 'NEC', role: { es: 'Fase C (120V-N)', en: 'Phase C (120V-N)' } },
      { system: { es: 'IEC 230/400V', en: 'IEC 230/400V' }, std: 'IEC', role: { es: 'Neutro (N)', en: 'Neutral (N)' } },
    ],
  },
  brown: {
    summary: { es: 'Fase A de alto voltaje (277/480V NEC) o Fase L1 en IEC.', en: 'High-voltage Phase A (277/480V NEC) or Line L1 in IEC.' },
    warning: {
      es: 'En edificios comerciales de EE. UU. suele indicar 277V a neutro / 480V entre fases. Mayor riesgo de arco eléctrico.',
      en: 'In US commercial buildings brown commonly indicates 277V to neutral / 480V line-to-line.',
    },
    matches: [
      { system: { es: '277/480V 3Φ', en: '277/480V 3Φ' }, std: 'NEC', role: { es: 'Fase A (277V-N)', en: 'Phase A (277V-N)' } },
      { system: { es: 'IEC 230/400V', en: 'IEC 230/400V' }, std: 'IEC', role: { es: 'Fase L1 (230V-N)', en: 'Line L1 (230V-N)' } },
    ],
  },
  orange: {
    summary: { es: '¡ALTA PRECAUCIÓN! Fase B en 277/480V o Pierna Alta (High-Leg) en Delta.', en: 'HIGH CAUTION! Phase B in 277/480V OR High-Leg in Delta!' },
    warning: {
      es: 'NUNCA conectes cargas de 120V a un conductor naranja sin medir primero: puede tener 208V (Delta High-Leg, NEC 110.15) o 277V (480V Wye) respecto a neutro.',
      en: 'NEVER connect 120V loads to an orange wire without measuring: it may carry 208V (High-Leg Delta, NEC 110.15) or 277V (480V Wye) to neutral.',
    },
    matches: [
      {
        system: { es: 'Delta High-Leg', en: 'High-Leg Delta' },
        std: 'NEC',
        role: { es: 'Fase B (High-Leg ~208V-N)', en: 'Phase B (High-Leg ~208V-N)' },
        caution: { es: 'Solo cargas 240V', en: '240V loads only' },
      },
      { system: { es: '277/480V 3Φ', en: '277/480V 3Φ' }, std: 'NEC', role: { es: 'Fase B (277V-N)', en: 'Phase B (277V-N)' } },
    ],
  },
  yellow: {
    summary: { es: 'Fase C en sistemas comerciales 277/480V (NEC).', en: 'Phase C in US commercial 277/480V Wye systems.' },
    warning: {
      es: 'También recuerda que en cable residencial NM-B (Romex), la chaqueta exterior amarilla significa calibre 12 AWG / 20A.',
      en: 'Note: on residential NM-B (Romex) cable, a yellow outer jacket indicates 12 AWG / 20A.',
    },
    matches: [
      { system: { es: '277/480V 3Φ', en: '277/480V 3Φ' }, std: 'NEC', role: { es: 'Fase C (277V-N)', en: 'Phase C (277V-N)' } },
    ],
  },
  white: {
    summary: { es: 'Conductor Neutro en bajo voltaje NEC (120/208V y 120/240V).', en: 'Grounded Neutral conductor in US LV systems.' },
    warning: {
      es: 'En circuitos antiguos (switch loops) un blanco puede estar remarcado con cinta negra/roja y llevar fase viva.',
      en: 'In older switch loops or 240V Romex feeds, a white wire may be re-identified with black/red tape as a hot conductor.',
    },
    matches: [
      { system: { es: '120/240V 1Φ', en: '120/240V 1Φ' }, std: 'NEC', role: { es: 'Neutro (N)', en: 'Neutral (N)' } },
      { system: { es: '120/208V 3Φ', en: '120/208V 3Φ' }, std: 'NEC', role: { es: 'Neutro (N)', en: 'Neutral (N)' } },
      { system: { es: 'Delta High-Leg', en: 'High-Leg Delta' }, std: 'NEC', role: { es: 'Neutro (N)', en: 'Neutral (N)' } },
    ],
  },
  gray: {
    summary: { es: 'Neutro de 277/480V en NEC, o Fase L3 energizada en IEC.', en: '277/480V Neutral in NEC, OR energized Line L3 in IEC!' },
    warning: {
      es: '¡Atención a la norma! En Europa/IEC el gris es FASE L3 (viva); en EE. UU. (NEC 200.6) el gris se reserva para NEUTRO (típicamente 277/480V).',
      en: 'Check the standard! Under IEC gray is energized Line L3; under US NEC 200.6 gray is reserved for Neutral (typically 277/480V).',
    },
    matches: [
      { system: { es: '277/480V 3Φ', en: '277/480V 3Φ' }, std: 'NEC', role: { es: 'Neutro (N)', en: 'Neutral (N)' } },
      { system: { es: 'IEC 230/400V', en: 'IEC 230/400V' }, std: 'IEC', role: { es: 'Fase L3 (230V-N)', en: 'Line L3 (230V-N)' } },
    ],
  },
  green: {
    summary: { es: 'Tierra de protección (Ground / PE). Nunca debe llevar corriente normal.', en: 'Equipment Grounding Conductor (Ground / PE). Never current-carrying in normal operation.' },
    matches: [
      { system: { es: 'Todos los sistemas NEC', en: 'All NEC systems' }, std: 'NEC', role: { es: 'Tierra (Verde o Desnudo)', en: 'Ground (Green or Bare)' } },
      { system: { es: 'Todos los sistemas IEC', en: 'All IEC systems' }, std: 'IEC', role: { es: 'Tierra PE (Verde/Amarillo)', en: 'Earth PE (Green/Yellow)' } },
    ],
  },
};

export const ColorQuickChart: React.FC = () => {
  const { lang, setSystemId, setStandard, systemId } = useApp();
  const [expanded, setExpanded] = useState(true);
  const [mode, setMode] = useState<'table' | 'reverse'>('table');
  const [selectedColor, setSelectedColor] = useState<WireColorId>('orange');

  const reverseInfo = REVERSE_DATA[selectedColor];

  return (
    <div className="surface-card overflow-hidden">
      {/* Header / Toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex min-h-[52px] w-full items-center justify-between gap-2 px-4 py-3 text-left transition-colors"
        style={{ backgroundColor: 'var(--bg-surface)' }}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Palette className="h-4.5 w-4.5 shrink-0" style={{ color: 'var(--accent)' }} />
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {lang === 'es' ? 'Tabla rápida de colores por sistema' : 'Quick Color Chart by System'}
            </h2>
            <p className="truncate text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {lang === 'es'
                ? 'Comparativa visual NEC / IEC + búsqueda inversa por color'
                : 'Visual NEC / IEC reference + reverse lookup by wire color'}
            </p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="h-5 w-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
        )}
      </button>

      {expanded && (
        <div className="border-t p-3.5 space-y-3" style={{ borderColor: 'var(--border-subtle)' }}>
          {/* Mode switcher: Chart vs Reverse lookup */}
          <div
            className="grid grid-cols-2 gap-1 rounded-xl border p-1"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => setMode('table')}
              className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: mode === 'table' ? 'var(--accent)' : 'transparent',
                color: mode === 'table' ? 'var(--on-accent)' : 'var(--text-secondary)',
              }}
            >
              <Palette className="h-3.5 w-3.5" />
              <span>{lang === 'es' ? 'Tabla visual' : 'Visual chart'}</span>
            </button>
            <button
              type="button"
              id="reverse-lookup-tab"
              onClick={() => setMode('reverse')}
              className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: mode === 'reverse' ? 'var(--accent)' : 'transparent',
                color: mode === 'reverse' ? 'var(--on-accent)' : 'var(--text-secondary)',
              }}
            >
              <Search className="h-3.5 w-3.5" />
              <span>{lang === 'es' ? '¿Qué circuito es?' : 'Reverse lookup'}</span>
            </button>
          </div>

          {mode === 'table' ? (
            <div className="space-y-2">
              {REFERENCE_ROWS.map((row) => {
                const isSelectedSys = row.systemId === systemId && row.std === 'NEC';
                return (
                  <div
                    key={row.id}
                    onClick={() => {
                      if (row.systemId) setSystemId(row.systemId);
                      setStandard(row.std);
                    }}
                    className="surface-sub cursor-pointer p-2.5 space-y-2 transition-colors"
                    style={{
                      borderColor: isSelectedSys ? 'var(--accent)' : 'var(--border-subtle)',
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (row.systemId) setSystemId(row.systemId);
                        setStandard(row.std);
                      }
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                        {row.title[lang]}
                      </span>
                      <span
                        className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                        style={{
                          backgroundColor: row.std === 'IEC' ? 'var(--info-soft)' : 'var(--bg-surface-3)',
                          color: row.std === 'IEC' ? 'var(--info)' : 'var(--text-secondary)',
                        }}
                      >
                        {row.badge}
                      </span>
                    </div>

                    <div
                      className={`grid gap-1 ${row.wires.length === 5 ? 'grid-cols-5' : 'grid-cols-4'}`}
                    >
                      {row.wires.map((w, idx) => {
                        const shortName =
                          w.color === 'bare'
                            ? lang === 'es' ? 'Vde/Cu' : 'Gnd/Cu'
                            : w.color === 'green_yellow'
                            ? lang === 'es' ? 'Vde/Am' : 'G/Y'
                            : WIRE_COLORS[w.color].label[lang].split(' ')[0];
                        return (
                          <div
                            key={idx}
                            className="flex min-w-0 flex-col items-center gap-1 rounded-lg border px-1 py-1.5 text-center"
                            style={{
                              backgroundColor: 'var(--bg-canvas)',
                              borderColor: 'var(--border-subtle)',
                            }}
                          >
                            <WireSwatch colorId={w.color} size="md" className="h-6 w-full rounded-md" />
                            <span className="truncate max-w-full text-[9.5px] font-bold leading-tight sm:text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                              {w.role[lang]}
                            </span>
                            <span className="truncate max-w-full text-[9.5px] font-semibold leading-tight sm:text-[10px]" style={{ color: 'var(--text-primary)' }}>
                              {shortName}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {row.warning && (
                      <div className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold" style={{ backgroundColor: 'rgba(234, 88, 12, 0.14)', color: '#fb923c' }}>
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        <span>{row.warning[lang]}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'es'
                  ? 'Toca el color del cable que ves para saber en qué sistema se usa:'
                  : 'Tap the wire color you see to find which systems use it:'}
              </p>

              {/* Color selector chips */}
              <div className="grid grid-cols-3 gap-2">
                {REVERSE_LOOKUP_COLORS.map((c) => {
                  const meta = WIRE_COLORS[c];
                  const active = selectedColor === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      id={`rev-color-${c}`}
                      onClick={() => setSelectedColor(c)}
                      className="flex min-h-[48px] items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                        borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      <WireSwatch colorId={c} size="sm" className="h-5 w-5" />
                      <span className="truncate text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                        {meta.label[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Reverse lookup result */}
              {reverseInfo && (
                <div className="surface-sub p-3.5 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <WireSwatch colorId={selectedColor} size="lg" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {WIRE_COLORS[selectedColor].label[lang]}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {reverseInfo.summary[lang]}
                      </p>
                    </div>
                  </div>

                  {reverseInfo.warning && (
                    <div
                      className="flex items-start gap-2 rounded-xl p-2.5 text-xs leading-relaxed"
                      style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--text-primary)' }}
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} />
                      <span>{reverseInfo.warning[lang]}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {reverseInfo.matches.map((m, idx) => (
                      <div
                        key={idx}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs"
                        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="rounded px-1.5 py-0.5 text-[10px] font-bold"
                            style={{
                              backgroundColor: m.std === 'IEC' ? 'var(--info-soft)' : 'var(--bg-surface-3)',
                              color: m.std === 'IEC' ? 'var(--info)' : 'var(--text-secondary)',
                            }}
                          >
                            {m.std}
                          </span>
                          <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                            {m.system[lang]}
                          </span>
                        </div>
                        <span className="font-semibold" style={{ color: m.caution ? '#fb923c' : 'var(--accent-text)' }}>
                          {m.role[lang]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

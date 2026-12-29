import type {
  PhaseColorMap,
  Standard,
  SystemId,
  WireColorId,
  WireColorMeta,
} from '../types';

export const WIRE_COLORS: Record<WireColorId, WireColorMeta> = {
  black: {
    id: 'black',
    hex: '#161b22',
    borderHex: '#64748b',
    textOnColor: '#f8fafc',
    label: { es: 'Negro', en: 'Black' },
  },
  red: {
    id: 'red',
    hex: '#dc2626',
    borderHex: '#f87171',
    textOnColor: '#ffffff',
    label: { es: 'Rojo', en: 'Red' },
  },
  blue: {
    id: 'blue',
    hex: '#2563eb',
    borderHex: '#60a5fa',
    textOnColor: '#ffffff',
    label: { es: 'Azul', en: 'Blue' },
  },
  brown: {
    id: 'brown',
    hex: '#7c431f',
    borderHex: '#b46936',
    textOnColor: '#ffffff',
    label: { es: 'Marrón', en: 'Brown' },
  },
  orange: {
    id: 'orange',
    hex: '#ea580c',
    borderHex: '#fb923c',
    textOnColor: '#ffffff',
    label: { es: 'Naranja', en: 'Orange' },
  },
  yellow: {
    id: 'yellow',
    hex: '#eab308',
    borderHex: '#fde047',
    textOnColor: '#0f172a',
    label: { es: 'Amarillo', en: 'Yellow' },
  },
  white: {
    id: 'white',
    hex: '#f1f5f9',
    borderHex: '#94a3b8',
    textOnColor: '#0f172a',
    label: { es: 'Blanco', en: 'White' },
  },
  gray: {
    id: 'gray',
    hex: '#64748b',
    borderHex: '#94a3b8',
    textOnColor: '#ffffff',
    label: { es: 'Gris', en: 'Gray' },
  },
  green: {
    id: 'green',
    hex: '#16a34a',
    borderHex: '#4ade80',
    textOnColor: '#ffffff',
    label: { es: 'Verde', en: 'Green' },
  },
  green_yellow: {
    id: 'green_yellow',
    hex: '#16a34a',
    borderHex: '#facc15',
    textOnColor: '#ffffff',
    label: { es: 'Verde / Amarillo', en: 'Green / Yellow' },
    pattern: 'green-yellow',
  },
  bare: {
    id: 'bare',
    hex: '#b87333',
    borderHex: '#d99352',
    textOnColor: '#0f172a',
    label: { es: 'Verde o Desnudo (Cobre)', en: 'Green or Bare Copper' },
    pattern: 'bare',
  },
  purple: {
    id: 'purple',
    hex: '#7e22ce',
    borderHex: '#a855f7',
    textOnColor: '#ffffff',
    label: { es: 'Morado', en: 'Purple' },
  },
  pink: {
    id: 'pink',
    hex: '#db2777',
    borderHex: '#f472b6',
    textOnColor: '#ffffff',
    label: { es: 'Rosa', en: 'Pink' },
  },
  violet: {
    id: 'violet',
    hex: '#6d28d9',
    borderHex: '#8b5cf6',
    textOnColor: '#ffffff',
    label: { es: 'Violeta', en: 'Violet' },
  },
};

export const EDITABLE_PHASE_COLORS: WireColorId[] = [
  'black',
  'red',
  'blue',
  'brown',
  'orange',
  'yellow',
  'white',
  'gray',
  'green',
  'green_yellow',
  'bare',
  'purple',
  'pink',
];

export interface ElectricalSystemDef {
  id: SystemId;
  phases: 2 | 3; // 2 = split-phase A/B, 3 = three-phase A/B/C
  shortLabel: { es: string; en: string };
  title: { es: string; en: string };
  voltageLabel: string;
  necDefault: PhaseColorMap;
  iecDefault: PhaseColorMap;
  hasHighLeg?: boolean;
  description: { es: string; en: string };
  necRef: { es: string; en: string };
  iecRef: { es: string; en: string };
}

export const ELECTRICAL_SYSTEMS: Record<SystemId, ElectricalSystemDef> = {
  '1ph_120_240': {
    id: '1ph_120_240',
    phases: 2,
    shortLabel: { es: '120/240V 1Φ', en: '120/240V 1Φ' },
    title: {
      es: 'Monofásico Residencial 120/240V',
      en: 'Residential Split-Phase 120/240V',
    },
    voltageLabel: '120/240V AC',
    necDefault: {
      A: 'black',
      B: 'red',
      C: 'black',
      neutral: 'white',
      ground: 'bare',
    },
    iecDefault: {
      A: 'brown',
      B: 'black',
      C: 'gray',
      neutral: 'blue',
      ground: 'green_yellow',
    },
    description: {
      es: 'Viviendas y pequeños locales en EE. UU. Dos vivos (L1/L2) de 120V respecto al neutro y 240V entre sí.',
      en: 'US homes and light commercial. Two hot legs (L1/L2) at 120V to neutral and 240V leg-to-leg.',
    },
    necRef: {
      es: 'NEC 200.6 (Neutro blanco/gris) · 250.119 (Tierra verde/desnuda). Fases A/B no impuestas por NEC, convención Black/Red.',
      en: 'NEC 200.6 (White/gray neutral) · 250.119 (Green/bare ground). Hot colors are industry convention (Black/Red).',
    },
    iecRef: {
      es: 'IEC 60446 / HD 308: Marrón (L), Azul claro (N), Verde/Amarillo (PE). En 230/400V 1Φ suele ser Marrón/Azul/Verde-Amarillo.',
      en: 'IEC 60446 / HD 308: Brown (L), Light Blue (N), Green/Yellow (PE). Standard 230V single-phase uses Brown/Blue/Green-Yellow.',
    },
  },
  '3ph_120_208': {
    id: '3ph_120_208',
    phases: 3,
    shortLabel: { es: '120/208V 3Φ', en: '120/208V 3Φ' },
    title: {
      es: 'Trifásico Comercial Bajo Voltaje 120/208V',
      en: 'Commercial 3-Phase Low Voltage 120/208V',
    },
    voltageLabel: '120/208V Wye',
    necDefault: {
      A: 'black',
      B: 'red',
      C: 'blue',
      neutral: 'white',
      ground: 'green',
    },
    iecDefault: {
      A: 'brown',
      B: 'black',
      C: 'gray',
      neutral: 'blue',
      ground: 'green_yellow',
    },
    description: {
      es: 'Oficinas, restaurantes, multifamiliares y comercios. 120V fase-neutro, 208V entre fases.',
      en: 'Offices, retail, apartments, and commercial spaces. 120V line-to-neutral, 208V line-to-line.',
    },
    necRef: {
      es: 'Convención estándar EE. UU. (Negro-Rojo-Azul / Neutro blanco / Tierra verde). NEC 210.5(C) exige identificar sistemas múltiples.',
      en: 'Standard US convention (Black-Red-Blue / White neutral / Green ground). NEC 210.5(C) requires identification across multi-system sites.',
    },
    iecRef: {
      es: 'IEC 60446 (Europa / muchos países LatAm): Marrón (L1), Negro (L2), Gris (L3), Azul (N), Verde/Amarillo (PE) — común en 230/400V.',
      en: 'IEC 60446 (Europe / global): Brown (L1), Black (L2), Gray (L3), Blue (N), Green/Yellow (PE) — common in 230/400V.',
    },
  },
  '3ph_277_480': {
    id: '3ph_277_480',
    phases: 3,
    shortLabel: { es: '277/480V 3Φ', en: '277/480V 3Φ' },
    title: {
      es: 'Trifásico Alto Voltaje 277/480V',
      en: 'Commercial/Industrial 3-Phase 277/480V',
    },
    voltageLabel: '277/480V Wye',
    necDefault: {
      A: 'brown',
      B: 'orange',
      C: 'yellow',
      neutral: 'gray',
      ground: 'green',
    },
    iecDefault: {
      A: 'brown',
      B: 'black',
      C: 'gray',
      neutral: 'blue',
      ground: 'green_yellow',
    },
    description: {
      es: 'Alumbrado comercial 277V, motores HVAC y alimentación industrial 480V. ¡Mayor riesgo de arco eléctrico!',
      en: 'Commercial 277V lighting, HVAC motors, and 480V industrial feeders. Elevated arc-flash hazard!',
    },
    necRef: {
      es: 'Convención EE. UU. (Marrón-Naranja-Amarillo / Neutro gris / Tierra verde). Nota: verificar siempre plano si existe sistema High-Leg en el edificio.',
      en: 'US industry standard (Brown-Orange-Yellow / Gray neutral / Green ground). Verify drawings if a high-leg delta also exists onsite.',
    },
    iecRef: {
      es: 'IEC 60446 mantiene Marrón/Negro/Gris para fases y Azul para neutro independientemente del nivel de baja tensión (<1000V AC).',
      en: 'IEC 60446 retains Brown/Black/Gray for lines and Blue for neutral across LV systems (<1000V AC).',
    },
  },
  delta_high_leg: {
    id: 'delta_high_leg',
    phases: 3,
    shortLabel: { es: 'Delta High-Leg', en: 'High-Leg Delta' },
    title: {
      es: 'Delta High-Leg 120/240V (Pierna Alta)',
      en: '120/240V High-Leg Delta (Wild Leg)',
    },
    voltageLabel: '120/240V (B=208V-N)',
    hasHighLeg: true,
    necDefault: {
      A: 'black',
      B: 'orange',
      C: 'blue',
      neutral: 'white',
      ground: 'green',
    },
    iecDefault: {
      A: 'brown',
      B: 'orange',
      C: 'gray',
      neutral: 'blue',
      ground: 'green_yellow',
    },
    description: {
      es: '¡PELIGRO CRÍTICO! La fase B ("High-Leg" o "Wild Leg") mide ~208V contra neutro. NO conectar NUNCA cargas de 120V a la fase B.',
      en: 'CRITICAL HAZARD! Phase B ("High-Leg" / "Wild Leg") measures ~208V to neutral. NEVER connect 120V loads to Phase B.',
    },
    necRef: {
      es: 'NEC 110.15 y 215.8 / 230.56 EXIGEN obligatoriamente marcar la fase alta (B) con aislamiento o cinta NARANJA y colocarla en la posición central (B) en equipos nuevos.',
      en: 'NEC 110.15, 215.8 & 230.56 MANDATE orange identification on the high-leg conductor (Phase B, center bus on new gear).',
    },
    iecRef: {
      es: 'Los sistemas delta con toma intermedia son raros bajo IEC; si se encuentran en campo, identificar la pierna alta de forma inequívoca con naranja y señalética.',
      en: 'Center-tapped high-leg delta systems are rare under IEC; where encountered, clearly tag the wild leg orange and label voltage to neutral.',
    },
  },
};

export const SYSTEM_ORDER: SystemId[] = [
  '1ph_120_240',
  '3ph_120_208',
  '3ph_277_480',
  'delta_high_leg',
];

export const PANEL_SIZES = [12, 20, 24, 30, 42, 84] as const;

export function getDefaultColorsFor(systemId: SystemId, standard: Standard): PhaseColorMap {
  const sys = ELECTRICAL_SYSTEMS[systemId];
  return standard === 'IEC' ? { ...sys.iecDefault } : { ...sys.necDefault };
}

export function getPhaseLabel(phase: 'A' | 'B' | 'C', standard: Standard): string {
  if (standard === 'IEC') {
    return phase === 'A' ? 'L1' : phase === 'B' ? 'L2' : 'L3';
  }
  return phase;
}

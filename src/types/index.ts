export type Language = 'es' | 'en';
export type ThemeMode = 'dark' | 'light';
export type Standard = 'NEC' | 'IEC';
export type NavTab = 'phases' | 'calculators' | 'guides' | 'diagnostics' | 'projects';

export type SystemId =
  | '1ph_120_240'
  | '3ph_120_208'
  | '3ph_277_480'
  | 'delta_high_leg';

export type PhaseLetter = 'A' | 'B' | 'C';

export type WireColorId =
  | 'black'
  | 'red'
  | 'blue'
  | 'brown'
  | 'orange'
  | 'yellow'
  | 'white'
  | 'gray'
  | 'green'
  | 'green_yellow'
  | 'bare'
  | 'purple'
  | 'pink'
  | 'violet';

export interface WireColorMeta {
  id: WireColorId;
  hex: string;
  borderHex: string;
  textOnColor: string;
  label: { es: string; en: string };
  pattern?: 'green-yellow' | 'bare';
}

export interface PhaseColorMap {
  A: WireColorId;
  B: WireColorId;
  C: WireColorId;
  neutral: WireColorId;
  ground: WireColorId;
}

export interface ColorProfile {
  id: string;
  name: string;
  systemId: SystemId;
  standard: Standard;
  colors: PhaseColorMap;
  createdAt: string;
  isBuiltIn?: boolean;
}

export interface CircuitAssignment {
  circuit: number;
  phase: PhaseLetter;
  phaseLabel: string; // e.g. 'A' or 'L1'
  hotColor: WireColorId;
  neutralColor: WireColorId;
  groundColor: WireColorId;
  side: 'left' | 'right';
  row: number; // 1-indexed bus row
  isHighLeg: boolean;
  notes?: { es: string; en: string };
}

export type PanelSize = 12 | 20 | 24 | 30 | 42 | 84;

export interface PanelCircuitEntry {
  circuit: number;
  label: string;
  amperage: number;
  poles: 1 | 2 | 3; // starting circuit owns the multi-pole breaker
  linkedParent?: number; // if occupied by a 2-pole or 3-pole breaker above
  notes?: string;
}

export interface ElectricalPanel {
  id: string;
  name: string;
  location: string;
  systemId: SystemId;
  standard: Standard;
  mainAmperage: number;
  spaces: PanelSize;
  profileId?: string;
  circuits: Record<number, PanelCircuitEntry>;
  photoId?: string; // stored in IndexedDB
  updatedAt: string;
}

export interface ProjectRecord {
  id: string;
  name: string;
  client?: string;
  address?: string;
  notes?: string;
  panels: ElectricalPanel[];
  createdAt: string;
  updatedAt: string;
}

export interface LocalizedText {
  es: string;
  en: string;
}

export interface GuideHotspot {
  id: string;
  x: number;
  y: number;
  r: number;
  color: string;
  label: LocalizedText;
  role: LocalizedText;
  detail: LocalizedText;
}

export interface GuideStep {
  title: LocalizedText;
  body: LocalizedText;
  tip?: LocalizedText;
}

export interface DiyGuide {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  difficulty: 'easy' | 'moderate' | 'caution';
  minutes: number;
  diagramType: 'duplex' | 'gfci' | 'gfci_afci' | 'switch_3way' | 'pigtail' | 'breakaway_tab';
  tools: LocalizedText[];
  materials: LocalizedText[];
  safetyChecks: LocalizedText[];
  steps: GuideStep[];
  hotspots: GuideHotspot[];
  stopWarning: LocalizedText;
}

export interface GlossaryEntry {
  id: string;
  termEs: string;
  termEn: string;
  shortDef: LocalizedText;
  category: 'basics' | 'safety' | 'wiring' | 'nec';
}

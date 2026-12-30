import {
  CONDUIT_TOTAL_AREA,
  type ConduitSize,
  type ConduitType,
  WIRE_SPECS,
} from '../data/necTables';

export interface VoltageDropInput {
  voltage: number;
  phase: 1 | 3;
  current: number;
  distance: number; // one-way length
  unit: 'ft' | 'm';
  material: 'cu' | 'al';
  awg: string;
}

export function sanitizeNumericInput(raw: string, allowDecimal = true): string {
  // Strip negative signs and non-numeric characters
  let cleaned = allowDecimal
    ? raw.replace(/[^0-9.]/g, '')
    : raw.replace(/[^0-9]/g, '');
  if (allowDecimal) {
    const parts = cleaned.split('.');
    if (parts.length > 2) cleaned = `${parts[0]}.${parts.slice(1).join('')}`;
  }
  // Remove leading zeros before digits (e.g. "016" -> "16", preserve "0" and "0.5")
  cleaned = cleaned.replace(/^0+(?=\d)/, '');
  return cleaned;
}

export interface VoltageDropResult {
  dropVolts: number;
  endVoltage: number;
  dropPercent: number;
  status: 'invalid' | 'ok' | 'warn' | 'danger';
  recommendedAwg: string | null;
}

// K resistivity values (ohm-cmil/ft at ~75°C operating temp per standard NEC field formula)
const K_CU = 12.9;
const K_AL = 21.2;

export function calcVoltageDrop(input: VoltageDropInput): VoltageDropResult {
  if (
    !Number.isFinite(input.voltage) ||
    !Number.isFinite(input.current) ||
    !Number.isFinite(input.distance) ||
    input.voltage <= 0 ||
    input.current <= 0 ||
    input.distance <= 0
  ) {
    return {
      dropVolts: 0,
      endVoltage: 0,
      dropPercent: 0,
      status: 'invalid',
      recommendedAwg: null,
    };
  }

  const spec = WIRE_SPECS.find((w) => w.awg === input.awg) ?? WIRE_SPECS[1];
  const distFt = input.unit === 'm' ? input.distance * 3.28084 : input.distance;
  const K = input.material === 'cu' ? K_CU : K_AL;
  const phaseFactor = input.phase === 3 ? Math.sqrt(3) : 2;

  const computeFor = (cmil: number) =>
    (phaseFactor * K * input.current * distFt) / cmil;

  const dropVolts = computeFor(spec.cmil);
  const dropPercent = (dropVolts / input.voltage) * 100;
  const endVoltage = Math.max(0, input.voltage - dropVolts);

  const status: 'ok' | 'warn' | 'danger' =
    dropPercent <= 3 ? 'ok' : dropPercent <= 5 ? 'warn' : 'danger';

  let recommendedAwg: string | null = null;
  if (dropPercent > 3) {
    const startIdx = WIRE_SPECS.findIndex((w) => w.awg === spec.awg);
    for (let i = startIdx + 1; i < WIRE_SPECS.length; i++) {
      const candidate = WIRE_SPECS[i];
      const pct = (computeFor(candidate.cmil) / input.voltage) * 100;
      if (pct <= 3) {
        recommendedAwg = candidate.awg;
        break;
      }
    }
  }

  return { dropVolts, endVoltage, dropPercent, status, recommendedAwg };
}

export interface ConduitFillResult {
  totalWireCount: number;
  usedArea: number;
  conduitArea: number;
  maxAllowedPct: number;
  maxAllowedArea: number;
  fillPercent: number;
  overfilled: boolean;
}

export function calcConduitFill(
  conduitType: ConduitType,
  conduitSize: ConduitSize,
  insulation: 'THHN' | 'XHHW',
  entries: Array<{ awg: string; count: number }>
): ConduitFillResult {
  const conduitArea = CONDUIT_TOTAL_AREA[conduitType][conduitSize];
  let totalWireCount = 0;
  let usedArea = 0;

  for (const e of entries) {
    const count = Math.max(0, Math.floor(e.count));
    if (count === 0) continue;
    const spec = WIRE_SPECS.find((w) => w.awg === e.awg);
    if (!spec) continue;
    totalWireCount += count;
    usedArea += count * (insulation === 'THHN' ? spec.areaTHHN : spec.areaXHHW);
  }

  // NEC Ch. 9 Table 1: 1 wire = 53%, 2 wires = 31%, 3+ wires = 40%
  const maxAllowedPct = totalWireCount <= 1 ? 53 : totalWireCount === 2 ? 31 : 40;
  const maxAllowedArea = (conduitArea * maxAllowedPct) / 100;
  const fillPercent = conduitArea > 0 ? (usedArea / conduitArea) * 100 : 0;

  return {
    totalWireCount,
    usedArea,
    conduitArea,
    maxAllowedPct,
    maxAllowedArea,
    fillPercent,
    overfilled: totalWireCount > 0 && fillPercent > maxAllowedPct,
  };
}

export interface OhmsInput {
  v?: number | null;
  i?: number | null;
  r?: number | null;
  p?: number | null; // Watts
  phase: 'dc' | 'ac1' | 'ac3';
  pf: number;
}

export interface OhmsResult {
  v: number;
  i: number;
  r: number;
  p: number;
  valid: boolean;
  note?: string;
}

export function solveOhmsLaw(input: OhmsInput): OhmsResult | null {
  const v = input.v !== null && input.v !== undefined && input.v > 0 ? input.v : null;
  const i = input.i !== null && input.i !== undefined && input.i > 0 ? input.i : null;
  const r = input.r !== null && input.r !== undefined && input.r > 0 ? input.r : null;
  const p = input.p !== null && input.p !== undefined && input.p > 0 ? input.p : null;
  const pf = input.phase === 'dc' ? 1 : Math.min(1, Math.max(0.1, input.pf || 1));
  const k = input.phase === 'ac3' ? Math.sqrt(3) : 1;

  // V*I*k*pf = P, V = I*R
  if (v !== null && i !== null) {
    return { v, i, r: v / i, p: v * i * k * pf, valid: true };
  }
  if (v !== null && r !== null) {
    const calcI = v / r;
    return { v, i: calcI, r, p: v * calcI * k * pf, valid: true };
  }
  if (v !== null && p !== null) {
    const calcI = p / (v * k * pf);
    return { v, i: calcI, r: v / calcI, p, valid: true };
  }
  if (i !== null && r !== null) {
    const calcV = i * r;
    return { v: calcV, i, r, p: calcV * i * k * pf, valid: true };
  }
  if (i !== null && p !== null) {
    const calcV = p / (i * k * pf);
    return { v: calcV, i, r: calcV / i, p, valid: true };
  }
  if (r !== null && p !== null) {
    const calcI = Math.sqrt(p / (r * k * pf));
    const calcV = calcI * r;
    return { v: calcV, i: calcI, r, p, valid: true };
  }
  return null;
}

// Accurate NEC Reference Tables (NEC 310.16, Ch. 9 Tables 4/5/8, 314.16)

export interface WireSpec {
  awg: string;
  cmil: number;
  cu60: number | null;
  cu75: number | null;
  cu90: number | null;
  al60: number | null;
  al75: number | null;
  al90: number | null;
  areaTHHN: number; // sq in (NEC Ch 9 Table 5)
  areaXHHW: number; // sq in (NEC Ch 9 Table 5)
  boxVolCuIn: number; // NEC Table 314.16(B) volume allowance per conductor
}

export const WIRE_SPECS: WireSpec[] = [
  { awg: '14', cmil: 4110, cu60: 15, cu75: 20, cu90: 25, al60: null, al75: null, al90: null, areaTHHN: 0.0097, areaXHHW: 0.0139, boxVolCuIn: 2.0 },
  { awg: '12', cmil: 6530, cu60: 20, cu75: 25, cu90: 30, al60: 15, al75: 20, al90: 25, areaTHHN: 0.0133, areaXHHW: 0.0181, boxVolCuIn: 2.25 },
  { awg: '10', cmil: 10380, cu60: 30, cu75: 35, cu90: 40, al60: 25, al75: 30, al90: 35, areaTHHN: 0.0211, areaXHHW: 0.0243, boxVolCuIn: 2.5 },
  { awg: '8', cmil: 16510, cu60: 40, cu75: 50, cu90: 55, al60: 35, al75: 40, al90: 45, areaTHHN: 0.0366, areaXHHW: 0.0437, boxVolCuIn: 3.0 },
  { awg: '6', cmil: 26240, cu60: 55, cu75: 65, cu90: 75, al60: 40, al75: 50, al90: 55, areaTHHN: 0.0507, areaXHHW: 0.0590, boxVolCuIn: 5.0 },
  { awg: '4', cmil: 41740, cu60: 70, cu75: 85, cu90: 95, al60: 55, al75: 65, al90: 75, areaTHHN: 0.0824, areaXHHW: 0.0814, boxVolCuIn: 5.0 },
  { awg: '3', cmil: 52620, cu60: 85, cu75: 100, cu90: 115, al60: 65, al75: 75, al90: 85, areaTHHN: 0.0973, areaXHHW: 0.0962, boxVolCuIn: 5.0 },
  { awg: '2', cmil: 66360, cu60: 95, cu75: 115, cu90: 130, al60: 75, al75: 90, al90: 100, areaTHHN: 0.1158, areaXHHW: 0.1146, boxVolCuIn: 5.0 },
  { awg: '1', cmil: 83690, cu60: 110, cu75: 130, cu90: 145, al60: 85, al75: 100, al90: 115, areaTHHN: 0.1562, areaXHHW: 0.1534, boxVolCuIn: 5.0 },
  { awg: '1/0', cmil: 105600, cu60: 125, cu75: 150, cu90: 170, al60: 100, al75: 120, al90: 135, areaTHHN: 0.1855, areaXHHW: 0.1825, boxVolCuIn: 5.0 },
  { awg: '2/0', cmil: 133100, cu60: 145, cu75: 175, cu90: 195, al60: 115, al75: 135, al90: 150, areaTHHN: 0.2223, areaXHHW: 0.2190, boxVolCuIn: 5.0 },
  { awg: '3/0', cmil: 167800, cu60: 165, cu75: 200, cu90: 225, al60: 130, al75: 155, al90: 175, areaTHHN: 0.2679, areaXHHW: 0.2642, boxVolCuIn: 5.0 },
  { awg: '4/0', cmil: 211600, cu60: 195, cu75: 230, cu90: 260, al60: 150, al75: 180, al90: 205, areaTHHN: 0.3237, areaXHHW: 0.3197, boxVolCuIn: 5.0 },
  { awg: '250', cmil: 250000, cu60: 215, cu75: 255, cu90: 290, al60: 170, al75: 205, al90: 230, areaTHHN: 0.3970, areaXHHW: 0.3904, boxVolCuIn: 5.0 },
  { awg: '350', cmil: 350000, cu60: 260, cu75: 310, cu90: 350, al60: 210, al75: 250, al90: 280, areaTHHN: 0.5242, areaXHHW: 0.5166, boxVolCuIn: 5.0 },
  { awg: '500', cmil: 500000, cu60: 320, cu75: 380, cu90: 430, al60: 260, al75: 310, al90: 350, areaTHHN: 0.7073, areaXHHW: 0.6984, boxVolCuIn: 5.0 },
];

export type ConduitType = 'EMT' | 'PVC40' | 'PVC80' | 'IMC' | 'RMC';

export const CONDUIT_SIZES = ['1/2"', '3/4"', '1"', '1-1/4"', '1-1/2"', '2"', '2-1/2"', '3"', '4"'] as const;
export type ConduitSize = (typeof CONDUIT_SIZES)[number];

// Total internal cross-sectional area (sq in) from NEC Ch. 9 Table 4 (100% area)
export const CONDUIT_TOTAL_AREA: Record<ConduitType, Record<ConduitSize, number>> = {
  EMT: {
    '1/2"': 0.304, '3/4"': 0.533, '1"': 0.864, '1-1/4"': 1.496,
    '1-1/2"': 2.036, '2"': 3.356, '2-1/2"': 5.858, '3"': 8.846, '4"': 14.753,
  },
  PVC40: {
    '1/2"': 0.285, '3/4"': 0.508, '1"': 0.832, '1-1/4"': 1.453,
    '1-1/2"': 1.986, '2"': 3.291, '2-1/2"': 4.695, '3"': 7.268, '4"': 12.554,
  },
  PVC80: {
    '1/2"': 0.217, '3/4"': 0.409, '1"': 0.688, '1-1/4"': 1.237,
    '1-1/2"': 1.711, '2"': 2.874, '2-1/2"': 4.119, '3"': 6.442, '4"': 11.258,
  },
  IMC: {
    '1/2"': 0.342, '3/4"': 0.586, '1"': 0.959, '1-1/4"': 1.647,
    '1-1/2"': 2.225, '2"': 3.630, '2-1/2"': 5.135, '3"': 7.922, '4"': 13.433,
  },
  RMC: {
    '1/2"': 0.314, '3/4"': 0.549, '1"': 0.887, '1-1/4"': 1.526,
    '1-1/2"': 2.071, '2"': 3.408, '2-1/2"': 4.866, '3"': 7.499, '4"': 12.882,
  },
};

// Conduit bender deducts (inches) for standard hand benders (EMT)
export const BENDER_DEDUCTS: Array<{ size: string; deductIn: number }> = [
  { size: '1/2" EMT', deductIn: 5 },
  { size: '3/4" EMT', deductIn: 6 },
  { size: '1" EMT', deductIn: 8 },
  { size: '1-1/4" EMT', deductIn: 11 },
];

// Standard offset bending multipliers & shrink per inch of offset depth
export const OFFSET_ANGLES: Array<{ deg: number; multiplier: number; shrinkPerIn: number }> = [
  { deg: 10, multiplier: 5.76, shrinkPerIn: 0.0625 }, // 1/16"
  { deg: 22.5, multiplier: 2.61, shrinkPerIn: 0.1875 }, // 3/16"
  { deg: 30, multiplier: 2.0, shrinkPerIn: 0.25 }, // 1/4"
  { deg: 45, multiplier: 1.41, shrinkPerIn: 0.375 }, // 3/8"
  { deg: 60, multiplier: 1.15, shrinkPerIn: 0.5 }, // 1/2"
];

// Standard electrical box volumes in cubic inches (NEC Table 314.16(A) + common plastic boxes)
export interface BoxSpec {
  id: string;
  label: { es: string; en: string };
  volumeCuIn: number;
}

export const STANDARD_BOXES: BoxSpec[] = [
  { id: 'single_18', label: { es: '1-Gang plástica estándar (18 in³)', en: '1-Gang Plastic Old/New Work (18 in³)' }, volumeCuIn: 18.0 },
  { id: 'single_20', label: { es: '1-Gang plástica profunda (20.3 in³)', en: '1-Gang Deep Plastic (20.3 in³)' }, volumeCuIn: 20.3 },
  { id: 'single_22', label: { es: '1-Gang extra profunda (22.5 in³)', en: '1-Gang Extra-Deep (22.5 in³)' }, volumeCuIn: 22.5 },
  { id: 'metal_handy', label: { es: 'Metálica Handy 4"×2-1/8"×1-7/8" (13 in³)', en: 'Metal Handy Box 4"×2-1/8"×1-7/8" (13 in³)' }, volumeCuIn: 13.0 },
  { id: 'sq4_15', label: { es: 'Cuadrada 4"×1-1/2" (21 in³)', en: '4" Square × 1-1/2" Deep (21 in³)' }, volumeCuIn: 21.0 },
  { id: 'sq4_2125', label: { es: 'Cuadrada 4"×2-1/8" (30.3 in³)', en: '4" Square × 2-1/8" Deep (30.3 in³)' }, volumeCuIn: 30.3 },
  { id: 'sq411_2125', label: { es: 'Cuadrada 4-11/16"×2-1/8" (42 in³)', en: '4-11/16" Square × 2-1/8" (42 in³)' }, volumeCuIn: 42.0 },
  { id: 'two_gang_32', label: { es: '2-Gang plástica (32 in³)', en: '2-Gang Plastic Box (32 in³)' }, volumeCuIn: 32.0 },
  { id: 'three_gang_48', label: { es: '3-Gang plástica (48 in³)', en: '3-Gang Plastic Box (48 in³)' }, volumeCuIn: 48.0 },
  { id: 'oct_4_15', label: { es: 'Octagonal 4"×1-1/2" (15.5 in³)', en: '4" Octagon × 1-1/2" (15.5 in³)' }, volumeCuIn: 15.5 },
  { id: 'oct_4_2125', label: { es: 'Octagonal 4"×2-1/8" (21.5 in³)', en: '4" Octagon × 2-1/8" (21.5 in³)' }, volumeCuIn: 21.5 },
];

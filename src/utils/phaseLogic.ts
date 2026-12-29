import {
  ELECTRICAL_SYSTEMS,
  getDefaultColorsFor,
  getPhaseLabel,
} from '../data/electrical';
import type {
  CircuitAssignment,
  PhaseColorMap,
  PhaseLetter,
  Standard,
  SystemId,
} from '../types';

/**
 * Computes phase assignment, conductor colors, panel side, and bus row
 * for any circuit number from 1 to 1000 following standard North American
 * panel bus numbering (Odds = Left column, Evens = Right column).
 *
 * - Split-phase (120/240V): row cycles A, B every 2 rows (1-2=A, 3-4=B, 5-6=A...)
 * - 3-phase (120/208V, 277/480V, Delta High-Leg): row cycles A, B, C every 3 rows (1-2=A, 3-4=B, 5-6=C...)
 */
export function getCircuitAssignment(
  rawCircuit: number,
  systemId: SystemId,
  standard: Standard,
  overrideColors?: PhaseColorMap
): CircuitAssignment {
  const circuit = Math.max(1, Math.min(1000, Math.floor(rawCircuit || 1)));
  const sys = ELECTRICAL_SYSTEMS[systemId];
  const colors = overrideColors ?? getDefaultColorsFor(systemId, standard);

  const side: 'left' | 'right' = circuit % 2 === 1 ? 'left' : 'right';
  const row = Math.ceil(circuit / 2); // 1, 2, 3...
  const phaseCount = sys.phases; // 2 or 3
  const phaseIndex = (row - 1) % phaseCount;

  const phase: PhaseLetter =
    phaseIndex === 0 ? 'A' : phaseIndex === 1 ? 'B' : 'C';

  const hotColor = colors[phase];
  const isHighLeg = Boolean(sys.hasHighLeg && phase === 'B');

  return {
    circuit,
    phase,
    phaseLabel: getPhaseLabel(phase, standard),
    hotColor,
    neutralColor: colors.neutral,
    groundColor: colors.ground,
    side,
    row,
    isHighLeg,
    notes: isHighLeg
      ? {
          es: '¡PIERNA ALTA (~208V a neutro)! No usar para circuitos de 120V. Solo cargas 240V.',
          en: 'HIGH-LEG (~208V to neutral)! Do NOT use for 120V loads. 240V loads only.',
        }
      : undefined,
  };
}

/**
 * Generates an ordered list of rows for rendering a physical electrical panel
 * with odd circuits on the left and even circuits on the right.
 */
export function buildPanelRows(spaces: number): Array<{ left: number; right: number; row: number }> {
  const rowCount = Math.ceil(spaces / 2);
  const rows: Array<{ left: number; right: number; row: number }> = [];
  for (let i = 1; i <= rowCount; i++) {
    rows.push({
      row: i,
      left: i * 2 - 1,
      right: i * 2,
    });
  }
  return rows;
}

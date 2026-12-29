import type { ColorProfile, ProjectRecord } from '../types';

export const SEED_PROFILES: ColorProfile[] = [
  {
    id: 'prof_hospital_orlando',
    name: 'Obra Hospital Orlando (Ejemplo)',
    systemId: '3ph_120_208',
    standard: 'NEC',
    colors: {
      A: 'purple',
      B: 'pink',
      C: 'blue',
      neutral: 'white',
      ground: 'green',
    },
    createdAt: '2026-12-01T10:00:00.000Z',
  },
];

export const SEED_PROJECTS: ProjectRecord[] = [
  {
    id: 'proj_casa_perez',
    name: 'Casa Pérez',
    client: 'Familia Pérez',
    address: '742 Oakridge Ave',
    notes: 'Remodelación cocina + circuito dedicado cargador EV en garaje.',
    createdAt: '2026-12-10T14:00:00.000Z',
    updatedAt: '2026-12-20T16:30:00.000Z',
    panels: [
      {
        id: 'panel_main_200a',
        name: 'Panel Principal (MDP)',
        location: 'Garaje — pared norte',
        systemId: '1ph_120_240',
        standard: 'NEC',
        mainAmperage: 200,
        spaces: 24,
        circuits: {
          1: { circuit: 1, label: 'Cocina - Tomas izq (GFCI)', amperage: 20, poles: 1, notes: '12 AWG amarillo NM-B' },
          2: { circuit: 2, label: 'A/C Condensador 240V', amperage: 30, poles: 2, notes: 'Cable 10/2 con cinta negra' },
          4: { circuit: 4, label: 'A/C Condensador 240V', amperage: 30, poles: 2, linkedParent: 2 },
          3: { circuit: 3, label: 'Cocina - Tomas der (GFCI)', amperage: 20, poles: 1 },
          5: { circuit: 5, label: 'Refrigerador (dedicado)', amperage: 20, poles: 1 },
          6: { circuit: 6, label: 'Secadora 240V', amperage: 30, poles: 2 },
          8: { circuit: 8, label: 'Secadora 240V', amperage: 30, poles: 2, linkedParent: 6 },
          7: { circuit: 7, label: 'Microondas', amperage: 20, poles: 1 },
          9: { circuit: 9, label: 'Baño principal (GFCI)', amperage: 20, poles: 1 },
          10: { circuit: 10, label: 'Cargador EV Nivel 2', amperage: 50, poles: 2, notes: '6/3 Romex - NEMA 14-50' },
          12: { circuit: 12, label: 'Cargador EV Nivel 2', amperage: 50, poles: 2, linkedParent: 10 },
          11: { circuit: 11, label: 'Iluminación Sala/Comedor', amperage: 15, poles: 1 },
          13: { circuit: 13, label: 'Dormitorio 1 y 2 (AFCI)', amperage: 15, poles: 1 },
          14: { circuit: 14, label: 'Garaje y Exterior (GFCI)', amperage: 20, poles: 1 },
        },
        updatedAt: '2026-12-20T16:30:00.000Z',
      },
    ],
  },
];

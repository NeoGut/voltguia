import React from 'react';
import { Printer, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ELECTRICAL_SYSTEMS, WIRE_COLORS } from '../../data/electrical';
import type { ElectricalPanel, ProjectRecord } from '../../types';
import { buildPanelRows, getCircuitAssignment } from '../../utils/phaseLogic';

interface Props {
  project: ProjectRecord;
  panel: ElectricalPanel;
  onClose: () => void;
}

export const PrintViewModal: React.FC<Props> = ({ project, panel, onClose }) => {
  const { lang, profiles } = useApp();
  const sys = ELECTRICAL_SYSTEMS[panel.systemId];
  const prof = profiles.find((p) => p.id === panel.profileId);
  const colors = prof && prof.systemId === panel.systemId ? prof.colors : undefined;
  const rows = buildPanelRows(panel.spaces);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-3 sm:p-6">
      <div className="print-sheet mx-auto max-w-4xl rounded-2xl bg-white p-5 text-black shadow-2xl">
        {/* Action bar (hidden on print) */}
        <div className="no-print mb-4 flex items-center justify-between gap-2 border-b border-gray-200 pb-3">
          <p className="text-sm font-bold text-gray-900">
            {lang === 'es' ? 'Vista previa de directorio (Imprimir / Guardar PDF)' : 'Panel Schedule Preview (Print / Save PDF)'}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-bold text-black hover:bg-amber-600"
            >
              <Printer className="h-4 w-4" />
              {lang === 'es' ? 'Imprimir / PDF' : 'Print / PDF'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
              aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable Panel Schedule Header */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b-2 border-black pb-3">
          <div>
            <h2 className="text-xl font-black tracking-tight">{panel.name}</h2>
            <p className="text-sm text-gray-700">
              {project.name}{panel.location ? ` · ${panel.location}` : ''}
            </p>
            {project.address && <p className="text-xs text-gray-500">{project.address}</p>}
          </div>
          <div className="text-right text-xs">
            <p className="font-bold">{sys.title[lang]}</p>
            <p>{panel.mainAmperage}A Main · {panel.spaces} {lang === 'es' ? 'espacios' : 'spaces'} · {panel.standard}</p>
            <p className="text-gray-500">VoltGuia · {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Dual-column table: Odd Left / Even Right */}
        <table className="print-table w-full border-collapse text-xs">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-400 px-1.5 py-1.5 w-9">#</th>
              <th className="border border-gray-400 px-1.5 py-1.5 w-16">{lang === 'es' ? 'Fase' : 'Phase'}</th>
              <th className="border border-gray-400 px-1.5 py-1.5 w-12">A / P</th>
              <th className="border border-gray-400 px-2 py-1.5 text-left">{lang === 'es' ? 'Descripción (Impar)' : 'Description (Odd)'}</th>
              <th className="border border-gray-400 px-2 py-1.5 text-left">{lang === 'es' ? 'Descripción (Par)' : 'Description (Even)'}</th>
              <th className="border border-gray-400 px-1.5 py-1.5 w-12">A / P</th>
              <th className="border border-gray-400 px-1.5 py-1.5 w-16">{lang === 'es' ? 'Fase' : 'Phase'}</th>
              <th className="border border-gray-400 px-1.5 py-1.5 w-9">#</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ row, left, right }) => {
              const lA = getCircuitAssignment(left, panel.systemId, panel.standard, colors);
              const rA = getCircuitAssignment(right, panel.systemId, panel.standard, colors);
              const lE = panel.circuits[left];
              const rE = panel.circuits[right];

              return (
                <tr key={row}>
                  <td className="border border-gray-400 px-1 py-1 text-center font-mono font-bold">{left}</td>
                  <td className="border border-gray-400 px-1 py-1 text-center text-[10px] font-semibold">
                    {lA.phaseLabel} · {WIRE_COLORS[lA.hotColor].label[lang].slice(0, 4)}
                  </td>
                  <td className="border border-gray-400 px-1 py-1 text-center font-mono">
                    {lE ? `${lE.amperage}${lE.poles > 1 ? `/${lE.poles}P` : ''}` : ''}
                  </td>
                  <td className="border border-gray-400 px-2 py-1">
                    {lE ? (lE.linkedParent ? `↳ #${lE.linkedParent} ${lE.label}` : lE.label) : ''}
                  </td>
                  <td className="border border-gray-400 px-2 py-1 text-right">
                    {rE ? (rE.linkedParent ? `↳ #${rE.linkedParent} ${rE.label}` : rE.label) : ''}
                  </td>
                  <td className="border border-gray-400 px-1 py-1 text-center font-mono">
                    {rE ? `${rE.amperage}${rE.poles > 1 ? `/${rE.poles}P` : ''}` : ''}
                  </td>
                  <td className="border border-gray-400 px-1 py-1 text-center text-[10px] font-semibold">
                    {rA.phaseLabel} · {WIRE_COLORS[rA.hotColor].label[lang].slice(0, 4)}
                  </td>
                  <td className="border border-gray-400 px-1 py-1 text-center font-mono font-bold">{right}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

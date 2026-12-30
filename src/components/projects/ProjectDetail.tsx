import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Download,
  Plus,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ELECTRICAL_SYSTEMS, PANEL_SIZES, SYSTEM_ORDER, WIRE_COLORS } from '../../data/electrical';
import type {
  ElectricalPanel,
  PanelCircuitEntry,
  PanelSize,
  ProjectRecord,
  SystemId,
} from '../../types';
import { buildPanelRows, getCircuitAssignment } from '../../utils/phaseLogic';
import { deletePanelPhoto, getPanelPhoto, savePanelPhoto, uid } from '../../utils/storage';
import { WireSwatch } from '../common/WireBadge';
import { PrintViewModal } from './PrintViewModal';

interface Props {
  project: ProjectRecord;
  onBack: () => void;
  onUpdateProject: (updated: ProjectRecord) => void;
  onDeleteProject: (id: string) => void;
}

export const ProjectDetail: React.FC<Props> = ({
  project,
  onBack,
  onUpdateProject,
  onDeleteProject,
}) => {
  const { lang, standard, systemId, profiles } = useApp();
  const [activePanelId, setActivePanelId] = useState<string>(project.panels[0]?.id ?? '');
  const [showNewPanel, setShowNewPanel] = useState(false);
  const [newPanelName, setNewPanelName] = useState('');
  const [newPanelLoc, setNewPanelLoc] = useState('');
  const [newPanelSys, setNewPanelSys] = useState<SystemId>(systemId);
  const [newPanelSpaces, setNewPanelSpaces] = useState<PanelSize>(24);
  const [newPanelMain, setNewPanelMain] = useState(200);

  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [printOpen, setPrintOpen] = useState(false);

  // Circuit edit modal
  const [editingCkt, setEditingCkt] = useState<number | null>(null);
  const [draftLabel, setDraftLabel] = useState('');
  const [draftAmps, setDraftAmps] = useState(20);
  const [draftPoles, setDraftPoles] = useState<1 | 2 | 3>(1);
  const [draftNotes, setDraftNotes] = useState('');

  const activePanel = project.panels.find((p) => p.id === activePanelId) ?? project.panels[0] ?? null;

  useEffect(() => {
    let mounted = true;
    if (activePanel?.photoId) {
      getPanelPhoto(activePanel.photoId).then((url) => {
        if (mounted) setPhotoDataUrl(url);
      });
    } else {
      setPhotoDataUrl(null);
    }
    return () => {
      mounted = false;
    };
  }, [activePanel?.id, activePanel?.photoId]);

  const updatePanel = (panel: ElectricalPanel) => {
    onUpdateProject({
      ...project,
      updatedAt: new Date().toISOString(),
      panels: project.panels.map((p) => (p.id === panel.id ? panel : p)),
    });
  };

  const handleCreatePanel = () => {
    const trimmed = newPanelName.trim();
    if (!trimmed) return;
    const p: ElectricalPanel = {
      id: uid('panel'),
      name: trimmed,
      location: newPanelLoc.trim(),
      systemId: newPanelSys,
      standard,
      mainAmperage: newPanelMain,
      spaces: newPanelSpaces,
      circuits: {},
      updatedAt: new Date().toISOString(),
    };
    onUpdateProject({
      ...project,
      updatedAt: new Date().toISOString(),
      panels: [...project.panels, p],
    });
    setActivePanelId(p.id);
    setNewPanelName('');
    setNewPanelLoc('');
    setShowNewPanel(false);
  };

  const handleDeletePanel = (panelId: string) => {
    const target = project.panels.find((p) => p.id === panelId);
    if (target?.photoId) deletePanelPhoto(target.photoId);
    const remaining = project.panels.filter((p) => p.id !== panelId);
    onUpdateProject({
      ...project,
      updatedAt: new Date().toISOString(),
      panels: remaining,
    });
    setActivePanelId(remaining[0]?.id ?? '');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activePanel) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result);
      const photoId = activePanel.photoId ?? uid('photo');
      try {
        await savePanelPhoto(photoId, dataUrl);
        updatePanel({ ...activePanel, photoId, updatedAt: new Date().toISOString() });
        setPhotoDataUrl(dataUrl);
      } catch (err) {
        console.warn('Could not save photo to IndexedDB:', err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportCsv = () => {
    if (!activePanel) return;
    const header = ['Circuit', 'Side', 'Phase', 'Hot Color', 'Neutral Color', 'Ground Color', 'Amps', 'Poles', 'Description', 'Notes'];
    const lines = [header.join(',')];
    for (let c = 1; c <= activePanel.spaces; c++) {
      const a = getCircuitAssignment(c, activePanel.systemId, activePanel.standard);
      const e = activePanel.circuits[c];
      const esc = (s: string) => `"${(s || '').replace(/"/g, '""')}"`;
      lines.push([
        c,
        a.side,
        a.phaseLabel,
        esc(WIRE_COLORS[a.hotColor].label[lang]),
        esc(WIRE_COLORS[a.neutralColor].label[lang]),
        esc(WIRE_COLORS[a.groundColor].label[lang]),
        e?.amperage ?? '',
        e?.poles ?? '',
        esc(e?.label ?? ''),
        esc(e?.notes ?? ''),
      ].join(','));
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.name}-${activePanel.name}.csv`.replace(/\s+/g, '_');
    link.click();
    URL.revokeObjectURL(url);
  };

  const openEditor = (circuit: number) => {
    if (!activePanel) return;
    const existing = activePanel.circuits[circuit];
    const root = existing?.linkedParent ?? circuit;
    const entry = activePanel.circuits[root];
    setEditingCkt(root);
    setDraftLabel(entry?.label ?? '');
    setDraftAmps(entry?.amperage ?? 20);
    setDraftPoles(entry?.poles ?? 1);
    setDraftNotes(entry?.notes ?? '');
  };

  const saveCircuit = () => {
    if (!activePanel || editingCkt === null) return;
    const next: Record<number, PanelCircuitEntry> = { ...activePanel.circuits };
    Object.keys(next).forEach((k) => {
      const c = Number(k);
      if (c === editingCkt || next[c]?.linkedParent === editingCkt) delete next[c];
    });
    const label = draftLabel.trim() || `${lang === 'es' ? 'Circuito' : 'Circuit'} ${editingCkt}`;
    next[editingCkt] = {
      circuit: editingCkt,
      label,
      amperage: draftAmps,
      poles: draftPoles,
      notes: draftNotes.trim() || undefined,
    };
    for (let i = 1; i < draftPoles; i++) {
      const slot = editingCkt + i * 2;
      if (slot <= activePanel.spaces) {
        next[slot] = { circuit: slot, label, amperage: draftAmps, poles: draftPoles, linkedParent: editingCkt };
      }
    }
    updatePanel({ ...activePanel, circuits: next, updatedAt: new Date().toISOString() });
    setEditingCkt(null);
  };

  const clearCircuit = () => {
    if (!activePanel || editingCkt === null) return;
    const next: Record<number, PanelCircuitEntry> = { ...activePanel.circuits };
    Object.keys(next).forEach((k) => {
      const c = Number(k);
      if (c === editingCkt || next[c]?.linkedParent === editingCkt) delete next[c];
    });
    updatePanel({ ...activePanel, circuits: next, updatedAt: new Date().toISOString() });
    setEditingCkt(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={onBack} className="touch-btn touch-btn-secondary px-4 text-xs">
          <ArrowLeft className="h-4 w-4" />
          {lang === 'es' ? 'Proyectos' : 'Projects'}
        </button>
        <button
          type="button"
          onClick={() => onDeleteProject(project.id)}
          className="touch-btn px-3 text-xs"
          style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
        >
          <Trash2 className="h-4 w-4" />
          {lang === 'es' ? 'Eliminar' : 'Delete'}
        </button>
      </div>

      {/* Project Header */}
      <div className="surface-card p-4 space-y-1">
        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{project.name}</h2>
        {(project.client || project.address) && (
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {[project.client, project.address].filter(Boolean).join(' · ')}
          </p>
        )}
        {project.notes && <p className="text-xs pt-1" style={{ color: 'var(--text-muted)' }}>{project.notes}</p>}
      </div>

      {/* Panel Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {project.panels.map((p) => {
          const isAct = activePanel?.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePanelId(p.id)}
              className="min-h-[44px] shrink-0 rounded-xl border px-3.5 text-xs font-bold"
              style={{
                backgroundColor: isAct ? 'var(--accent)' : 'var(--bg-surface)',
                color: isAct ? 'var(--on-accent)' : 'var(--text-secondary)',
                borderColor: isAct ? 'transparent' : 'var(--border-subtle)',
              }}
            >
              {p.name}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setShowNewPanel((v) => !v)}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl border px-3 text-xs font-bold"
          style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border-strong)', color: 'var(--accent-text)' }}
        >
          <Plus className="h-4 w-4" />
          {lang === 'es' ? 'Nuevo panel' : 'Add panel'}
        </button>
      </div>

      {/* New Panel Form */}
      {showNewPanel && (
        <div className="surface-card p-4 space-y-3">
          <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            {lang === 'es' ? 'Agregar panel al proyecto' : 'Add panel to project'}
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              value={newPanelName}
              onChange={(e) => setNewPanelName(e.target.value)}
              placeholder={lang === 'es' ? 'Nombre (ej. Subpanel Cocina)' : 'Panel name (e.g. Subpanel A)'}
              className="touch-input"
            />
            <input
              type="text"
              value={newPanelLoc}
              onChange={(e) => setNewPanelLoc(e.target.value)}
              placeholder={lang === 'es' ? 'Ubicación' : 'Location'}
              className="touch-input"
            />
            <select value={newPanelSys} onChange={(e) => setNewPanelSys(e.target.value as SystemId)} className="touch-input">
              {SYSTEM_ORDER.map((id) => (
                <option key={id} value={id}>{ELECTRICAL_SYSTEMS[id].shortLabel[lang]}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <select value={newPanelSpaces} onChange={(e) => setNewPanelSpaces(Number(e.target.value) as PanelSize)} className="touch-input font-mono-num">
                {PANEL_SIZES.map((sz) => <option key={sz} value={sz}>{sz} esp.</option>)}
              </select>
              <input
                type="number"
                value={newPanelMain}
                onChange={(e) => setNewPanelMain(Number(e.target.value) || 100)}
                className="touch-input font-mono-num"
                placeholder="Main A"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setShowNewPanel(false)} className="touch-btn touch-btn-secondary flex-1">
              {lang === 'es' ? 'Cancelar' : 'Cancel'}
            </button>
            <button type="button" onClick={handleCreatePanel} disabled={!newPanelName.trim()} className="touch-btn touch-btn-primary flex-1 disabled:opacity-45">
              {lang === 'es' ? 'Crear panel' : 'Create panel'}
            </button>
          </div>
        </div>
      )}

      {/* Active Panel Details & Directory */}
      {activePanel && (
        <div className="space-y-4">
          {/* Panel Summary & Export Actions */}
          <div className="surface-card p-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>{activePanel.name}</h3>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {ELECTRICAL_SYSTEMS[activePanel.systemId].shortLabel[lang]} · {activePanel.mainAmperage}A · {activePanel.spaces} {lang === 'es' ? 'espacios' : 'spaces'}
                  {activePanel.location ? ` · ${activePanel.location}` : ''}
                </p>
              </div>
              {project.panels.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleDeletePanel(activePanel.id)}
                  className="rounded-lg p-2"
                  style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <label className="touch-btn touch-btn-secondary text-xs cursor-pointer">
                <Camera className="h-4 w-4" />
                <span className="truncate">{lang === 'es' ? 'Foto panel' : 'Photo'}</span>
                <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhotoUpload} />
              </label>
              <button type="button" onClick={handleExportCsv} className="touch-btn touch-btn-secondary text-xs">
                <Download className="h-4 w-4" />
                <span>CSV</span>
              </button>
              <button type="button" onClick={() => setPrintOpen(true)} className="touch-btn touch-btn-primary text-xs">
                <Printer className="h-4 w-4" />
                <span>PDF / {lang === 'es' ? 'Impr.' : 'Print'}</span>
              </button>
            </div>

            {photoDataUrl && (
              <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
                <img src={photoDataUrl} alt={activePanel.name} className="max-h-60 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    if (activePanel.photoId) deletePanelPhoto(activePanel.photoId);
                    updatePanel({ ...activePanel, photoId: undefined });
                    setPhotoDataUrl(null);
                  }}
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white"
                  aria-label={lang === 'es' ? 'Quitar foto' : 'Remove photo'}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Interactive Directory Grid */}
          <div className="surface-card p-2.5 sm:p-3.5 space-y-1.5">
            {buildPanelRows(activePanel.spaces).map(({ row, left, right }) => {
              const prof = profiles.find((p) => p.id === activePanel.profileId);
              const overrideColors = prof && prof.systemId === activePanel.systemId ? prof.colors : undefined;
              const renderCell = (c: number) => {
                const a = getCircuitAssignment(c, activePanel.systemId, activePanel.standard, overrideColors);
                const e = activePanel.circuits[c];
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => openEditor(c)}
                    className="flex min-h-[52px] w-full items-center gap-2 rounded-xl border px-2 py-1.5 text-left"
                    style={{
                      backgroundColor: e?.linkedParent ? 'var(--bg-surface-3)' : 'var(--bg-surface-2)',
                      borderColor: e ? 'var(--border-strong)' : 'var(--border-subtle)',
                    }}
                  >
                    <WireSwatch colorId={a.hotColor} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono-num text-[11px] font-black" style={{ color: 'var(--text-primary)' }}>
                          #{c} <span className="opacity-65 font-normal">{a.phaseLabel}</span>
                        </span>
                        {e && (
                          <span className="font-mono-num text-[10px] font-bold" style={{ color: 'var(--accent-text)' }}>
                            {e.amperage}A{e.poles > 1 ? `·${e.poles}P` : ''}
                          </span>
                        )}
                      </div>
                      <p className="truncate text-[11px]" style={{ color: e ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                        {e ? (e.linkedParent ? `↳ #${e.linkedParent}` : e.label) : '—'}
                      </p>
                    </div>
                  </button>
                );
              };

              return (
                <div key={row} className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  {renderCell(left)}
                  {right <= activePanel.spaces ? renderCell(right) : <div />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Circuit Editor Modal */}
      {editingCkt !== null && activePanel && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center"
          onClick={() => setEditingCkt(null)}
        >
          <div className="surface-card w-full max-w-md p-5 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                {activePanel.name} · #{editingCkt}
              </h3>
              <button
                type="button"
                onClick={() => setEditingCkt(null)}
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--bg-surface-2)' }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={draftLabel}
                onChange={(e) => setDraftLabel(e.target.value)}
                placeholder={lang === 'es' ? 'Descripción del circuito' : 'Circuit description'}
                className="touch-input"
                autoFocus
              />
              <div className="grid grid-cols-2 gap-2.5">
                <select value={draftAmps} onChange={(e) => setDraftAmps(Number(e.target.value))} className="touch-input font-mono-num">
                  {[15, 20, 25, 30, 40, 50, 60, 70, 80, 100, 125, 150, 200].map((a) => (
                    <option key={a} value={a}>{a} A</option>
                  ))}
                </select>
                <div className="grid grid-cols-3 gap-1">
                  {([1, 2, 3] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setDraftPoles(p)}
                      className="min-h-[48px] rounded-xl border text-xs font-bold"
                      style={{
                        backgroundColor: draftPoles === p ? 'var(--accent)' : 'var(--bg-surface-2)',
                        color: draftPoles === p ? 'var(--on-accent)' : 'var(--text-secondary)',
                        borderColor: 'transparent',
                      }}
                    >
                      {p}P
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                value={draftNotes}
                onChange={(e) => setDraftNotes(e.target.value)}
                placeholder={lang === 'es' ? 'Notas de campo (calibre, GFCI, etc.)' : 'Field notes (AWG, GFCI, etc.)'}
                className="touch-input"
              />
            </div>

            <div className="flex gap-2">
              {activePanel.circuits[editingCkt] && (
                <button
                  type="button"
                  onClick={clearCircuit}
                  className="touch-btn px-3"
                  style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button type="button" onClick={() => setEditingCkt(null)} className="touch-btn touch-btn-secondary flex-1">
                {lang === 'es' ? 'Cancelar' : 'Cancel'}
              </button>
              <button type="button" onClick={saveCircuit} className="touch-btn touch-btn-primary flex-1">
                {lang === 'es' ? 'Guardar' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {printOpen && activePanel && (
        <PrintViewModal project={project} panel={activePanel} onClose={() => setPrintOpen(false)} />
      )}
    </div>
  );
};

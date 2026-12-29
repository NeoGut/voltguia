import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  FolderPlus,
  HardDrive,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ProjectRecord } from '../../types';
import { uid } from '../../utils/storage';
import { SafetyInlineNote } from '../common/SafetyBanner';
import { ProjectDetail } from './ProjectDetail';

export const ProjectsModule: React.FC = () => {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    standard,
    setStandard,
    systemId,
    projects,
    setProjects,
    swReady,
  } = useApp();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newAddr, setNewAddr] = useState('');
  const [auditInfo, setAuditInfo] = useState<string | null>(null);

  const selectedProject = projects.find((p) => p.id === selectedId) ?? null;

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    const record: ProjectRecord = {
      id: uid('proj'),
      name: trimmed,
      client: newClient.trim() || undefined,
      address: newAddr.trim() || undefined,
      createdAt: now,
      updatedAt: now,
      panels: [
        {
          id: uid('panel'),
          name: lang === 'es' ? 'Panel Principal' : 'Main Panel',
          location: '',
          systemId,
          standard,
          mainAmperage: 200,
          spaces: 24,
          circuits: {},
          updatedAt: now,
        },
      ],
    };
    setProjects((prev) => [record, ...prev]);
    setNewName('');
    setNewClient('');
    setNewAddr('');
    setShowCreate(false);
    setSelectedId(record.id);
  };

  const handleUpdateProject = (updated: ProjectRecord) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setSelectedId(null);
  };

  const runCacheAudit = async () => {
    if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) {
      setAuditInfo(
        lang === 'es'
          ? 'Modo desarrollo o Service Worker aún no activo. Ejecuta la compilación de producción (dist) para auditar caché offline.'
          : 'Dev mode or Service Worker not yet controlling page. Serve production build (dist) to audit offline cache.'
      );
      return;
    }
    const channel = new MessageChannel();
    channel.port1.onmessage = (e) => {
      const { cacheName, count } = e.data || {};
      setAuditInfo(
        lang === 'es'
          ? `Caché activa: ${cacheName} · ${count} recursos guardados para uso sin señal.`
          : `Active cache: ${cacheName} · ${count} assets stored for offline field use.`
      );
    };
    navigator.serviceWorker.controller.postMessage({ type: 'CACHE_AUDIT' }, [channel.port2]);
  };

  if (selectedProject) {
    return (
      <section className="space-y-4">
        <ProjectDetail
          project={selectedProject}
          onBack={() => setSelectedId(null)}
          onUpdateProject={handleUpdateProject}
          onDeleteProject={handleDeleteProject}
        />
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {lang === 'es' ? 'Proyectos y Ajustes' : 'Projects & Settings'}
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'es'
              ? 'Directorios guardados localmente con exportación CSV y PDF.'
              : 'Locally saved panel schedules with CSV & PDF export.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="touch-btn touch-btn-primary shrink-0 px-4 text-xs"
        >
          <FolderPlus className="h-4 w-4" />
          {lang === 'es' ? 'Nuevo' : 'New'}
        </button>
      </div>

      {/* Create project form */}
      {showCreate && (
        <div className="surface-card p-4 space-y-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={lang === 'es' ? 'Nombre del proyecto (ej. Local 4)' : 'Project name (e.g. Unit 4 Retail)'}
            className="touch-input"
            autoFocus
          />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={newClient}
              onChange={(e) => setNewClient(e.target.value)}
              placeholder={lang === 'es' ? 'Cliente (opcional)' : 'Client (optional)'}
              className="touch-input"
            />
            <input
              type="text"
              value={newAddr}
              onChange={(e) => setNewAddr(e.target.value)}
              placeholder={lang === 'es' ? 'Dirección (opcional)' : 'Address (optional)'}
              className="touch-input"
            />
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setShowCreate(false)} className="touch-btn touch-btn-secondary flex-1">
              {lang === 'es' ? 'Cancelar' : 'Cancel'}
            </button>
            <button type="button" onClick={handleCreate} disabled={!newName.trim()} className="touch-btn touch-btn-primary flex-1 disabled:opacity-45">
              {lang === 'es' ? 'Crear proyecto' : 'Create project'}
            </button>
          </div>
        </div>
      )}

      {/* Projects list */}
      <div className="space-y-2.5">
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className="surface-card flex w-full items-center justify-between gap-3 p-4 text-left active:scale-[0.99]"
          >
            <div className="min-w-0 space-y-0.5">
              <p className="truncate text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {p.name}
              </p>
              <p className="truncate text-xs" style={{ color: 'var(--text-secondary)' }}>
                {p.panels.length} {p.panels.length === 1 ? 'panel' : 'paneles'}
                {p.address ? ` · ${p.address}` : ''}
              </p>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
          </button>
        ))}
      </div>

      {/* App Settings & Offline PWA Audit */}
      <div className="surface-card p-4 space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          {lang === 'es' ? 'Preferencias y Estado Offline' : 'Preferences & Offline Audit'}
        </h2>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            className="touch-btn touch-btn-secondary text-xs"
          >
            {lang === 'es' ? 'Idioma: Español (ES)' : 'Language: English (EN)'}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="touch-btn touch-btn-secondary text-xs"
          >
            {theme === 'dark'
              ? lang === 'es' ? 'Tema: Oscuro alto contraste' : 'Theme: Dark high-contrast'
              : lang === 'es' ? 'Tema: Claro' : 'Theme: Light'}
          </button>
          <button
            type="button"
            onClick={() => setStandard(standard === 'NEC' ? 'IEC' : 'NEC')}
            className="touch-btn touch-btn-secondary text-xs"
          >
            {lang === 'es' ? 'Norma por defecto: ' : 'Default std: '} {standard}
          </button>
        </div>

        <div className="surface-sub flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-xs">
            {swReady ? (
              <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--ok)' }} />
            ) : (
              <HardDrive className="h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
            )}
            <div>
              <p className="font-bold" style={{ color: 'var(--text-primary)' }}>
                {swReady
                  ? lang === 'es' ? 'Service Worker activo (100% offline)' : 'Service Worker active (100% offline)'
                  : lang === 'es' ? 'Almacenamiento local listo (LocalStorage + IndexedDB)' : 'Local storage ready (LocalStorage + IndexedDB)'}
              </p>
              <p style={{ color: 'var(--text-muted)' }}>
                {lang === 'es'
                  ? 'Funciona en iPhone/Android al añadir a pantalla de inicio.'
                  : 'Installable on iPhone/Android via Add to Home Screen.'}
              </p>
            </div>
          </div>
          <button type="button" onClick={runCacheAudit} className="touch-btn touch-btn-secondary px-3 text-xs shrink-0">
            <RefreshCw className="h-4 w-4" />
            {lang === 'es' ? 'Auditar caché' : 'Audit cache'}
          </button>
        </div>

        {auditInfo && (
          <p className="rounded-xl p-2.5 text-xs" style={{ backgroundColor: 'var(--info-soft)', color: 'var(--info)' }}>
            {auditInfo}
          </p>
        )}
      </div>

      <SafetyInlineNote />
    </section>
  );
};

import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { DiyGuide, GuideHotspot } from '../../types';

interface Props {
  guide: DiyGuide;
}

export const InteractiveDiagram: React.FC<Props> = ({ guide }) => {
  const { lang } = useApp();
  const [selected, setSelected] = useState<GuideHotspot | null>(guide.hotspots[0] ?? null);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Info className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          {lang === 'es'
            ? 'Toca los puntos de color en el diagrama para ver su función'
            : 'Tap any colored dot on the diagram to inspect its function'}
        </span>
      </div>

      <svg
        viewBox="0 0 320 210"
        className="mx-auto block w-full max-w-[420px] max-h-[290px] rounded-2xl border select-none"
        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
        role="img"
        aria-label={guide.title[lang]}
      >
        {/* === DUPLEX RECEPTACLE === */}
        {guide.diagramType === 'duplex' && (
          <g>
            {/* Steel yoke straps */}
            <rect x="135" y="12" width="50" height="186" rx="6" fill="#475569" stroke="#64748b" strokeWidth="2" />
            {/* Body */}
            <rect x="114" y="36" width="92" height="138" rx="14" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            {/* Top outlet */}
            <circle cx="160" cy="84" r="30" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="143" y="68" width="5" height="22" rx="1" fill="#0f172a" /> {/* Long neutral slot */}
            <rect x="172" y="71" width="5" height="16" rx="1" fill="#0f172a" /> {/* Short hot slot */}
            <path d="M 154 99 A 6 6 0 0 1 166 99 L 166 104 L 154 104 Z" fill="#0f172a" /> {/* Ground hole */}
            {/* Bottom outlet */}
            <circle cx="160" cy="142" r="24" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="146" y="130" width="4" height="17" rx="1" fill="#0f172a" />
            <rect x="170" y="133" width="4" height="12" rx="1" fill="#0f172a" />
            <circle cx="160" cy="154" r="4" fill="#0f172a" />
            {/* Wires coming in */}
            <path d="M 28 96 L 98 96" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round" />
            <path d="M 28 162 L 98 162" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
            <path d="M 292 96 L 222 96" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
            {/* Screw labels */}
            <text x="58" y="84" fill="#e2e8f0" fontSize="9" fontWeight="700" textAnchor="middle">N ({lang === 'es' ? 'Blanco' : 'White'})</text>
            <text x="58" y="150" fill="#4ade80" fontSize="9" fontWeight="700" textAnchor="middle">G ({lang === 'es' ? 'Tierra' : 'Gnd'})</text>
            <text x="262" y="84" fill="#fbbf24" fontSize="9" fontWeight="700" textAnchor="middle">HOT ({lang === 'es' ? 'Negro' : 'Blk'})</text>
            {/* Breakable tabs visual */}
            <rect x="108" y="90" width="7" height="58" fill="#cbd5e1" />
            <rect x="205" y="90" width="7" height="58" fill="#d97706" />
          </g>
        )}

        {/* === GFCI === */}
        {guide.diagramType === 'gfci' && (
          <g>
            <rect x="112" y="24" width="96" height="162" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            {/* Top LINE band */}
            <rect x="112" y="54" width="96" height="48" fill="#cbd5e1" opacity="0.45" />
            <text x="160" y="45" fill="#0f172a" fontSize="11" fontWeight="900" textAnchor="middle">LINE ({lang === 'es' ? 'PANEL' : 'IN'})</text>
            <rect x="138" y="64" width="44" height="16" rx="3" fill="#0f172a" />
            <text x="160" y="75" fill="#f8fafc" fontSize="8" fontWeight="700" textAnchor="middle">TEST / RST</text>
            {/* Yellow tape over LOAD (clear padding above hotspot pin at y=166) */}
            <rect x="108" y="114" width="104" height="62" rx="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            <text x="160" y="131" fill="#0f172a" fontSize="11" fontWeight="900" textAnchor="middle">LOAD</text>
            <text x="160" y="144" fill="#422006" fontSize="7.5" fontWeight="700" textAnchor="middle">
              {lang === 'es' ? 'SALIDA PROTEGIDA' : 'PROTECTED OUT'}
            </text>
            {/* Incoming wires */}
            <path d="M 28 78 L 98 78" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round" />
            <path d="M 292 78 L 222 78" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
            <text x="58" y="66" fill="#f8fafc" fontSize="9" fontWeight="700" textAnchor="middle">LINE N</text>
            <text x="262" y="66" fill="#fbbf24" fontSize="9" fontWeight="700" textAnchor="middle">LINE HOT</text>
            {/* Downstream dashed arrows */}
            <path d="M 110 140 L 42 140" stroke="#eab308" strokeWidth="3" strokeDasharray="5 3" />
            <path d="M 210 140 L 278 140" stroke="#eab308" strokeWidth="3" strokeDasharray="5 3" />
          </g>
        )}

        {/* === GFCI VS AFCI === */}
        {guide.diagramType === 'gfci_afci' && (
          <g>
            <rect x="28" y="34" width="128" height="142" rx="14" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="2" />
            <text x="92" y="62" fill="#38bdf8" fontSize="15" fontWeight="900" textAnchor="middle">GFCI</text>
            <text x="92" y="138" fill="#e2e8f0" fontSize="10" fontWeight="700" textAnchor="middle">
              {lang === 'es' ? 'Agua / Personas' : 'Water / People'}
            </text>
            <text x="92" y="155" fill="#94a3b8" fontSize="9" textAnchor="middle">4–6 mA · 25 ms</text>

            <rect x="164" y="34" width="128" height="142" rx="14" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="2" />
            <text x="228" y="62" fill="#fbbf24" fontSize="15" fontWeight="900" textAnchor="middle">AFCI</text>
            <text x="228" y="138" fill="#e2e8f0" fontSize="10" fontWeight="700" textAnchor="middle">
              {lang === 'es' ? 'Arcos / Incendio' : 'Arcing / Fire'}
            </text>
            <text x="228" y="155" fill="#94a3b8" fontSize="9" textAnchor="middle">
              {lang === 'es' ? 'Cables / Chispas' : 'Wires / Sparks'}
            </text>
          </g>
        )}

        {/* === 3-WAY SWITCH === */}
        {guide.diagramType === 'switch_3way' && (
          <g>
            <rect x="116" y="26" width="88" height="158" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <rect x="145" y="76" width="30" height="58" rx="6" fill="#f1f5f9" />
            <text x="160" y="52" fill="#94a3b8" fontSize="10" fontWeight="800" textAnchor="middle">3-WAY</text>
            <text x="160" y="168" fill="#94a3b8" fontSize="9" textAnchor="middle">
              {lang === 'es' ? 'Sin ON/OFF fijo' : 'No fixed ON/OFF'}
            </text>
            {/* Traveler wires */}
            <path d="M 30 78 L 98 78" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
            <path d="M 290 78 L 222 78" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
            <text x="58" y="64" fill="#fca5a5" fontSize="9" fontWeight="700" textAnchor="middle">T1</text>
            <text x="262" y="64" fill="#fbbf24" fontSize="9" fontWeight="700" textAnchor="middle">T2</text>
            {/* Common wire */}
            <path d="M 290 138 L 222 138" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
            <text x="262" y="124" fill="#e2e8f0" fontSize="9" fontWeight="800" textAnchor="middle">COMMON</text>
          </g>
        )}

        {/* === PIGTAIL === */}
        {guide.diagramType === 'pigtail' && (
          <g>
            {/* Incoming 2 wires + 1 pigtail */}
            <path d="M 122 178 Q 126 115 152 84" fill="none" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
            <path d="M 198 178 Q 194 115 168 84" fill="none" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
            <path d="M 160 184 L 160 88" fill="none" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
            {/* Wire nut cone */}
            <path d="M 140 88 L 148 36 Q 160 28 172 36 L 180 88 Z" fill="#f59e0b" stroke="#fbbf24" strokeWidth="2" />
            <line x1="143" y1="68" x2="177" y2="68" stroke="#92400e" strokeWidth="2" />
            <line x1="145" y1="52" x2="175" y2="52" stroke="#92400e" strokeWidth="2" />
            <text x="64" y="160" fill="#cbd5e1" fontSize="9" fontWeight="700" textAnchor="middle">IN (Line)</text>
            <text x="256" y="160" fill="#cbd5e1" fontSize="9" fontWeight="700" textAnchor="middle">OUT (Load)</text>
            <text x="160" y="199" fill="#fca5a5" fontSize="9" fontWeight="700" textAnchor="middle">Pigtail 6"</text>
          </g>
        )}

        {/* === BREAKAWAY TAB === */}
        {guide.diagramType === 'breakaway_tab' && (
          <g>
            <rect x="116" y="28" width="88" height="154" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="160" cy="74" r="24" fill="#cbd5e1" />
            <circle cx="160" cy="138" r="24" fill="#cbd5e1" />
            {/* Left silver tab intact */}
            <rect x="102" y="74" width="12" height="64" rx="2" fill="#94a3b8" stroke="#f8fafc" strokeWidth="1.5" />
            <text x="58" y="106" fill="#38bdf8" fontSize="9" fontWeight="700" textAnchor="middle">
              {lang === 'es' ? 'INTACTA' : 'INTACT'}
            </text>
            {/* Right brass tab broken */}
            <rect x="206" y="74" width="12" height="22" rx="2" fill="#d97706" />
            <rect x="206" y="116" width="12" height="22" rx="2" fill="#d97706" />
            <text x="268" y="108" fill="#f87171" fontSize="9" fontWeight="800" textAnchor="middle">
              {lang === 'es' ? '✕ ROMPER' : '✕ BREAK'}
            </text>
          </g>
        )}

        {/* Interactive Hotspot Pins */}
        {guide.hotspots.map((hs) => {
          const isSel = selected?.id === hs.id;
          return (
            <g
              key={hs.id}
              onClick={() => setSelected(hs)}
              style={{ cursor: 'pointer' }}
            >
              {isSel && (
                <circle
                  cx={hs.x}
                  cy={hs.y}
                  r={hs.r + 6}
                  fill="none"
                  stroke={hs.color}
                  strokeWidth="2.5"
                  opacity="0.85"
                />
              )}
              <circle
                cx={hs.x}
                cy={hs.y}
                r={hs.r}
                fill={hs.color}
                fillOpacity={isSel ? 0.95 : 0.72}
                stroke="#0b0f14"
                strokeWidth="2"
              />
              <circle cx={hs.x} cy={hs.y} r="3.5" fill="#0b0f14" />
            </g>
          );
        })}
      </svg>

      {/* Selected hotspot explanation card */}
      {selected && (
        <div
          className="surface-sub p-3.5 space-y-1 border"
          style={{ borderColor: selected.color }}
        >
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full shrink-0" style={{ backgroundColor: selected.color }} />
            <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {selected.label[lang]}
            </span>
          </div>
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent-text)' }}>
            {selected.role[lang]}
          </p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {selected.detail[lang]}
          </p>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BENDER_DEDUCTS, OFFSET_ANGLES } from '../../data/necTables';
import { sanitizeNumericInput } from '../../utils/calculations';

type BendMode = 'stub90' | 'offset' | 'saddle3' | 'saddle4';

export const ConduitBendingCalc: React.FC = () => {
  const { lang } = useApp();
  const [mode, setMode] = useState<BendMode>('stub90');

  // 90 Stub-Up
  const [stubHeightStr, setStubHeightStr] = useState('18');
  const [deductIdx, setDeductIdx] = useState(1); // 3/4" EMT = 6"

  // Offset
  const [offsetDepthStr, setOffsetDepthStr] = useState('6');
  const [angleIdx, setAngleIdx] = useState(2); // 30 deg

  // Saddle 3-pt & 4-pt
  const [obstacleHStr, setObstacleHStr] = useState('4');
  const [obstacleWStr, setObstacleWStr] = useState('10');
  const [saddleAngle, setSaddleAngle] = useState<30 | 45>(45);

  const stubHeight = parseFloat(stubHeightStr) || 0;
  const offsetDepth = parseFloat(offsetDepthStr) || 0;
  const obstacleH = parseFloat(obstacleHStr) || 0;
  const obstacleW = parseFloat(obstacleWStr) || 0;

  const bender = BENDER_DEDUCTS[deductIdx];
  const stubValid = stubHeight > bender.deductIn;
  const stubMark = Math.max(0, stubHeight - bender.deductIn);

  const angle = OFFSET_ANGLES[angleIdx];
  const distBetweenMarks = offsetDepth * angle.multiplier;
  const offsetShrink = offsetDepth * angle.shrinkPerIn;

  // 3-pt saddle standard field rule
  const s3SideFactor = saddleAngle === 45 ? 2.5 : 2.0;
  const s3ShrinkFactor = saddleAngle === 45 ? 3 / 16 : 1 / 16;
  const s3SideDist = obstacleH * s3SideFactor;
  const s3Shrink = obstacleH * s3ShrinkFactor;

  // 4-pt saddle uses two back-to-back offsets
  const s4Mult = saddleAngle === 45 ? 1.41 : 2.0;
  const s4ShrinkPerSide = obstacleH * (saddleAngle === 45 ? 0.375 : 0.25);
  const s4MarkDist = obstacleH * s4Mult;

  const renderInvalidNotice = (msgEs: string, msgEn: string) => (
    <div className="surface-sub flex items-center gap-2.5 p-3.5 text-xs font-semibold" style={{ color: 'var(--info)' }}>
      <Info className="h-4 w-4 shrink-0" />
      <span>{lang === 'es' ? msgEs : msgEn}</span>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Sub-mode tabs */}
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl border p-1.5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
        {(
          [
            { id: 'stub90', label: '90° Stub' },
            { id: 'offset', label: 'Offset' },
            { id: 'saddle3', label: '3-Pt' },
            { id: 'saddle4', label: '4-Pt' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className="min-h-[46px] rounded-xl text-xs font-bold"
            style={{
              backgroundColor: mode === tab.id ? 'var(--accent)' : 'transparent',
              color: mode === tab.id ? 'var(--on-accent)' : 'var(--text-secondary)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 90 STUB-UP */}
      {mode === 'stub90' && (
        <div className="surface-card p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Altura deseada (pulg.)' : 'Desired stub height (in)'}
              </label>
              <input
                type="text"
                inputMode="decimal"
                min="0"
                value={stubHeightStr}
                onChange={(e) => setStubHeightStr(sanitizeNumericInput(e.target.value, true))}
                placeholder="18"
                className="touch-input font-mono-num font-bold"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Doblador / Deduct' : 'Bender size / Deduct'}
              </label>
              <select
                value={deductIdx}
                onChange={(e) => setDeductIdx(Number(e.target.value))}
                className="touch-input font-bold"
              >
                {BENDER_DEDUCTS.map((b, i) => (
                  <option key={b.size} value={i}>
                    {b.size} (−{b.deductIn}")
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!stubValid ? (
            renderInvalidNotice(
              `Ingresa una altura mayor a la deducción del doblador (${bender.deductIn}").`,
              `Enter a height greater than the bender deduct (${bender.deductIn}").`
            )
          ) : (
            <div className="surface-sub p-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'es' ? 'Marca en el tubo (flecha del bender)' : 'Mark on conduit (at bender arrow)'}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  {stubHeight}" − {bender.deductIn}" = {stubMark.toFixed(2)}"
                </p>
              </div>
              <span className="font-mono-num text-3xl font-black" style={{ color: 'var(--accent-text)' }}>
                {stubMark.toFixed(2)}"
              </span>
            </div>
          )}

          {/* SVG proportional diagram */}
          <svg
            viewBox="0 0 320 175"
            className="mx-auto block w-full max-w-[420px] max-h-[260px] rounded-xl border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
          >
            <line x1="20" y1="145" x2="300" y2="145" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="5 4" />
            <path d="M 40 130 L 185 130 Q 225 130 225 90 L 225 30" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
            <path d="M 40 130 L 185 130 Q 225 130 225 90 L 225 30" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            <line x1="168" y1="115" x2="168" y2="143" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="104" y="114" fill="#fbbf24" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="monospace">
              {stubMark.toFixed(1)}"
            </text>
            <line x1="40" y1="118" x2="166" y2="118" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="168" y="162" fill="#fbbf24" fontSize="10" fontWeight="700" textAnchor="middle">
              {lang === 'es' ? 'FLECHA ▲' : 'ARROW ▲'}
            </text>
            <line x1="258" y1="30" x2="258" y2="130" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="252" y1="30" x2="264" y2="30" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="252" y1="130" x2="264" y2="130" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="268" y="84" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily="monospace">
              {stubHeight}"
            </text>
          </svg>
        </div>
      )}

      {/* OFFSET */}
      {mode === 'offset' && (
        <div className="surface-card p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Altura / salto (pulg.)' : 'Offset depth (in)'}
              </label>
              <input
                type="text"
                inputMode="decimal"
                min="0"
                value={offsetDepthStr}
                onChange={(e) => setOffsetDepthStr(sanitizeNumericInput(e.target.value, true))}
                placeholder="6"
                className="touch-input font-mono-num font-bold"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Ángulo' : 'Bend angle'}
              </label>
              <select
                value={angleIdx}
                onChange={(e) => setAngleIdx(Number(e.target.value))}
                className="touch-input font-mono-num font-bold"
              >
                {OFFSET_ANGLES.map((a, i) => (
                  <option key={a.deg} value={i}>
                    {a.deg}° (×{a.multiplier})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {offsetDepth <= 0 ? (
            renderInvalidNotice(
              'Ingresa una altura de offset mayor a 0.',
              'Enter an offset depth greater than 0.'
            )
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <div className="surface-sub p-3.5 text-center">
                <p className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'es' ? 'Distancia entre marcas' : 'Between marks'}
                </p>
                <p className="font-mono-num mt-0.5 text-2xl font-black" style={{ color: 'var(--accent-text)' }}>
                  {distBetweenMarks.toFixed(2)}"
                </p>
              </div>
              <div className="surface-sub p-3.5 text-center">
                <p className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'es' ? 'Contracción (Shrink)' : 'Total shrink'}
                </p>
                <p className="font-mono-num mt-0.5 text-2xl font-black" style={{ color: 'var(--info)' }}>
                  {offsetShrink.toFixed(2)}"
                </p>
              </div>
            </div>
          )}

          <svg
            viewBox="0 0 320 150"
            className="mx-auto block w-full max-w-[420px] max-h-[240px] rounded-xl border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
          >
            <path d="M 24 115 L 95 115 L 210 45 L 296 45" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="95" cy="115" r="5" fill="#f59e0b" />
            <circle cx="210" cy="45" r="5" fill="#f59e0b" />
            <text x="95" y="138" fill="#fbbf24" fontSize="10" fontWeight="700" textAnchor="middle">M1</text>
            <text x="210" y="28" fill="#fbbf24" fontSize="10" fontWeight="700" textAnchor="middle">M2</text>
            <text x="148" y="70" fill="#fbbf24" fontSize="11" fontWeight="800" textAnchor="middle" transform="rotate(-31 148 70)" fontFamily="monospace">
              {distBetweenMarks.toFixed(2)}"
            </text>
            <line x1="278" y1="45" x2="278" y2="115" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="284" y="84" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily="monospace">
              {offsetDepth}"
            </text>
            <text x="115" y="109" fill="#94a3b8" fontSize="10" fontWeight="700">
              {angle.deg}°
            </text>
          </svg>
        </div>
      )}

      {/* 3-POINT & 4-POINT SADDLE */}
      {(mode === 'saddle3' || mode === 'saddle4') && (
        <div className="surface-card p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Altura obstáculo (in)' : 'Obstacle height (in)'}
              </label>
              <input
                type="text"
                inputMode="decimal"
                min="0"
                value={obstacleHStr}
                onChange={(e) => setObstacleHStr(sanitizeNumericInput(e.target.value, true))}
                placeholder="4"
                className="touch-input font-mono-num font-bold"
              />
            </div>
            {mode === 'saddle4' && (
              <div>
                <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {lang === 'es' ? 'Ancho obstáculo (in)' : 'Obstacle width (in)'}
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  min="0"
                  value={obstacleWStr}
                  onChange={(e) => setObstacleWStr(sanitizeNumericInput(e.target.value, true))}
                  placeholder="10"
                  className="touch-input font-mono-num font-bold"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Ángulo' : 'Angle'}
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {([30, 45] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setSaddleAngle(a)}
                    className="min-h-[48px] rounded-xl border text-xs font-bold"
                    style={{
                      backgroundColor: saddleAngle === a ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                      borderColor: saddleAngle === a ? 'var(--accent)' : 'var(--border-subtle)',
                      color: saddleAngle === a ? 'var(--accent-text)' : 'var(--text-secondary)',
                    }}
                  >
                    {a}°
                  </button>
                ))}
              </div>
            </div>
          </div>

          {obstacleH <= 0 || (mode === 'saddle4' && obstacleW <= 0) ? (
            renderInvalidNotice(
              'Ingresa dimensiones del obstáculo mayores a 0.',
              'Enter obstacle dimensions greater than 0.'
            )
          ) : mode === 'saddle3' ? (
            <>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="surface-sub p-3 text-center">
                  <p className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'es' ? 'Centro a cada lado' : 'Center to outer marks'}
                  </p>
                  <p className="font-mono-num text-2xl font-black" style={{ color: 'var(--accent-text)' }}>
                    {s3SideDist.toFixed(2)}"
                  </p>
                </div>
                <div className="surface-sub p-3 text-center">
                  <p className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'es' ? 'Contracción aprox.' : 'Approx. shrink'}
                  </p>
                  <p className="font-mono-num text-2xl font-black" style={{ color: 'var(--info)' }}>
                    {s3Shrink.toFixed(2)}"
                  </p>
                </div>
              </div>
              <svg
                viewBox="0 0 320 140"
                className="mx-auto block w-full max-w-[420px] max-h-[240px] rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <circle cx="160" cy="96" r="24" fill="var(--bg-surface-3)" stroke="var(--border-strong)" strokeWidth="2" />
                <text x="160" y="100" textAnchor="middle" fill="var(--text-muted)" fontSize="9">{obstacleH}"</text>
                <path d="M 20 105 L 85 105 L 160 50 L 235 105 L 300 105" fill="none" stroke="#94a3b8" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="85" cy="105" r="4.5" fill="#f59e0b" />
                <circle cx="160" cy="50" r="5" fill="#ef4444" />
                <circle cx="235" cy="105" r="4.5" fill="#f59e0b" />
                <text x="160" y="34" fill="#fca5a5" fontSize="10" fontWeight="700" textAnchor="middle">{saddleAngle}° CTR</text>
                <text x="120" y="70" fill="#fbbf24" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="monospace">{s3SideDist.toFixed(1)}"</text>
                <text x="200" y="70" fill="#fbbf24" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="monospace">{s3SideDist.toFixed(1)}"</text>
              </svg>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2">
                <div className="surface-sub p-2.5 text-center">
                  <p className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>M1→M2 / M3→M4</p>
                  <p className="font-mono-num text-xl font-black" style={{ color: 'var(--accent-text)' }}>
                    {s4MarkDist.toFixed(2)}"
                  </p>
                </div>
                <div className="surface-sub p-2.5 text-center">
                  <p className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>M2→M3</p>
                  <p className="font-mono-num text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                    {obstacleW.toFixed(1)}"
                  </p>
                </div>
                <div className="surface-sub p-2.5 text-center">
                  <p className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>Shrink/lado</p>
                  <p className="font-mono-num text-xl font-black" style={{ color: 'var(--info)' }}>
                    {s4ShrinkPerSide.toFixed(2)}"
                  </p>
                </div>
              </div>
              <svg
                viewBox="0 0 320 140"
                className="mx-auto block w-full max-w-[420px] max-h-[240px] rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <rect x="118" y="68" width="84" height="44" rx="4" fill="var(--bg-surface-3)" stroke="var(--border-strong)" strokeWidth="2" />
                <text x="160" y="94" textAnchor="middle" fill="var(--text-muted)" fontSize="10">{obstacleW}" × {obstacleH}"</text>
                <path d="M 16 108 L 62 108 L 114 48 L 206 48 L 258 108 L 304 108" fill="none" stroke="#94a3b8" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
                {[
                  { x: 62, y: 108, l: 'M1' },
                  { x: 114, y: 48, l: 'M2' },
                  { x: 206, y: 48, l: 'M3' },
                  { x: 258, y: 108, l: 'M4' },
                ].map((pt) => (
                  <g key={pt.l}>
                    <circle cx={pt.x} cy={pt.y} r="4.5" fill="#f59e0b" />
                    <text x={pt.x} y={pt.y < 60 ? 32 : 128} fill="#fbbf24" fontSize="9" fontWeight="700" textAnchor="middle">{pt.l}</text>
                  </g>
                ))}
                <text x="160" y="34" fill="#e2e8f0" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="monospace">{obstacleW}"</text>
              </svg>
            </>
          )}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { WIRE_COLORS } from '../../data/electrical';
import type { Language, WireColorId } from '../../types';

interface WireSwatchProps {
  colorId: WireColorId;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const WireSwatch: React.FC<WireSwatchProps> = ({ colorId, size = 'md', className = '' }) => {
  const meta = WIRE_COLORS[colorId];
  const dims = size === 'sm' ? 'h-4 w-4 rounded' : size === 'lg' ? 'h-9 w-9 rounded-lg' : 'h-6 w-6 rounded-md';

  const patternClass =
    meta.pattern === 'green-yellow'
      ? 'wire-green-yellow'
      : meta.pattern === 'bare'
      ? 'wire-bare'
      : '';

  return (
    <span
      className={`inline-block shrink-0 border ${dims} ${patternClass} ${className}`}
      style={{
        backgroundColor: meta.pattern ? undefined : meta.hex,
        borderColor: meta.borderHex,
      }}
      aria-hidden="true"
    />
  );
};

interface WireBadgeProps {
  colorId: WireColorId;
  lang: Language;
  subLabel?: string;
}

export const WireBadge: React.FC<WireBadgeProps> = ({ colorId, lang, subLabel }) => {
  const meta = WIRE_COLORS[colorId];
  return (
    <div
      className="flex items-center gap-3 rounded-xl border px-3 py-2.5"
      style={{
        backgroundColor: 'var(--bg-surface-2)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <WireSwatch colorId={colorId} size="lg" />
      <div className="min-w-0">
        {subLabel && (
          <p className="text-[11px] font-medium uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {subLabel}
          </p>
        )}
        <p className="truncate text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
          {meta.label[lang]}
        </p>
      </div>
    </div>
  );
};

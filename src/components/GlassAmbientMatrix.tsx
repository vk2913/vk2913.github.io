import React, { useCallback, useRef } from 'react';

interface GlassAmbientMatrixProps {
  className?: string;
}

const COLS = 10;
const ROWS = 6;
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => i);

/**
 * Subtle architectural frosted-glass facet field that catches specular light
 * under pointer movement without looking like a literal keyboard.
 */
export const GlassAmbientMatrix: React.FC<GlassAmbientMatrixProps> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x}%`);
      el.style.setProperty('--my', `${y}%`);
      el.style.setProperty('--glow-opacity', '1');
    },
    []
  );

  const handlePointerLeave = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--glow-opacity', '0');
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className={`pointer-events-auto relative overflow-hidden ${className}`}
      style={
        {
          '--mx': '50%',
          '--my': '50%',
          '--glow-opacity': '0',
          maskImage:
            'radial-gradient(ellipse 72% 68% at 50% 50%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 68% at 50% 50%, #000 35%, transparent 100%)',
        } as React.CSSProperties
      }
    >
      {/* Pointer-following ambient glass specular highlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: 'var(--glow-opacity)',
          background:
            'radial-gradient(360px circle at var(--mx) var(--my), rgba(187, 204, 215, 0.14), rgba(182, 0, 168, 0.06) 45%, transparent 75%)',
        }}
      />

      {/* Architectural glass tiles */}
      <div className="grid h-full w-full grid-cols-10 grid-rows-6 gap-2.5 p-3">
        {CELLS.map((idx) => (
          <div
            key={idx}
            className="rounded-xl border border-white/[0.045] bg-white/[0.014] backdrop-blur-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors duration-300 hover:border-[#BBCCD7]/20 hover:bg-white/[0.04]"
          />
        ))}
      </div>
    </div>
  );
};

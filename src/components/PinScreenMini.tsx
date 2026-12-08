import React, { useEffect, useRef, useState } from 'react';

// Compact 3x5 dot-matrix glyphs so words fit cleanly in a minimal corner pin-board
const GLYPHS: Record<string, number[]> = {
  A: [0b010, 0b101, 0b111, 0b101, 0b101],
  B: [0b110, 0b101, 0b110, 0b101, 0b110],
  C: [0b011, 0b100, 0b100, 0b100, 0b011],
  D: [0b110, 0b101, 0b101, 0b101, 0b110],
  E: [0b111, 0b100, 0b110, 0b100, 0b111],
  F: [0b111, 0b100, 0b110, 0b100, 0b100],
  G: [0b011, 0b100, 0b101, 0b101, 0b011],
  H: [0b101, 0b101, 0b111, 0b101, 0b101],
  I: [0b111, 0b010, 0b010, 0b010, 0b111],
  L: [0b100, 0b100, 0b100, 0b100, 0b111],
  M: [0b101, 0b111, 0b101, 0b101, 0b101],
  N: [0b101, 0b111, 0b111, 0b111, 0b101],
  O: [0b010, 0b101, 0b101, 0b101, 0b010],
  P: [0b110, 0b101, 0b110, 0b100, 0b100],
  R: [0b110, 0b101, 0b110, 0b101, 0b101],
  S: [0b011, 0b100, 0b010, 0b001, 0b110],
  T: [0b111, 0b010, 0b010, 0b010, 0b010],
  U: [0b101, 0b101, 0b101, 0b101, 0b111],
  V: [0b101, 0b101, 0b101, 0b101, 0b010],
  W: [0b101, 0b101, 0b101, 0b111, 0b101],
  Y: [0b101, 0b101, 0b010, 0b010, 0b010],
  '3': [0b111, 0b001, 0b011, 0b001, 0b111],
  ' ': [0b000, 0b000, 0b000, 0b000, 0b000],
};

const WORDS = ['AI BRAINS', 'AGENTS', 'GEO SEO', '3D FILM', 'AUTOMATE'];

const GRID_COLS = 36;
const GRID_ROWS = 7;
const CYCLE_SEC = 3.2;

function buildReliefGrid(word: string): boolean[][] {
  const grid = Array.from({ length: GRID_ROWS }, () =>
    Array(GRID_COLS).fill(false)
  );
  const chars = word.toUpperCase().split('');
  const totalWidth = chars.length * 4 - 1;
  const startCol = Math.max(1, Math.floor((GRID_COLS - totalWidth) / 2));

  chars.forEach((ch, idx) => {
    const bitmap = GLYPHS[ch] ?? GLYPHS[' '];
    const colOffset = startCol + idx * 4;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        const bit = (bitmap[r] >> (2 - c)) & 1;
        const targetCol = colOffset + c;
        if (bit && targetCol >= 0 && targetCol < GRID_COLS) {
          grid[r + 1][targetCol] = true;
        }
      }
    }
  });

  return grid;
}

const PIN_STYLES = [
  // 0: recessed dark pin
  {
    transform: 'translate3d(0, 0, 0) scale(0.85)',
    background: 'radial-gradient(circle at 35% 30%, #262A32 0%, #121418 100%)',
    boxShadow: 'inset 0 1px 1px rgba(0, 0, 0, 0.8)',
  },
  // 1: soft rising glyph-mound spark
  {
    transform: 'translate3d(0, -0.7px, 0) scale(1.0)',
    background: 'radial-gradient(circle at 35% 30%, #9CA6B5 0%, #4E5561 75%, #2D323A 100%)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.8), 0 0 4px rgba(187, 204, 215, 0.25)',
  },
  // 2: mid shimmer / sweep pin
  {
    transform: 'translate3d(0, -1.1px, 0) scale(1.14)',
    background: 'radial-gradient(circle at 35% 30%, #E6EFF6 0%, #9FB0BE 65%, #555C68 100%)',
    boxShadow: '0 1px 4px rgba(0, 0, 0, 0.85), 0 0 5px rgba(187, 204, 215, 0.35)',
  },
  // 3: crisp fully-raised hero silver pin
  {
    transform: 'translate3d(0, -1.5px, 0) scale(1.25)',
    background: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #BBCCD7 55%, #646973 100%)',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.9), 0 0 6px rgba(187, 204, 215, 0.45)',
  },
] as const;

/**
 * Minimal corner 3D metal pin-relief board that keeps the crisp VK // CRAFT frame
 * while streaming Vishal's disciplines through an organic glyph-mound & spark animation.
 */
export const PinScreenMini: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const [wordIdx, setWordIdx] = useState(0);
  const hoverRef = useRef<[number, number] | null>(null);
  const pinRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastLevelRef = useRef<Uint8Array>(new Uint8Array(GRID_ROWS * GRID_COLS));

  useEffect(() => {
    const grids = WORDS.map((w) => buildReliefGrid(w));
    const start = performance.now();
    let currentIdx = 0;
    let raf = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const hashNoise = (c: number, r: number, t: number) => {
      const s = Math.sin(c * 12.9898 + r * 78.233 + t * 43.123) * 43758.5453;
      return s - Math.floor(s);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const elapsed = Math.max(0, (now - start) / 1000);
      const nextIdx = Math.floor(elapsed / CYCLE_SEC) % WORDS.length;
      if (nextIdx !== currentIdx) {
        currentIdx = nextIdx;
        setWordIdx(nextIdx);
      }

      const localT = elapsed % CYCLE_SEC;
      const relief = grids[currentIdx];
      const hover = hoverRef.current;

      // Phases matching GlyphMoundVoiceInput cadence inside each 3.2s cycle:
      // 0.0 -> 0.9s: glyph mound surges & launches rising sparks sweeping left->right
      // 0.9 -> 2.4s: crisp word resolved with subtle breathing mound along base
      // 2.4 -> 3.2s: letters sparkle-dissolve upward back into the mound
      const moundCentreCol =
        18 +
        Math.sin(elapsed * 2.1) * 7.5 +
        Math.cos(elapsed * 3.4) * 3.0;
      const moundEnv =
        localT < 0.95
          ? 0.45 + 0.55 * Math.sin((localT / 0.95) * Math.PI)
          : localT < 2.4
            ? 0.25 + 0.12 * Math.sin(elapsed * 4)
            : 0.35 + 0.65 * Math.sin(((localT - 2.4) / 0.8) * Math.PI);

      const frameBucket = Math.floor(elapsed * 14);

      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const idx = r * GRID_COLS + c;
          const isWordPin = relief[r][c];
          const nearCursor =
            hover !== null && Math.hypot(hover[0] - r, hover[1] - c) < 2.2;

          let level = 0;

          if (nearCursor) {
            level = 3;
          } else if (reduced) {
            level = isWordPin ? 3 : 0;
          } else {
            // 1. Word resolve & dissolve wave
            if (isWordPin) {
              if (localT < 1.05) {
                // Sweep left-to-right + staggered spark-in
                const colTarget = (c / (GRID_COLS - 1)) * 0.72;
                const dt = localT - colTarget;
                if (dt > 0.24) level = 3;
                else if (dt > 0.08) level = 2;
                else if (dt > -0.08 && hashNoise(c, r, frameBucket) > 0.45) level = 1;
              } else if (localT < 2.45) {
                level = 3;
              } else {
                // Dissolve upward stagger
                const clearT = (localT - 2.45) - (c / (GRID_COLS - 1)) * 0.35 - ((GRID_ROWS - r) * 0.04);
                if (clearT < 0.08) level = 3;
                else if (clearT < 0.22) level = 2;
                else if (clearT < 0.36 && hashNoise(c, r, frameBucket) > 0.4) level = 1;
              }
            }

            // 2. Organic Glyph Mound wave along bottom edge + transient flying sparks
            if (level === 0) {
              const distFromCentre = Math.abs(c - moundCentreCol);
              const harmonic =
                0.6 +
                0.4 * Math.sin(c * 0.42 - elapsed * 5.2) +
                0.25 * Math.cos(c * 0.85 + elapsed * 3.8);
              const moundHeight =
                moundEnv * 3.4 * Math.exp(-((distFromCentre / 9.5) ** 2)) * harmonic;
              const heightFromBottom = GRID_ROWS - 1 - r;

              if (heightFromBottom < moundHeight - 0.8) {
                level = 2;
              } else if (heightFromBottom < moundHeight) {
                if (hashNoise(c, r, frameBucket) > 0.25) level = 1;
              } else if (localT < 0.95 || localT >= 2.45) {
                // Rising spark particles flying between mound and target letters
                const sparkProb = localT < 0.95 ? 0.075 : 0.055;
                if (
                  distFromCentre < 13 &&
                  hashNoise(c, r, frameBucket + r) < sparkProb
                ) {
                  level = 1;
                }
              }
            }
          }

          if (lastLevelRef.current[idx] !== level) {
            lastLevelRef.current[idx] = level;
            const el = pinRefs.current[idx];
            if (el) {
              const st = PIN_STYLES[level];
              el.style.transform = st.transform;
              el.style.background = st.background;
              el.style.boxShadow = st.boxShadow;
            }
          }
        }
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const currentWord = WORDS[wordIdx];

  return (
    <div
      className={`inline-flex flex-col gap-1.5 rounded-2xl border border-[#D7E2EA]/20 bg-[#101216]/90 p-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md ${className}`}
      title={`Vishal — ${currentWord}`}
    >
      <div className="flex items-center justify-between px-0.5 text-[9px] uppercase tracking-[0.2em] text-[#BBCCD7]/65">
        <span>VK // CRAFT</span>
        <span>{currentWord}</span>
      </div>

      <div
        className="grid gap-[2px] rounded-xl bg-[#07080A] p-1.5 shadow-inner"
        style={{
          gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
        }}
        onMouseLeave={() => {
          hoverRef.current = null;
        }}
      >
        {Array.from({ length: GRID_ROWS }, (_, r) =>
          Array.from({ length: GRID_COLS }, (__, c) => {
            const idx = r * GRID_COLS + c;
            return (
              <span
                key={`${r}-${c}`}
                ref={(el) => {
                  pinRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  hoverRef.current = [r, c];
                }}
                className="block h-[3px] w-[3px] rounded-full transition-[transform] duration-150"
                style={PIN_STYLES[0]}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

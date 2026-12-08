import React, { useEffect, useState } from 'react';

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

/**
 * Minimal corner 3D metal pin-relief board that cycles through Vishal's disciplines.
 */
export const PinScreenMini: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const [wordIdx, setWordIdx] = useState(0);
  const [hoverPin, setHoverPin] = useState<[number, number] | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % WORDS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const currentWord = WORDS[wordIdx];
  const relief = buildReliefGrid(currentWord);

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
        onMouseLeave={() => setHoverPin(null)}
      >
        {relief.map((row, r) =>
          row.map((raised, c) => {
            const nearCursor =
              hoverPin !== null &&
              Math.hypot(hoverPin[0] - r, hoverPin[1] - c) < 2.2;
            const active = raised || nearCursor;

            return (
              <span
                key={`${r}-${c}`}
                onMouseEnter={() => setHoverPin([r, c])}
                className="block h-[3px] w-[3px] rounded-full transition-all duration-300"
                style={{
                  transform: active
                    ? 'translate3d(0, -1.5px, 0) scale(1.25)'
                    : 'translate3d(0, 0, 0) scale(0.85)',
                  background: active
                    ? 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #BBCCD7 55%, #646973 100%)'
                    : 'radial-gradient(circle at 35% 30%, #262A32 0%, #121418 100%)',
                  boxShadow: active
                    ? '0 2px 4px rgba(0, 0, 0, 0.9), 0 0 6px rgba(187, 204, 215, 0.45)'
                    : 'inset 0 1px 1px rgba(0, 0, 0, 0.8)',
                }}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

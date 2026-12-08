import React from 'react';
import { motion } from 'framer-motion';

interface GlassCoinItem {
  label: string;
  sub: string;
  accent: string;
}

const COINS: GlassCoinItem[] = [
  { label: '₹', sub: 'CAPITAL', accent: 'rgba(166, 243, 250, 0.45)' },
  { label: 'NSE', sub: '46 STOCKS', accent: 'rgba(187, 204, 215, 0.45)' },
  { label: 'ETF', sub: 'INDEX', accent: 'rgba(234, 111, 224, 0.4)' },
  { label: 'AI', sub: 'SCREEN', accent: 'rgba(90, 174, 240, 0.45)' },
  { label: 'GEO', sub: 'SIGNAL', accent: 'rgba(166, 243, 250, 0.45)' },
];

/**
 * Seamless looping double-sided glowing glass coins for InvestFinder.
 */
export const GlassCoinsLoop: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const doubled = [...COINS, ...COINS];

  return (
    <div
      className={`relative w-full overflow-hidden py-2 ${className}`}
      style={{
        perspective: '900px',
        maskImage:
          'linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%)',
      }}
    >
      <motion.div
        className="flex w-max items-center gap-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 18,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {doubled.map((coin, idx) => (
          <motion.div
            key={`${coin.label}-${idx}`}
            animate={{ rotateY: [0, 180, 360] }}
            transition={{
              duration: 6,
              delay: (idx % COINS.length) * 0.6,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatDelay: 1.5,
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0"
          >
            {/* Front face */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                boxShadow: `0 0 24px -6px ${coin.accent}, inset 0 1px 1px rgba(255,255,255,0.35), inset 0 -6px 14px rgba(0,0,0,0.45)`,
              }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-full border border-white/25 bg-gradient-to-br from-white/15 via-white/[0.04] to-transparent backdrop-blur-md"
            >
              <div
                className="pointer-events-none absolute inset-[3px] rounded-full border border-white/15"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-black tracking-tight text-white">
                {coin.label}
              </span>
              <span className="text-[8px] sm:text-[9px] font-medium uppercase tracking-widest text-[#BBCCD7]/80">
                {coin.sub}
              </span>
            </div>

            {/* Back face (unmirrored) */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                boxShadow: `0 0 24px -6px ${coin.accent}, inset 0 1px 1px rgba(255,255,255,0.3), inset 0 -6px 14px rgba(0,0,0,0.45)`,
              }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-full border border-white/25 bg-gradient-to-tl from-white/15 via-white/[0.04] to-transparent backdrop-blur-md"
            >
              <div
                className="pointer-events-none absolute inset-[3px] rounded-full border border-white/15"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-black tracking-tight text-[#BBCCD7]">
                {coin.label}
              </span>
              <span className="text-[8px] sm:text-[9px] font-medium uppercase tracking-widest text-white/75">
                VERIFIED
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

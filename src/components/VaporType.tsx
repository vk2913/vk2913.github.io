import React from 'react';
import { motion } from 'framer-motion';

interface VaporTypeProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Words/characters condense out of blurred vapor into crisp gradient typography,
 * leaving a subtle ambient vapor shimmer trail.
 */
export const VaporType: React.FC<VaporTypeProps> = ({
  text,
  className = '',
  delay = 0.2,
}) => {
  const chars = text.split('');

  return (
    <span className={`relative inline-flex ${className}`}>
      {/* Subtle rising vapor echo layer behind solid condensed letters */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none opacity-35"
        style={{
          WebkitTextFillColor: 'transparent',
          background: 'linear-gradient(180deg, #a6f3fa 0%, #BBCCD7 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        }}
        animate={{
          y: [0, -8, -14, 0],
          opacity: [0.05, 0.3, 0, 0.05],
          filter: ['blur(4px)', 'blur(10px)', 'blur(16px)', 'blur(4px)'],
        }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {text}
      </motion.span>

      {/* Main letter-by-letter condensation */}
      <span className="relative inline-flex">
        {chars.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            initial={{
              opacity: 0,
              y: -14,
              scale: 1.08,
              filter: 'blur(18px)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
            }}
            transition={{
              duration: 0.85,
              delay: delay + idx * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -4,
              filter: 'blur(1.5px)',
              transition: { duration: 0.2 },
            }}
            style={{
              background: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block',
              whiteSpace: char === ' ' ? 'pre' : undefined,
            }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    </span>
  );
};

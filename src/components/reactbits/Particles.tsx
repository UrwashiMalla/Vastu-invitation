import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ParticlesProps {
  count?: number;
  className?: string;
  variant?: 'pastel' | 'gold';
}

/**
 * Lightweight GPU-friendly slowly floating golden & pastel light particles
 */
export const Particles: React.FC<ParticlesProps> = ({
  count = 14,
  className = '',
  variant = 'pastel',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  const goldPalette = ['#C69B50', '#E6C37A', '#FFF0BF', '#D9B166', '#F9DCC4'];
  const pastelPalette = ['#C69B50', '#FFF0BF', '#F8DDE3', '#DCECF7', '#DDEFE2'];
  const palette = variant === 'gold' ? goldPalette : pastelPalette;

  const motes = Array.from({ length: count }, (_, i) => {
    const left = `${((i * 37 + 11) % 90) + 5}%`;
    const top = `${((i * 53 + 7) % 84) + 8}%`;
    const size = variant === 'gold' ? 2.5 + (i % 3) * 1.4 : 3 + (i % 3) * 1.5;
    const duration = variant === 'gold' ? 7 + (i % 4) * 1.8 : 4.5 + (i % 4) * 1.2;
    const delay = (i % 6) * 0.55;
    const color = palette[i % palette.length];

    return { left, top, size, duration, delay, color };
  });

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {motes.map((m, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            backgroundColor: m.color,
            boxShadow: `0 0 10px ${m.color}`,
          }}
          animate={{
            y: [-10, 10, -10],
            x: [-5, 5, -5],
            opacity: [0.22, 0.72, 0.22],
            scale: [0.85, 1.2, 0.85],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

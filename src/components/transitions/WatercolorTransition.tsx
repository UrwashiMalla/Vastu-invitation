import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

export type WatercolorTone =
  | 'ivory-sunlit'
  | 'blush-peach'
  | 'peach-yellow'
  | 'mint-ivory'
  | 'sky-mint'
  | 'blush-ivory'
  | 'sanctuary-gold';

interface WatercolorTransitionProps {
  children: React.ReactNode;
  tone: WatercolorTone;
  className?: string;
  id?: string;
}

const TONE_MAP: Record<
  WatercolorTone,
  {
    bloom1: string;
    bloom2: string;
    bloom3: string;
    waveFill: string;
  }
> = {
  'ivory-sunlit': {
    bloom1: 'rgba(255, 240, 191, 0.65)',
    bloom2: 'rgba(248, 221, 227, 0.45)',
    bloom3: 'rgba(249, 220, 196, 0.38)',
    waveFill: 'rgba(255, 248, 237, 0.5)',
  },
  'blush-peach': {
    bloom1: 'rgba(248, 221, 227, 0.62)',
    bloom2: 'rgba(249, 220, 196, 0.55)',
    bloom3: 'rgba(255, 240, 191, 0.36)',
    waveFill: 'rgba(248, 221, 227, 0.28)',
  },
  'peach-yellow': {
    bloom1: 'rgba(255, 240, 191, 0.65)',
    bloom2: 'rgba(249, 220, 196, 0.58)',
    bloom3: 'rgba(255, 248, 237, 0.6)',
    waveFill: 'rgba(255, 240, 191, 0.3)',
  },
  'mint-ivory': {
    bloom1: 'rgba(221, 239, 226, 0.68)',
    bloom2: 'rgba(255, 248, 237, 0.72)',
    bloom3: 'rgba(249, 220, 196, 0.42)',
    waveFill: 'rgba(221, 239, 226, 0.32)',
  },
  'sky-mint': {
    bloom1: 'rgba(220, 236, 247, 0.72)',
    bloom2: 'rgba(221, 239, 226, 0.65)',
    bloom3: 'rgba(255, 240, 191, 0.35)',
    waveFill: 'rgba(220, 236, 247, 0.32)',
  },
  'blush-ivory': {
    bloom1: 'rgba(248, 221, 227, 0.68)',
    bloom2: 'rgba(234, 224, 245, 0.5)',
    bloom3: 'rgba(255, 248, 237, 0.7)',
    waveFill: 'rgba(248, 221, 227, 0.3)',
  },
  'sanctuary-gold': {
    bloom1: 'rgba(255, 240, 191, 0.72)',
    bloom2: 'rgba(249, 220, 196, 0.58)',
    bloom3: 'rgba(255, 248, 237, 0.75)',
    waveFill: 'rgba(249, 220, 196, 0.28)',
  },
};

/**
 * Organic scroll-linked watercolor environment transition.
 * Eliminates sharp horizontal boundaries between scenes using radial pastel
 * pigment blooms and flowing organic SVG washes that drift subtly on scroll.
 */
export const WatercolorTransition: React.FC<WatercolorTransitionProps> = ({
  children,
  tone,
  className = '',
  id,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const palette = TONE_MAP[tone];

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const washShiftY = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const washScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.06, 0.96]);
  const waveX = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <div
      ref={ref}
      id={id}
      className={`relative w-full overflow-x-clip ${className}`}
    >
      {/* Seamless Organic Pastel Watercolor Wash */}
      <div
        className="pointer-events-none absolute -inset-y-24 inset-x-0 z-0 overflow-hidden"
        aria-hidden="true"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
        }}
      >
        {/* Left watercolor bloom */}
        <motion.div
          style={prefersReduced ? undefined : { y: washShiftY, scale: washScale }}
          className="absolute -left-24 top-10 w-[75vw] max-w-[680px] h-[520px] rounded-full will-change-transform"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background: `radial-gradient(circle, ${palette.bloom1} 0%, transparent 70%)`,
            }}
          />
        </motion.div>

        {/* Right watercolor bloom */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: washShiftY, scale: washScale }
          }
          className="absolute -right-24 bottom-8 w-[72vw] max-w-[640px] h-[500px] rounded-full will-change-transform"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background: `radial-gradient(circle, ${palette.bloom2} 0%, transparent 70%)`,
            }}
          />
        </motion.div>

        {/* Center warm sunlight / pigment wash */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[920px] h-[540px]"
          style={{
            background: `radial-gradient(ellipse at center, ${palette.bloom3} 0%, transparent 72%)`,
          }}
        />

        {/* Organic flowing SVG watercolor ribbon */}
        <motion.svg
          style={prefersReduced ? undefined : { x: waveX }}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute top-1/2 -translate-y-1/2 -left-[6%] w-[112%] h-64 sm:h-80 opacity-80 will-change-transform"
        >
          <path
            d="M0,160 C240,70 420,250 720,150 C1020,50 1200,230 1440,140 L1440,320 L0,320 Z"
            fill={palette.waveFill}
          />
        </motion.svg>
      </div>

      {/* Scene Content */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
};

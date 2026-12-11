import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

export type SplashPalette =
  | 'lotus'
  | 'royal'
  | 'sunrise'
  | 'emerald'
  | 'blush'
  | 'sky'
  | 'sanctuary';

interface WatercolorSplashProps {
  children: React.ReactNode;
  active?: boolean;
  triggerOnScroll?: boolean;
  palette?: SplashPalette;
  className?: string;
}

const PALETTES: Record<
  SplashPalette,
  { c1: string; c2: string; c3: string; c4: string; dots: string[] }
> = {
  lotus: {
    c1: 'rgba(255, 240, 191, 0.55)',
    c2: 'rgba(248, 221, 227, 0.52)',
    c3: 'rgba(249, 220, 196, 0.45)',
    c4: 'rgba(198, 155, 80, 0.25)',
    dots: ['#C69B50', '#F8DDE3', '#F9DCC4', '#FFF0BF', '#DDEFE2'],
  },
  royal: {
    c1: 'rgba(249, 220, 196, 0.52)',
    c2: 'rgba(248, 221, 227, 0.5)',
    c3: 'rgba(255, 240, 191, 0.44)',
    c4: 'rgba(234, 224, 245, 0.42)',
    dots: ['#C69B50', '#F9DCC4', '#F8DDE3', '#FFF0BF', '#EAE0F5'],
  },
  sunrise: {
    c1: 'rgba(220, 236, 247, 0.55)',
    c2: 'rgba(255, 240, 191, 0.55)',
    c3: 'rgba(249, 220, 196, 0.46)',
    c4: 'rgba(248, 221, 227, 0.4)',
    dots: ['#DCECF7', '#FFF0BF', '#C69B50', '#F9DCC4', '#F8DDE3'],
  },
  emerald: {
    c1: 'rgba(221, 239, 226, 0.58)',
    c2: 'rgba(249, 220, 196, 0.46)',
    c3: 'rgba(255, 240, 191, 0.44)',
    c4: 'rgba(220, 236, 247, 0.44)',
    dots: ['#9BD0AE', '#F9DCC4', '#C69B50', '#DCECF7', '#DDEFE2'],
  },
  sky: {
    c1: 'rgba(220, 236, 247, 0.56)',
    c2: 'rgba(221, 239, 226, 0.52)',
    c3: 'rgba(255, 240, 191, 0.44)',
    c4: 'rgba(198, 155, 80, 0.25)',
    dots: ['#DCECF7', '#DDEFE2', '#C69B50', '#FFF0BF', '#F9DCC4'],
  },
  blush: {
    c1: 'rgba(248, 221, 227, 0.56)',
    c2: 'rgba(234, 224, 245, 0.54)',
    c3: 'rgba(255, 240, 191, 0.44)',
    c4: 'rgba(249, 220, 196, 0.42)',
    dots: ['#F8DDE3', '#EAE0F5', '#C69B50', '#F9DCC4', '#FFF0BF'],
  },
  sanctuary: {
    c1: 'rgba(255, 240, 191, 0.56)',
    c2: 'rgba(249, 220, 196, 0.5)',
    c3: 'rgba(234, 224, 245, 0.48)',
    c4: 'rgba(221, 239, 226, 0.44)',
    dots: ['#C69B50', '#FFF0BF', '#F9DCC4', '#EAE0F5', '#F8DDE3'],
  },
};

const SPLATTER_DROPLETS = [
  { x: -46, y: -34, size: 13, delay: 0.05 },
  { x: 46, y: -32, size: 12, delay: 0.08 },
  { x: -48, y: 12, size: 11, delay: 0.1 },
  { x: 48, y: 16, size: 14, delay: 0.07 },
  { x: -38, y: 40, size: 12, delay: 0.12 },
  { x: 40, y: 38, size: 11, delay: 0.14 },
];

export const WatercolorSplash: React.FC<WatercolorSplashProps> = ({
  children,
  active,
  triggerOnScroll = true,
  palette = 'lotus',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.12 });
  const isSplashed = active !== undefined ? active : triggerOnScroll ? inView : true;
  const colors = PALETTES[palette];

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Soft Multi-color Pastel Watercolor Splash Aura Behind the Card */}
      <div
        className="pointer-events-none absolute -inset-4 sm:-inset-10 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          initial={false}
          animate={
            isSplashed
              ? { scale: 1, opacity: 1 }
              : { scale: 0.65, opacity: 0 }
          }
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-4 -left-4 w-48 h-48 sm:w-72 sm:h-72 rounded-full"
          style={{
            background: `radial-gradient(circle, ${colors.c1} 0%, transparent 68%)`,
          }}
        />

        <motion.div
          initial={false}
          animate={
            isSplashed
              ? { scale: 1, opacity: 1 }
              : { scale: 0.65, opacity: 0 }
          }
          transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-4 -right-4 w-52 h-52 sm:w-76 sm:h-76 rounded-full"
          style={{
            background: `radial-gradient(circle, ${colors.c2} 0%, transparent 68%)`,
          }}
        />

        <motion.div
          initial={false}
          animate={
            isSplashed
              ? { scale: 1, opacity: 1 }
              : { scale: 0.65, opacity: 0 }
          }
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-4 -left-4 w-48 h-48 sm:w-72 sm:h-72 rounded-full"
          style={{
            background: `radial-gradient(circle, ${colors.c3} 0%, transparent 68%)`,
          }}
        />

        <motion.div
          initial={false}
          animate={
            isSplashed
              ? { scale: 1, opacity: 1 }
              : { scale: 0.65, opacity: 0 }
          }
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-4 -right-4 w-52 h-52 sm:w-76 sm:h-76 rounded-full"
          style={{
            background: `radial-gradient(circle, ${colors.c4} 0%, transparent 68%)`,
          }}
        />

        {/* Delicate Watercolor Droplet Splatters */}
        {SPLATTER_DROPLETS.map((drop, i) => (
          <motion.span
            key={i}
            initial={false}
            animate={
              isSplashed
                ? {
                    x: `${drop.x * 0.45}%`,
                    y: `${drop.y * 0.45}%`,
                    scale: 1,
                    opacity: 0.62,
                  }
                : { x: '0%', y: '0%', scale: 0.3, opacity: 0 }
            }
            transition={{
              duration: 0.75,
              delay: drop.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hidden sm:block absolute top-1/2 left-1/2 rounded-full"
            style={{
              width: drop.size,
              height: drop.size * 0.85,
              backgroundColor: colors.dots[i % colors.dots.length],
            }}
          />
        ))}
      </div>

      {/* Card Content */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
};

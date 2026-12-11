import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';

export type SilkPalette = 'blush-ivory' | 'peach-gold' | 'ivory-rose';

interface SilkCurtainRevealProps {
  children: React.ReactNode;
  palette?: SilkPalette;
  className?: string;
  id?: string;
  label?: string;
}

const SILK_THEMES: Record<
  SilkPalette,
  {
    leftGrad: string;
    rightGrad: string;
    foldColor: string;
    trimColor: string;
    backingBg: string;
  }
> = {
  'blush-ivory': {
    leftGrad:
      'linear-gradient(125deg, #FFF8ED 0%, #F8DDE3 42%, #F9DCC4 78%, #FFF0BF 100%)',
    rightGrad:
      'linear-gradient(235deg, #FFF8ED 0%, #F9DCC4 42%, #F8DDE3 78%, #FFF0BF 100%)',
    foldColor: 'rgba(198, 155, 80, 0.14)',
    trimColor: '#C69B50',
    backingBg: 'rgba(255, 248, 237, 0.35)',
  },
  'peach-gold': {
    leftGrad:
      'linear-gradient(125deg, #FFF0BF 0%, #F9DCC4 46%, #FFF8ED 82%, #F8DDE3 100%)',
    rightGrad:
      'linear-gradient(235deg, #FFF0BF 0%, #F8DDE3 46%, #FFF8ED 82%, #F9DCC4 100%)',
    foldColor: 'rgba(198, 155, 80, 0.16)',
    trimColor: '#C69B50',
    backingBg: 'rgba(249, 220, 196, 0.25)',
  },
  'ivory-rose': {
    leftGrad:
      'linear-gradient(125deg, #FFF8ED 0%, #EAE0F5 38%, #F8DDE3 74%, #FFF0BF 100%)',
    rightGrad:
      'linear-gradient(235deg, #FFF8ED 0%, #F8DDE3 38%, #EAE0F5 74%, #FFF0BF 100%)',
    foldColor: 'rgba(198, 155, 80, 0.15)',
    trimColor: '#C69B50',
    backingBg: 'rgba(248, 221, 227, 0.22)',
  },
};

/**
 * Scroll-linked Indian Silk Curtain Reveal transition.
 * Two layered pastel silk fabric panels gently part, pleat, and sweep aside
 * as the visitor scrolls, unveiling the scene underneath with antique-gold zari edges.
 */
export const SilkCurtainReveal: React.FC<SilkCurtainRevealProps> = ({
  children,
  palette = 'blush-ivory',
  className = '',
  id,
  label,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const theme = SILK_THEMES[palette];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.92', 'center 0.45'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Curtains part smoothly from closed (0) to swept aside (-108% / +108%)
  const leftX = useTransform(smoothProgress, [0.05, 0.85], ['0%', '-108%']);
  const rightX = useTransform(smoothProgress, [0.05, 0.85], ['0%', '108%']);
  const leftRotate = useTransform(smoothProgress, [0.05, 0.85], [0, -2.5]);
  const rightRotate = useTransform(smoothProgress, [0.05, 0.85], [0, 2.5]);
  const leftScaleX = useTransform(smoothProgress, [0.05, 0.65, 0.9], [1, 0.92, 0.84]);
  const rightScaleX = useTransform(smoothProgress, [0.05, 0.65, 0.9], [1, 0.92, 0.84]);

  // Underlying content gently rises and sharpens as silk opens
  const contentOpacity = useTransform(smoothProgress, [0.1, 0.65], [0.22, 1]);
  const contentScale = useTransform(smoothProgress, [0.1, 0.85], [0.96, 1]);
  const contentY = useTransform(smoothProgress, [0.1, 0.85], [26, 0]);

  // Center antique-gold crest/seam glow dissolves as curtains open
  const seamOpacity = useTransform(smoothProgress, [0, 0.25, 0.6], [0.9, 0.75, 0]);

  if (prefersReduced) {
    return (
      <section id={id} className={`relative overflow-x-clip ${className}`}>
        {children}
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id={id}
      className={`relative overflow-x-clip ${className}`}
    >
      {/* Revealed Scene Content Underneath */}
      <motion.div
        style={{
          opacity: contentOpacity,
          scale: contentScale,
          y: contentY,
        }}
        className="relative z-10 will-change-transform"
      >
        {children}
      </motion.div>

      {/* Scroll-Driven Silk Fabric Panels Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        {/* Left Silk Drape */}
        <motion.div
          style={{
            x: leftX,
            rotateZ: leftRotate,
            scaleX: leftScaleX,
            transformOrigin: 'left center',
          }}
          className="absolute inset-y-0 left-0 w-[53%] will-change-transform"
        >
          <div
            className="relative w-full h-full shadow-[12px_0_40px_rgba(92,31,43,0.12)]"
            style={{
              background: theme.leftGrad,
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
            }}
          >
            {/* Soft silk pleat sheen */}
            <div
              className="absolute inset-0 opacity-75"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  96deg,
                  transparent 0px,
                  rgba(255,255,255,0.42) 22px,
                  ${theme.foldColor} 44px,
                  rgba(255,248,237,0.35) 68px
                )`,
              }}
            />

            {/* Curved silk hem & Antique Gold Zari border on inner edge */}
            <svg
              viewBox="0 0 80 600"
              preserveAspectRatio="none"
              className="absolute top-0 right-0 h-full w-10 sm:w-16"
            >
              <path
                d="M80,0 C46,120 74,240 48,360 C30,450 64,530 80,600 L80,0 Z"
                fill="rgba(255, 248, 237, 0.35)"
              />
              <path
                d="M78,0 C44,120 72,240 46,360 C28,450 62,530 78,600"
                fill="none"
                stroke={theme.trimColor}
                strokeWidth="2.5"
                strokeOpacity="0.82"
              />
              <path
                d="M68,0 C34,120 62,240 36,360 C18,450 52,530 68,600"
                fill="none"
                stroke={theme.trimColor}
                strokeWidth="1"
                strokeDasharray="4 5"
                strokeOpacity="0.55"
              />
            </svg>
          </div>
        </motion.div>

        {/* Right Silk Drape */}
        <motion.div
          style={{
            x: rightX,
            rotateZ: rightRotate,
            scaleX: rightScaleX,
            transformOrigin: 'right center',
          }}
          className="absolute inset-y-0 right-0 w-[53%] will-change-transform"
        >
          <div
            className="relative w-full h-full shadow-[-12px_0_40px_rgba(92,31,43,0.12)]"
            style={{
              background: theme.rightGrad,
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
            }}
          >
            {/* Soft silk pleat sheen */}
            <div
              className="absolute inset-0 opacity-75"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  84deg,
                  transparent 0px,
                  rgba(255,255,255,0.42) 22px,
                  ${theme.foldColor} 44px,
                  rgba(255,248,237,0.35) 68px
                )`,
              }}
            />

            {/* Curved silk hem & Antique Gold Zari border on inner edge */}
            <svg
              viewBox="0 0 80 600"
              preserveAspectRatio="none"
              className="absolute top-0 left-0 h-full w-10 sm:w-16"
            >
              <path
                d="M0,0 C34,120 6,240 32,360 C50,450 16,530 0,600 L0,0 Z"
                fill="rgba(255, 248, 237, 0.35)"
              />
              <path
                d="M2,0 C36,120 8,240 34,360 C52,450 18,530 2,600"
                fill="none"
                stroke={theme.trimColor}
                strokeWidth="2.5"
                strokeOpacity="0.82"
              />
              <path
                d="M12,0 C46,120 18,240 44,360 C62,450 28,530 12,600"
                fill="none"
                stroke={theme.trimColor}
                strokeWidth="1"
                strokeDasharray="4 5"
                strokeOpacity="0.55"
              />
            </svg>
          </div>
        </motion.div>

        {/* Center Golden Silk Seam / Optional Subtle Chapter Whisper */}
        <motion.div
          style={{ opacity: seamOpacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {label ? (
            <div className="px-5 py-2 rounded-full bg-[#FFF8ED]/90 border border-[#C69B50]/65 shadow-md">
              <span className="font-cinzel text-xs sm:text-sm tracking-[0.22em] uppercase text-[#5C1F2B] font-bold">
                {label}
              </span>
            </div>
          ) : (
            <div className="w-px h-3/4 bg-gradient-to-b from-transparent via-[#C69B50]/70 to-transparent" />
          )}
        </motion.div>
      </div>
    </section>
  );
};

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { MarigoldToran } from '../illustrations/TempleDecor';
import { Sparkles, ArrowRight } from 'lucide-react';
import { invitationConfig } from '../../config/invitationConfig';
import { Magnet } from '../reactbits';

interface OpeningCurtainIntroProps {
  onComplete: () => void;
}

export const OpeningCurtainIntro: React.FC<OpeningCurtainIntroProps> = ({
  onComplete,
}) => {
  // Check reduced motion synchronously so there is zero first-frame flash
  const [stage, setStage] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 2;
    }
    return 0;
  });

  const handleComplete = useCallback(() => {
    setStage(2);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (stage === 2) {
      const t = setTimeout(() => onComplete(), 0);
      return () => clearTimeout(t);
    }

    // Ensure reload always opens cleanly onto the Hero at the top
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'instant' });

    const openTimer = setTimeout(() => setStage(1), 650);
    const doneTimer = setTimeout(() => handleComplete(), 2400);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [stage, handleComplete, onComplete]);

  if (stage === 2) {
    return null;
  }

  const isOpen = stage >= 1;

  const leftSilkStyle: React.CSSProperties = {
    background:
      'linear-gradient(120deg, #2D0912 0%, #5C1625 38%, #7A2234 74%, #4D121F 100%)',
  };

  const rightSilkStyle: React.CSSProperties = {
    background:
      'linear-gradient(240deg, #2D0912 0%, #5C1625 38%, #7A2234 74%, #4D121F 100%)',
  };

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden bg-transparent ${
        isOpen ? 'pointer-events-none' : ''
      }`}
      aria-label="Opening Ceremony"
    >
      {/* LEFT DARK-RED SILK CLOTH PANEL */}
      <motion.div
        initial={{ x: '0%', rotateZ: 0, scaleX: 1 }}
        animate={
          isOpen
            ? { x: '-112%', rotateZ: -2.2, scaleX: 0.86 }
            : { x: '0%', rotateZ: 0, scaleX: 1 }
        }
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="absolute inset-y-0 left-0 w-[53%] z-30 will-change-transform shadow-[14px_0_42px_rgba(32,6,12,0.55)]"
      >
        <div className="relative w-full h-full overflow-hidden" style={leftSilkStyle}>
          <div
            className="absolute inset-0 opacity-75"
            style={{
              backgroundImage: `repeating-linear-gradient(
                96deg,
                rgba(22, 4, 8, 0.42) 0px,
                rgba(198, 155, 80, 0.1) 24px,
                rgba(248, 221, 227, 0.14) 44px,
                rgba(42, 8, 16, 0.45) 70px
              )`,
            }}
          />

          <svg
            viewBox="0 0 80 600"
            preserveAspectRatio="none"
            className="absolute top-0 right-0 h-full w-10 sm:w-16"
          >
            <path
              d="M80,0 C46,120 74,240 48,360 C30,450 64,530 80,600 L80,0 Z"
              fill="rgba(198, 155, 80, 0.18)"
            />
            <path
              d="M78,0 C44,120 72,240 46,360 C28,450 62,530 78,600"
              fill="none"
              stroke="#C69B50"
              strokeWidth="2.8"
              strokeOpacity="0.92"
            />
            <path
              d="M68,0 C34,120 62,240 36,360 C18,450 52,530 68,600"
              fill="none"
              stroke="#FFF0BF"
              strokeWidth="1"
              strokeDasharray="4 5"
              strokeOpacity="0.65"
            />
          </svg>
        </div>
      </motion.div>

      {/* RIGHT DARK-RED SILK CLOTH PANEL */}
      <motion.div
        initial={{ x: '0%', rotateZ: 0, scaleX: 1 }}
        animate={
          isOpen
            ? { x: '112%', rotateZ: 2.2, scaleX: 0.86 }
            : { x: '0%', rotateZ: 0, scaleX: 1 }
        }
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'right center' }}
        className="absolute inset-y-0 right-0 w-[53%] z-30 will-change-transform shadow-[-14px_0_42px_rgba(32,6,12,0.55)]"
      >
        <div className="relative w-full h-full overflow-hidden" style={rightSilkStyle}>
          <div
            className="absolute inset-0 opacity-75"
            style={{
              backgroundImage: `repeating-linear-gradient(
                84deg,
                rgba(22, 4, 8, 0.42) 0px,
                rgba(198, 155, 80, 0.1) 24px,
                rgba(248, 221, 227, 0.14) 44px,
                rgba(42, 8, 16, 0.45) 70px
              )`,
            }}
          />

          <svg
            viewBox="0 0 80 600"
            preserveAspectRatio="none"
            className="absolute top-0 left-0 h-full w-10 sm:w-16"
          >
            <path
              d="M0,0 C34,120 6,240 32,360 C50,450 16,530 0,600 L0,0 Z"
              fill="rgba(198, 155, 80, 0.18)"
            />
            <path
              d="M2,0 C36,120 8,240 34,360 C52,450 18,530 2,600"
              fill="none"
              stroke="#C69B50"
              strokeWidth="2.8"
              strokeOpacity="0.92"
            />
            <path
              d="M12,0 C46,120 18,240 44,360 C62,450 28,530 12,600"
              fill="none"
              stroke="#FFF0BF"
              strokeWidth="1"
              strokeDasharray="4 5"
              strokeOpacity="0.65"
            />
          </svg>
        </div>
      </motion.div>

      {/* Top Temple Valance */}
      <motion.div
        initial={{ y: '0%', opacity: 1 }}
        animate={isOpen ? { y: '-115%', opacity: 0 } : { y: '0%', opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 inset-x-0 z-40 pointer-events-none"
      >
        <div className="w-full h-14 sm:h-16 bg-gradient-to-b from-[#2A0710] via-[#4D121F] to-[#631929] border-b-[3px] border-[#C69B50] shadow-[0_10px_28px_rgba(32,6,12,0.45)] flex items-center justify-center px-4">
          <div className="flex items-center space-x-2 sm:space-x-3 text-[#FFF0BF] text-[10px] sm:text-sm font-cinzel tracking-[0.2em] sm:tracking-[0.26em] uppercase font-bold text-center">
            <span>✦</span>
            <span>Auspicious Griha Pravesh Invitation</span>
            <span>✦</span>
          </div>
        </div>
      </motion.div>

      {/* Center Welcome Seal on Closed Silk */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={
          isOpen
            ? { opacity: 0, scale: 0.92 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 text-center w-[88vw] max-w-md pointer-events-none"
      >
        <div className="relative bg-[#FFF8ED] px-6 py-6 sm:px-12 sm:py-8 rounded-[2rem] shadow-[0_24px_60px_rgba(32,6,12,0.55)] border-2 border-[#C69B50] overflow-hidden">
          <div className="absolute inset-2 rounded-[1.5rem] border border-[#C69B50]/55 pointer-events-none" />
          <MarigoldToran className="-mt-2 mb-1 opacity-85" />
          <p className="font-cinzel text-xs sm:text-sm uppercase tracking-[0.26em] text-[#5C1F2B] font-bold mb-1">
            Welcome to
          </p>
          <h1 className="font-script text-4xl sm:text-6xl font-bold tracking-wide py-1 leading-snug text-[#5C1F2B] heading-3d-seal">
            {invitationConfig.houseName}
          </h1>
          <p className="text-xs sm:text-sm text-[#3D251E] font-semibold mt-1 font-garamond italic">
            Unveiling our sacred celebration...
          </p>
        </div>
      </motion.div>

      {/* Skip Intro Button */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.35 }}
        className="absolute top-4 right-4 sm:top-5 sm:right-5 z-50 pointer-events-auto"
      >
        <Magnet magnetStrength={5} padding={30}>
          <button
            onClick={handleComplete}
            className="bg-[#FFF8ED]/95 hover:bg-white text-[#5C1F2B] px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide shadow-xl border border-[#C69B50]/80 transition-all hover:scale-105 flex items-center space-x-1.5 focus:outline-none focus:ring-2 focus:ring-[#C69B50]"
            aria-label="Skip Introduction"
          >
            <span>Skip Intro</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#8C3143]" />
          </button>
        </Magnet>
      </motion.div>

      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute bottom-5 left-5 z-50 text-xs text-[#FFF8ED] bg-[#3D0D18]/90 px-3.5 py-1.5 rounded-full border border-[#C69B50]/65 hidden sm:flex items-center space-x-1.5 shadow-lg"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#FFF0BF]" />
        <span>{invitationConfig.eventTitle}</span>
      </motion.div>
    </div>
  );
};

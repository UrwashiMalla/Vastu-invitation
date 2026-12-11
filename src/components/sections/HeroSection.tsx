import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { invitationConfig } from '../../config/invitationConfig';
import { FloralDivider } from '../illustrations/FloralDivider';
import { MandalaBackground } from '../illustrations/MandalaBackground';
import { GaneshIllustration } from '../illustrations/GaneshIllustration';
import { HangingTempleBell } from '../illustrations/TempleDecor';
import { TempleSilhouette } from '../illustrations/TempleSilhouette';
import {
  PalacePillars,
  PalaceArchCanopy,
  SilkTextureOverlay,
} from '../illustrations/PalaceTempleArchitecture';
import { WatercolorTransition } from '../transitions/WatercolorTransition';
import { ParallaxLayer } from '../transitions/ParallaxLayer';
import { Sparkles, Heart, ChevronDown } from 'lucide-react';
import {
  SplitText,
  BlurText,
  ShinyText,
  Magnet,
  StarBorder,
  Particles,
} from '../reactbits';

interface HeroSectionProps {
  onShowerBlessings?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShowerBlessings }) => {
  const prefersReduced = useReducedMotion();

  return (
    <WatercolorTransition
      id="card-hero"
      tone="ivory-sunlit"
      className="min-h-[100svh] flex flex-col items-center justify-center pt-20 pb-16 sm:pt-24 sm:pb-20 px-4 sm:px-8"
    >
      {/* Subtle Silk-Like Woven Background Texture */}
      <SilkTextureOverlay />

      {/* Soft Ivory, Blush Pink, Peach & Pastel Yellow Ambient Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-75"
        style={{
          background:
            'radial-gradient(circle at 18% 24%, rgba(248, 221, 227, 0.52) 0%, transparent 46%), radial-gradient(circle at 82% 28%, rgba(249, 220, 196, 0.5) 0%, transparent 46%), radial-gradient(circle at 50% 78%, rgba(255, 248, 237, 0.8) 0%, transparent 55%)',
        }}
      />

      {/* Parallax Carved Temple Pillars Along Sides */}
      <ParallaxLayer speed={-24} mobileFactor={0.35} className="pointer-events-none absolute inset-0 z-0">
        <PalacePillars />
      </ParallaxLayer>

      {/* Parallax Decorative Temple Scalloped Arch Canopy */}
      <ParallaxLayer
        speed={-14}
        mobileFactor={0.35}
        className="pointer-events-none absolute top-10 sm:top-12 inset-x-0 z-0"
      >
        <PalaceArchCanopy />
      </ParallaxLayer>

      {/* Parallax Distant Palace & Temple Horizon Silhouette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
        <ParallaxLayer speed={22} mobileFactor={0.4}>
          <TempleSilhouette opacity={0.16} />
        </ParallaxLayer>
      </div>

      {/* Delicate Slowly Floating Golden Particles */}
      <Particles count={16} variant="gold" />

      {/* Subtle Golden Temple Bells Framing the Upper Arch */}
      <div className="hidden sm:flex absolute top-14 left-24 right-24 lg:left-36 lg:right-36 justify-between pointer-events-none z-10 opacity-85">
        <ParallaxLayer speed={-18}>
          <HangingTempleBell size={34} chainHeight={28} />
        </ParallaxLayer>
        <ParallaxLayer speed={-18}>
          <HangingTempleBell size={34} chainHeight={28} />
        </ParallaxLayer>
      </div>

      {/* Main Centerpiece Story Stage */}
      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Large Low-Opacity Golden Sacred Geometry Mandala & Breathing Sunlight Rays Behind Ganesh Ji */}
        <div className="relative flex flex-col items-center mb-3">
          {/* Sacred Geometry Mandala Behind Ganesh Ji */}
          <ParallaxLayer
            speed={10}
            mobileFactor={0.35}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[560px] sm:h-[560px] md:w-[680px] md:h-[680px] -z-10"
          >
            <MandalaBackground opacity={0.18} />
          </ParallaxLayer>

          {/* Soft Breathing Golden Sunlight Rays Behind Ganesh Ji */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] rounded-full animate-pulse-glow -z-10"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 240, 191, 0.78) 0%, rgba(249, 220, 196, 0.36) 44%, rgba(248, 221, 227, 0.16) 66%, transparent 78%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] opacity-45 animate-pulse-glow -z-10"
            style={{
              background:
                'conic-gradient(from 0deg at 50% 50%, rgba(255,240,191,0.35) 0deg, transparent 22deg, rgba(255,240,191,0.28) 45deg, transparent 68deg, rgba(255,240,191,0.32) 95deg, transparent 120deg, rgba(255,240,191,0.3) 150deg, transparent 178deg, rgba(255,240,191,0.34) 210deg, transparent 240deg, rgba(255,240,191,0.28) 275deg, transparent 305deg, rgba(255,240,191,0.35) 335deg, transparent 360deg)',
              maskImage: 'radial-gradient(circle, black 18%, transparent 68%)',
              WebkitMaskImage: 'radial-gradient(circle, black 18%, transparent 68%)',
            }}
          />

          {/* Ganesh Ji Focal Illustration */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="animate-float-slow"
          >
            <GaneshIllustration size="md" showGlow={true} className="mb-2.5" />
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="inline-flex items-center space-x-2.5 bg-[#FFF8ED]/88 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[#C69B50]/55 shadow-xs"
          >
            <span className="text-[#C69B50] text-xs">✦</span>
            <span className="font-devanagari text-sm sm:text-lg tracking-wide font-semibold">
              <ShinyText text={invitationConfig.introDevanagari} speed={4} variant="maroon-gold" />
            </span>
            <span className="text-[#C69B50] text-xs">✦</span>
          </motion.div>
        </div>

        {/* Staggered Ceremony Super-title */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="font-cinzel text-[11px] sm:text-sm tracking-[0.26em] text-[#5C1F2B] uppercase font-bold mt-2"
        >
          {invitationConfig.eventTitle}
        </motion.p>

        {/* Prominent "Shalini Villa" Script Title */}
        <div className="my-1 house-title-glow">
          <SplitText
            text={invitationConfig.houseName}
            splitType="words"
            delay={95}
            duration={0.75}
            className="font-script text-[2.75rem] sm:text-7xl md:text-8xl tracking-wide font-bold select-none divine-maroon-text leading-[1.18] py-1 break-words"
          />
        </div>

        <FloralDivider variant="simple" className="my-1.5 opacity-90" />

        {/* Tagline & Sub-tagline */}
        <h2 className="font-garamond italic text-xl sm:text-3xl text-[#3D251E] font-bold px-2 break-words text-highlight-halo">
          <BlurText text={`“${invitationConfig.tagline}”`} delay={45} />
        </h2>
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="font-sans text-xs sm:text-sm text-[#6E493C] tracking-wide mt-1"
        >
          {invitationConfig.subTagline}
        </motion.p>

        {/* Host Attribution */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55 }}
          className="mt-5 mx-auto max-w-full inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 bg-[#FFF8ED]/88 backdrop-blur-sm px-5 py-2 rounded-2xl sm:rounded-full border border-[#C69B50]/50 shadow-xs"
        >
          <span className="font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#5C1F2B] font-bold shrink-0">
            Invited By
          </span>
          <span className="hidden sm:inline text-[#C69B50]">•</span>
          <span className="font-garamond text-base sm:text-xl font-bold text-[#3D251E] break-words">
            {invitationConfig.invitedByLine}
          </span>
        </motion.div>

        {/* Interactive Petal Blessing CTA */}
        {onShowerBlessings && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.65 }}
            className="mt-6 flex justify-center"
          >
            <Magnet magnetStrength={4} padding={30}>
              <StarBorder>
                <button
                  onClick={onShowerBlessings}
                  className="group inline-flex items-center space-x-2 bg-gradient-to-r from-[#5C1F2B] via-[#7B2A38] to-[#8F4D2A] hover:from-[#4A1722] hover:to-[#743D20] text-[#FFF8ED] px-6 py-3 rounded-full transition-all duration-300 active:scale-95 text-xs sm:text-sm font-semibold tracking-wide"
                >
                  <Sparkles className="w-4 h-4 text-[#FFF0BF] animate-spin-slow" />
                  <span>Shower Flower Petals</span>
                  <Heart className="w-3.5 h-3.5 fill-[#F8DDE3] text-[#F8DDE3]" />
                </button>
              </StarBorder>
            </Magnet>
          </motion.div>
        )}

        {/* Graceful Scroll Indicator */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-8 sm:mt-10 flex flex-col items-center space-y-1.5 pointer-events-none"
        >
          <span className="text-[10px] sm:text-xs font-cinzel tracking-[0.26em] text-[#5C1F2B] uppercase font-bold">
            Scroll to Enter
          </span>
          <div className="w-px h-6 bg-gradient-to-b from-[#C69B50] to-transparent" />
          <ChevronDown className="w-4 h-4 text-[#8F641E] animate-bounce" />
        </motion.div>
      </div>
    </WatercolorTransition>
  );
};

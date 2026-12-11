import React from 'react';
import { invitationConfig } from '../../config/invitationConfig';
import { FloralCorner } from '../illustrations/FloralCorners';
import { FloralDivider } from '../illustrations/FloralDivider';
import { KalashIllustration, DiyaIllustration } from '../illustrations/KalashDiya';
import { MarigoldToran } from '../illustrations/TempleDecor';
import { SilkCurtainReveal } from '../transitions/SilkCurtainReveal';
import { WatercolorTransition } from '../transitions/WatercolorTransition';
import { ParallaxLayer } from '../transitions/ParallaxLayer';
import { ShinyText, FadeContent } from '../reactbits';

export const InvitationSection: React.FC = () => {
  return (
    <SilkCurtainReveal
      id="card-invitation"
      palette="blush-ivory"
      label="Sacred Invitation"
      className="py-12 sm:py-20"
    >
      <WatercolorTransition
        tone="blush-peach"
        className="py-14 sm:py-24 px-4 sm:px-8"
      >
        {/* Edge Floral Ornaments moving with subtle parallax */}
        <ParallaxLayer
          speed={-24}
          className="pointer-events-none absolute top-4 left-0 sm:left-6 opacity-80"
        >
          <FloralCorner position="top-left" size={92} />
        </ParallaxLayer>
        <ParallaxLayer
          speed={-24}
          className="pointer-events-none absolute top-4 right-0 sm:right-6 opacity-80"
        >
          <FloralCorner position="top-right" size={92} />
        </ParallaxLayer>
        <ParallaxLayer
          speed={20}
          className="pointer-events-none absolute bottom-4 left-0 sm:left-6 opacity-70 hidden sm:block"
        >
          <FloralCorner position="bottom-left" size={86} />
        </ParallaxLayer>
        <ParallaxLayer
          speed={20}
          className="pointer-events-none absolute bottom-4 right-0 sm:right-6 opacity-70 hidden sm:block"
        >
          <FloralCorner position="bottom-right" size={86} />
        </ParallaxLayer>

        {/* Continuous Temple-Inspired Editorial Composition */}
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <MarigoldToran className="mb-4 opacity-95" />

          <FadeContent delay={0.04} y={16}>
            <span className="inline-block bg-[#FFF8ED]/85 backdrop-blur-xs px-5 py-1.5 rounded-full border border-[#C69B50]/50 font-cinzel text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#5C1F2B] font-bold">
              From The Family Of
            </span>
            <p className="font-garamond text-xl sm:text-3xl font-bold text-[#3D251E] mt-2.5 break-words text-highlight-halo">
              {invitationConfig.invitedByLine}
            </p>
          </FadeContent>

          {/* Kalash & Diyas */}
          <FadeContent delay={0.12} y={14}>
            <div className="flex items-center justify-center space-x-5 my-6">
              <div className="animate-flame">
                <DiyaIllustration size={38} className="transform -scale-x-100" />
              </div>
              <div className="animate-float-slow">
                <KalashIllustration size={58} />
              </div>
              <div className="animate-flame">
                <DiyaIllustration size={38} />
              </div>
            </div>
          </FadeContent>

          {/* Line-by-line Invitation Reveal */}
          <FadeContent delay={0.18} y={18}>
            <h2 className="font-script text-5xl sm:text-6xl md:text-7xl font-semibold mb-1.5 py-0.5 leading-snug break-words heading-3d-shadow">
              <ShinyText
                text={invitationConfig.eventHeading}
                speed={4.5}
                variant="maroon-gold"
              />
            </h2>
          </FadeContent>

          <FadeContent delay={0.26} y={14}>
            <h3 className="font-cinzel text-xs sm:text-base md:text-lg tracking-[0.22em] uppercase text-[#8F641E] font-bold mb-3 break-words">
              {invitationConfig.eventTitle}
            </h3>
          </FadeContent>

          <FloralDivider variant="lotus" className="my-4" />

          <FadeContent delay={0.34} y={18} blur={true}>
            <p className="my-5 text-[#3D251E] font-garamond italic text-xl sm:text-2xl md:text-3xl leading-relaxed max-w-2xl mx-auto font-semibold px-2 break-words text-highlight-halo">
              &ldquo;{invitationConfig.invitationMessage.paragraph1}&rdquo;
            </p>
          </FadeContent>

          <FadeContent delay={0.42} y={12}>
            <div className="inline-flex items-center space-x-2 bg-[#FFF8ED]/75 px-5 py-1.5 rounded-full border border-[#C69B50]/40 mt-2">
              <span className="text-[#C69B50] text-xs">✦</span>
              <span className="font-sans text-xs sm:text-sm text-[#5C1F2B] tracking-wide font-semibold">
                With warmth, love &amp; auspicious blessings
              </span>
              <span className="text-[#C69B50] text-xs">✦</span>
            </div>
          </FadeContent>
        </div>
      </WatercolorTransition>
    </SilkCurtainReveal>
  );
};

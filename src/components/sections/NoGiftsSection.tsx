import React, { useState } from 'react';
import { motion } from 'motion/react';
import { invitationConfig } from '../../config/invitationConfig';
import { FloralDivider } from '../illustrations/FloralDivider';
import { FloralCorner } from '../illustrations/FloralCorners';
import { SilkCurtainReveal } from '../transitions/SilkCurtainReveal';
import { WatercolorTransition } from '../transitions/WatercolorTransition';
import { ParallaxLayer } from '../transitions/ParallaxLayer';
import { FloatingPetals } from '../common/FloatingPetals';
import { Gift, Heart, Sparkles } from 'lucide-react';
import {
  ShinyText,
  Magnet,
  StarBorder,
  Particles,
  FadeContent,
} from '../reactbits';

interface NoGiftsSectionProps {
  onShowerBlessings?: () => void;
}

export const NoGiftsSection: React.FC<NoGiftsSectionProps> = ({ onShowerBlessings }) => {
  const { noGiftsSection } = invitationConfig;
  const [blessingSent, setBlessingSent] = useState(false);

  const handleSendWarmth = () => {
    setBlessingSent(true);
    onShowerBlessings?.();
  };

  return (
    <SilkCurtainReveal
      id="card-gifts"
      palette="ivory-rose"
      label="With Warm Gratitude"
      className="py-10 sm:py-16"
    >
      <WatercolorTransition
        tone="blush-ivory"
        className="py-16 sm:py-24 px-4 sm:px-8"
      >
        <FloatingPetals count={14} speed={0.8} className="opacity-70" />
        <Particles count={12} />

        <ParallaxLayer
          speed={-22}
          className="pointer-events-none absolute top-4 left-0 sm:left-6 opacity-80"
        >
          <FloralCorner position="top-left" size={86} />
        </ParallaxLayer>
        <ParallaxLayer
          speed={-22}
          className="pointer-events-none absolute top-4 right-0 sm:right-6 opacity-80"
        >
          <FloralCorner position="top-right" size={86} />
        </ParallaxLayer>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <FadeContent delay={0.05} y={14}>
            <div className="flex items-center justify-center mb-4 animate-float-slow">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#F8DDE3] via-[#FFF0BF] to-[#EAE0F5] text-[#5C1F2B] flex items-center justify-center shadow-lg border border-[#C69B50]/65">
                <Gift className="w-8 h-8 sm:w-9 sm:h-9" />
                <div className="absolute -top-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-tr from-[#5C1F2B] to-[#C69B50] text-[#FFF8ED] flex items-center justify-center shadow-sm">
                  <Heart className="w-3.5 h-3.5 fill-[#FFF8ED] stroke-none" />
                </div>
              </div>
            </div>
          </FadeContent>

          <FadeContent delay={0.12} y={16}>
            <h2 className="font-script text-4xl sm:text-6xl md:text-7xl font-semibold mb-2 px-3 py-0.5 leading-snug break-words heading-3d-shadow">
              <ShinyText
                text={noGiftsSection.title}
                speed={4.5}
                variant="maroon-gold"
                className="px-2"
              />
            </h2>
          </FadeContent>

          <FloralDivider variant="lotus" className="my-3" />

          {/* Golden Highlight Halo behind the Emotional Message */}
          <FadeContent delay={0.2} y={18} blur={true}>
            <div className="relative my-6 py-4 px-2 sm:px-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full opacity-75"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(255, 240, 191, 0.72) 0%, rgba(248, 221, 227, 0.35) 55%, transparent 78%)',
                }}
              />
              <p className="relative z-10 font-garamond italic text-xl sm:text-3xl md:text-4xl text-[#3D251E] leading-relaxed font-semibold max-w-2xl mx-auto break-words text-highlight-halo">
                &ldquo;{noGiftsSection.message}&rdquo;
              </p>
            </div>
          </FadeContent>

          <FadeContent delay={0.28} y={14}>
            <div className="mt-6 flex flex-col items-center">
              <Magnet magnetStrength={4} padding={30}>
                <StarBorder>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={handleSendWarmth}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#7B2A38] to-[#5C1F2B] hover:from-[#5C1F2B] hover:to-[#4A1722] text-[#FFF8ED] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        blessingSent
                          ? 'fill-[#F8DDE3] text-[#F8DDE3]'
                          : 'fill-[#FFF8ED]'
                      }`}
                    />
                    <span>
                      {blessingSent
                        ? 'Warm Blessings Sent!'
                        : 'Send Your Blessings'}
                    </span>
                    <Sparkles className="w-4 h-4 text-[#FFF0BF]" />
                  </motion.button>
                </StarBorder>
              </Magnet>
            </div>
          </FadeContent>
        </div>
      </WatercolorTransition>
    </SilkCurtainReveal>
  );
};

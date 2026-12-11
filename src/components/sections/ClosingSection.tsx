import React, { useState } from 'react';
import { motion } from 'motion/react';
import { invitationConfig } from '../../config/invitationConfig';
import { FloralDivider } from '../illustrations/FloralDivider';
import { FloralCorner } from '../illustrations/FloralCorners';
import { GaneshIllustration } from '../illustrations/GaneshIllustration';
import { DiyaIllustration } from '../illustrations/KalashDiya';
import { MarigoldToran } from '../illustrations/TempleDecor';
import { TempleSilhouette } from '../illustrations/TempleSilhouette';
import { WatercolorTransition } from '../transitions/WatercolorTransition';
import { ParallaxLayer } from '../transitions/ParallaxLayer';
import { FloatingPetals } from '../common/FloatingPetals';
import { Heart, Share2, Check, Flame } from 'lucide-react';
import {
  ShinyText,
  Magnet,
  StarBorder,
  Particles,
  FadeContent,
} from '../reactbits';

interface ClosingSectionProps {
  onShowerBlessings?: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onShowerBlessings,
}) => {
  const { closingSection, hosts, eventDetails } = invitationConfig;
  const [copiedLink, setCopiedLink] = useState(false);
  const [diyaLit, setDiyaLit] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: `${invitationConfig.houseName} – Griha Pravesh Invitation`,
      text: `${invitationConfig.houseName} Vastu Shanti Puja & Griha Pravesh Invitation on ${eventDetails.date}.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled or share failed
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleLightDiya = () => {
    setDiyaLit(true);
    onShowerBlessings?.();
  };

  return (
    <WatercolorTransition
      id="card-blessings"
      tone="sanctuary-gold"
      className="pt-16 pb-24 sm:pt-24 sm:pb-32 px-4 sm:px-8"
    >
      {/* Warm Sanctuary Light Aura (Brightens when Diya is Lit) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          diyaLit ? 'opacity-100' : 'opacity-65'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 240, 191, 0.72) 0%, rgba(249, 220, 196, 0.38) 48%, transparent 78%)',
        }}
      />

      {/* Distant Temple Horizon at Finale */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
        <ParallaxLayer speed={18}>
          <TempleSilhouette opacity={0.18} />
        </ParallaxLayer>
      </div>

      <FloatingPetals count={18} speed={0.85} className="opacity-75" />
      <Particles count={diyaLit ? 22 : 14} />

      <ParallaxLayer
        speed={-20}
        className="pointer-events-none absolute top-4 left-0 sm:left-6 opacity-80"
      >
        <FloralCorner position="top-left" size={88} />
      </ParallaxLayer>
      <ParallaxLayer
        speed={-20}
        className="pointer-events-none absolute top-4 right-0 sm:right-6 opacity-80"
      >
        <FloralCorner position="top-right" size={88} />
      </ParallaxLayer>

      <footer className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <MarigoldToran className="mb-3 opacity-90" />

        {/* Illuminated Diyas Flanking Ganesh Ji */}
        <FadeContent delay={0.06} y={14}>
          <div className="flex items-end justify-center gap-4 sm:gap-8 mb-3">
            <div className={`transition-transform duration-700 ${diyaLit ? 'scale-115' : 'scale-100'}`}>
              <div className="animate-flame">
                <DiyaIllustration size={diyaLit ? 46 : 38} className="transform -scale-x-100" />
              </div>
            </div>

            <div className="animate-float-slow">
              <GaneshIllustration size="sm" showGlow={true} />
            </div>

            <div className={`transition-transform duration-700 ${diyaLit ? 'scale-115' : 'scale-100'}`}>
              <div className="animate-flame">
                <DiyaIllustration size={diyaLit ? 46 : 38} />
              </div>
            </div>
          </div>
        </FadeContent>

        <FadeContent delay={0.14} y={16}>
          <h2 className="font-script text-4xl sm:text-6xl md:text-7xl font-semibold px-3 py-0.5 leading-snug break-words heading-3d-shadow">
            <ShinyText
              text={closingSection.heading}
              speed={4.5}
              variant="maroon-gold"
              className="px-2"
            />
          </h2>
        </FadeContent>

        <FloralDivider variant="lotus" className="my-2.5" />

        <FadeContent delay={0.2} y={16} blur={true}>
          <p className="font-garamond italic text-lg sm:text-2xl md:text-3xl text-[#3D251E] max-w-2xl mx-auto leading-relaxed font-semibold my-3 px-1 break-words text-highlight-halo">
            {closingSection.message}
          </p>
        </FadeContent>

        {/* Open Editorial Hosts Presentation */}
        <FadeContent delay={0.26} y={14} className="w-full max-w-2xl my-5">
          <p className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#8F641E] font-bold mb-3">
            Warmly Invited By
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 py-3 border-y border-[#C69B50]/45 bg-gradient-to-r from-transparent via-[#FFF8ED]/65 to-transparent">
            {hosts.map((host, idx) => (
              <React.Fragment key={idx}>
                <p className="font-garamond font-bold text-[#3D251E] text-xl sm:text-2xl break-words">
                  {host.name}
                </p>
                {idx < hosts.length - 1 && (
                  <span className="hidden sm:inline text-[#C69B50] text-sm">✦</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </FadeContent>

        {/* Action Controls */}
        <FadeContent delay={0.32} y={12}>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            <Magnet magnetStrength={4} padding={30}>
              <button
                onClick={handleShare}
                className="inline-flex items-center space-x-1.5 bg-[#FFF8ED]/90 hover:bg-[#FFF0BF]/65 text-[#3D251E] border border-[#C69B50]/55 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition-all"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span className="text-emerald-800">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-[#8C3143]" />
                    <span>Share Invitation</span>
                  </>
                )}
              </button>
            </Magnet>

            <Magnet magnetStrength={4} padding={30}>
              <StarBorder>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={handleLightDiya}
                  className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-[#5C1F2B] via-[#7B2A38] to-[#8F4D2A] hover:from-[#4A1722] hover:to-[#743D20] text-[#FFF8ED] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all"
                >
                  {diyaLit ? (
                    <Flame className="w-4 h-4 text-[#FFF0BF] animate-flame" />
                  ) : (
                    <Heart className="w-4 h-4 fill-[#F8DDE3] stroke-none" />
                  )}
                  <span>{diyaLit ? 'Diya Illuminated!' : 'Light a Diya'}</span>
                </motion.button>
              </StarBorder>
            </Magnet>
          </div>
        </FadeContent>
      </footer>
    </WatercolorTransition>
  );
};

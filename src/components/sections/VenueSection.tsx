import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { invitationConfig } from '../../config/invitationConfig';
import { FloralDivider } from '../illustrations/FloralDivider';
import { FloralCorner } from '../illustrations/FloralCorners';
import { TempleSilhouette } from '../illustrations/TempleSilhouette';
import { TempleArchOverlay } from '../illustrations/TempleDecor';
import { WatercolorTransition } from '../transitions/WatercolorTransition';
import { ParallaxLayer } from '../transitions/ParallaxLayer';
import { Home } from 'lucide-react';
import { ShinyText, FadeContent, SpotlightCard } from '../reactbits';
import shaliniNiwasPhoto from '../../assets/shalini-niwas.jpg';

export const VenueSection: React.FC = () => {
  const { venueSection } = invitationConfig;
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 0.9', 'center 0.48'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  // Silk/watercolor veil sweeps open & villa gently zooms into place
  const maskX = useTransform(smoothProgress, [0.08, 0.85], ['0%', '105%']);
  const villaScale = useTransform(smoothProgress, [0.05, 0.9], [1.14, 1]);
  const villaOpacity = useTransform(smoothProgress, [0.05, 0.55], [0.55, 1]);

  return (
    <WatercolorTransition
      id="card-where"
      tone="mint-ivory"
      className="py-14 sm:py-22 px-3 sm:px-8"
    >
      {/* Parallax Distant Temple Silhouette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
        <ParallaxLayer speed={22}>
          <TempleSilhouette opacity={0.14} />
        </ParallaxLayer>
      </div>

      {/* Multi-speed Background Floral Branches */}
      <ParallaxLayer
        speed={-24}
        className="pointer-events-none absolute top-4 left-0 sm:left-6 opacity-80 z-0"
      >
        <FloralCorner position="top-left" size={90} />
      </ParallaxLayer>
      <ParallaxLayer
        speed={-24}
        className="pointer-events-none absolute top-4 right-0 sm:right-6 opacity-80 z-0"
      >
        <FloralCorner position="top-right" size={90} />
      </ParallaxLayer>

      <div ref={stageRef} className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Rich Dark Maroon-Rosewood & Antique Gold Venue Card with Curved Corners */}
        <SpotlightCard
          className="relative rounded-[2rem] sm:rounded-[2.6rem] border border-[#C69B50]/65 shadow-[0_28px_68px_rgba(59,20,28,0.3)] overflow-hidden"
          spotlightColor="rgba(255, 240, 191, 0.2)"
          style={{
            background:
              'radial-gradient(circle at 82% 15%, rgba(221, 239, 226, 0.14) 0%, transparent 45%), radial-gradient(circle at 18% 85%, rgba(198, 155, 80, 0.16) 0%, transparent 48%), linear-gradient(155deg, #3D161E 0%, #5C1F2B 52%, #471420 100%)',
          }}
        >
          <TempleArchOverlay className="opacity-85" />

          <div className="relative z-10 w-full px-7 py-10 sm:px-14 sm:py-14">
            <FadeContent delay={0.05} y={16}>
              <div className="inline-flex items-center space-x-2 text-xs font-cinzel tracking-[0.22em] text-[#FFF0BF] uppercase mb-2 bg-[#2B0A12]/55 px-4 py-1.5 rounded-full border border-[#C69B50]/55 font-bold">
                <Home className="w-3.5 h-3.5 text-[#FFF0BF]" />
                <span>The Niwas</span>
              </div>

              <h2 className="font-script text-4xl sm:text-5xl md:text-6xl font-semibold px-3 py-1 leading-snug heading-3d-gold-shadow">
                <ShinyText text="The Venue" speed={4.5} variant="gold" className="px-2" />
              </h2>
              <FloralDivider variant="lotus" className="my-2" />
            </FadeContent>

            {/* Cinematic Parallax Shalini Niwas Photo Reveal */}
            <div className="relative w-full max-w-md sm:max-w-lg mx-auto my-5">
              <ParallaxLayer speed={-12} mobileFactor={0.35}>
                <div className="relative p-1.5 sm:p-2 rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-[#FFF0BF] via-[#C69B50]/75 to-[#F9DCC4] shadow-[0_20px_48px_rgba(20,5,10,0.42)]">
                  <div className="relative rounded-[1.25rem] sm:rounded-[1.65rem] overflow-hidden bg-[#FFF8ED]">
                    <motion.img
                      src={shaliniNiwasPhoto}
                      alt={invitationConfig.houseName}
                      style={
                        prefersReduced
                          ? undefined
                          : { scale: villaScale, opacity: villaOpacity }
                      }
                      className="w-full aspect-[4/5] object-cover object-center block will-change-transform"
                    />

                    {/* Soft Silk / Watercolor Veil Sweeping Aside on Scroll */}
                    {!prefersReduced && (
                      <motion.div
                        style={{ x: maskX }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 will-change-transform"
                      >
                        <div
                          className="w-full h-full border-l-2 border-[#C69B50]/85"
                          style={{
                            background:
                              'linear-gradient(120deg, rgba(71,20,32,0.96) 0%, rgba(92,31,43,0.94) 55%, rgba(61,22,30,0.96) 100%)',
                          }}
                        />
                      </motion.div>
                    )}

                    <div className="absolute bottom-3 right-3 z-20 bg-[#3B161E]/90 backdrop-blur-xs text-[#FFF0BF] px-3.5 py-1 rounded-full text-[11px] font-cinzel font-bold border border-[#C69B50]/65 shadow-sm">
                      {invitationConfig.houseName}
                    </div>
                  </div>
                </div>
              </ParallaxLayer>
            </div>

            {/* Static Golden Highlight Strip */}
            <FadeContent delay={0.12} y={14} className="max-w-2xl mx-auto mb-5">
              <div
                className="w-full rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 text-center border border-[#FFF0BF]/55 shadow-[0_14px_34px_rgba(20,5,10,0.28)]"
                style={{
                  background:
                    'linear-gradient(90deg, #C69B50 0%, #FFF0BF 50%, #C69B50 100%)',
                }}
              >
                <p className="font-cinzel text-sm sm:text-xl font-bold tracking-[0.06em] uppercase text-[#3D1620] break-words">
                  {invitationConfig.houseName} • Amravati
                </p>
                <p className="font-garamond italic text-xs sm:text-base font-semibold text-[#5C1F2B] mt-0.5">
                  Welcome to Our New Home
                </p>
              </div>
            </FadeContent>

            {/* Address Typography Reveal */}
            <FadeContent delay={0.18} y={16} blur={true} className="max-w-2xl mx-auto pt-2 px-2">
              <p className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#F9DCC4] font-bold mb-2">
                Residence Address
              </p>
              <p className="font-garamond text-lg sm:text-2xl md:text-3xl font-bold text-[#FFF8ED] leading-snug break-words">
                {venueSection.address}
              </p>
              <div className="w-28 h-px mx-auto mt-4 bg-gradient-to-r from-transparent via-[#C69B50] to-transparent" />
            </FadeContent>
          </div>
        </SpotlightCard>
      </div>
    </WatercolorTransition>
  );
};

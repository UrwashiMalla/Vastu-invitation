import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { invitationConfig } from '../../config/invitationConfig';
import { FloralDivider } from '../illustrations/FloralDivider';
import { FloralCorner } from '../illustrations/FloralCorners';
import { WatercolorTransition } from '../transitions/WatercolorTransition';
import { ParallaxLayer } from '../transitions/ParallaxLayer';
import { MapPin, Navigation, Copy, Check, ExternalLink } from 'lucide-react';
import { ShinyText, Magnet, StarBorder, FadeContent } from '../reactbits';

export const LocationSection: React.FC = () => {
  const { venueSection } = invitationConfig;
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const blobScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.08, 0.94]);

  const handleCopy = () => {
    navigator.clipboard.writeText(venueSection.googleMapsUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <WatercolorTransition
      id="card-location"
      tone="sky-mint"
      className="py-16 sm:py-24 px-4 sm:px-8"
    >
      <div ref={sectionRef} className="relative max-w-4xl mx-auto text-center">
        {/* Expanding Organic Watercolor Shapes behind the Map */}
        <motion.div
          style={prefersReduced ? undefined : { scale: blobScale }}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 z-0 flex items-center justify-center will-change-transform"
        >
          <div
            className="w-[95%] h-[85%] rounded-[48%_52%_58%_42%/44%_56%_44%_56%] opacity-65"
            style={{
              background:
                'radial-gradient(circle at 30% 35%, rgba(220,236,247,0.8) 0%, rgba(221,239,226,0.55) 55%, transparent 80%)',
            }}
          />
        </motion.div>

        <ParallaxLayer
          speed={-18}
          className="pointer-events-none absolute -top-4 -left-2 sm:left-0 opacity-75"
        >
          <FloralCorner position="top-left" size={82} />
        </ParallaxLayer>
        <ParallaxLayer
          speed={-18}
          className="pointer-events-none absolute -top-4 -right-2 sm:right-0 opacity-75"
        >
          <FloralCorner position="top-right" size={82} />
        </ParallaxLayer>

        <div className="relative z-10">
          <FadeContent delay={0.05} y={14}>
            <div className="inline-flex items-center space-x-2 text-xs font-cinzel tracking-[0.22em] text-[#5C1F2B] uppercase mb-2 bg-[#FFF8ED]/85 px-4 py-1.5 rounded-full border border-[#C69B50]/50 font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#8F641E]" />
              <span>Location</span>
            </div>

            <h2 className="font-script text-4xl sm:text-6xl md:text-7xl font-semibold px-3 py-0.5 leading-snug heading-3d-shadow">
              <ShinyText text="Location & Map" speed={4.5} variant="maroon-gold" className="px-2" />
            </h2>
            <FloralDivider variant="lotus" className="my-2" />
          </FadeContent>

          {/* Static Maroon-Terracotta Quick Link */}
          <FadeContent delay={0.12} y={16} className="max-w-2xl mx-auto my-5">
            <div
              className="w-full rounded-2xl overflow-hidden border border-[#C69B50]/55 shadow-[0_14px_34px_rgba(92,31,43,0.2)]"
              style={{
                background:
                  'linear-gradient(90deg, #5C1F2B 0%, #8C3B2B 50%, #5C1F2B 100%)',
              }}
            >
              <a
                href={venueSection.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-3.5 sm:px-6 sm:py-4 text-center text-[#FFF8ED] hover:bg-white/10 transition-colors"
              >
                <p className="font-cinzel text-base sm:text-2xl font-bold tracking-[0.06em] uppercase break-words">
                  Open Google Maps
                </p>
                <p className="font-garamond italic text-xs sm:text-base text-[#FFF0BF]/90 mt-0.5">
                  Tap to view exact location pin
                </p>
              </a>
            </div>
          </FadeContent>

          {/* Embedded Google Map Preview in Antique Gold & Sky-Mint Frame */}
          <FadeContent delay={0.18} y={20} className="max-w-3xl mx-auto my-6">
            <div className="p-1.5 rounded-[1.5rem] sm:rounded-[1.9rem] bg-gradient-to-r from-[#DCECF7] via-[#C69B50]/55 to-[#DDEFE2] shadow-[0_22px_48px_rgba(92,31,43,0.14)]">
              <div className="w-full h-56 sm:h-72 rounded-[1.2rem] sm:rounded-[1.6rem] overflow-hidden bg-[#FFF8ED]">
                <iframe
                  title={`${invitationConfig.houseName} Amravati Location Map`}
                  src={venueSection.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </FadeContent>

          {/* Action Buttons */}
          <FadeContent delay={0.24} y={14}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-4">
              <Magnet magnetStrength={4} padding={30}>
                <StarBorder>
                  <a
                    href={venueSection.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-[#5C1F2B] via-[#7B2A38] to-[#8F4D2A] hover:from-[#4A1722] hover:to-[#743D20] text-[#FFF8ED] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all active:scale-95"
                  >
                    <Navigation className="w-4 h-4 text-[#FFF0BF]" />
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                  </a>
                </StarBorder>
              </Magnet>

              <Magnet magnetStrength={4} padding={30}>
                <button
                  onClick={handleCopy}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#FFF8ED]/90 hover:bg-[#FFF0BF]/65 text-[#3D251E] border border-[#C69B50]/55 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide shadow-sm transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" />
                      <span className="text-emerald-800">Map Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#8F641E]" />
                      <span>Copy Map Link</span>
                    </>
                  )}
                </button>
              </Magnet>
            </div>
          </FadeContent>
        </div>
      </div>
    </WatercolorTransition>
  );
};

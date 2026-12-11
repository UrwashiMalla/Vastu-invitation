import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { invitationConfig } from '../../config/invitationConfig';
import { FloralDivider } from '../illustrations/FloralDivider';
import { FloralCorner } from '../illustrations/FloralCorners';
import { TempleArchOverlay } from '../illustrations/TempleDecor';
import { WatercolorTransition } from '../transitions/WatercolorTransition';
import { ParallaxLayer } from '../transitions/ParallaxLayer';
import { Calendar } from 'lucide-react';
import { ShinyText, Counter, FadeContent, SpotlightCard } from '../reactbits';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const EventDetailsSection: React.FC = () => {
  const { eventDetails } = invitationConfig;
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(eventDetails.targetDateIso)
  );
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.9', 'center 0.5'],
  });
  const dividerScale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  const countdownOpacity = useTransform(scrollYProgress, [0.15, 0.8], [0.45, 1]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(eventDetails.targetDateIso));
    }, 1000);
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [eventDetails.targetDateIso]);

  const counterBlocks = [
    {
      label: 'Days',
      value: timeLeft.days,
      places: timeLeft.days >= 100 ? [100, 10, 1] : [10, 1],
    },
    { label: 'Hours', value: timeLeft.hours, places: [10, 1] },
    { label: 'Mins', value: timeLeft.minutes, places: [10, 1] },
    { label: 'Secs', value: timeLeft.seconds, places: [10, 1] },
  ];

  const digitFontSize = isMobile ? 28 : 48;

  return (
    <WatercolorTransition
      id="card-when"
      tone="peach-yellow"
      className="py-14 sm:py-22 px-3 sm:px-8"
    >
      <div ref={sectionRef} className="relative max-w-4xl mx-auto text-center">
        {/* Subtle Outer Floral Ornaments */}
        <ParallaxLayer
          speed={-20}
          className="pointer-events-none absolute -top-6 -left-4 sm:-left-6 opacity-75 z-0"
        >
          <FloralCorner position="top-left" size={86} />
        </ParallaxLayer>
        <ParallaxLayer
          speed={-20}
          className="pointer-events-none absolute -top-6 -right-4 sm:-right-6 opacity-75 z-0"
        >
          <FloralCorner position="top-right" size={86} />
        </ParallaxLayer>

        {/* Rich Dark Maroon-Rosewood & Antique Gold Date Card with Curved Corners */}
        <SpotlightCard
          className="relative z-10 rounded-[2rem] sm:rounded-[2.6rem] border border-[#C69B50]/65 shadow-[0_28px_68px_rgba(59,20,28,0.3)] overflow-hidden"
          spotlightColor="rgba(255, 240, 191, 0.2)"
          style={{
            background:
              'radial-gradient(circle at 20% 15%, rgba(198, 155, 80, 0.16) 0%, transparent 45%), radial-gradient(circle at 82% 85%, rgba(248, 221, 227, 0.12) 0%, transparent 48%), linear-gradient(150deg, #471420 0%, #5C1F2B 48%, #3B161E 100%)',
          }}
        >
          <TempleArchOverlay className="opacity-85" />

          <div className="relative z-10 w-full px-7 py-10 sm:px-14 sm:py-14">
            <FadeContent delay={0.05} y={14}>
              <div className="inline-flex items-center space-x-2 text-xs font-cinzel tracking-[0.22em] text-[#FFF0BF] uppercase mb-2 bg-[#2B0A12]/55 px-4 py-1.5 rounded-full border border-[#C69B50]/55 font-bold">
                <Calendar className="w-3.5 h-3.5 text-[#FFF0BF]" />
                <span>The Ceremony</span>
              </div>

              <h2 className="font-script text-4xl sm:text-5xl md:text-6xl font-semibold px-3 py-1 leading-snug heading-3d-gold-shadow">
                <ShinyText text="Note the Date" speed={4.5} variant="gold" className="px-2" />
              </h2>
            </FadeContent>

            <motion.div style={prefersReduced ? undefined : { scale: dividerScale }}>
              <FloralDivider variant="lotus" className="my-2.5" />
            </motion.div>

            {/* Static Golden Date & Muhurat Banner */}
            <FadeContent delay={0.14} y={18} className="max-w-2xl mx-auto my-5">
              <div
                className="w-full rounded-2xl overflow-hidden border border-[#FFF0BF]/55 shadow-[0_14px_34px_rgba(20,5,10,0.32)] divide-y divide-[#3D1620]/20"
                style={{
                  background:
                    'linear-gradient(90deg, #C69B50 0%, #FFF0BF 50%, #C69B50 100%)',
                }}
              >
                <div className="px-4 py-3.5 sm:px-6 sm:py-4 text-center">
                  <p className="font-cinzel text-base sm:text-2xl font-bold tracking-[0.06em] uppercase text-[#3D1620] break-words">
                    {eventDetails.date}
                  </p>
                  <p className="font-garamond italic text-xs sm:text-base font-semibold text-[#5C1F2B] mt-0.5">
                    Auspicious Date
                  </p>
                </div>

                <div className="px-4 py-3.5 sm:px-6 sm:py-4 text-center">
                  <p className="font-cinzel text-base sm:text-2xl font-bold tracking-[0.06em] uppercase text-[#3D1620] break-words">
                    {eventDetails.time}
                  </p>
                  <p className="font-garamond italic text-xs sm:text-base font-semibold text-[#5C1F2B] mt-0.5">
                    Shubh Muhurat
                  </p>
                </div>
              </div>
            </FadeContent>

            {/* Refined Typographic Countdown */}
            <motion.div
              style={prefersReduced ? undefined : { opacity: countdownOpacity }}
              className="mt-7 sm:mt-8"
            >
              <p className="font-cinzel text-[11px] sm:text-sm uppercase tracking-[0.2em] text-[#F9DCC4] font-bold mb-4">
                Countdown to {eventDetails.shortDate}
              </p>

              <div className="relative max-w-2xl mx-auto py-4 px-1 sm:px-6 border-y border-[#C69B50]/45 bg-[#2B0A12]/40 rounded-2xl overflow-hidden">
                <div className="grid grid-cols-4 divide-x divide-[#C69B50]/35 items-center">
                  {counterBlocks.map((block) => (
                    <div
                      key={block.label}
                      className="flex flex-col items-center justify-center px-0.5 sm:px-3 min-w-0"
                    >
                      <Counter
                        value={block.value}
                        places={block.places}
                        fontSize={digitFontSize}
                        fontWeight={600}
                        padding={10}
                        gap={1}
                        horizontalPadding={2}
                        textColor="#FFF8ED"
                        gradientHeight={0}
                        counterStyle={{ fontFamily: 'var(--font-garamond)' }}
                      />
                      <span className="font-cinzel text-[9px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.16em] text-[#FFF0BF] font-bold mt-1">
                        {block.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </SpotlightCard>
      </div>
    </WatercolorTransition>
  );
};

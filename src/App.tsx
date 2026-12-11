import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { useScroll, useSpring } from 'motion/react';
import { OpeningCurtainIntro } from './components/intro/OpeningCurtainIntro';
import { HeaderNav } from './components/common/HeaderNav';
import { HeroSection } from './components/sections/HeroSection';
import { InvitationSection } from './components/sections/InvitationSection';
import { EventDetailsSection } from './components/sections/EventDetailsSection';
import { VenueSection } from './components/sections/VenueSection';
import { LocationSection } from './components/sections/LocationSection';
import { NoGiftsSection } from './components/sections/NoGiftsSection';
import { ClosingSection } from './components/sections/ClosingSection';
import { DreamyWatercolorCanvas } from './components/background/DreamyWatercolorCanvas';
import { Aurora, ClickSpark } from './components/reactbits';
import { CinematicChapterRail } from './components/cinematic/CinematicChapterRail';
import { triggerPetalShower } from './utils/confettiPetals';

export const App: React.FC = () => {
  const [introFinished, setIntroFinished] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    restDelta: 0.0008,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleJumpToChapter = useCallback((chapterId: string) => {
    const el = document.getElementById(chapterId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.15, offset: -36 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  const handleShowerBlessings = () => {
    triggerPetalShower();
  };

  return (
    <ClickSpark>
      <div className="bg-[#FFF8ED] text-[#3D251E] relative selection:bg-[#F8DDE3] selection:text-[#5C1F2B] font-sans overflow-x-clip">
        {/* Persistent Painterly Blossom, Butterfly & Sunlit Pastel Sky Canvas */}
        <DreamyWatercolorCanvas scrollProgress={smoothProgress} />

        {/* Lightweight Ethereal Pastel Aurora Layer */}
        <Aurora scrollProgress={smoothProgress} />

        {/* Dark-Red Silk Opening Curtain directly revealing Hero */}
        {!introFinished && (
          <OpeningCurtainIntro onComplete={handleIntroComplete} />
        )}

        {/* Cinema Progress Ribbon & Chapter Navigation Rail */}
        <CinematicChapterRail
          scrollProgress={smoothProgress}
          onJumpToChapter={handleJumpToChapter}
        />

        {/* Floating Header Navigation */}
        <HeaderNav onShowerBlessings={handleShowerBlessings} />

        {/* Continuous Vertical Cinematic Storytelling Journey */}
        <main className="relative z-10 flex flex-col">
          {/* Scene 1: The Divine Opening — Hero */}
          <HeroSection onShowerBlessings={handleShowerBlessings} />

          {/* Scene 2: The Invitation — Silk Curtain Reveal */}
          <InvitationSection />

          {/* Scene 3: The Ceremony — Event Details & Countdown */}
          <EventDetailsSection />

          {/* Scene 4: The Villa — Parallax Image & Silk Veil Reveal */}
          <VenueSection />

          {/* Scene 5: Location — Organic Watercolor & Map */}
          <LocationSection />

          {/* Scene 6: Your Presence Is Our Gift — Silk & Petals Reveal */}
          <NoGiftsSection onShowerBlessings={handleShowerBlessings} />

          {/* Scene 7: Blessings — Cinematic Sanctuary Finale */}
          <ClosingSection onShowerBlessings={handleShowerBlessings} />
        </main>
      </div>
    </ClickSpark>
  );
};

export default App;

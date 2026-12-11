import React, { useState } from 'react';
import { motion, MotionValue, useTransform, useMotionValueEvent } from 'motion/react';

interface ChapterItem {
  id: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'card-hero', label: 'Shalini Niwas' },
  { id: 'card-invitation', label: 'Invitation' },
  { id: 'card-when', label: 'When' },
  { id: 'card-where', label: 'Where' },
  { id: 'card-location', label: 'Location' },
  { id: 'card-gifts', label: 'Presence' },
  { id: 'card-blessings', label: 'Blessings' },
];

interface CinematicChapterRailProps {
  scrollProgress: MotionValue<number>;
  onJumpToChapter: (chapterId: string) => void;
}

export const CinematicChapterRail: React.FC<CinematicChapterRailProps> = ({
  scrollProgress,
  onJumpToChapter,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const scaleX = useTransform(scrollProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollProgress, 'change', () => {
    const threshold = window.innerHeight * 0.42;
    let nextIdx = 0;

    for (let i = 0; i < CHAPTERS.length; i++) {
      const el = document.getElementById(CHAPTERS[i].id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= threshold) {
        nextIdx = i;
      }
    }

    if (nextIdx !== activeIdx) {
      setActiveIdx(nextIdx);
    }
  });

  return (
    <>
      {/* Top Cinema Progress Ribbon */}
      <div className="fixed top-0 left-0 right-0 h-[3.5px] z-50 bg-[#FFF8ED]/60 backdrop-blur-xs pointer-events-none">
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="h-full w-full bg-gradient-to-r from-[#C69B50] via-[#8C3143] to-[#C69B50] shadow-[0_0_12px_rgba(198,155,80,0.65)]"
        />
      </div>

      {/* Right-side Story Chapter Navigation Dots (Desktop & Tablet) */}
      <nav
        aria-label="Story Chapters"
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-end space-y-3"
      >
        {CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={chapter.id}
              onClick={() => onJumpToChapter(chapter.id)}
              className="group flex items-center space-x-2.5 focus:outline-none"
              aria-label={`Jump to ${chapter.label}`}
            >
              <span
                className={`text-[11px] font-cinzel tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-md transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 translate-x-0 bg-[#FFF8ED]/95 text-[#5C1F2B] shadow-md border border-[#C69B50]/60 font-bold'
                    : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#FFF8ED]/90 text-[#3D251E] border border-[#C69B50]/35'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-3.5 h-3.5 bg-gradient-to-tr from-[#5C1F2B] to-[#C69B50] ring-4 ring-[#FFF8ED]/90 shadow-md'
                    : 'w-2.5 h-2.5 bg-[#C69B50]/50 group-hover:bg-[#8C3143] group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
};

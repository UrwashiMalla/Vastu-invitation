import React, { useState } from 'react';
import { motion, MotionValue, useTransform, useMotionValueEvent } from 'motion/react';
import { WatercolorSplash } from './WatercolorSplash';

interface CinematicSceneProps {
  scrollProgress: MotionValue<number>;
  range: [number, number, number, number]; // [enterStart, focusStart, focusEnd, exitEnd]
  children: React.ReactNode;
  isFirst?: boolean;
  isLast?: boolean;
  splashPalette?: 'lotus' | 'royal' | 'sunrise' | 'emerald' | 'blush';
}

export const CinematicScene: React.FC<CinematicSceneProps> = ({
  scrollProgress,
  range,
  children,
  isFirst = false,
  isLast = false,
  splashPalette = 'lotus',
}) => {
  const [enterStart, focusStart, focusEnd, exitEnd] = range;
  const [isInteractive, setIsInteractive] = useState(isFirst);

  useMotionValueEvent(scrollProgress, 'change', (latest) => {
    const active =
      (isFirst ? latest <= exitEnd - 0.08 : latest >= enterStart + 0.05) &&
      (isLast ? true : latest <= exitEnd - 0.08);
    if (active !== isInteractive) {
      setIsInteractive(active);
    }
  });

  // Crisp 1:1 scale during focus so text never blurs at rest
  const scale = useTransform(
    scrollProgress,
    isFirst
      ? [0, focusEnd, exitEnd]
      : isLast
      ? [enterStart, focusStart, 1]
      : [enterStart, focusStart, focusEnd, exitEnd],
    isFirst
      ? [1, 1, 1.18]
      : isLast
      ? [0.78, 1, 1]
      : [0.78, 1, 1, 1.18]
  );

  const opacity = useTransform(
    scrollProgress,
    isFirst
      ? [0, focusEnd, exitEnd]
      : isLast
      ? [enterStart, focusStart, 1]
      : [enterStart, focusStart, focusEnd, exitEnd],
    isFirst
      ? [1, 1, 0]
      : isLast
      ? [0, 1, 1]
      : [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollProgress,
    isFirst
      ? [0, focusEnd, exitEnd]
      : isLast
      ? [enterStart, focusStart, 1]
      : [enterStart, focusStart, focusEnd, exitEnd],
    isFirst
      ? [0, 0, -30]
      : isLast
      ? [36, 0, 0]
      : [36, 0, 0, -30]
  );

  return (
    <motion.div
      style={{
        scale,
        opacity,
        y,
        pointerEvents: isInteractive ? 'auto' : 'none',
        zIndex: isInteractive ? 20 : 10,
      }}
      aria-hidden={!isInteractive}
      className="absolute inset-0 flex items-center justify-center px-3 sm:px-6 pt-16 pb-6"
    >
      <div className="w-full max-w-5xl mx-auto flex items-center justify-center">
        <WatercolorSplash active={isInteractive} palette={splashPalette}>
          {children}
        </WatercolorSplash>
      </div>
    </motion.div>
  );
};

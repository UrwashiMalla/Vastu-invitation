import React from 'react';
import { motion } from 'motion/react';
import { WatercolorSplash, type SplashPalette } from './WatercolorSplash';

interface StackedCardProps {
  id: string;
  index: number;
  children: React.ReactNode;
  palette?: SplashPalette;
}

export const StackedCard: React.FC<StackedCardProps> = ({
  id,
  index,
  children,
  palette = 'lotus',
}) => {
  const topOffset = 56 + index * 6;
  const zIndex = 11 + index;

  return (
    <>
      {/* Non-sticky scroll anchor so chapter dots always scroll to the true card slot */}
      <div id={id} className="h-0 w-full scroll-mt-16" aria-hidden="true" />
      <div
        style={{ top: `${topOffset}px`, zIndex }}
        className="sticky w-full px-3 sm:px-6 flex justify-center"
      >
        <motion.div
          initial={index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-4xl mx-auto"
        >
          <WatercolorSplash triggerOnScroll={true} palette={palette}>
            {children}
          </WatercolorSplash>
        </motion.div>
      </div>
    </>
  );
};

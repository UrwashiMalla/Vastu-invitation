import React from 'react';
import { motion } from 'motion/react';
import { WatercolorSplash } from './WatercolorSplash';

interface ScrollCardSectionProps {
  id: string;
  children: React.ReactNode;
  palette?: 'lotus' | 'royal' | 'sunrise' | 'emerald' | 'blush';
}

export const ScrollCardSection: React.FC<ScrollCardSectionProps> = ({
  id,
  children,
  palette = 'lotus',
}) => {
  return (
    <section
      id={id}
      className="relative w-full min-h-[82vh] flex items-center justify-center px-3 sm:px-6 py-10 sm:py-16 scroll-mt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 56, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-5xl mx-auto flex items-center justify-center"
      >
        <WatercolorSplash triggerOnScroll={true} palette={palette}>
          {children}
        </WatercolorSplash>
      </motion.div>
    </section>
  );
};

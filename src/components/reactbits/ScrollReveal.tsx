import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  baseOpacity?: number;
  enableBlur?: boolean;
  baseRotation?: number;
  blurStrength?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  baseOpacity = 0.15,
  enableBlur = true,
  baseRotation = 2,
  blurStrength = 6,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.92', 'start 0.42'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [baseOpacity, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [baseRotation, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const filter = useTransform(
    scrollYProgress,
    [0, 1],
    [enableBlur ? `blur(${blurStrength}px)` : 'blur(0px)', 'blur(0px)']
  );

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity, rotate, y, filter }}
      className={`will-change-[transform,opacity,filter] ${className}`}
    >
      {children}
    </motion.div>
  );
};

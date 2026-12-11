import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AnimatedContentProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
}

export const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  distance = 22,
  direction = 'vertical',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'vertical' ? { y: distance, x: 0 } : { x: distance, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

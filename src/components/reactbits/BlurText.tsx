import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
  stepDuration?: number;
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 55,
  className = '',
  animateBy = 'words',
  direction = 'top',
  stepDuration = 0.4,
}) => {
  const prefersReduced = useReducedMotion();
  const segments = useMemo(() => {
    return animateBy === 'words' ? text.split(' ') : text.split('');
  }, [text, animateBy]);

  if (prefersReduced) {
    return <span className={`inline-flex flex-wrap justify-center ${className}`}>{text}</span>;
  }

  const yOffset = direction === 'top' ? -10 : 10;

  return (
    <span className={`inline-flex flex-wrap justify-center ${className}`}>
      {segments.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={{ opacity: 0, y: yOffset }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: stepDuration,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && index < segments.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
};

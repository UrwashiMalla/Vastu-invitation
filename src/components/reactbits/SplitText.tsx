import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  splitType?: 'chars' | 'words';
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  style?: React.CSSProperties;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 85,
  duration = 0.7,
  splitType = 'words',
  tag = 'h1',
  style,
}) => {
  const prefersReduced = useReducedMotion();
  const items = useMemo(() => {
    return splitType === 'words' ? text.split(' ') : text.split('');
  }, [text, splitType]);

  const Tag = tag;

  if (prefersReduced) {
    return (
      <Tag className={`px-3 py-2 ${className}`} style={style}>
        {text}
      </Tag>
    );
  }

  const content = items.map((item, idx) => (
    <motion.span
      key={`${item}-${idx}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration,
        delay: (idx * delay) / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="inline-block px-1.5 py-1"
    >
      {item === ' ' ? '\u00A0' : item}
      {splitType === 'words' && idx < items.length - 1 ? '\u00A0' : ''}
    </motion.span>
  ));

  return (
    <Tag className={`px-3 py-2 ${className}`} style={style}>
      {content}
    </Tag>
  );
};

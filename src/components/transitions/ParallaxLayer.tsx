import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number; // Negative moves upward faster, positive moves slower/downward
  mobileFactor?: number;
  className?: string;
}

/**
 * GPU-friendly multi-layer scroll parallax wrapper with responsive scaling & reduced-motion fallback
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  speed = -32,
  mobileFactor = 0.4,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const effectiveSpeed = isMobile ? speed * mobileFactor : speed;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-effectiveSpeed, effectiveSpeed]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

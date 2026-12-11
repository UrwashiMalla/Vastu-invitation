import React from 'react';
import { MotionValue } from 'motion/react';

interface AuroraProps {
  className?: string;
  scrollProgress?: MotionValue<number>;
}

export const Aurora: React.FC<AuroraProps> = ({ className = '' }) => {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-60 ${className}`}
      aria-hidden="true"
    >
      {/* Warm Sunlit Yellow & Peach Glow */}
      <div
        className="hidden sm:block absolute -top-10 left-1/5 w-[58vw] h-[48vh] rounded-full animate-aurora-drift-1"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 240, 191, 0.55) 0%, rgba(249, 220, 196, 0.28) 46%, transparent 72%)',
        }}
      />
      {/* Blush Pink & Soft Lavender Glow */}
      <div
        className="hidden sm:block absolute top-1/3 right-1/6 w-[52vw] h-[48vh] rounded-full animate-aurora-drift-2"
        style={{
          background:
            'radial-gradient(circle, rgba(248, 221, 227, 0.52) 0%, rgba(234, 224, 245, 0.26) 50%, transparent 74%)',
        }}
      />
      {/* Sky Blue & Mint Green Soft Veil */}
      <div
        className="hidden sm:block absolute bottom-0 left-1/3 w-[56vw] h-[44vh] rounded-full animate-aurora-drift-3"
        style={{
          background:
            'radial-gradient(circle, rgba(220, 236, 247, 0.45) 0%, rgba(221, 239, 226, 0.28) 48%, transparent 74%)',
        }}
      />
    </div>
  );
};

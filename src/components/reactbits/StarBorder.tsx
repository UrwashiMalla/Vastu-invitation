import React from 'react';

interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  color?: string;
  speed?: string;
}

/**
 * ReactBits-inspired animated antique-gold star border wrapper
 */
export const StarBorder: React.FC<StarBorderProps> = ({
  children,
  className = '',
  innerClassName = '',
  color = '#C69B50',
  speed = '5s',
}) => {
  return (
    <div className={`relative inline-block rounded-full p-[1.5px] overflow-hidden shadow-md ${className}`}>
      <div
        className="absolute inset-0 animate-gold-shimmer pointer-events-none"
        style={{
          background: `linear-gradient(120deg, rgba(198,155,80,0.45), #FFF0BF, ${color}, #F8DDE3, rgba(198,155,80,0.45))`,
          animationDuration: speed,
        }}
        aria-hidden="true"
      />
      <div className={`relative z-10 rounded-full ${innerClassName}`}>{children}</div>
    </div>
  );
};

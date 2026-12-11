import React from 'react';

interface MandalaBackgroundProps {
  className?: string;
  opacity?: number;
  stationary?: boolean;
}

export const MandalaBackground: React.FC<MandalaBackgroundProps> = ({
  className = '',
  opacity = 0.14,
  stationary = false,
}) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-center ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 600"
        className={`w-[115%] max-w-[780px] h-auto ${
          stationary ? '' : 'animate-[spin_260s_linear_infinite]'
        }`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="300" cy="300" r="282" stroke="#C69B50" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="300" cy="300" r="262" stroke="#C69B50" strokeWidth="1.2" opacity="0.85" />
        <circle cx="300" cy="300" r="236" stroke="#D4AF6A" strokeWidth="0.9" />
        <circle cx="300" cy="300" r="206" stroke="#C69B50" strokeWidth="1.2" strokeDasharray="3 6" />
        <circle cx="300" cy="300" r="158" stroke="#C69B50" strokeWidth="0.9" opacity="0.8" />
        <circle cx="300" cy="300" r="110" stroke="#D4AF6A" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="64" stroke="#C69B50" strokeWidth="1" />
        <circle cx="300" cy="300" r="22" fill="#C69B50" fillOpacity="0.22" />

        {/* 16 Radial Sacred Geometry Petals */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <g key={`petal-outer-${i}`} transform={`rotate(${angle} 300 300)`}>
              <path
                d="M 300 40 C 285 100 285 160 300 200 C 315 160 315 100 300 40 Z"
                stroke="#C69B50"
                strokeWidth="0.95"
                fill="none"
              />
              <circle cx="300" cy="50" r="2.8" fill="#C69B50" />
              <path
                d="M 300 92 C 292 130 292 170 300 200 C 308 170 308 130 300 92 Z"
                stroke="#D4AF6A"
                strokeWidth="0.8"
                fill="none"
              />
            </g>
          );
        })}

        {/* 8 Inner Lotus Petals */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8 + 22.5;
          return (
            <g key={`petal-inner-${i}`} transform={`rotate(${angle} 300 300)`}>
              <path
                d="M 300 140 C 275 190 275 250 300 280 C 325 250 325 190 300 140 Z"
                stroke="#C69B50"
                strokeWidth="1.1"
                fill="none"
              />
              <circle cx="300" cy="155" r="2" fill="#C69B50" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

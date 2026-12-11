import React from 'react';

interface FloralDividerProps {
  className?: string;
  variant?: 'lotus' | 'simple' | 'flourish';
}

export const FloralDivider: React.FC<FloralDividerProps> = ({
  className = '',
  variant = 'lotus',
}) => {
  return (
    <div className={`flex items-center justify-center my-4 select-none ${className}`}>
      <svg
        viewBox="0 0 320 40"
        className="w-48 sm:w-64 md:w-80 h-8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="divGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFF0BF" stopOpacity="0" />
            <stop offset="25%" stopColor="#C69B50" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#C69B50" stopOpacity="0.95" />
            <stop offset="75%" stopColor="#C69B50" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFF0BF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="divPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E695A8" />
            <stop offset="50%" stopColor="#F9DCC4" />
            <stop offset="100%" stopColor="#C69B50" />
          </linearGradient>
        </defs>

        {/* Left flourish line */}
        <path
          d="M 10 20 L 110 20 M 110 20 C 120 20 125 15 130 12 C 135 9 140 18 145 20"
          stroke="url(#divGoldGrad)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="22" cy="20" r="1.5" fill="#C69B50" opacity="0.65" />
        <circle cx="52" cy="20" r="2" fill="#C69B50" opacity="0.75" />
        <circle cx="92" cy="20" r="2.4" fill="#C69B50" opacity="0.88" />

        {/* Center element */}
        {variant === 'lotus' ? (
          <g transform="translate(160, 20)">
            {/* Center Lotus */}
            <path
              d="M 0 -13 C -6 -4 -6 6 0 10 C 6 6 6 -4 0 -13 Z"
              fill="url(#divPetalGrad)"
              opacity="0.95"
            />
            <path
              d="M 0 -7 C -12 0 -12 8 -6 10 C 0 8 0 2 0 -7 Z"
              fill="#F8DDE3"
              stroke="#C69B50"
              strokeWidth="0.7"
            />
            <path
              d="M 0 -7 C 12 0 12 8 6 10 C 0 8 0 2 0 -7 Z"
              fill="#F8DDE3"
              stroke="#C69B50"
              strokeWidth="0.7"
            />
            <circle cx="0" cy="4" r="2.2" fill="#C69B50" />
          </g>
        ) : (
          <g transform="translate(160, 20)">
            <circle cx="0" cy="0" r="4" fill="#C69B50" />
            <circle cx="-11" cy="0" r="2.6" fill="#E695A8" opacity="0.85" />
            <circle cx="11" cy="0" r="2.6" fill="#E695A8" opacity="0.85" />
          </g>
        )}

        {/* Right flourish line (mirrored) */}
        <path
          d="M 310 20 L 210 20 M 210 20 C 200 20 195 15 190 12 C 185 9 180 18 175 20"
          stroke="url(#divGoldGrad)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="298" cy="20" r="1.5" fill="#C69B50" opacity="0.65" />
        <circle cx="268" cy="20" r="2" fill="#C69B50" opacity="0.75" />
        <circle cx="228" cy="20" r="2.4" fill="#C69B50" opacity="0.88" />
      </svg>
    </div>
  );
};

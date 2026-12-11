import React from 'react';

interface FloralCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  size?: number;
}

export const FloralCorner: React.FC<FloralCornerProps> = ({
  position,
  className = '',
  size = 120,
}) => {
  const transformMap = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: transformMap[position], width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id={`cornerRose-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8DDE3" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#DE8D9F" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id={`cornerPeach-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9DCC4" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#E6AE82" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id={`cornerSky-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DCECF7" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#94C5E8" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id={`cornerLeaf-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DDEFE2" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#93C7A6" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id={`cornerGold-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0BF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C69B50" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Delicate Corner Antique Gold Temple Flourish */}
        <path
          d="M 12 140 L 12 30 C 12 20 20 12 30 12 L 140 12"
          stroke={`url(#cornerGold-${position})`}
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity="0.72"
        />
        <circle cx="12" cy="140" r="2.5" fill={`url(#cornerGold-${position})`} opacity="0.8" />
        <circle cx="140" cy="12" r="2.5" fill={`url(#cornerGold-${position})`} opacity="0.8" />

        {/* Swirling Mint Sage Vine */}
        <path
          d="M 15 15 C 30 50 65 30 80 50 C 95 70 85 105 125 110"
          stroke={`url(#cornerLeaf-${position})`}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* Soft Mint Leaves */}
        <path
          d="M 35 30 C 40 20 52 24 48 35 C 44 45 32 40 35 30 Z"
          fill={`url(#cornerLeaf-${position})`}
        />
        <path
          d="M 60 38 C 72 32 78 44 70 50 C 62 56 54 44 60 38 Z"
          fill={`url(#cornerLeaf-${position})`}
        />
        <path
          d="M 85 75 C 96 70 104 84 94 92 C 84 98 78 82 85 75 Z"
          fill={`url(#cornerLeaf-${position})`}
        />
        <path
          d="M 105 105 C 118 95 128 108 116 118 C 105 125 98 112 105 105 Z"
          fill={`url(#cornerLeaf-${position})`}
        />

        {/* Watercolor Lotus / Rose Blossom in Corner */}
        <g transform="translate(26, 26)">
          <circle cx="0" cy="0" r="14" fill={`url(#cornerRose-${position})`} />
          <ellipse cx="-7" cy="-5" rx="9" ry="7" fill={`url(#cornerRose-${position})`} opacity="0.95" />
          <ellipse cx="6" cy="-6" rx="8" ry="7" fill={`url(#cornerPeach-${position})`} opacity="0.9" />
          <ellipse cx="-4" cy="7" rx="8" ry="6" fill={`url(#cornerRose-${position})`} opacity="0.92" />
          <ellipse cx="5" cy="5" rx="8" ry="6.5" fill={`url(#cornerPeach-${position})`} opacity="0.85" />
          <circle cx="0" cy="0" r="3.6" fill={`url(#cornerGold-${position})`} />
        </g>

        {/* Secondary Sky Blue & Jasmine Blossom */}
        <g transform="translate(68, 52)">
          <ellipse cx="-4" cy="-3" rx="6.5" ry="5.5" fill={`url(#cornerSky-${position})`} />
          <ellipse cx="4" cy="-3" rx="6" ry="5" fill={`url(#cornerPeach-${position})`} />
          <ellipse cx="0" cy="4" rx="6" ry="5" fill={`url(#cornerSky-${position})`} />
          <circle cx="0" cy="0" r="2.5" fill={`url(#cornerGold-${position})`} />
        </g>

        {/* Small Delicate Pastel Buds */}
        <circle cx="125" cy="110" r="4.5" fill={`url(#cornerRose-${position})`} />
        <circle cx="95" cy="35" r="3.5" fill={`url(#cornerPeach-${position})`} />
        <circle cx="35" cy="90" r="3.5" fill={`url(#cornerSky-${position})`} />
      </svg>
    </div>
  );
};

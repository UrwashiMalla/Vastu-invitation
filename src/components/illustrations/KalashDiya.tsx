import React from 'react';

interface KalashProps {
  className?: string;
  size?: number;
}

export const KalashIllustration: React.FC<KalashProps> = ({
  className = '',
  size = 64,
}) => {
  return (
    <div className={`inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="kalashGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="coconutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>

        {/* Mango Leaves radiating from pot neck */}
        <path d="M 50 42 C 30 25 25 15 28 8 C 36 12 45 28 50 42 Z" fill="url(#leafGrad)" opacity="0.9" />
        <path d="M 50 42 C 70 25 75 15 72 8 C 64 12 55 28 50 42 Z" fill="url(#leafGrad)" opacity="0.9" />
        <path d="M 50 42 C 40 20 42 8 50 2 C 58 8 60 20 50 42 Z" fill="url(#leafGrad)" />
        <path d="M 50 42 C 25 35 15 30 14 22 C 22 25 38 35 50 42 Z" fill="url(#leafGrad)" opacity="0.85" />
        <path d="M 50 42 C 75 35 85 30 86 22 C 78 25 62 35 50 42 Z" fill="url(#leafGrad)" opacity="0.85" />

        {/* Sacred Coconut (Shreefal) */}
        <circle cx="50" cy="30" r="14" fill="url(#coconutGrad)" />
        <circle cx="50" cy="18" r="3" fill="#fef08a" />

        {/* Pot / Kalash Vessel */}
        <path
          d="M 38 42 L 62 42 C 60 48 68 55 72 68 C 76 80 68 88 50 88 C 32 88 24 80 28 68 C 32 55 40 48 38 42 Z"
          fill="url(#kalashGold)"
        />
        {/* Pot Rim & Base */}
        <ellipse cx="50" cy="42" rx="13" ry="3" fill="#fef08a" />
        <ellipse cx="50" cy="87" rx="16" ry="3" fill="#b45309" opacity="0.4" />

        {/* Red Swastik on Kalash */}
        <path
          d="M 50 56 L 50 74 M 41 65 L 59 65 M 50 56 L 56 56 M 50 74 L 44 74 M 41 65 L 41 59 M 59 65 L 59 71"
          stroke="#dc2626"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const DiyaIllustration: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 48,
}) => {
  return (
    <div className={`inline-flex items-center justify-center relative ${className}`} style={{ width: size, height: size }}>
      {/* Flame glow */}
      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-6 rounded-full bg-amber-300 blur-sm animate-pulse-glow" />
      <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full relative z-10">
        <defs>
          <linearGradient id="diyaGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="diyaFlame" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>

        {/* Diya Clay / Brass Bowl */}
        <path
          d="M 12 36 C 16 50 32 54 40 54 C 48 54 64 50 68 36 C 72 34 70 30 62 32 C 50 35 44 35 40 35 C 36 35 30 35 18 32 C 10 30 8 34 12 36 Z"
          fill="url(#diyaGold)"
        />
        {/* Bowl Rim */}
        <ellipse cx="40" cy="34" rx="26" ry="4" fill="#fbbf24" opacity="0.6" />

        {/* Auspicious Glowing Flame */}
        <path
          d="M 40 8 C 45 16 50 24 45 32 C 43 35 37 35 35 32 C 30 24 35 16 40 8 Z"
          fill="url(#diyaFlame)"
        />
        <circle cx="40" cy="26" r="3.5" fill="#fef08a" opacity="0.9" />
      </svg>
    </div>
  );
};

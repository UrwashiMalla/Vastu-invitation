import React from 'react';

interface TempleBellProps {
  className?: string;
  size?: number;
  chainHeight?: number;
}

/**
 * Gently swaying antique-gold Indian temple bell (Ghanti) with jasmine/marigold accent
 */
export const HangingTempleBell: React.FC<TempleBellProps> = ({
  className = '',
  size = 44,
  chainHeight = 32,
}) => {
  return (
    <div
      className={`pointer-events-none select-none flex flex-col items-center animate-bell-swing ${className}`}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size + chainHeight}
        viewBox={`0 0 60 ${60 + chainHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="templeBellGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0BF" />
            <stop offset="45%" stopColor="#C69B50" />
            <stop offset="100%" stopColor="#8F641E" />
          </linearGradient>
        </defs>

        {/* Gold chain */}
        <line
          x1="30"
          y1="0"
          x2="30"
          y2={chainHeight}
          stroke="#C69B50"
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />
        {/* Marigold & Jasmine flower bead on chain */}
        <circle cx="30" cy={chainHeight * 0.45} r="4.5" fill="#F9DCC4" stroke="#C69B50" strokeWidth="1" />
        <circle cx="30" cy={chainHeight * 0.45} r="2" fill="#FFF0BF" />

        <g transform={`translate(0, ${chainHeight})`}>
          {/* Top ring */}
          <circle cx="30" cy="6" r="4" stroke="#C69B50" strokeWidth="2" fill="#FFF8ED" />
          {/* Bell crown */}
          <path
            d="M23 12 C23 8 37 8 37 12 L40 24 C42 32 48 36 50 40 L10 40 C12 36 18 32 20 24 Z"
            fill="url(#templeBellGold)"
            stroke="#8F641E"
            strokeWidth="1"
          />
          {/* Decorative horizontal ridges */}
          <path d="M16 33 Q30 36 44 33" stroke="#FFF0BF" strokeWidth="1.2" opacity="0.85" />
          <path d="M20 24 Q30 26 40 24" stroke="#8F641E" strokeWidth="0.9" opacity="0.55" />
          {/* Rim */}
          <ellipse cx="30" cy="40" rx="20" ry="3.2" fill="#C69B50" stroke="#8F641E" strokeWidth="0.8" />
          {/* Clapper */}
          <circle cx="30" cy="44" r="3.2" fill="#8F641E" />
          {/* Subtle highlight */}
          <path d="M25 14 L23 34" stroke="#FFF8ED" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        </g>
      </svg>
    </div>
  );
};

interface TempleArchOverlayProps {
  className?: string;
}

/**
 * Delicate scalloped cusped Indian temple arch border in antique gold
 */
export const TempleArchOverlay: React.FC<TempleArchOverlayProps> = ({ className = '' }) => {
  return (
    <div
      className={`pointer-events-none absolute inset-2.5 sm:inset-4 rounded-[1.4rem] sm:rounded-[1.8rem] overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Fine outer antique gold border */}
      <div className="absolute inset-0 rounded-[1.4rem] sm:rounded-[1.8rem] border border-[#C69B50]/65" />
      {/* Inner delicate hairline */}
      <div className="absolute inset-1.5 sm:inset-2 rounded-[1.15rem] sm:rounded-[1.5rem] border border-[#C69B50]/30" />

      {/* Top scalloped temple arch accent */}
      <svg
        viewBox="0 0 400 32"
        preserveAspectRatio="none"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[78%] sm:w-[64%] h-4 sm:h-5 opacity-75"
        fill="none"
      >
        <path
          d="M0 0 Q30 20 65 8 Q100 22 140 8 Q175 24 200 6 Q225 24 260 8 Q300 22 335 8 Q370 20 400 0"
          stroke="#C69B50"
          strokeWidth="1.4"
          fill="none"
        />
        <circle cx="200" cy="6" r="2.6" fill="#C69B50" />
        <circle cx="140" cy="8" r="1.8" fill="#C69B50" />
        <circle cx="260" cy="8" r="1.8" fill="#C69B50" />
      </svg>
    </div>
  );
};

interface MarigoldToranProps {
  className?: string;
}

/**
 * Traditional pastel marigold, jasmine & mango-leaf toran garland accent
 */
export const MarigoldToran: React.FC<MarigoldToranProps> = ({ className = '' }) => {
  return (
    <div className={`pointer-events-none select-none w-full flex justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 360 36" className="w-56 sm:w-72 h-6 sm:h-7" fill="none">
        {/* Swag cord */}
        <path d="M10 6 Q95 26 180 10 Q265 26 350 6" stroke="#C69B50" strokeWidth="1.3" />
        {/* Pastel flowers along the toran */}
        {[
          { x: 48, y: 12, r: 4.5, c: '#F9DCC4' },
          { x: 92, y: 16, r: 5.2, c: '#FFF0BF' },
          { x: 136, y: 14, r: 4.5, c: '#F8DDE3' },
          { x: 180, y: 11, r: 6.0, c: '#C69B50' },
          { x: 224, y: 14, r: 4.5, c: '#F8DDE3' },
          { x: 268, y: 16, r: 5.2, c: '#FFF0BF' },
          { x: 312, y: 12, r: 4.5, c: '#F9DCC4' },
        ].map((f, idx) => (
          <g key={idx}>
            <circle cx={f.x} cy={f.y} r={f.r} fill={f.c} stroke="#C69B50" strokeWidth="0.9" />
            <circle cx={f.x} cy={f.y} r={f.r * 0.36} fill="#FFF8ED" />
          </g>
        ))}
        {/* Hanging jasmine drops */}
        {[92, 180, 268].map((x, idx) => (
          <g key={`drop-${idx}`}>
            <line x1={x} y1={idx === 1 ? 17 : 21} x2={x} y2={idx === 1 ? 28 : 30} stroke="#C69B50" strokeWidth="0.9" />
            <circle cx={x} cy={idx === 1 ? 30 : 32} r="2.6" fill="#DDEFE2" stroke="#C69B50" strokeWidth="0.7" />
          </g>
        ))}
      </svg>
    </div>
  );
};

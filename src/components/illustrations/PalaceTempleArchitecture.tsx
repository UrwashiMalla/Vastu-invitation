import React from 'react';

interface PalacePillarsProps {
  className?: string;
}

/**
 * Refined Indian Palace / Temple carved stone-and-ivory pillars & scalloped cusped arch
 * rendered in soft warm ivory, blush-sand, and champagne gold at subtle architectural opacity.
 */
export const PalacePillars: React.FC<PalacePillarsProps> = ({ className = '' }) => {
  return (
    <div
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Left Carved Temple Pillar */}
      <svg
        viewBox="0 0 140 800"
        preserveAspectRatio="xMinYMid slice"
        className="hidden sm:block absolute left-0 top-0 h-full w-20 md:w-28 lg:w-36 opacity-55"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pillarLeftShaft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EBD6B3" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#FFF8ED" stopOpacity="0.82" />
            <stop offset="85%" stopColor="#F5DEC2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C69B50" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="pillarLeftGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0BF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#C69B50" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#9A7230" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Main Pillar Shaft */}
        <rect x="18" y="88" width="58" height="624" fill="url(#pillarLeftShaft)" />
        {/* Vertical Fluted Carving Lines */}
        <line x1="28" y1="120" x2="28" y2="680" stroke="#C69B50" strokeWidth="0.9" strokeOpacity="0.38" />
        <line x1="40" y1="120" x2="40" y2="680" stroke="#C69B50" strokeWidth="0.7" strokeOpacity="0.28" />
        <line x1="54" y1="120" x2="54" y2="680" stroke="#C69B50" strokeWidth="0.7" strokeOpacity="0.28" />
        <line x1="66" y1="120" x2="66" y2="680" stroke="#C69B50" strokeWidth="0.9" strokeOpacity="0.38" />
        <line x1="76" y1="88" x2="76" y2="712" stroke="url(#pillarLeftGold)" strokeWidth="1.2" />

        {/* Upper Lotus Capital & Bracket */}
        <path d="M8 64 L96 64 L88 88 L12 88 Z" fill="url(#pillarLeftShaft)" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.55" />
        <path d="M14 88 Q30 108 47 88 Q64 108 80 88" stroke="#C69B50" strokeWidth="1.2" strokeOpacity="0.55" fill="none" />
        <path d="M76 88 Q106 94 122 126" stroke="#C69B50" strokeWidth="1.1" strokeOpacity="0.45" fill="none" />
        <circle cx="47" cy="76" r="4" fill="#FFF0BF" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.6" />

        {/* Mid Carved Band */}
        <rect x="14" y="380" width="66" height="22" rx="3" fill="#FFF8ED" fillOpacity="0.75" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.48" />
        <path d="M22 391 L34 385 L47 391 L60 385 L72 391 L60 397 L47 391 L34 397 Z" stroke="#C69B50" strokeWidth="0.9" strokeOpacity="0.55" fill="#FFF0BF" fillOpacity="0.35" />

        {/* Lower Stepped Plinth Base */}
        <path d="M12 712 L84 712 L94 742 L6 742 Z" fill="url(#pillarLeftShaft)" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.55" />
        <rect x="4" y="742" width="96" height="26" rx="2" fill="url(#pillarLeftShaft)" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.45" />
      </svg>

      {/* Right Carved Temple Pillar */}
      <svg
        viewBox="0 0 140 800"
        preserveAspectRatio="xMaxYMid slice"
        className="hidden sm:block absolute right-0 top-0 h-full w-20 md:w-28 lg:w-36 opacity-55"
        style={{ transform: 'scaleX(-1)' }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="18" y="88" width="58" height="624" fill="url(#pillarLeftShaft)" />
        <line x1="28" y1="120" x2="28" y2="680" stroke="#C69B50" strokeWidth="0.9" strokeOpacity="0.38" />
        <line x1="40" y1="120" x2="40" y2="680" stroke="#C69B50" strokeWidth="0.7" strokeOpacity="0.28" />
        <line x1="54" y1="120" x2="54" y2="680" stroke="#C69B50" strokeWidth="0.7" strokeOpacity="0.28" />
        <line x1="66" y1="120" x2="66" y2="680" stroke="#C69B50" strokeWidth="0.9" strokeOpacity="0.38" />
        <line x1="76" y1="88" x2="76" y2="712" stroke="url(#pillarLeftGold)" strokeWidth="1.2" />

        <path d="M8 64 L96 64 L88 88 L12 88 Z" fill="url(#pillarLeftShaft)" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.55" />
        <path d="M14 88 Q30 108 47 88 Q64 108 80 88" stroke="#C69B50" strokeWidth="1.2" strokeOpacity="0.55" fill="none" />
        <path d="M76 88 Q106 94 122 126" stroke="#C69B50" strokeWidth="1.1" strokeOpacity="0.45" fill="none" />
        <circle cx="47" cy="76" r="4" fill="#FFF0BF" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.6" />

        <rect x="14" y="380" width="66" height="22" rx="3" fill="#FFF8ED" fillOpacity="0.75" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.48" />
        <path d="M22 391 L34 385 L47 391 L60 385 L72 391 L60 397 L47 391 L34 397 Z" stroke="#C69B50" strokeWidth="0.9" strokeOpacity="0.55" fill="#FFF0BF" fillOpacity="0.35" />

        <path d="M12 712 L84 712 L94 742 L6 742 Z" fill="url(#pillarLeftShaft)" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.55" />
        <rect x="4" y="742" width="96" height="26" rx="2" fill="url(#pillarLeftShaft)" stroke="#C69B50" strokeWidth="1" strokeOpacity="0.45" />
      </svg>

      {/* Mobile Slender Edge Pilasters (Airy & Non-crowding) */}
      <div className="sm:hidden absolute inset-y-20 left-2 w-px bg-gradient-to-b from-transparent via-[#C69B50]/40 to-transparent" />
      <div className="sm:hidden absolute inset-y-20 right-2 w-px bg-gradient-to-b from-transparent via-[#C69B50]/40 to-transparent" />
    </div>
  );
};

interface PalaceArchCanopyProps {
  className?: string;
}

/**
 * Delicate Mughal-Rajput / Temple Scalloped Cusped Arch Canopy across top of hero
 */
export const PalaceArchCanopy: React.FC<PalaceArchCanopyProps> = ({ className = '' }) => {
  return (
    <div
      className={`pointer-events-none select-none w-full flex justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="xMidYMin slice"
        className="w-full max-w-[1180px] h-28 sm:h-40 md:h-44 opacity-65"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="archStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C69B50" stopOpacity="0.1" />
            <stop offset="20%" stopColor="#C69B50" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#E6C37A" stopOpacity="0.92" />
            <stop offset="80%" stopColor="#C69B50" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#C69B50" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="archFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF8ED" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#F9DCC4" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFF8ED" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft Ivory-Peach Canopy Spandrel */}
        <path
          d="M0 0 L1200 0 L1200 165 Q1070 118 960 122 Q865 78 765 92 Q680 38 600 18 Q520 38 435 92 Q335 78 240 122 Q130 118 0 165 Z"
          fill="url(#archFill)"
        />

        {/* Primary Scalloped Cusped Arch Outline */}
        <path
          d="M20 162 Q130 116 240 122 Q335 78 435 92 Q520 38 600 18 Q680 38 765 92 Q865 78 960 122 Q1070 116 1180 162"
          stroke="url(#archStroke)"
          strokeWidth="2"
        />

        {/* Secondary Fine Inner Arch Hairline */}
        <path
          d="M46 172 Q145 128 248 134 Q342 92 440 105 Q524 52 600 32 Q676 52 760 105 Q858 92 952 134 Q1055 128 1154 172"
          stroke="url(#archStroke)"
          strokeWidth="1"
          strokeDasharray="5 5"
          opacity="0.75"
        />

        {/* Central Temple Keystone Motif */}
        <circle cx="600" cy="18" r="5.5" fill="#FFF0BF" stroke="#C69B50" strokeWidth="1.4" />
        <circle cx="435" cy="92" r="3.2" fill="#FFF0BF" stroke="#C69B50" strokeWidth="1" />
        <circle cx="765" cy="92" r="3.2" fill="#FFF0BF" stroke="#C69B50" strokeWidth="1" />
        <circle cx="240" cy="122" r="2.8" fill="#FFF0BF" stroke="#C69B50" strokeWidth="1" />
        <circle cx="960" cy="122" r="2.8" fill="#FFF0BF" stroke="#C69B50" strokeWidth="1" />
      </svg>
    </div>
  );
};

/**
 * Luxurious subtle woven silk background sheen overlay
 */
export const SilkTextureOverlay: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Fine woven diagonal satin highlights */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              118deg,
              rgba(255, 255, 255, 0.45) 0px,
              rgba(255, 248, 237, 0.1) 18px,
              rgba(198, 155, 80, 0.05) 36px,
              rgba(248, 221, 227, 0.14) 56px
            ),
            repeating-linear-gradient(
              28deg,
              rgba(255, 255, 255, 0.18) 0px,
              transparent 12px,
              rgba(249, 220, 196, 0.08) 24px
            )
          `,
        }}
      />
    </div>
  );
};

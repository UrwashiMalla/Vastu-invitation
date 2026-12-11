import React from 'react';

interface TempleSilhouetteProps {
  className?: string;
  opacity?: number;
}

/**
 * Soft distant Indian temple mandap & shikhara silhouette in muted antique gold/ivory wash
 */
export const TempleSilhouette: React.FC<TempleSilhouetteProps> = ({
  className = '',
  opacity = 0.16,
}) => {
  return (
    <div
      className={`pointer-events-none select-none w-full overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-36 sm:h-52 md:h-64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="templeSilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C69B50" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#E6C68C" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFF8ED" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Distant Horizon Archway & Temple Shikhara Skyline */}
        <path
          d="M0 280 L0 215 Q90 210 150 215 L175 170 L195 135 L215 170 L240 215 Q320 210 385 215 L415 180 L435 120 L455 82 L475 120 L495 180 L525 215 Q620 205 680 210 L695 162 L720 68 L745 162 L760 210 Q840 205 915 215 L945 180 L965 120 L985 82 L1005 120 L1025 180 L1055 215 Q1135 210 1200 215 L1225 170 L1245 135 L1265 170 L1290 215 Q1360 210 1440 215 L1440 280 Z"
          fill="url(#templeSilGrad)"
        />
        {/* Kalash spires */}
        <circle cx="720" cy="56" r="5" fill="#C69B50" />
        <line x1="720" y1="42" x2="720" y2="68" stroke="#C69B50" strokeWidth="2" />
        <circle cx="455" cy="72" r="3.5" fill="#C69B50" />
        <circle cx="985" cy="72" r="3.5" fill="#C69B50" />
      </svg>
    </div>
  );
};

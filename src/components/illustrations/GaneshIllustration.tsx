import React from 'react';
import ganpatiImg from '../../assets/ganpati-ji.jpg';

interface GaneshIllustrationProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showGlow?: boolean;
}

export const GaneshIllustration: React.FC<GaneshIllustrationProps> = ({
  className = '',
  size = 'lg',
  showGlow = true,
}) => {
  const sizeClasses = {
    sm: 'w-24 h-28 md:w-28 md:h-32',
    md: 'w-40 h-48 md:w-48 md:h-56',
    lg: 'w-56 h-68 md:w-68 md:h-80',
    xl: 'w-64 h-76 md:w-80 md:h-96',
  };

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* Divine Sunlit Aura Behind Ganpati Ji */}
      {showGlow && (
        <>
          <div
            className="absolute inset-0 -m-6 rounded-full blur-2xl animate-pulse-glow pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 240, 191, 0.85) 0%, rgba(248, 221, 227, 0.55) 48%, rgba(249, 220, 196, 0.3) 72%, transparent 88%)',
            }}
          />
          <div className="absolute -inset-2 rounded-full border border-[#C69B50]/45 border-dashed animate-[spin_50s_linear_infinite] pointer-events-none" />
        </>
      )}

      {/* Arched Temple Portrait Frame with Rich Layered Shadow & Antique Gold Trim */}
      <div
        className={`relative ${sizeClasses[size]} rounded-t-full rounded-b-[42%] p-1.5 bg-gradient-to-b from-[#FFF0BF] via-[#C69B50]/85 to-[#E5B88B] shadow-[0_22px_50px_rgba(92,31,43,0.32),0_10px_24px_rgba(198,155,80,0.42)] drop-shadow-[0_14px_24px_rgba(61,37,30,0.28)] transition-transform duration-700`}
      >
        <div className="relative w-full h-full overflow-hidden rounded-t-full rounded-b-[40%] bg-[#FFF8ED] ring-1 ring-[#C69B50]/50 shadow-inner">
          <img
            src={ganpatiImg}
            alt="Shri Ganesh Ji"
            className="w-full h-full object-cover object-[50%_82%] scale-[1.02] mix-blend-multiply drop-shadow-[0_6px_12px_rgba(61,37,30,0.22)]"
            draggable={false}
          />
          {/* Soft painterly ivory-gold vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 62%, transparent 56%, rgba(255, 248, 237, 0.45) 84%, rgba(255, 248, 237, 0.9) 100%)',
            }}
          />
        </div>

        {/* Subtle Divine Sparkle Accents */}
        {showGlow && (
          <>
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[#C69B50] text-sm drop-shadow animate-pulse pointer-events-none">
              ✦
            </span>
            <span className="absolute top-6 -left-2.5 text-[#D48A9B] text-xs animate-pulse pointer-events-none">
              ✦
            </span>
            <span className="absolute top-10 -right-2.5 text-[#C69B50] text-xs animate-pulse pointer-events-none">
              ✦
            </span>
          </>
        )}
      </div>

      {/* Grounded Ambient Shadow Beneath Portrait */}
      <div
        aria-hidden="true"
        className="w-2/3 h-3 mt-1.5 rounded-full bg-[#3D251E]/20 blur-md pointer-events-none"
      />
    </div>
  );
};

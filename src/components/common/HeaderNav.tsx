import React from 'react';
import { invitationConfig } from '../../config/invitationConfig';
import { Heart } from 'lucide-react';
import { Magnet, ShinyText } from '../reactbits';

interface HeaderNavProps {
  onShowerBlessings: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onShowerBlessings,
}) => {
  return (
    <header className="fixed top-[3.5px] inset-x-0 z-30 py-3 sm:py-4 pointer-events-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">
        {/* House Name & Mantra Pill */}
        <div className="flex items-center space-x-2.5 pointer-events-auto">
          <span className="font-devanagari text-[#5C1F2B] text-xs sm:text-sm font-semibold bg-[#FFF8ED]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C69B50]/45 shadow-sm">
            {invitationConfig.introDevanagari}
          </span>
          <span className="font-script text-2xl sm:text-3xl font-bold hidden sm:inline-block drop-shadow-[0_1px_8px_rgba(255,248,237,0.95)]">
            <ShinyText text={invitationConfig.houseName} speed={4.5} variant="maroon-gold" />
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center pointer-events-auto">
          <Magnet magnetStrength={5} padding={25}>
            <button
              onClick={onShowerBlessings}
              className="inline-flex items-center space-x-1.5 bg-[#FFF8ED]/90 hover:bg-[#F8DDE3]/75 text-[#5C1F2B] border border-[#C69B50]/50 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm backdrop-blur-md transition-all active:scale-95"
              title="Shower blessings with flower petals"
            >
              <Heart className="w-3.5 h-3.5 text-[#A84458] fill-[#F8DDE3]" />
              <span className="hidden xs:inline">Shower Blessings</span>
            </button>
          </Magnet>
        </div>
      </div>
    </header>
  );
};

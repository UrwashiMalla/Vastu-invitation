import React, { useState, useEffect } from 'react';
import { ambientAudio } from '../../utils/audioSynthesizer';
import { Volume2, VolumeX } from 'lucide-react';

export const FloatingAudioToggle: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
      }
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [hasInteracted]);

  const toggleAudio = () => {
    const nextState = ambientAudio.toggle();
    setIsPlaying(nextState);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        onClick={toggleAudio}
        className={`group relative flex items-center space-x-2 px-3.5 py-2.5 rounded-full backdrop-blur-md shadow-lg border transition-all duration-300 hover:scale-105 active:scale-95 ${
          isPlaying
            ? 'bg-gradient-to-r from-[#5C1F2B] to-[#8C3143] text-[#FFF8ED] border-[#C69B50] shadow-[#C69B50]/35'
            : 'bg-[#FFF8ED]/92 text-[#3D251E] border-[#C69B50]/55 hover:bg-white'
        }`}
        title={isPlaying ? 'Pause Ambient Tanpura & Chimes' : 'Play Devotional Ambient Sound (0 KB synthesized)'}
        aria-label="Toggle devotional ambient music"
      >
        {isPlaying ? (
          <>
            <div className="relative flex items-center justify-center">
              <Volume2 className="w-4 h-4 text-[#FFF0BF] animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFF0BF] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C69B50]" />
              </span>
            </div>
            <span className="text-xs font-medium font-sans hidden sm:inline">Music Playing</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[#8F641E] group-hover:text-[#5C1F2B]" />
            <span className="text-xs font-medium font-sans hidden sm:inline">Play Ambient Sound</span>
          </>
        )}
      </button>
    </div>
  );
};

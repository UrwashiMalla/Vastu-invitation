import React from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
  variant?: 'maroon-gold' | 'gold' | 'ivory';
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  disabled = false,
  speed = 4.5,
  className = '',
  variant = 'maroon-gold',
}) => {
  const gradients: Record<NonNullable<ShinyTextProps['variant']>, string> = {
    'maroon-gold':
      'linear-gradient(112deg, #4A1722 0%, #7B2A38 30%, #C69B50 48%, #8A3343 56%, #5C1F2B 74%, #3D251E 100%)',
    gold:
      'linear-gradient(112deg, #7A5416 0%, #C69B50 32%, #FFF0BF 49%, #B88636 58%, #8F641E 100%)',
    ivory:
      'linear-gradient(112deg, #FFF8ED 0%, #FFF0BF 40%, #FFFFFF 50%, #F9DCC4 65%, #FFF8ED 100%)',
  };

  return (
    <span
      className={`inline-block max-w-full break-words bg-clip-text px-2.5 py-0.5 ${
        disabled ? '' : 'animate-rb-shine'
      } ${className}`}
      style={{
        backgroundImage: gradients[variant],
        backgroundSize: '230% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
};

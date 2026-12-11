import React, { useEffect } from 'react';
import { MotionValue, motion, useSpring, useTransform } from 'motion/react';

interface NumberProps {
  mv: MotionValue<number>;
  number: number;
  height: number;
}

const DigitNumber: React.FC<NumberProps> = ({ mv, number, height }) => {
  const y = useTransform(mv, (latest) => {
    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;
    let memo = offset * height;
    if (offset > 5) {
      memo -= 10 * height;
    }
    return memo;
  });

  return (
    <motion.span
      style={{ y }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {number}
    </motion.span>
  );
};

interface DigitProps {
  place: number;
  value: number;
  height: number;
  digitStyle?: React.CSSProperties;
}

const Digit: React.FC<DigitProps> = ({ place, value, height, digitStyle }) => {
  const valueRoundedToPlace = Math.floor(value / place);
  const animatedValue = useSpring(valueRoundedToPlace, {
    stiffness: 140,
    damping: 20,
    mass: 0.7,
  });

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <div
      style={{ height, ...digitStyle }}
      className="relative w-[0.72em] overflow-hidden tabular-nums"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <DigitNumber key={i} mv={animatedValue} number={i} height={height} />
      ))}
    </div>
  );
};

export interface CounterProps {
  value: number;
  fontSize?: number;
  padding?: number;
  places?: number[];
  gap?: number;
  borderRadius?: number;
  horizontalPadding?: number;
  textColor?: string;
  fontWeight?: React.CSSProperties['fontWeight'];
  containerStyle?: React.CSSProperties;
  counterStyle?: React.CSSProperties;
  digitStyle?: React.CSSProperties;
  gradientHeight?: number;
  gradientFrom?: string;
  gradientTo?: string;
  topGradientStyle?: React.CSSProperties;
  bottomGradientStyle?: React.CSSProperties;
  className?: string;
}

function getAutoPlaces(value: number): number[] {
  const digits = Math.max(2, String(Math.floor(Math.abs(value))).length);
  return Array.from({ length: digits }, (_, idx) => Math.pow(10, digits - 1 - idx));
}

export const Counter: React.FC<CounterProps> = ({
  value,
  fontSize = 64,
  padding = 4,
  places,
  gap = 2,
  borderRadius = 12,
  horizontalPadding = 8,
  textColor = '#5C1F2B',
  fontWeight = 600,
  containerStyle,
  counterStyle,
  digitStyle,
  gradientHeight = 14,
  gradientFrom = 'rgba(255, 248, 237, 0.94)',
  gradientTo = 'transparent',
  topGradientStyle,
  bottomGradientStyle,
  className = '',
}) => {
  const height = fontSize + padding;
  const resolvedPlaces = places ?? getAutoPlaces(value);

  const defaultCounterStyle: React.CSSProperties = {
    fontSize,
    gap,
    borderRadius,
    paddingLeft: horizontalPadding,
    paddingRight: horizontalPadding,
    color: textColor,
    fontWeight,
    ...counterStyle,
  };

  return (
    <div
      className={`relative inline-block ${className}`}
      style={containerStyle}
    >
      <div
        className="flex items-center overflow-hidden leading-none select-none"
        style={defaultCounterStyle}
      >
        {resolvedPlaces.map((place) => (
          <Digit
            key={place}
            place={place}
            value={value}
            height={height}
            digitStyle={digitStyle}
          />
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-0 flex flex-col justify-between"
        style={{ borderRadius }}
      >
        <div
          style={{
            height: gradientHeight,
            background: `linear-gradient(to bottom, ${gradientFrom}, ${gradientTo})`,
            ...topGradientStyle,
          }}
        />
        <div
          style={{
            height: gradientHeight,
            background: `linear-gradient(to top, ${gradientFrom}, ${gradientTo})`,
            ...bottomGradientStyle,
          }}
        />
      </div>
    </div>
  );
};

export default Counter;

import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export interface FlowingMenuItem {
  link: string;
  text: string;
  image: string;
  subtitle?: string;
  external?: boolean;
  onClick?: () => void;
}

export interface FlowingMenuProps {
  items?: FlowingMenuItem[];
  speed?: number;
  stretch?: number;
  magnet?: number;
  followCursor?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
  className?: string;
}

function findClosestEdge(
  mouseX: number,
  mouseY: number,
  width: number,
  height: number
): 'top' | 'bottom' {
  const topEdgeDist = distMetric(mouseX, mouseY, width / 2, 0);
  const bottomEdgeDist = distMetric(mouseX, mouseY, width / 2, height);
  return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
}

function distMetric(x: number, y: number, x2: number, y2: number): number {
  const xDiff = x - x2;
  const yDiff = y - y2;
  return xDiff * xDiff + yDiff * yDiff;
}

interface MenuItemProps {
  item: FlowingMenuItem;
  speed: number;
  stretch: number;
  magnet: number;
  followCursor: number;
  textColor: string;
  marqueeBgColor: string;
  marqueeTextColor: string;
  borderColor: string;
  isLast: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
  item,
  speed,
  stretch,
  magnet,
  followCursor,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  borderColor,
  isLast,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [entryEdge, setEntryEdge] = useState<'top' | 'bottom'>('bottom');

  const magX = useSpring(0, { stiffness: 220, damping: 24 });
  const magY = useSpring(0, { stiffness: 220, damping: 24 });
  const skewX = useSpring(0, { stiffness: 220, damping: 24 });

  const handleMouseEnter = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      ev.clientX - rect.left,
      ev.clientY - rect.top,
      rect.width,
      rect.height
    );
    setEntryEdge(edge);
    setHovered(true);
  };

  const handleMouseMove = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = itemRef.current.getBoundingClientRect();
    const relX = (ev.clientX - rect.left) / rect.width - 0.5;
    const relY = (ev.clientY - rect.top) / rect.height - 0.5;

    magX.set(Math.max(-14, Math.min(14, relX * 24 * (magnet + followCursor))));
    magY.set(Math.max(-8, Math.min(8, relY * 10 * (magnet + followCursor))));
    skewX.set(Math.max(-4, Math.min(4, relX * 6 * stretch)));
  };

  const handleMouseLeave = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      const edge = findClosestEdge(
        ev.clientX - rect.left,
        ev.clientY - rect.top,
        rect.width,
        rect.height
      );
      setEntryEdge(edge);
    }
    setHovered(false);
    magX.set(0);
    magY.set(0);
    skewX.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (item.onClick) {
      e.preventDefault();
      item.onClick();
    } else if (item.link === '#') {
      e.preventDefault();
    }
  };

  const durationSec = Math.max(8, 1200 / Math.max(10, speed));
  const repeatedItems = Array.from({ length: 6 });

  return (
    <div
      ref={itemRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ borderColor }}
      className={`relative flex-1 overflow-hidden text-center ${isLast ? '' : 'border-b'}`}
    >
      <a
        href={item.link}
        onClick={handleClick}
        target={item.external ? '_blank' : undefined}
        rel={item.external ? 'noopener noreferrer' : undefined}
        style={{ color: textColor }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-3 sm:px-5 py-2.5 sm:py-3.5 no-underline cursor-pointer select-none transition-opacity duration-200"
      >
        <motion.span
          style={{ x: magX, y: magY, skewX }}
          className="font-cinzel text-sm sm:text-xl md:text-2xl font-bold tracking-[0.04em] sm:tracking-[0.06em] uppercase max-w-full break-words leading-snug"
        >
          {item.text}
        </motion.span>
        {item.subtitle && (
          <span className="mt-0.5 font-garamond italic text-xs sm:text-base opacity-85 font-semibold max-w-full break-words">
            {item.subtitle}
          </span>
        )}
      </a>

      {/* Flowing Marquee Ribbon Overlay */}
      <motion.div
        initial={false}
        animate={{
          y: hovered ? '0%' : entryEdge === 'top' ? '-102%' : '102%',
        }}
        transition={{
          duration: 0.48,
          ease: [0.19, 1, 0.22, 1],
        }}
        style={{
          background: marqueeBgColor,
          color: marqueeTextColor,
        }}
        className="pointer-events-none absolute inset-0 z-20 flex items-center overflow-hidden shadow-inner"
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: durationSec,
          }}
          className="flex w-max items-center whitespace-nowrap will-change-transform"
        >
          {repeatedItems.map((_, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="font-cinzel text-lg sm:text-2xl md:text-3xl font-bold uppercase tracking-[0.08em] px-5 sm:px-7">
                {item.text}
              </span>
              <div
                className="w-24 sm:w-32 h-11 sm:h-13 rounded-full bg-cover bg-center mx-2 shadow-md border border-white/60 shrink-0"
                style={{ backgroundImage: `url(${item.image})` }}
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const FlowingMenu: React.FC<FlowingMenuProps> = ({
  items = [],
  speed = 60,
  stretch = 0.6,
  magnet = 0.25,
  followCursor = 0.4,
  textColor = '#3D251E',
  bgColor = 'rgba(255, 248, 237, 0.85)',
  marqueeBgColor = 'linear-gradient(90deg, #5C1F2B 0%, #8C3B2B 48%, #5C1F2B 100%)',
  marqueeTextColor = '#FFF8ED',
  borderColor = 'rgba(198, 155, 80, 0.35)',
  className = '',
}) => {
  return (
    <div
      style={{ background: bgColor, borderColor }}
      className={`w-full overflow-hidden rounded-2xl border shadow-sm flex flex-col ${className}`}
    >
      <nav className="flex flex-col w-full h-full">
        {items.map((item, idx) => (
          <MenuItem
            key={`${item.text}-${idx}`}
            item={item}
            speed={speed}
            stretch={stretch}
            magnet={magnet}
            followCursor={followCursor}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
            isLast={idx === items.length - 1}
          />
        ))}
      </nav>
    </div>
  );
};

export default FlowingMenu;

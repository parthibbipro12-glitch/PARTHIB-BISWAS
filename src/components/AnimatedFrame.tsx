import React, { useId } from 'react';

interface AnimatedFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  rx?: number;
  ry?: number;
  strokeWidth?: number;
  dashLength?: number;
  durationSec?: number;
  intensity?: 'normal' | 'highlight';
}

/**
 * Reusable luxury obsidian container ringed by a traveling glowing bronze SVG strip line.
 * Mirrors the Hero portrait animation and automatically respects prefers-reduced-motion.
 */
export const AnimatedFrame: React.FC<AnimatedFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
  rx = 3.2,
  ry = 4.6,
  strokeWidth = 2.4,
  dashLength = 22,
  durationSec,
  intensity = 'normal',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `strip-grad-${uid}`;
  const isHighlight = intensity === 'highlight';
  const gap = 100 - dashLength;
  const trailLen = Math.max(8, Math.round(dashLength * 0.45));
  const trailGap = 100 - trailLen;

  return (
    <div className={`relative p-[2px] ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-[1px] z-20 h-[calc(100%+2px)] w-[calc(100%+2px)] overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isHighlight ? '#fed7aa' : '#fdba74'} />
            <stop offset="48%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#d9823c" />
          </linearGradient>
        </defs>

        {/* Subtle resting bronze border track */}
        <rect
          x="0.4"
          y="0.4"
          width="99.2"
          height="99.2"
          rx={rx}
          ry={ry}
          fill="none"
          stroke={isHighlight ? 'rgba(251,146,60,0.34)' : 'rgba(217,130,60,0.24)'}
          strokeWidth="0.7"
          vectorEffect="non-scaling-stroke"
        />

        {/* Primary glowing traveling bronze strip */}
        <rect
          x="0.4"
          y="0.4"
          width="99.2"
          height="99.2"
          rx={rx}
          ry={ry}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={isHighlight ? strokeWidth + 0.4 : strokeWidth}
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${dashLength} ${gap}`}
          vectorEffect="non-scaling-stroke"
          style={durationSec ? { animationDuration: `${durationSec}s` } : undefined}
          className="animate-rect-strip drop-shadow-[0_0_8px_rgba(249,115,22,0.9)]"
        />

        {/* Opposite secondary trailing bronze pulse */}
        <rect
          x="0.4"
          y="0.4"
          width="99.2"
          height="99.2"
          rx={rx}
          ry={ry}
          fill="none"
          stroke={isHighlight ? 'rgba(253,186,116,0.7)' : 'rgba(251,146,60,0.48)'}
          strokeWidth={isHighlight ? 1.5 : 1.15}
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${trailLen} ${trailGap}`}
          strokeDashoffset="-50"
          vectorEffect="non-scaling-stroke"
          style={durationSec ? { animationDuration: `${durationSec}s` } : undefined}
          className="animate-rect-strip"
        />
      </svg>

      <div className={`relative z-10 ${innerClassName}`}>{children}</div>
    </div>
  );
};

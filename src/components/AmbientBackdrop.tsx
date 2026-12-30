import React from 'react';

const EMBERS = [
  { left: '8%', size: 'h-1.5 w-1.5', delay: '0s', dur: '14s' },
  { left: '19%', size: 'h-1 w-1', delay: '3s', dur: '17s' },
  { left: '34%', size: 'h-1.5 w-1.5', delay: '6s', dur: '15s' },
  { left: '48%', size: 'h-1 w-1', delay: '1.5s', dur: '19s' },
  { left: '63%', size: 'h-2 w-2', delay: '4.5s', dur: '16s' },
  { left: '76%', size: 'h-1 w-1', delay: '2s', dur: '18s' },
  { left: '89%', size: 'h-1.5 w-1.5', delay: '7s', dur: '13s' },
];

export const AmbientBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0b0e]"
  >
    {/* Crisp architectural grid lines fading subtly down the viewport */}
    <div
      className="absolute inset-0 opacity-[0.28]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(217, 130, 60, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 130, 60, 0.16) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
        maskImage:
          'radial-gradient(ellipse 90% 65% at 50% 8%, black 18%, transparent 82%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 90% 65% at 50% 8%, black 18%, transparent 82%)',
      }}
    />

    {/* Clearly visible drifting warm bronze radial spotlights */}
    <div className="animate-ambient-drift absolute -top-28 -right-24 h-[580px] w-[580px] rounded-full bg-radial from-[#f97316]/24 via-[#d9823c]/10 to-transparent blur-3xl" />
    <div className="animate-ambient-drift-reverse absolute -bottom-36 -left-28 h-[560px] w-[560px] rounded-full bg-radial from-[#d9823c]/18 via-[#f97316]/8 to-transparent blur-3xl" />

    {/* Floating warm bronze spark/ember particles */}
    {EMBERS.map((ember) => (
      <span
        key={ember.left}
        className={`animate-ember-rise absolute -bottom-4 rounded-full bg-[#fb923c] shadow-[0_0_12px_rgba(249,115,22,0.85)] ${ember.size}`}
        style={{
          left: ember.left,
          animationDelay: ember.delay,
          animationDuration: ember.dur,
        }}
      />
    ))}
  </div>
);

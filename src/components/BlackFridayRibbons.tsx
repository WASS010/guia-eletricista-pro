import React from 'react';

interface BlackFridayRibbonsProps {
  text?: string;
  variant?: 'divider' | 'fixed-corners';
  className?: string;
}

const REPETITIONS = 8;

function RibbonTrack({
  text,
  direction,
}: {
  text: string;
  direction: 'left' | 'right';
}) {
  const items = Array.from({ length: REPETITIONS }, (_, i) => i);

  return (
    <div
      className={`bf-track ${direction === 'left' ? 'bf-track--left' : 'bf-track--right'}`}
      aria-hidden="true"
    >
      {/* Bloco 1 + Bloco 2 duplicados para loop infinito sem pulo (0% -> -50%) */}
      {[0, 1].map((copyIndex) => (
        <div key={copyIndex} className="flex items-center">
          {items.map((idx) => (
            <span key={`${copyIndex}-${idx}`} className="bf-item">
              <span>{text}</span>
              <span className="bf-dot-icon" aria-hidden="true" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function BlackFridayRibbons({
  text = 'OFERTA BLACK FRIDAY',
  variant = 'divider',
  className = '',
}: BlackFridayRibbonsProps) {
  const wrapClass =
    variant === 'fixed-corners' ? 'bf-fixed-wrap' : 'bf-divider-wrap';

  return (
    <div className={`${wrapClass} ${className}`.trim()} aria-hidden="true">
      <div className="bf-ribbon bf-ribbon--black">
        <RibbonTrack text={text} direction="right" />
      </div>
      <div className="bf-ribbon bf-ribbon--orange">
        <RibbonTrack text={text} direction="left" />
      </div>
    </div>
  );
}

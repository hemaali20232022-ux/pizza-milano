import React from 'react';

interface MarqueeTickerProps {
  items: string[];
  variant?: 'maroon' | 'espresso';
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({
  items,
  variant = 'maroon',
}) => {
  const repeated = [...items, ...items];

  return (
    <div
      className={`marquee-bar marquee-${variant}`}
      aria-label="Pizza Milano Highlights"
    >
      {/* Keep inner track LTR so translateX(0 -> -50%) loops seamlessly even in RTL Arabic mode */}
      <div className="marquee-track" dir="ltr">
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`} className="marquee-item">
            <span className="marquee-text">{text}</span>
            <span className="marquee-star" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

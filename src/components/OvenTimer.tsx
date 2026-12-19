import React from 'react';

interface OvenTimerProps {
  progress: number; // 0 to 1
  label: string;
}

/**
 * Realistic round red-and-white mechanical kitchen timer inspired by Stage 4 of the reference video.
 */
export const OvenTimer: React.FC<OvenTimerProps> = ({ progress, label }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const remainingSeconds = Math.ceil((1 - clamped) * 15);
  const angleDeg = clamped * 360;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * clamped;

  return (
    <div className="oven-timer-card" aria-live="polite">
      <div className="oven-timer-dial">
        <svg viewBox="0 0 120 120" className="oven-timer-svg">
          {/* Outer metallic chrome bezel */}
          <circle cx="60" cy="60" r="56" fill="#d9d9d9" stroke="#8a8a8a" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="50" fill="#ffffff" stroke="#e5e5e5" strokeWidth="1.5" />

          {/* Red remaining wedge arc */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#c81e1e"
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 60 60)"
            opacity="0.88"
          />

          {/* 12 dial tick marks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            const x1 = 60 + Math.cos(rad) * 38;
            const y1 = 60 + Math.sin(rad) * 38;
            const x2 = 60 + Math.cos(rad) * 46;
            const y2 = 60 + Math.sin(rad) * 46;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#1f2937"
                strokeWidth={i % 3 === 0 ? '2.5' : '1.2'}
              />
            );
          })}

          {/* Rotating pointer hand */}
          <g transform={`rotate(${angleDeg} 60 60)`}>
            <line x1="60" y1="60" x2="60" y2="20" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
            <circle cx="60" cy="60" r="5.5" fill="#c81e1e" stroke="#ffffff" strokeWidth="1.5" />
          </g>
        </svg>
        <div className="oven-timer-readout">{remainingSeconds}s</div>
      </div>
      <span className="oven-timer-label">{label}</span>
    </div>
  );
};

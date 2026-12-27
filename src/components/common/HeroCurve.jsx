import { useId } from 'react';


export default function HeroCurve({
  fill = '#F8FAFC',
  size = 'md', // 'md' | 'lg'
  goldAccent = true,
  className = '',
}) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const strokeGradId = `af-curve-gold-${safeId}`;
  const glowGradId = `af-curve-glow-${safeId}`;

  const heightClass =
    size === 'lg'
      ? 'h-14 sm:h-20 lg:h-[6.5rem]'
      : 'h-12 sm:h-16 lg:h-20';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-px inset-x-0 z-[5] leading-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`block w-full ${heightClass}`}
      >
        <defs>
          <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.15" />
            <stop offset="28%" stopColor="#F3E3AC" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.95" />
            <stop offset="82%" stopColor="#F3E3AC" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id={glowGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.04" />
            <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F3E3AC" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Soft Ambient Gold Back Wave */}
        {goldAccent && (
          <path
            d="M0 54C260 112 520 118 800 66C1060 18 1270 16 1440 50V120H0V54Z"
            fill={`url(#${glowGradId})`}
          />
        )}

        {/* Delicate Translucent Silk Mid-Layer */}
        <path
          d="M0 64C240 116 540 114 820 68C1070 28 1275 26 1440 58V120H0V64Z"
          fill={fill}
          fillOpacity="0.32"
        />

        {/* Crisp Foreground Curve Matching Next Section Background */}
        <path
          d="M0 72C260 120 560 120 840 74C1090 34 1280 34 1440 66V121H0V72Z"
          fill={fill}
        />

        {/* Signature Tapered Gold Contour Ribbon Along the Curve */}
        {goldAccent && (
          <path
            d="M0 72C260 120 560 120 840 74C1090 34 1280 34 1440 66"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}

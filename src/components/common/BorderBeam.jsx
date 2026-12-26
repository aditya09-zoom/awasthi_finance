'use client';

/**
 * Reusable Gold Border Beam Overlay — AWASTHI FINANCE
 *
 * Uses CSS `mask-composite: exclude` + GPU-composited transform rotation
 * so the moving champagne-gold beam hugs rounded corners smoothly across
 * Chrome, Edge, Firefox, and Safari with zero layout shift and low GPU cost.
 *
 * Automatically softens on mobile and becomes a subtle static hairline when
 * `prefers-reduced-motion: reduce` is enabled.
 */
export default function BorderBeam({
  duration = 8,
  delay = 0,
  borderWidth = 1.5,
  colorFrom = '#D4AF37', // Premium Gold
  colorTo = '#F3E3AC', // Soft Champagne Gold
  reverse = false,
  className = '',
  style,
}) {
  const beamGradient = `conic-gradient(from 0deg, transparent 0deg, transparent 225deg, ${colorTo} 275deg, ${colorFrom} 312deg, #FFF3C4 334deg, ${colorTo} 348deg, transparent 360deg)`;

  return (
    <span
      aria-hidden="true"
      className={`af-border-beam ${reverse ? 'af-border-beam--reverse' : ''} ${className}`}
      style={{
        '--bb-border-width': `${borderWidth}px`,
        '--bb-duration': `${duration}s`,
        '--bb-delay': `${delay}s`,
        '--bb-gradient': beamGradient,
        ...style,
      }}
    >
      <span className="af-border-beam__spinner" />
    </span>
  );
}

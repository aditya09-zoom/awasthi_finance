'use client';

import BorderBeam from '@/components/common/BorderBeam';

/**
 * Reusable Card Wrapper with subtle AWASTHI FINANCE Gold Border Beam.
 *
 * Preserves existing card dimensions, hover elevation, shadow transitions,
 * rounded corners, and inner links/buttons (beam layer uses `pointer-events: none`).
 */
export default function BorderBeamCard({
  as: Component = 'div',
  children,
  className = '',
  duration = 8,
  delay = 0,
  borderWidth = 1.5,
  colorFrom = '#D4AF37',
  colorTo = '#F3E3AC',
  reverse = false,
  hoverLift = true,
  beamClassName = '',
  ...rest
}) {
  return (
    <Component
      className={`af-border-beam-card group relative cursor-pointer bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-gold/50 overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ${
        hoverLift ? 'hover:-translate-y-1' : ''
      } ${className}`}
      {...rest}
    >
      {children}
      <BorderBeam
        duration={duration}
        delay={delay}
        borderWidth={borderWidth}
        colorFrom={colorFrom}
        colorTo={colorTo}
        reverse={reverse}
        className={beamClassName}
      />
    </Component>
  );
}

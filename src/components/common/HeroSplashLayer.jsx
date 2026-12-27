'use client';

import SplashCursor from '@/components/common/SplashCursor';

export default function HeroSplashLayer({
  containerRef = null,
  intensity = 1,
  quality = 'high',
  intro = true,
  className = '',
  children,
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {children}
      <SplashCursor
        rainbow={false}
        size={1}
        force={1}
        swirl={3}
        trail={1}
        clickSplash
        colorSpeed={1}
        intensity={intensity}
        momentum={1}
        shading={1}
        glow={0}
        quality={quality}
        intro={intro}
        contained
        containerRef={containerRef}
      />
    </div>
  );
}

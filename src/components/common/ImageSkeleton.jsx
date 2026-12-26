'use client';

import { useState } from 'react';
import Image from 'next/image';

/**
 * Next.js Image wrapper with animated shimmer skeleton that smoothly disappears once loaded.
 * Prevents CLS via fixed aspect/dimensions and never displays skeleton indefinitely.
 */
export default function ImageSkeleton({
  src,
  alt,
  width = 1200,
  height = 750,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  className = '',
  wrapperClassName = '',
  imageFit = 'object-cover',
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 af-skeleton-shimmer z-10 pointer-events-none"
        />
      )}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`w-full h-full ${imageFit} transition-all duration-500 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.01]'
        } ${className}`}
      />
    </div>
  );
}

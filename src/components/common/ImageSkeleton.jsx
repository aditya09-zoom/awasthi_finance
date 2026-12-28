'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import Skeleton from '@/components/common/Skeleton';

/**
 * Optimized Next.js Image wrapper with wave skeleton loading & broken-image fallback.
 * - Priority / LCP images render immediately without opacity delay (`fetchPriority="high"`).
 * - Below-the-fold images lazy-load (`loading="lazy"`, `decoding="async"`).
 * - Prevents CLS via fixed aspect/dimensions.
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
  const [loaded, setLoaded] = useState(priority);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${wrapperClassName}`}>
      {!loaded && !hasError && (
        <Skeleton
          animation="wave"
          variant="rectangular"
          width="100%"
          height="100%"
          className="absolute inset-0 z-10 pointer-events-none"
        />
      )}

      {hasError ? (
        <div
          role="img"
          aria-label={alt || 'AWASTHI FINANCE visual'}
          className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-navy to-navy-dark text-gold/80 p-4 text-center"
        >
          <ShieldCheck className="w-8 h-8 mb-1.5" aria-hidden="true" />
          <span className="text-[11px] font-semibold text-slate-300 tracking-wide">
            AWASTHI FINANCE
          </span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          fetchPriority={priority ? 'high' : 'auto'}
          loading={priority ? undefined : 'lazy'}
          decoding="async"
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setHasError(true);
            setLoaded(true);
          }}
          className={`w-full h-full ${imageFit} transition-all duration-500 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.01]'
          } ${className}`}
        />
      )}
    </div>
  );
}

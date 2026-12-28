/**
 * Reusable Wave Skeleton Component — AWASTHI FINANCE
 *
 * Pure CSS GPU-composited wave animation (no MUI dependency required).
 * Supports `wave`, `pulse`, and `none` animations and `rectangular`,
 * `rounded`, `circular`, and `text` variants.
 */
export default function Skeleton({
  animation = 'wave', // 'wave' | 'pulse' | 'none'
  variant = 'rectangular', // 'rectangular' | 'rounded' | 'circular' | 'text'
  width,
  height,
  className = '',
  style = {},
}) {
  const variantClass =
    variant === 'circular'
      ? 'rounded-full'
      : variant === 'rounded'
        ? 'rounded-2xl'
        : variant === 'text'
          ? 'rounded-md h-4'
          : 'rounded-none';

  const animClass =
    animation === 'wave'
      ? 'af-skeleton-wave'
      : animation === 'pulse'
        ? 'animate-pulse bg-slate-200'
        : 'bg-slate-200';

  return (
    <span
      aria-hidden="true"
      className={`block relative overflow-hidden ${variantClass} ${animClass} ${className}`}
      style={{
        width: width ?? (variant === 'text' ? '100%' : undefined),
        height: height ?? undefined,
        ...style,
      }}
    />
  );
}

/**
 * Reusable Card Wave Skeleton matching BlogCard / LoanCard dimensions to prevent CLS.
 */
export function CardSkeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-card overflow-hidden flex flex-col ${className}`}
    >
      <Skeleton animation="wave" variant="rectangular" className="w-full aspect-[16/10] sm:aspect-[16/9]" />
      <div className="p-3 sm:p-5 lg:p-6 space-y-3 flex-1 flex flex-col">
        <div className="flex items-center gap-2">
          <Skeleton animation="wave" variant="text" width="32%" height={12} />
          <Skeleton animation="wave" variant="text" width="24%" height={12} />
        </div>
        <Skeleton animation="wave" variant="text" width="92%" height={18} />
        <Skeleton animation="wave" variant="text" width="70%" height={18} />
        <div className="space-y-1.5 pt-1 flex-1">
          <Skeleton animation="wave" variant="text" width="100%" height={13} />
          <Skeleton animation="wave" variant="text" width="84%" height={13} />
        </div>
        <div className="pt-3 border-t border-slate-100">
          <Skeleton animation="wave" variant="text" width="38%" height={14} />
        </div>
      </div>
    </div>
  );
}

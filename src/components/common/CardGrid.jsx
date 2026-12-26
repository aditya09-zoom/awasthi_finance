/**
 * Reusable Responsive Card Grid
 * Enforces the mandatory 2-column mobile grid across repeated card sections:
 * - Mobile (320px–767px): 2 equal-width columns
 * - Tablet (768px–1023px): 2 or 3 columns (variant-dependent)
 * - Desktop (1024px+): 3 or 4 columns (variant-dependent)
 */
const GRID_VARIANTS = {
  /** Standard 3-col desktop grid (Loan cards, Trust pillars, Related loans, Complementary services) */
  three: 'grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-7 items-stretch',
  /** 3-col starting at md (TrustBanner, Testimonials) */
  threeCompact: 'grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 items-stretch',
  /** 4-col desktop grid (Institutional Ecosystem, How It Works, Core Values) */
  four: 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch',
  /** 2-col desktop grid (Guides index, Partner categories on /partners) */
  two: 'grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-6 lg:gap-8 items-stretch',
};

export default function CardGrid({ variant = 'three', className = '', children }) {
  return (
    <div className={`${GRID_VARIANTS[variant] || GRID_VARIANTS.three} ${className}`}>
      {children}
    </div>
  );
}

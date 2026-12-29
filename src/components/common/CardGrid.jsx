const GRID_VARIANTS = {

  three: 'grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-7 items-stretch',

  threeCompact: 'grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 items-stretch',

  four: 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch',

  two: 'grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-6 lg:gap-8 items-stretch',
};

export default function CardGrid({ variant = 'three', className = '', children }) {
  return (
    <div className={`${GRID_VARIANTS[variant] || GRID_VARIANTS.three} ${className}`}>
      {children}
    </div>
  );
}

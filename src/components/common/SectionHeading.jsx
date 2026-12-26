/**
 * Center-Aligned Section Heading (Design & Alignment Rule #16)
 */
export default function SectionHeading({
  badge,
  title,
  subtitle,
  light = false,
  as: HeadingTag = 'h2',
  className = '',
}) {
  return (
    <div className={`max-w-3xl mx-auto text-center mb-12 sm:mb-14 ${className}`}>
      {badge && (
        <span
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4 ${
            light
              ? 'bg-gold/15 text-gold-light border border-gold/30'
              : 'bg-gold-muted text-navy border border-gold/40'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
          {badge}
        </span>
      )}
      <HeadingTag
        className={`font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </HeadingTag>
      <div className="w-16 h-1 bg-gold rounded-full mx-auto mt-4 mb-4" aria-hidden="true" />
      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-300' : 'text-slatepro'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

import HeroSplashLayer from '@/components/common/HeroSplashLayer';
import HeroCurve from '@/components/common/HeroCurve';
import HeroGlassVisual from '@/components/common/HeroGlassVisual';
import TextType from '@/components/common/TextType';

export default function PageHeroShell({
  breadcrumbs = null,
  badge = null,
  badgeIcon = null,
  title,
  typingPhrases = [],
  description = null,
  media = null,
  cards = [],
  curveFill = '#F8FAFC',
  compact = false,
  metaRow = null,
  children = null,
  ariaLabel,
  titleClassName = '',
  typingClassName = '',
}) {
  const hasVisual = Boolean(media?.src) || (Array.isArray(cards) && cards.length > 0);
  const paddingClass = compact
    ? 'pt-12 pb-24 sm:pt-16 sm:pb-28 lg:pt-16 lg:pb-32'
    : 'pt-14 pb-28 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36';

  return (
    <section
      aria-label={ariaLabel}
      className={`relative bg-[#0B1224] text-white overflow-hidden ${paddingClass}`}
    >

      <HeroSplashLayer>
        <div className="absolute -top-32 right-[18%] w-[26rem] h-[26rem] rounded-full bg-navy-light/55 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 w-[22rem] h-[22rem] rounded-full bg-gold/10 blur-3xl" />
      </HeroSplashLayer>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={
            hasVisual
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center'
              : 'max-w-3xl space-y-5'
          }
        >

          <div
            className={`${
              hasVisual ? 'lg:col-span-6' : ''
            } space-y-4 sm:space-y-5 text-center lg:text-left min-w-0`}
          >
            {breadcrumbs && <div className="hidden md:block mb-1">{breadcrumbs}</div>}

            {badge && (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/[0.06] text-gold-light border border-gold/35">
                {badgeIcon}
                <span>{badge}</span>
              </span>
            )}

            {metaRow && <div className="flex justify-center lg:justify-start">{metaRow}</div>}

            <h1
              className={`font-heading font-black tracking-[-0.03em] leading-[1.07] text-white [text-wrap:balance] ${
                compact
                  ? 'text-[clamp(1.9rem,3.6vw,3rem)]'
                  : 'text-[clamp(2.1rem,4.3vw,3.5rem)]'
              } ${titleClassName}`}
            >
              <span className="block text-white">{title}</span>
              {typingPhrases.length > 0 && (
                <TextType
                  text={typingPhrases}
                  typingSpeed={75}
                  pauseDuration={1500}
                  deletingSpeed={50}
                  deleteMode="backspace"
                  typeEffect="none"
                  mistakes={0}
                  cursorStyle="underscore"
                  cursorGlide
                  showCursor
                  cursorColor="#D4AF37"
                  prefixColor="currentColor"
                  cursorBlinkDuration={0.5}
                  cursorCharacter="_"
                  prefix=""
                  className={`block text-gold font-bold mt-2 leading-snug tracking-[-0.015em] ${
                    compact
                      ? 'text-[clamp(1.1rem,2vw,1.5rem)]'
                      : 'text-[clamp(1.2rem,2.3vw,1.85rem)]'
                  } ${typingClassName}`}
                />
              )}
            </h1>

            {description && (
              <p className="text-base sm:text-[1.0625rem] text-slate-300/90 leading-relaxed max-w-[52ch] mx-auto lg:mx-0 [text-wrap:pretty]">
                {description}
              </p>
            )}

            {children && <div className="hidden md:block pt-1 space-y-5">{children}</div>}
          </div>

          {hasVisual && (
            <div className="lg:col-span-6 min-w-0">
              <HeroGlassVisual media={media} cards={cards} />
            </div>
          )}
        </div>
      </div>

      <HeroCurve fill={curveFill} size="lg" />
    </section>
  );
}

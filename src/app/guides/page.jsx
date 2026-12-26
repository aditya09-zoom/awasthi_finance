import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import SectionHeading from '@/components/common/SectionHeading';
import CardGrid from '@/components/common/CardGrid';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { FINANCIAL_GUIDES } from '@/data/guides';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebPageSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';

export const metadata = buildPageMetadata('/guides');

export default function GuidesIndexPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('Financial Guides', '/guides');
  return (
    <div>
      <JsonLd
        data={buildWebPageSchema({
          pathname: '/guides',
          title: 'Financial Insights & Loan Planning Guides',
          description: metadata.description,
          pageType: 'CollectionPage',
        })}
      />
      <section className="relative bg-navy text-white pt-14 pb-24 sm:pt-16 sm:pb-28 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <Breadcrumbs items={breadcrumbs} light className="justify-center mb-2" />
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
            Financial Education
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="block text-white">Financial Insights &amp; Loan Planning Guides</span>
            <TextType
              text={HERO_TYPING_PHRASES.guides}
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
              className="block text-gold text-xl sm:text-2xl lg:text-3xl font-bold mt-2.5 leading-snug"
            />
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Objective, easy-to-follow guides designed to help you evaluate repayment tenures, LTV rules, and documentation checklists before borrowing.
          </p>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 84" fill="none" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0 32C280 88 560 84 840 44C1080 10 1280 8 1440 36V84H0V32Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Essential Reading"
            title="Explore Our Borrowing Guides"
            subtitle="Practical insights tailored for salaried professionals, homeowners, vehicle buyers, and business owners."
          />

          <CardGrid variant="two">
            {FINANCIAL_GUIDES.map((guide, idx) => (
              <BorderBeamCard
                key={guide.slug}
                as="article"
                duration={9.5}
                delay={-(idx * 2.1)}
                borderWidth={1.5}
                className="flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <ImageSkeleton
                    src={guide.image}
                    alt={guide.title}
                    width={1200}
                    height={750}
                    sizes="(max-width: 768px) 50vw, 50vw"
                    wrapperClassName="w-full h-full"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-6 lg:p-8 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 text-[10px] sm:text-xs font-semibold text-slatepro mb-2 sm:mb-3">
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gold-muted text-navy border border-gold/40 font-bold">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-dark" aria-hidden="true" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="font-heading text-xs sm:text-xl font-bold text-navy leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-[11px] sm:text-sm text-slatepro mt-1.5 sm:mt-3 leading-relaxed line-clamp-3 sm:line-clamp-none flex-1">
                    {guide.excerpt}
                  </p>
                  <div className="mt-3 sm:mt-6 pt-2.5 sm:pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/guides/${guide.slug}`}
                      aria-label={`Read guide: ${guide.title}`}
                      className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold text-navy group-hover:text-gold-dark"
                    >
                      <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-dark shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline">Read Full Guide</span>
                      <span className="sm:hidden">Read</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-dark shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </BorderBeamCard>
            ))}
          </CardGrid>
        </div>
      </section>

      <ContactCTASection />
    </div>
  );
}

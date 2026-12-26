import FAQHubClient from '@/components/common/FAQHubClient';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
import { ALL_FAQS } from '@/data/faq';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildFAQSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';

export const metadata = buildPageMetadata('/faq');

export default function FAQPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('Frequently Asked Questions', '/faq');
  return (
    <div>
      <JsonLd data={buildFAQSchema(ALL_FAQS)} />
      <section className="relative bg-navy text-white pt-14 pb-24 sm:pt-16 sm:pb-28 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <Breadcrumbs items={breadcrumbs} light className="justify-center mb-2" />
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
            Knowledge Center
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="block text-white">Frequently Asked Questions</span>
            <TextType
              text={HERO_TYPING_PHRASES.faq}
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
            Clear, accurate explanations across loan categories, eligibility preparation, EMI schedules, and overdraft interest calculations.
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
          <FAQHubClient />
        </div>
      </section>

      <ContactCTASection />
    </div>
  );
}

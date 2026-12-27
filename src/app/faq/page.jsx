import FAQHubClient from '@/components/common/FAQHubClient';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import PageHeroShell from '@/components/common/PageHeroShell';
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
      <PageHeroShell
        ariaLabel="Frequently Asked Questions Hero"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge="Knowledge Center"
        title="Frequently Asked Questions"
        typingPhrases={HERO_TYPING_PHRASES.faq}
        description="Clear, accurate explanations across loan categories, eligibility preparation, EMI schedules, and overdraft interest calculations."
        media={{
          src: '/images/advantages/transparent-communication.webp',
          alt: 'Brass magnifying glass and navy fountain pen representing clear, transparent financial answers',
          caption: 'Knowledge Center',
          tag: 'Clear Answers',
          iconName: 'HelpCircle',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
      />

      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <FAQHubClient />
        </div>
      </section>

      <ContactCTASection />
    </div>
  );
}

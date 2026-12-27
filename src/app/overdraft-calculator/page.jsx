import Link from 'next/link';
import { Calculator, ArrowRight } from 'lucide-react';
import OverdraftCalculator from '@/components/calculators/OverdraftCalculator';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import RelatedPages from '@/components/seo/RelatedPages';
import RelatedArticles from '@/components/seo/RelatedArticles';
import JsonLd from '@/components/seo/JsonLd';
import PageHeroShell from '@/components/common/PageHeroShell';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { ContactCTASection, FAQPreviewSection } from '@/components/home/HomeBottomSections';
import { ALL_FAQS } from '@/data/faq';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebAppCalculatorSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { getRelatedPages, getRelatedGuides } from '@/lib/seo/internalLinks';

export const metadata = buildPageMetadata('/overdraft-calculator');

export default function OverdraftCalculatorPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('Overdraft Interest Calculator', '/overdraft-calculator');
  return (
    <div>
      <JsonLd
        data={buildWebAppCalculatorSchema({
          name: 'AWASTHI FINANCE Overdraft Interest Calculator',
          description: metadata.description,
          pathname: '/overdraft-calculator',
          image: '/images/services/overdraft-calculator.webp',
        })}
      />
      {/* Header Banner Matching Homepage Design & Layout */}
      <PageHeroShell
        ariaLabel="Overdraft Interest Calculator Hero"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge="Daily Working-Capital & Credit Line Planner"
        title="Overdraft Interest Calculator"
        typingPhrases={HERO_TYPING_PHRASES.overdraftCalculator}
        description="Unlike fixed-EMI term loans, an Overdraft charges daily interest strictly on the exact balance utilized for the exact days drawn. Model constant draws, gradual daily paydowns, or fluctuating working-capital slices below."
        media={{
          src: '/images/services/overdraft-calculator.webp',
          alt: '3D corporate revolving overdraft limit and daily balance step-down illustration',
          caption: 'Daily Utilization Planner',
          tag: 'Live Tool',
          iconName: 'Layers',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
      >
        <Link
          href="/emi-calculator"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold hover:text-gold-light"
        >
          <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Comparing against a fixed-installment loan? Open Loan EMI Calculator</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </PageHeroShell>

      {/* Interactive Overdraft Calculator */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <OverdraftCalculator />
        </div>
      </section>

      <RelatedPages
        title="Credit Lines That Support Daily Interest Utilization"
        pages={getRelatedPages('/overdraft-calculator')}
      />
      <RelatedArticles
        title="Recommended Reading on Asset-Backed & Working Capital Credit"
        guides={getRelatedGuides('/overdraft-calculator')}
      />
      <FAQPreviewSection
        badge="Overdraft FAQs"
        title="Frequently Asked Questions About Overdraft Interest"
        subtitle="Clear explanations of daily 365-day interest calculation, utilization slices, and term-loan differences."
        items={ALL_FAQS.filter(
          (f) =>
            f.category === 'Calculators' ||
            f.category === 'Business & Overdraft' ||
            f.id === 'faq-2'
        ).slice(0, 5)}
      />
      <ContactCTASection />
    </div>
  );
}

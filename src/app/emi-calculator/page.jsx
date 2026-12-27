import Link from 'next/link';
import { Layers, ArrowRight } from 'lucide-react';
import EMICalculator from '@/components/calculators/EMICalculator';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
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

export const metadata = buildPageMetadata('/emi-calculator');

export default function EMICalculatorPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('Loan EMI Calculator', '/emi-calculator');
  return (
    <div>
      <JsonLd
        data={buildWebAppCalculatorSchema({
          name: 'AWASTHI FINANCE Loan EMI Calculator',
          description: metadata.description,
          pathname: '/emi-calculator',
          image: '/images/services/emi-calculator.webp',
        })}
      />
      {/* Header Banner Matching Homepage Design & Layout */}
      <PageHeroShell
        ariaLabel="Loan EMI Calculator Hero"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge="Reducing-Balance Repayment Planner"
        title="Loan EMI Calculator"
        typingPhrases={HERO_TYPING_PHRASES.emiCalculator}
        description="Estimate your Equated Monthly Installment (EMI), total interest payable, and complete year-wise & month-wise repayment schedule across Personal, Home, Car, Education, Business, and Property loans."
        media={{
          src: '/images/services/emi-calculator.webp',
          alt: '3D EMI donut chart and repayment slider financial planning illustration',
          caption: 'Reducing-Balance Planner',
          tag: 'Live Tool',
          iconName: 'Calculator',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
      >
        <Link
          href="/overdraft-calculator"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold hover:text-gold-light"
        >
          <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Need flexible daily credit instead? Switch to Overdraft Calculator</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </PageHeroShell>

      {/* Interactive Calculator */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <EMICalculator />
        </div>
      </section>

      {/* Formula & Methodology Explanation */}
      <section className="py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Mathematical Transparency"
            title="How Reducing-Balance EMI Is Calculated"
            subtitle="Understanding the standard banking formula behind every figure in your amortization table."
          />

          <div className="max-w-3xl mx-auto bg-surface rounded-3xl p-6 sm:p-8 border border-slate-200/90 space-y-4 text-sm sm:text-base text-slatepro-dark">
            <div className="p-4 rounded-2xl bg-navy text-white text-center font-mono text-sm sm:text-base border border-gold/40">
              EMI = [ P × r × (1 + r)^n ] ÷ [ (1 + r)^n − 1 ]
            </div>
            <ul className="space-y-2 list-disc pl-5 text-sm leading-relaxed" role="list">
              <li>
                <strong className="text-navy">P (Principal Amount):</strong> The initial loan quantum sanctioned.
              </li>
              <li>
                <strong className="text-navy">r (Monthly Interest Rate):</strong> Annual interest rate divided by 12 months and 100 (<code>Annual Rate ÷ 12 ÷ 100</code>). When <code>r = 0%</code>, EMI equals <code>P ÷ n</code>.
              </li>
              <li>
                <strong className="text-navy">n (Number of Installments):</strong> Total monthly payments across the selected tenure in months or years.
              </li>
            </ul>
            <div className="pt-2 text-center">
              <Button href="/services" variant="outline" size="sm">
                <span>Explore Loan Categories</span>
                <ArrowRight className="w-4 h-4 text-gold-dark" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages
        title="Apply This Repayment Structure to Your Loan"
        pages={getRelatedPages('/emi-calculator')}
      />
      <RelatedArticles
        title="Guides on Managing Loan Tenure & EMIs"
        guides={getRelatedGuides('/emi-calculator')}
      />
      <FAQPreviewSection
        badge="Calculator FAQs"
        title="Frequently Asked Questions About EMIs & Loans"
        subtitle="Answers covering reducing-balance EMI formulas, zero-interest calculations, and loan planning."
        items={ALL_FAQS.filter(
          (f) => f.category === 'Calculators' || f.featuredOnHome
        ).slice(0, 5)}
      />
      <ContactCTASection />
    </div>
  );
}

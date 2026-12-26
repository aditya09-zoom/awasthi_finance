import Link from 'next/link';
import { Layers, ArrowRight } from 'lucide-react';
import EMICalculator from '@/components/calculators/EMICalculator';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import RelatedPages from '@/components/seo/RelatedPages';
import RelatedArticles from '@/components/seo/RelatedArticles';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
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
      {/* Header Banner */}
      <section className="relative bg-navy text-white pt-12 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={breadcrumbs} light className="mb-5 justify-center lg:justify-start" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
                Reducing-Balance Repayment Planner
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                <span className="block text-white">Loan EMI Calculator</span>
                <TextType
                  text={HERO_TYPING_PHRASES.emiCalculator}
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
                  className="block text-gold text-xl sm:text-2xl lg:text-3xl font-bold mt-2 leading-snug"
                />
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Estimate your Equated Monthly Installment (EMI), total interest payable, and complete year-wise &amp; month-wise repayment schedule across Personal, Home, Car, Education, Business, and Property loans.
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/overdraft-calculator"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold hover:text-gold-light"
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Need flexible daily credit instead? Switch to Overdraft Calculator</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-xl">
                <ImageSkeleton
                  src="/images/services/emi-calculator.webp"
                  alt="3D EMI donut chart and repayment slider financial planning illustration"
                  width={1200}
                  height={750}
                  priority
                  sizes="33vw"
                  wrapperClassName="aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 72" fill="none" className="w-full h-10 sm:h-14" preserveAspectRatio="none">
            <path d="M0 24C320 74 640 72 960 36C1180 12 1340 12 1440 28V72H0V24Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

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
      <ContactCTASection />
    </div>
  );
}

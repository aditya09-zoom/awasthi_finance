import Link from 'next/link';
import { Calculator, ArrowRight } from 'lucide-react';
import OverdraftCalculator from '@/components/calculators/OverdraftCalculator';
import ImageSkeleton from '@/components/common/ImageSkeleton';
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
      {/* Header Banner */}
      <section className="relative bg-navy text-white pt-12 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={breadcrumbs} light className="mb-5 justify-center lg:justify-start" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
                Daily Working-Capital &amp; Credit Line Planner
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                <span className="block text-white">Overdraft Interest Calculator</span>
                <TextType
                  text={HERO_TYPING_PHRASES.overdraftCalculator}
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
                Unlike fixed-EMI term loans, an Overdraft charges daily interest strictly on the exact balance utilized for the exact days drawn. Model constant draws, gradual daily paydowns, or fluctuating working-capital slices below.
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold hover:text-gold-light"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Comparing against a fixed-installment loan? Open Loan EMI Calculator</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-xl">
                <ImageSkeleton
                  src="/images/services/overdraft-calculator.webp"
                  alt="3D corporate revolving overdraft limit and daily balance step-down illustration"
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
      <ContactCTASection />
    </div>
  );
}

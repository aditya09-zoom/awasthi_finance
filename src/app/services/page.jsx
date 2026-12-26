import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import CardGrid from '@/components/common/CardGrid';
import ServicesCatalogClient from '@/components/loans/ServicesCatalogClient';
import IconMapper from '@/components/common/IconMapper';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import FAQAccordion from '@/components/common/FAQAccordion';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { COMPLEMENTARY_SERVICES } from '@/data/services';
import { ALL_FAQS } from '@/data/faq';
import {
  HowItWorksSection,
  ContactCTASection,
} from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebPageSchema, buildFAQSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';

export const metadata = buildPageMetadata('/services');

export default function ServicesPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('All Loan Services', '/services');
  return (
    <div>
      <JsonLd
        data={[
          buildWebPageSchema({
            pathname: '/services',
            title: 'All Loan & Financial Services — AWASTHI FINANCE',
            description: metadata.description,
            pageType: 'CollectionPage',
          }),
          buildFAQSchema(ALL_FAQS.slice(0, 6)),
        ]}
      />
      {/* Hero */}
      <section className="relative bg-navy text-white pt-14 pb-24 sm:pt-16 sm:pb-28 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
          <Breadcrumbs items={breadcrumbs} light className="justify-center mb-2" />
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
            Complete Service Directory
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <span className="block text-white">Comprehensive Financial &amp; Loan Solutions</span>
            <TextType
              text={HERO_TYPING_PHRASES.services}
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
            Explore dedicated guides, eligibility checklists, required documents, and repayment planning tools across personal, housing, vehicle, academic, and enterprise credit categories.
          </p>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 84" fill="none" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0 32C280 88 560 84 840 44C1080 10 1280 8 1440 36V84H0V32Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

      {/* Main Filterable Catalog */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="8 Core Loan Programs"
            title="Select a Loan Category to View Full Details"
            subtitle="Filter by need or click into any dedicated product guide for complete documentation checklists."
          />
          <ServicesCatalogClient />
        </div>
      </section>

      {/* Complementary Credit & Protection Advisory (Preserving Credit Card, Overdraft & Insurance from reference) */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Additional Financial Guidance"
            title="Revolving Credit, Cards & Protection Planning"
            subtitle="Complementary advisory services to support holistic household and working-capital resilience."
          />
          <CardGrid variant="threeCompact">
            {COMPLEMENTARY_SERVICES.map((item, idx) => (
              <BorderBeamCard
                key={item.id}
                duration={9}
                delay={-(idx * 2.2)}
                borderWidth={1.5}
                className={`p-4 sm:p-7 flex flex-col justify-between ${
                  COMPLEMENTARY_SERVICES.length === 3 && idx === 2
                    ? 'col-span-2 md:col-span-1'
                    : ''
                }`}
              >
                <div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-navy text-gold flex items-center justify-center mb-3 sm:mb-5">
                    <IconMapper name={item.iconName} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gold-dark">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-sm sm:text-xl font-bold text-navy mt-1 sm:mt-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slatepro mt-1.5 sm:mt-2.5 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <Link
                  href={item.ctaHref}
                  className="mt-4 sm:mt-6 inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold text-navy hover:text-gold-dark"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-dark shrink-0" aria-hidden="true" />
                </Link>
              </BorderBeamCard>
            ))}
          </CardGrid>
        </div>
      </section>

      <HowItWorksSection />

      {/* Services FAQs */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Service Clarifications"
            title="Questions About Our Loan Services"
            subtitle="Answers covering our credit offerings, process, and lender appraisal disclosures."
          />
          <FAQAccordion items={ALL_FAQS.slice(0, 6)} />
        </div>
      </section>

      <ContactCTASection />
    </div>
  );
}

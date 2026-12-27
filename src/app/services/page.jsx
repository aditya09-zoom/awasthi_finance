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
import PageHeroShell from '@/components/common/PageHeroShell';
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
      {/* Hero Matching Homepage Design & Layout */}
      <PageHeroShell
        ariaLabel="Loan Services Hero"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge="Complete Service Directory"
        title="Comprehensive Financial & Loan Solutions"
        typingPhrases={HERO_TYPING_PHRASES.services}
        description="Explore dedicated guides, eligibility checklists, required documents, and repayment planning tools across personal, housing, vehicle, academic, and enterprise credit categories."
        media={{
          src: '/images/advantages/multiple-loan-options.webp',
          alt: 'Grand corporate navy and gold atrium representing diverse loan options under one roof',
          caption: 'All Loan Categories',
          tag: '8 Programs',
          iconName: 'Layers',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
      />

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

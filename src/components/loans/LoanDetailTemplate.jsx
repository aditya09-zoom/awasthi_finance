'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  FileText,
  Calculator,
  ArrowRight,
  ShieldAlert,
  Layers,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import SectionHeading from '@/components/common/SectionHeading';
import CardGrid from '@/components/common/CardGrid';
import FAQAccordion from '@/components/common/FAQAccordion';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import IconMapper from '@/components/common/IconMapper';
import PageHeroShell from '@/components/common/PageHeroShell';
import { LOAN_HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { getWhatsAppUrl } from '@/data/contact';

export default function LoanDetailTemplate({ service }) {
  const [docTab, setDocTab] = useState(
    service.id === 'business-loan' ? 'selfEmployed' : 'salaried'
  );

  const waProductMessage = `Hello AWASTHI FINANCE, I would like guidance regarding ${service.title} options and documentation requirements.`;

  return (
    <div>
      <PageHeroShell
        ariaLabel={`${service.title} Hero`}
        breadcrumbs={
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-gold transition-colors">
              Loan Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold font-semibold">{service.title}</span>
          </nav>
        }
        badge={service.badge}
        badgeIcon={<IconMapper name={service.iconName} className="w-4 h-4 text-gold" />}
        title={service.title}
        typingPhrases={
          LOAN_HERO_TYPING_PHRASES[service.slug] || [
            service.heroTagline,
            `Flexible ${service.title} Solutions`,
          ]
        }
        media={{
          src: service.image,
          alt: service.imageAlt,
          caption: service.title,
          tag: service.category,
          iconName: service.iconName,
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
          <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/15">
            <p className="text-[11px] text-gold font-semibold uppercase tracking-wider">
              Typical Tenure Structure
            </p>
            <p className="text-xs sm:text-sm text-white mt-1 leading-snug">
              {service.typicalTenureNote}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/15">
            <p className="text-[11px] text-gold font-semibold uppercase tracking-wider">
              Facility Security Nature
            </p>
            <p className="text-xs sm:text-sm text-white mt-1 leading-snug">
              {service.securityType}
            </p>
          </div>
        </div>

        {/* <div className="flex flex-wrap items-center gap-3">
          <Button
            href={`/apply?type=${encodeURIComponent(service.title)}`}
            variant="gold"
            size="lg"
          >
            <span>Apply for {service.title}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button
            href={getWhatsAppUrl(waProductMessage)}
            external
            variant="whatsapp"
            size="lg"
          >
            <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </Button>
          <Button
            href={
              service.calculatorType === 'overdraft'
                ? '/overdraft-calculator'
                : '/emi-calculator'
            }
            variant="outlineLight"
            size="lg"
          >
            <Calculator className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>
              {service.calculatorType === 'overdraft'
                ? 'Overdraft Calculator'
                : 'Calculate EMI'}
            </span>
          </Button>
        </div> */}
      </PageHeroShell>

      {/* Key Highlights & Common Use Cases */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <SectionHeading
              badge="Key Benefits & Structure"
              title={`Why Explore ${service.title} Through AWASTHI FINANCE`}
              subtitle="Structured evaluation, clear documentation readiness, and transparent repayment modeling before you commit."
            />
            <CardGrid variant="three">
              {service.keyHighlights.map((point, idx) => (
                <BorderBeamCard
                  key={point}
                  duration={9.5}
                  delay={-(idx * 1.4)}
                  borderWidth={1.5}
                  className="h-full p-3.5 sm:p-6 flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5"
                >
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-base font-medium text-navy leading-relaxed">
                    {point}
                  </p>
                </BorderBeamCard>
              ))}
            </CardGrid>
          </Reveal>

          {/* Common Financial Use Cases */}
          <Reveal>
            <SectionHeading
              badge="Practical Applications"
              title={`Common ${service.title} Use Cases`}
              subtitle="Tailored scenarios where this credit structure supports personal or business financial objectives."
            />
            <CardGrid variant={service.useCases.length === 4 ? 'four' : 'three'}>
              {service.useCases.map((uc, idx) =>
                uc.image ? (
                  <BorderBeamCard
                    key={uc.title}
                    duration={9.5}
                    delay={-(idx * 1.6)}
                    borderWidth={1.5}
                    className="h-full flex flex-col"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 shrink-0">
                      <ImageSkeleton
                        src={uc.image}
                        alt={uc.imageAlt || uc.title}
                        width={960}
                        height={600}
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                        wrapperClassName="w-full h-full"
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3.5 sm:p-5 lg:p-6 flex-1 flex flex-col">
                      <h3 className="font-heading text-xs sm:text-base lg:text-lg font-bold text-navy leading-snug">
                        {uc.title}
                      </h3>
                      <p className="text-[11px] sm:text-sm text-slatepro mt-1.5 sm:mt-2 leading-relaxed flex-1">
                        {uc.desc}
                      </p>
                    </div>
                  </BorderBeamCard>
                ) : (
                  <BorderBeamCard
                    key={uc.title}
                    duration={9.5}
                    delay={-(idx * 1.6)}
                    borderWidth={1.5}
                    className="h-full p-4 sm:p-6 lg:p-7 flex flex-col"
                  >
                    <h3 className="font-heading text-sm sm:text-lg font-bold text-navy leading-snug">{uc.title}</h3>
                    <p className="text-xs sm:text-sm text-slatepro mt-1.5 sm:mt-2 leading-relaxed">{uc.desc}</p>
                  </BorderBeamCard>
                )
              )}
            </CardGrid>
          </Reveal>
        </div>
      </section>

      {/* General Eligibility & Documentation Checklist */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Preparation Checklist"
            title="General Eligibility Factors & Required Documents"
            subtitle="Organizing complete KYC and income records ahead of time ensures smoother appraisal with regulated banks and NBFCs."
            className="!mb-8 sm:!mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
            {/* Eligibility Factors — Left Slide-In */}
            <Reveal direction="left" className="lg:col-span-5 flex flex-col">
              <div className="flex-1 bg-navy text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 shadow-card-hover border border-gold/30 flex flex-col justify-between gap-4 min-w-0">
              <div className="space-y-3.5 sm:space-y-4">
                <h3 className="font-heading text-base sm:text-xl font-bold text-gold">
                  Standard Assessment Factors
                </h3>
                <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-slate-200" role="list">
                  {service.eligibilityFactors.map((factor) => (
                    <li key={factor} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gold shrink-0 mt-1.5 sm:mt-2" aria-hidden="true" />
                      <span className="leading-relaxed">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-[11px] sm:text-xs text-slate-300 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  Exact age limits, minimum income thresholds, LTV margins, and interest rates depend on the specific Bank or NBFC’s active credit policy and applicant profile.
                </span>
              </div>
              </div>
            </Reveal>

            {/* Required Documents Tabs — Right Slide-In */}
            <Reveal direction="right" delay={0.08} className="lg:col-span-7 flex flex-col">
              <div className="flex-1 bg-surface rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 border border-slate-200/90 flex flex-col justify-between gap-4 sm:gap-5 min-w-0">
              <div className="space-y-3.5 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="font-heading text-base sm:text-xl font-bold text-navy flex items-center gap-2">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-gold-dark shrink-0" aria-hidden="true" />
                    <span>Indicative Document Checklist</span>
                  </h3>

                  <div
                    role="group"
                    aria-label="Applicant profile document selector"
                    className="grid grid-cols-2 sm:inline-flex rounded-xl bg-white p-1 border border-slate-200 w-full sm:w-auto"
                  >
                    <button
                      type="button"
                      aria-pressed={docTab === 'salaried'}
                      onClick={() => setDocTab('salaried')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-colors text-center ${
                        docTab === 'salaried'
                          ? 'bg-navy text-gold shadow-xs'
                          : 'text-slatepro hover:text-navy'
                      }`}
                    >
                      Salaried Profile
                    </button>
                    <button
                      type="button"
                      aria-pressed={docTab === 'selfEmployed'}
                      onClick={() => setDocTab('selfEmployed')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-colors text-center ${
                        docTab === 'selfEmployed'
                          ? 'bg-navy text-gold shadow-xs'
                          : 'text-slatepro hover:text-navy'
                      }`}
                    >
                      Self-Employed
                    </button>
                  </div>
                </div>

                <ul className="space-y-2.5" role="list">
                  {(service.requiredDocuments[docTab] || []).map((doc) => (
                    <li
                      key={doc}
                      className="bg-white p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/80 flex items-start gap-2.5 text-xs sm:text-sm text-navy"
                    >
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-relaxed">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <Button href="/emi-calculator" variant="navy" size="sm" className="w-full sm:w-auto">
                  <Calculator className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Model Monthly EMI</span>
                </Button>
                <Button href="/overdraft-calculator" variant="outline" size="sm" className="w-full sm:w-auto">
                  <Layers className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                  <span>Compare Overdraft Interest</span>
                </Button>
              </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Product FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-16 sm:py-20 bg-surface">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Product Clarifications"
              title={`${service.title} — Frequently Asked Questions`}
              subtitle="Clear, straightforward answers to help you plan confidently."
            />
            <FAQAccordion items={service.faqs} />
            <div className="text-center mt-10">
              <Button href="/faq" variant="outline">
                <span>Browse All Financial FAQs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Related Loan Solutions removed from client template in favor of SSR RelatedPages + RelatedArticles inside LoanPageShell */}
    </div>
  );
}

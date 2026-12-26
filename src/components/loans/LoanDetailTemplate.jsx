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
import IconMapper from '@/components/common/IconMapper';
import TextType from '@/components/common/TextType';
import { LOAN_HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { getWhatsAppUrl } from '@/data/contact';

export default function LoanDetailTemplate({ service }) {
  const [docTab, setDocTab] = useState(
    service.id === 'business-loan' ? 'selfEmployed' : 'salaried'
  );

  const waProductMessage = `Hello AWASTHI FINANCE, I would like guidance regarding ${service.title} options and documentation requirements.`;

  return (
    <div>
      {/* Product Hero with Curved Wave Edge */}
      <section className="relative bg-navy text-white pt-12 pb-24 sm:pt-16 sm:pb-28 overflow-hidden">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-300 flex items-center gap-2">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
                <IconMapper name={service.iconName} className="w-4 h-4 text-gold" />
                <span>{service.badge}</span>
              </span>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                <span className="block text-white">{service.title}</span>
                <TextType
                  text={
                    LOAN_HERO_TYPING_PHRASES[service.slug] || [
                      service.heroTagline,
                      `Flexible ${service.title} Solutions`,
                    ]
                  }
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

              <p className="text-lg sm:text-xl text-gold-light font-medium leading-snug">
                {service.heroTagline}
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {service.overview}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-xs text-gold font-semibold uppercase tracking-wider">
                    Typical Tenure Structure
                  </p>
                  <p className="text-xs sm:text-sm text-white mt-1 leading-snug">
                    {service.typicalTenureNote}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-xs text-gold font-semibold uppercase tracking-wider">
                    Facility Security Nature
                  </p>
                  <p className="text-xs sm:text-sm text-white mt-1 leading-snug">
                    {service.securityType}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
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
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border-2 border-gold/40 shadow-2xl bg-navy-light">
                <ImageSkeleton
                  src={service.image}
                  alt={service.imageAlt}
                  width={1200}
                  height={750}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  wrapperClassName="aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Smooth SVG Wave Transition */}
        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-12 sm:h-16 lg:h-20 preserve-3d"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32C280 88 560 84 840 44C1080 10 1280 8 1440 36V84H0V32Z"
              fill="#F8FAFC"
            />
          </svg>
        </div>
      </section>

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
              {service.keyHighlights.map((point) => (
                <div
                  key={point}
                  className="bg-white rounded-2xl p-3.5 sm:p-6 border border-slate-200/90 shadow-card flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5"
                >
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-base font-medium text-navy leading-relaxed">
                    {point}
                  </p>
                </div>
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
            <CardGrid variant="three">
              {service.useCases.map((uc) => (
                <div
                  key={uc.title}
                  className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 border border-slate-200/90 shadow-card hover:border-gold/60 transition-colors"
                >
                  <h3 className="font-heading text-sm sm:text-lg font-bold text-navy leading-snug">{uc.title}</h3>
                  <p className="text-xs sm:text-sm text-slatepro mt-1.5 sm:mt-2 leading-relaxed">{uc.desc}</p>
                </div>
              ))}
            </CardGrid>
          </Reveal>
        </div>
      </section>

      {/* General Eligibility & Documentation Checklist */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Preparation Checklist"
            title="General Eligibility Factors & Required Documents"
            subtitle="Organizing complete KYC and income records ahead of time ensures smoother appraisal with regulated banks and NBFCs."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Eligibility Factors */}
            <div className="lg:col-span-5 bg-navy text-white rounded-3xl p-6 sm:p-8 shadow-card-hover border border-gold/30 space-y-5">
              <h3 className="font-heading text-xl font-bold text-gold">
                Standard Assessment Factors
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-200" role="list">
                {service.eligibilityFactors.map((factor) => (
                  <li key={factor} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-2" aria-hidden="true" />
                    <span className="leading-relaxed">{factor}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Exact age limits, minimum income thresholds, LTV margins, and interest rates depend on the specific Bank or NBFC’s active credit policy and applicant profile.
                </span>
              </div>
            </div>

            {/* Required Documents Tabs */}
            <div className="lg:col-span-7 bg-surface rounded-3xl p-6 sm:p-8 border border-slate-200/90 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-heading text-xl font-bold text-navy flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gold-dark" aria-hidden="true" />
                  <span>Indicative Document Checklist</span>
                </h3>

                <div
                  role="group"
                  aria-label="Applicant profile document selector"
                  className="inline-flex rounded-xl bg-white p-1 border border-slate-200"
                >
                  <button
                    type="button"
                    aria-pressed={docTab === 'salaried'}
                    onClick={() => setDocTab('salaried')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      docTab === 'salaried'
                        ? 'bg-navy text-gold'
                        : 'text-slatepro hover:text-navy'
                    }`}
                  >
                    Salaried Profile
                  </button>
                  <button
                    type="button"
                    aria-pressed={docTab === 'selfEmployed'}
                    onClick={() => setDocTab('selfEmployed')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      docTab === 'selfEmployed'
                        ? 'bg-navy text-gold'
                        : 'text-slatepro hover:text-navy'
                    }`}
                  >
                    Self-Employed / Business
                  </button>
                </div>
              </div>

              <ul className="space-y-3" role="list">
                {(service.requiredDocuments[docTab] || []).map((doc) => (
                  <li
                    key={doc}
                    className="bg-white p-4 rounded-2xl border border-slate-200/80 flex items-start gap-3 text-sm text-navy"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button href="/emi-calculator" variant="navy" size="md">
                  <Calculator className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Model Monthly EMI</span>
                </Button>
                <Button href="/overdraft-calculator" variant="outline" size="md">
                  <Layers className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                  <span>Compare Overdraft Interest</span>
                </Button>
              </div>
            </div>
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

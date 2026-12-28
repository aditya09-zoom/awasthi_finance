'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calculator,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import ContactEnquiryForm from '@/components/forms/ContactEnquiryForm';
import PageHeroShell from '@/components/common/PageHeroShell';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import BorderBeam from '@/components/common/BorderBeam';
import Reveal from '@/components/common/Reveal';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';

export default function ApplyPageClient() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') || '';
  const initialAmount = searchParams.get('amount') || '';
  const initialEmail = searchParams.get('email') || '';
  const initialMobile = searchParams.get('mobile') || '';

  return (
    <div>
      {/* Hero Matching Homepage Design & Layout */}
      <PageHeroShell
        ariaLabel="Start Loan Enquiry Hero"
        badge="Guided Loan Enquiry"
        title="Start Your Loan Enquiry"
        typingPhrases={HERO_TYPING_PHRASES.apply}
        description="Share your requirement below to initiate a transparent, obligation-free consultation and receive your tailored documentation checklist."
        media={{
          src: '/images/heroes/apply-desk.webp',
          alt: 'Private navy velvet consultation chair with leather planning notebook and gold pen for guided loan enquiries',
          caption: 'Guided Consultation',
          tag: 'Step-by-Step',
          iconName: 'FileCheck2',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
      />

      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <Reveal direction="left" className="lg:col-span-7">
              <ContactEnquiryForm
                defaultLoanType={initialType}
                defaultLoanAmount={initialAmount}
                defaultEmail={initialEmail}
                defaultMobile={initialMobile}
                heading="Loan Requirement Details"
                subheading="Validate your information below to launch a pre-filled WhatsApp enquiry directly with AWASTHI FINANCE."
              />
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-5 space-y-6">
              <BorderBeamCard duration={9.5} borderWidth={1.5} className="p-7 space-y-4">
                <h2 className="font-heading text-xl font-bold text-navy">
                  What Happens Next?
                </h2>
                <ol className="space-y-3.5 text-sm text-slatepro-dark" role="list">
                  {[
                    'Review and send the pre-filled WhatsApp enquiry generated from your form inputs.',
                    'Discuss repayment horizon, EMI comfort, and basic eligibility parameters with our advisory desk.',
                    'Receive an organized KYC, income, and asset checklist suited to your profile.',
                    'Proceed with formal application submission to an appropriate regulated Bank or NBFC.',
                  ].map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-navy text-gold font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </BorderBeamCard>

              <div className="af-border-beam-card group relative cursor-pointer bg-navy text-white rounded-3xl p-7 border border-gold/30 shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-1 space-y-4">
                <h3 className="font-heading text-lg font-bold text-gold">
                  Model Your Repayment First
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Want to compare tenure options or check daily working-capital overdraft costs before enquiring?
                </p>
                <div className="space-y-2.5 pt-1">
                  <Link
                    href="/emi-calculator"
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold text-white transition-colors"
                  >
                    <Calculator className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>Open Loan EMI Calculator</span>
                  </Link>
                  <Link
                    href="/overdraft-calculator"
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold text-white transition-colors"
                  >
                    <Layers className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>Open Daily Overdraft Calculator</span>
                  </Link>
                </div>
                <BorderBeam duration={9.5} delay={-3} borderWidth={1.5} />
              </div>

              <div className="p-5 rounded-2xl bg-gold-muted/70 border border-gold/40 text-xs text-navy flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Important Regulatory Note:</strong> Preparing or sending a loan enquiry does not guarantee loan sanction. Final credit approval, interest rates, and terms rest solely with the respective regulated Bank or NBFC.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

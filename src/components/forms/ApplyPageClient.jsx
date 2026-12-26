'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calculator,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import ContactEnquiryForm from '@/components/forms/ContactEnquiryForm';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';

export default function ApplyPageClient() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') || '';
  const initialAmount = searchParams.get('amount') || '';
  const initialEmail = searchParams.get('email') || '';
  const initialMobile = searchParams.get('mobile') || '';

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-navy text-white pt-14 pb-24 sm:pt-16 sm:pb-28 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
            Guided Loan Enquiry
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="block text-white">Start Your Loan Enquiry</span>
            <TextType
              text={HERO_TYPING_PHRASES.apply}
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
            Share your requirement below to initiate a transparent, obligation-free consultation and receive your tailored documentation checklist.
          </p>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 84" fill="none" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0 32C280 88 560 84 840 44C1080 10 1280 8 1440 36V84H0V32Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <ContactEnquiryForm
                defaultLoanType={initialType}
                defaultLoanAmount={initialAmount}
                defaultEmail={initialEmail}
                defaultMobile={initialMobile}
                heading="Loan Requirement Details"
                subheading="Validate your information below to launch a pre-filled WhatsApp enquiry directly with AWASTHI FINANCE."
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-card space-y-4">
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
              </div>

              <div className="bg-navy text-white rounded-3xl p-7 border border-gold/30 shadow-card space-y-4">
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
              </div>

              <div className="p-5 rounded-2xl bg-gold-muted/70 border border-gold/40 text-xs text-navy flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Important Regulatory Note:</strong> Preparing or sending a loan enquiry does not guarantee loan sanction. Final credit approval, interest rates, and terms rest solely with the respective regulated Bank or NBFC.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

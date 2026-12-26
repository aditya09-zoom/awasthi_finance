import { buildPageMetadata } from '@/lib/seo/metadata';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';

export const metadata = buildPageMetadata('/terms-conditions');

const TERMS = [
  {
    title: '1. Nature of Advisory & Facilitation Services',
    body: 'AWASTHI FINANCE provides financial guidance, repayment modeling tools, and loan documentation facilitation. AWASTHI FINANCE is not a deposit-taking bank and does not independently issue statutory credit sanctions.',
  },
  {
    title: '2. No Guarantee of Loan Approval or Specific Rates',
    body: 'Preparing an enquiry or receiving advisory assistance does not guarantee loan approval. Credit appraisal, final interest rates, processing fees, Loan-to-Value (LTV) limits, tenure, and disbursement timelines are determined exclusively at the sole discretion of the respective regulated Bank or NBFC.',
  },
  {
    title: '3. Financial Calculators Disclaimer',
    body: 'The EMI Calculator and Overdraft Calculator provided on this website use standard mathematical reducing-balance and 365-day daily-interest formulas for illustrative educational planning. Actual lender repayment schedules may vary slightly based on disbursement dates, broken-period interest, leap-year conventions, or lender-specific terms.',
  },
  {
    title: '4. Accuracy of Applicant Information',
    body: 'Users agree to provide truthful, accurate, and complete KYC, employment, and financial records when seeking loan facilitation. Any misrepresentation of documents may result in immediate rejection by lending institutions.',
  },
  {
    title: '5. Communication Consent',
    body: 'When you initiate contact with AWASTHI FINANCE via WhatsApp or telephone, you consent to receive responses and requested loan checklist guidance regarding your enquiry.',
  },
  {
    title: '6. Intellectual Property & Governing Law',
    body: 'All branding, logos, calculators, and original educational content on this website belong to AWASTHI FINANCE. Use of this website is governed by the applicable laws of India.',
  },
];

export default function TermsConditionsPage() {
  return (
    <div>
      <section className="bg-navy text-white py-14 sm:py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/20 text-gold-light border border-gold/40">
            Legal &amp; Compliance
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
            <span className="block text-white">Terms &amp; Conditions</span>
            <TextType
              text={HERO_TYPING_PHRASES.termsConditions}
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
              className="block text-gold text-lg sm:text-xl font-bold mt-2 leading-snug"
            />
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Important disclosures governing financial calculators and loan facilitation services.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card space-y-7">
            {TERMS.map((term) => (
              <div key={term.title} className="space-y-2">
                <h2 className="font-heading text-lg sm:text-xl font-bold text-navy">
                  {term.title}
                </h2>
                <p className="text-sm sm:text-base text-slatepro-dark leading-relaxed">
                  {term.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

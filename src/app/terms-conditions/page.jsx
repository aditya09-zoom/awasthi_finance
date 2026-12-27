import { buildPageMetadata } from '@/lib/seo/metadata';
import PageHeroShell from '@/components/common/PageHeroShell';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { FAQPreviewSection } from '@/components/home/HomeBottomSections';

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
      <PageHeroShell
        ariaLabel="Terms and Conditions Hero"
        badge="Legal & Compliance"
        title="Terms & Conditions"
        typingPhrases={HERO_TYPING_PHRASES.termsConditions}
        description="Important disclosures governing financial calculators and loan facilitation services."
        media={{
          src: '/images/heroes/terms-hero.webp',
          alt: 'Brushed gold balance scale in equilibrium beside navy leather folio and brass seal on dark marble',
          caption: 'Advisory Disclosures',
          tag: 'Compliance',
          iconName: 'Landmark',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
        compact
      />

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

      <FAQPreviewSection />
    </div>
  );
}

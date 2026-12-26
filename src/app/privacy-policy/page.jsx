import { buildPageMetadata } from '@/lib/seo/metadata';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';

export const metadata = buildPageMetadata('/privacy-policy');

const SECTIONS = [
  {
    title: '1. Overview & Commitment to Privacy',
    body: 'AWASTHI FINANCE ("we", "our", or "us") respects your privacy and is committed to handling any personal or financial requirement details shared with us transparently and responsibly.',
  },
  {
    title: '2. Information You Provide Voluntarily',
    body: 'When you prepare a loan or consultation enquiry using our website forms, you may enter your Full Name, 10-digit Mobile Number, Email Address, Loan Category, Required Loan Amount, and optional requirement notes. Our online enquiry form validates and formats these details locally in your browser to pre-fill a WhatsApp message via official wa.me links so that you remain in control before sending the message.',
  },
  {
    title: '3. How Enquiry Information Is Used',
    body: 'Once you voluntarily contact AWASTHI FINANCE via WhatsApp, telephone, or direct consultation, your information is used solely to understand your borrowing goals, share relevant documentation checklists, discuss repayment planning options, and assist you in preparing applications for regulated lending institutions (Banks / NBFCs) with your explicit consent.',
  },
  {
    title: '4. Information Sharing & No Sale of Data',
    body: 'We do not sell or rent personal contact details to unauthorized third parties. Financial dossiers are shared with participating regulated Banks or NBFCs strictly when you instruct and authorize us to facilitate a formal loan application on your behalf.',
  },
  {
    title: '5. Calculators & Local Processing',
    body: 'Values entered into our EMI Calculator and Overdraft Calculator are computed dynamically inside your browser for illustrative financial planning and are not transmitted to external databases.',
  },
  {
    title: '6. Policy Updates & Contact',
    body: 'We may update this Privacy Policy periodically to reflect operational or regulatory enhancements. For any privacy-related queries, please reach out through our Contact Us page.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      <section className="bg-navy text-white py-14 sm:py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/20 text-gold-light border border-gold/40">
            Legal &amp; Compliance
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
            <span className="block text-white">Privacy Policy</span>
            <TextType
              text={HERO_TYPING_PHRASES.privacyPolicy}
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
            How AWASTHI FINANCE safeguards transparency and user control across online enquiries.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card space-y-7">
            {SECTIONS.map((sec) => (
              <div key={sec.title} className="space-y-2">
                <h2 className="font-heading text-lg sm:text-xl font-bold text-navy">
                  {sec.title}
                </h2>
                <p className="text-sm sm:text-base text-slatepro-dark leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

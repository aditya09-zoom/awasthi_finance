import {
  ShieldCheck,
  Handshake,
  Users,
  Compass,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import SectionHeading from '@/components/common/SectionHeading';
import CardGrid from '@/components/common/CardGrid';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebPageSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';

export const metadata = buildPageMetadata('/about');

const CORE_VALUES = [
  {
    title: 'Uncompromising Integrity',
    description:
      'We communicate lending structures, eligibility criteria, and repayment costs truthfully—without exaggerated rate claims or approval guarantees.',
    Icon: ShieldCheck,
  },
  {
    title: 'Enduring Trust',
    description:
      'Every recommendation is grounded in sustainable debt-servicing comfort rather than short-term transaction pressure.',
    Icon: Handshake,
  },
  {
    title: 'Client-First Guidance',
    description:
      'Whether planning a first home, an academic degree, or MSME working capital, your household or business cash flow comes first.',
    Icon: Users,
  },
  {
    title: 'Analytical Precision',
    description:
      'We empower clients with mathematical reducing-balance EMI and daily overdraft modeling before any lender submission.',
    Icon: Compass,
  },
];

export default function AboutPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('About Us', '/about');
  return (
    <div>
      <JsonLd
        data={buildWebPageSchema({
          pathname: '/about',
          title: 'About AWASTHI FINANCE',
          description: metadata.description,
          pageType: 'AboutPage',
        })}
      />
      {/* Hero */}
      <section className="relative bg-navy text-white pt-14 pb-24 sm:pt-16 sm:pb-28 overflow-hidden">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={breadcrumbs} light className="mb-5 justify-center lg:justify-start" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
                About AWASTHI FINANCE
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                <span className="block text-white">Structured Financial Guidance Built on</span>
                <TextType
                  text={HERO_TYPING_PHRASES.about}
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
                  className="block text-gold mt-1"
                />
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                AWASTHI FINANCE serves individuals, salaried professionals, families, and growing business enterprises by simplifying how borrowers evaluate loan categories, model repayment commitments, and organize complete financial documentation.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <Button href="/services" variant="gold" size="lg">
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="outlineLight" size="lg">
                  <span>Connect With Us</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border-2 border-gold/40 shadow-2xl">
                <ImageSkeleton
                  src="/images/services/about-advisory.webp"
                  alt="AWASTHI FINANCE core pillars of trust, transparency, and structured financial guidance"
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

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 84" fill="none" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0 32C280 88 560 84 840 44C1080 10 1280 8 1440 36V84H0V32Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              badge="Our Mission"
              title="Empowering Smarter Borrowing Decisions"
              subtitle="We bridge the gap between complex credit structures and everyday clarity so you can approach financial milestones with confidence."
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-surface rounded-3xl p-7 sm:p-9 border border-slate-200/90 shadow-card space-y-4">
              <h3 className="font-heading text-2xl font-bold text-navy">
                Our Advisory Philosophy
              </h3>
              <p className="text-sm sm:text-base text-slatepro leading-relaxed">
                Navigating personal loans, residential mortgages, auto loans, academic credit, or working-capital facilities often feels overwhelming when paperwork checklists and amortization math are scattered across multiple sources.
              </p>
              <p className="text-sm sm:text-base text-slatepro leading-relaxed">
                At <strong>AWASTHI FINANCE</strong>, we organize the entire pre-application journey—helping borrowers compare fixed-EMI term structures against daily-interest overdraft lines, verify documentation readiness upfront, and approach regulated lending institutions with well-prepared enquiries.
              </p>
            </div>

            <div className="bg-navy text-white rounded-3xl p-7 sm:p-9 shadow-card-hover border border-gold/30 space-y-5">
              <h3 className="font-heading text-2xl font-bold text-gold">
                What Sets Our Approach Apart
              </h3>
              <ul className="space-y-3.5 text-sm sm:text-base text-slate-200" role="list">
                {[
                  'Comprehensive coverage across 8+ retail, asset-backed, and MSME credit categories',
                  'Real-time reducing-balance EMI and daily Overdraft calculation engines',
                  'Dedicated Salaried and Self-Employed documentation checklists on every loan page',
                  'Strict ethical policy: zero fabricated rates, zero fake reviews, zero false guarantees',
                  'Direct, customer-controlled WhatsApp and phone consultation workflow',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-surface border-t border-slate-200/70">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Guiding Principles"
            title="Our Core Values"
            subtitle="The principles that define every client interaction at AWASTHI FINANCE."
          />

          <CardGrid variant="four">
            {CORE_VALUES.map(({ title, description, Icon }, idx) => (
              <Reveal key={title} delay={idx * 0.06} className="h-full">
                <BorderBeamCard
                  duration={9}
                  delay={-(idx * 1.8)}
                  borderWidth={1.5}
                  className="h-full p-4 sm:p-6 lg:p-7 flex flex-col"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-navy text-gold flex items-center justify-center mb-3 sm:mb-5 shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-sm sm:text-lg font-bold text-navy leading-snug">{title}</h3>
                  <p className="text-xs sm:text-sm text-slatepro mt-1.5 sm:mt-2.5 leading-relaxed flex-1">{description}</p>
                </BorderBeamCard>
              </Reveal>
            ))}
          </CardGrid>
        </div>
      </section>

      <ContactCTASection />
    </div>
  );
}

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
import BorderBeam from '@/components/common/BorderBeam';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import PageHeroShell from '@/components/common/PageHeroShell';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { ContactCTASection, FAQPreviewSection } from '@/components/home/HomeBottomSections';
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
      {/* Hero Matching Homepage Design & Layout */}
      <PageHeroShell
        ariaLabel="About AWASTHI FINANCE Hero"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge="About AWASTHI FINANCE"
        title="Structured Financial Guidance Built on"
        typingPhrases={HERO_TYPING_PHRASES.about}
        description="AWASTHI FINANCE serves individuals, salaried professionals, families, and growing business enterprises by simplifying how borrowers evaluate loan categories, model repayment commitments, and organize complete financial documentation."
        media={{
          src: '/images/services/about-advisory.webp',
          alt: 'AWASTHI FINANCE core pillars of trust, transparency, and structured financial guidance',
          caption: 'Clarity & Trust First',
          tag: 'About Us',
          iconName: 'ShieldCheck',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#FFFFFF"
      >
        <div className="flex flex-wrap items-center gap-3.5">
          <Button href="/services" variant="gold" size="lg">
            <span>Explore Our Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button href="/contact" variant="outlineLight" size="lg">
            <span>Connect With Us</span>
          </Button>
        </div>
      </PageHeroShell>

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
            <Reveal direction="left" className="h-full">
              <BorderBeamCard duration={9.5} borderWidth={1.5} className="h-full bg-surface p-7 sm:p-9 space-y-4">
                <h3 className="font-heading text-2xl font-bold text-navy">
                  Our Advisory Philosophy
                </h3>
                <p className="text-sm sm:text-base text-slatepro leading-relaxed">
                  Navigating personal loans, residential mortgages, auto loans, academic credit, or working-capital facilities often feels overwhelming when paperwork checklists and amortization math are scattered across multiple sources.
                </p>
                <p className="text-sm sm:text-base text-slatepro leading-relaxed">
                  At <strong>AWASTHI FINANCE</strong>, we organize the entire pre-application journey—helping borrowers compare fixed-EMI term structures against daily-interest overdraft lines, verify documentation readiness upfront, and approach regulated lending institutions with well-prepared enquiries.
                </p>
              </BorderBeamCard>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="h-full">
              <div className="h-full af-border-beam-card group relative cursor-pointer bg-navy text-white rounded-2xl sm:rounded-3xl p-7 sm:p-9 shadow-card-hover border border-gold/30 overflow-hidden transition-all duration-300 hover:-translate-y-1 space-y-5">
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
                <BorderBeam duration={9.5} delay={-3} borderWidth={1.5} />
              </div>
            </Reveal>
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

      <FAQPreviewSection />
      <ContactCTASection />
    </div>
  );
}

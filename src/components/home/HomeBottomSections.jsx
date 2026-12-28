import {
  ArrowRight,
  ClipboardList,
  BarChart3,
  FolderCheck,
  Send,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import CardGrid from '@/components/common/CardGrid';
import Reveal from '@/components/common/Reveal';
import FAQAccordion from '@/components/common/FAQAccordion';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import BorderBeam from '@/components/common/BorderBeam';
import ContactCTAClient from '@/components/home/ContactCTAClient';
import {
  VERIFIED_PARTNERS,
  LENDING_INSTITUTION_CATEGORIES,
} from '@/data/partners';
import {
  VERIFIED_TESTIMONIALS,
  CLIENT_EXPERIENCE_COMMITMENTS,
} from '@/data/testimonials';
import { ALL_FAQS } from '@/data/faq';

/* 6F. Financial Partners Section */
export function PartnersSection() {
  return (
    <section className="py-16 sm:py-20 bg-surface border-t border-slate-200/70">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Institutional Lending Ecosystem"
            title="Regulated Lending Channels We Facilitate Across"
            subtitle="We help borrowers prepare structured applications tailored to regulated banking and NBFC evaluation frameworks."
          />
        </Reveal>

        {VERIFIED_PARTNERS.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {VERIFIED_PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-card flex flex-col items-center text-center"
              >
                <ImageSkeleton
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={200}
                  height={100}
                  imageFit="object-contain"
                  wrapperClassName="w-32 h-16 bg-transparent"
                />
                <p className="text-sm font-bold text-navy mt-3">{partner.name}</p>
                <p className="text-xs text-slatepro">{partner.category}</p>
              </div>
            ))}
          </div>
        ) : (
          <CardGrid variant="four">
            {LENDING_INSTITUTION_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.06} className="h-full">
                <BorderBeamCard
                  duration={9.5}
                  delay={-(idx * 2)}
                  borderWidth={1.5}
                  className="h-full flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <ImageSkeleton
                      src={cat.image}
                      alt={cat.imageAlt}
                      width={960}
                      height={600}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      wrapperClassName="w-full h-full"
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 sm:p-5 flex-1 flex items-center justify-center text-center">
                    <h3 className="font-heading text-xs sm:text-base lg:text-lg font-bold text-navy leading-snug">
                      {cat.title}
                    </h3>
                  </div>
                </BorderBeamCard>
              </Reveal>
            ))}
          </CardGrid>
        )}

        <div className="mt-10 text-center">
          <Button href="/partners" variant="outline" size="md">
            <span>Learn How Our Partner Facilitation Works</span>
            <ArrowRight className="w-4 h-4 text-gold-dark" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 6G. How It Works (4-Step Customer Journey) */
const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Share Your Requirement',
    description:
      'Outline your financing objective, desired loan category, and target amount through our guided enquiry form or WhatsApp desk.',
    Icon: ClipboardList,
  },
  {
    step: '02',
    title: 'Model EMI & Cash Flow',
    description:
      'Review monthly reducing-balance EMIs or daily overdraft utilization costs so your repayment commitment fits comfortably.',
    Icon: BarChart3,
  },
  {
    step: '03',
    title: 'Organize Documentation',
    description:
      'Assemble complete KYC, income filings, banking statements, and asset records using our tailored checklist guidance.',
    Icon: FolderCheck,
  },
  {
    step: '04',
    title: 'Lender Appraisal & Sanction',
    description:
      'Submit a well-structured dossier to the suitable regulated lending institution for verification, credit appraisal, and disbursement.',
    Icon: Send,
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-navy text-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            light
            badge="Simple 4-Step Journey"
            title="How AWASTHI FINANCE Assists You"
            subtitle="A clear, methodical process from initial repayment planning to complete application readiness."
          />
        </Reveal>

        <CardGrid variant="four">
          {JOURNEY_STEPS.map(({ step, title, description, Icon }, idx) => (
            <Reveal key={step} delay={idx * 0.07} className="h-full">
              <div className="af-border-beam-card group relative cursor-pointer h-full bg-navy-light/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 border border-white/10 hover:border-gold/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className="flex items-center justify-between mb-3.5 sm:mb-5">
                  <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gold text-navy flex items-center justify-center font-bold shadow-gold shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-2xl sm:text-3xl font-extrabold text-gold/35">
                    {step}
                  </span>
                </div>
                <h3 className="font-heading text-sm sm:text-lg font-bold text-white leading-snug">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2 sm:mt-2.5 flex-1">
                  {description}
                </p>
                <BorderBeam duration={9.5} delay={-(idx * 1.8)} borderWidth={1.5} />
              </div>
            </Reveal>
          ))}
        </CardGrid>

        <div className="mt-12 text-center">
          <Button href="/apply" variant="gold" size="lg">
            <span>Start Your Loan Enquiry</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 6H. Testimonials / Client Experience Section (Zero fabricated customer reviews!) */
export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge={VERIFIED_TESTIMONIALS.length > 0 ? 'Verified Client Feedback' : 'Our Client Charter'}
            title={
              VERIFIED_TESTIMONIALS.length > 0
                ? 'What Verified Clients Say'
                : 'The Client Experience Standards We Stand By'
            }
            subtitle={
              VERIFIED_TESTIMONIALS.length > 0
                ? 'Authentic experiences shared with written permission by AWASTHI FINANCE clients.'
                : 'We uphold strict authenticity—never publishing fabricated testimonials—and hold every consultation to three verifiable service standards.'
            }
          />
        </Reveal>

        {VERIFIED_TESTIMONIALS.length > 0 ? (
          <CardGrid variant="threeCompact">
            {VERIFIED_TESTIMONIALS.map((item, idx) => (
              <blockquote
                key={item.id}
                className={`bg-surface rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-slate-200/90 shadow-card flex flex-col justify-between ${
                  VERIFIED_TESTIMONIALS.length === 3 && idx === 2 ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <p className="text-xs sm:text-base text-navy leading-relaxed italic">
                  “{item.quote}”
                </p>
                <footer className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-200 flex items-center gap-3">
                  {item.avatar && (
                    <ImageSkeleton
                      src={item.avatar}
                      alt={item.name}
                      width={96}
                      height={96}
                      wrapperClassName="w-10 h-10 sm:w-12 sm:h-12 rounded-full shrink-0"
                    />
                  )}
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-navy">{item.name}</p>
                    <p className="text-[11px] sm:text-xs text-slatepro">
                      {item.role} • {item.loanCategory}
                    </p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </CardGrid>
        ) : (
          <CardGrid variant="threeCompact">
            {CLIENT_EXPERIENCE_COMMITMENTS.map((pillar, idx) => (
              <Reveal
                key={pillar.id}
                delay={idx * 0.07}
                className={`h-full ${
                  CLIENT_EXPERIENCE_COMMITMENTS.length === 3 && idx === 2
                    ? 'col-span-2 md:col-span-1'
                    : ''
                }`}
              >
                <BorderBeamCard
                  as="article"
                  duration={9}
                  delay={-(idx * 2.4)}
                  borderWidth={1.5}
                  className="h-full p-4 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-gold-muted text-navy border border-gold/40">
                      <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-dark shrink-0" aria-hidden="true" />
                      <span>{pillar.badge}</span>
                    </span>
                    <h3 className="font-heading text-sm sm:text-lg lg:text-xl font-bold text-navy mt-3 sm:mt-4 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slatepro leading-relaxed mt-2 sm:mt-3">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gold-dark">
                    {pillar.category}
                  </p>
                </BorderBeamCard>
              </Reveal>
            ))}
          </CardGrid>
        )}
      </div>
    </section>
  );
}

/* 6I. Homepage & Sitewide FAQ Preview */
export function FAQPreviewSection({
  badge = 'Common Questions',
  title = 'Frequently Asked Questions',
  subtitle = 'Straightforward answers about our loan guidance services, documentation readiness, and calculators.',
  items = null,
} = {}) {
  const faqItems =
    items && items.length > 0
      ? items
      : ALL_FAQS.filter((f) => f.featuredOnHome);

  return (
    <section className="py-16 sm:py-20 bg-surface border-t border-slate-200/70">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading badge={badge} title={title} subtitle={subtitle} />
        </Reveal>

        <FAQAccordion items={faqItems} />

        <div className="mt-10 text-center">
          <Button href="/faq" variant="navy" size="md">
            <span>View All Frequently Asked Questions</span>
            <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 6J. Bottom Contact CTA Banner */
export function ContactCTASection() {
  return <ContactCTAClient />;
}

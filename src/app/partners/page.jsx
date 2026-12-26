import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import CardGrid from '@/components/common/CardGrid';
import IconMapper from '@/components/common/IconMapper';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import Button from '@/components/common/Button';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import {
  VERIFIED_PARTNERS,
  LENDING_INSTITUTION_CATEGORIES,
  FACILITATION_DISCLOSURE,
} from '@/data/partners';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebPageSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';

export const metadata = buildPageMetadata('/partners');

export default function PartnersPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('Bank & Financial Partners', '/partners');
  return (
    <div>
      <JsonLd
        data={buildWebPageSchema({
          pathname: '/partners',
          title: 'Bank & Financial Partners — AWASTHI FINANCE',
          description: metadata.description,
        })}
      />
      {/* Hero */}
      <section className="relative bg-navy text-white pt-14 pb-24 sm:pt-16 sm:pb-28 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
          <Breadcrumbs items={breadcrumbs} light className="justify-center mb-2" />
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
            Institutional Ecosystem
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="block text-white">Bank &amp; Financial Institution Facilitation</span>
            <TextType
              text={HERO_TYPING_PHRASES.partners}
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
            Bridging borrowers and regulated financial institutions through structured pre-application guidance, repayment clarity, and complete documentation readiness.
          </p>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 84" fill="none" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0 32C280 88 560 84 840 44C1080 10 1280 8 1440 36V84H0V32Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

      {/* Verified Partner Logos (Only shown if verified logos are populated) OR Institutional Categories */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {VERIFIED_PARTNERS.length > 0 && (
            <div>
              <SectionHeading
                badge="Verified Empanelments"
                title="Verified Financial Partners"
                subtitle="Official institutional partnerships verified by AWASTHI FINANCE."
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {VERIFIED_PARTNERS.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card flex flex-col items-center text-center"
                  >
                    <ImageSkeleton
                      src={p.logo}
                      alt={`${p.name} logo`}
                      width={220}
                      height={110}
                      imageFit="object-contain"
                      wrapperClassName="w-36 h-16 bg-transparent"
                    />
                    <h3 className="font-heading text-sm font-bold text-navy mt-3">{p.name}</h3>
                    <p className="text-xs text-slatepro mt-1">{p.category}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <SectionHeading
              badge="Lending Categories"
              title="Regulated Institution Categories We Coordinate Guidance Across"
              subtitle="Each lending category follows distinct appraisal methodologies suited to different borrower profiles."
            />
            <CardGrid variant="two">
              {LENDING_INSTITUTION_CATEGORIES.map((cat, idx) => (
                <BorderBeamCard
                  key={cat.id}
                  duration={9.5}
                  delay={-(idx * 2)}
                  borderWidth={1.5}
                  className="p-4 sm:p-7 lg:p-8 flex flex-col"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-navy text-gold flex items-center justify-center shrink-0">
                      <IconMapper name={cat.iconName} className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h3 className="font-heading text-sm sm:text-xl font-bold text-navy leading-snug">{cat.title}</h3>
                  </div>
                  <p className="text-xs sm:text-base text-slatepro leading-relaxed flex-1">
                    {cat.summary}
                  </p>
                  <ul className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-slate-100 space-y-1.5 sm:space-y-2 text-[11px] sm:text-sm text-navy font-medium" role="list">
                    {cat.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </BorderBeamCard>
              ))}
            </CardGrid>
          </div>

          {/* Transparent Facilitator Disclosure */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-7 sm:p-10 border-2 border-gold/40 shadow-card space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy bg-gold-muted px-3.5 py-1.5 rounded-full border border-gold/40">
              <ShieldCheck className="w-4 h-4 text-gold-dark" aria-hidden="true" />
              <span>Transparency &amp; Partner Verification Policy</span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy">
              {FACILITATION_DISCLOSURE.heading}
            </h2>
            {FACILITATION_DISCLOSURE.paragraphs.map((para) => (
              <p key={para} className="text-sm sm:text-base text-slatepro leading-relaxed">
                {para}
              </p>
            ))}
            <div className="pt-2">
              <Button href="/apply" variant="gold">
                <span>Discuss Suitable Options for Your Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ContactCTASection />
    </div>
  );
}

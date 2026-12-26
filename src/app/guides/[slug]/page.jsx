import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calculator, Clock, Sparkles } from 'lucide-react';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import Button from '@/components/common/Button';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { GUIDE_HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { FINANCIAL_GUIDES, getGuideBySlug } from '@/data/guides';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildArticleSchema } from '@/lib/seo/schema';
import { buildGuideBreadcrumbs } from '@/lib/seo/breadcrumbs';

export function generateStaticParams() {
  return FINANCIAL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: 'Guide Not Found' };
  return buildPageMetadata(`/guides/${slug}`, {
    title: guide.title,
    description: guide.excerpt,
    ogImage: guide.image,
    ogImageAlt: guide.title,
    ogType: 'article',
  });
}

export default async function GuideDetailPage({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const breadcrumbs = buildGuideBreadcrumbs(guide);

  return (
    <div>
      <JsonLd data={buildArticleSchema({ guide })} />

      <section className="bg-navy text-white py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs items={breadcrumbs} light />

          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-xs font-bold text-gold hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Financial Guides</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="px-3 py-1 rounded-full bg-gold/20 text-gold-light border border-gold/40 font-bold">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              {guide.readTime}
            </span>
            {guide.updatedDate && (
              <span>Updated: {guide.updatedDate}</span>
            )}
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="block text-white">{guide.title}</span>
            <TextType
              text={
                GUIDE_HERO_TYPING_PHRASES[guide.slug] || [
                  `${guide.category} Planning Guide`,
                  'Objective Borrowing Insights',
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
              className="block text-gold text-lg sm:text-xl font-bold mt-3 leading-snug"
            />
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {guide.excerpt}
          </p>
        </div>
      </section>

      <article className="py-14 sm:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-card">
            <ImageSkeleton
              src={guide.image}
              alt={guide.title}
              width={1200}
              height={750}
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              wrapperClassName="aspect-[16/9]"
            />
          </div>

          {/* AEO Direct Answer Summary Box */}
          {guide.quickAnswer && (
            <aside
              aria-label="Key takeaway summary"
              className="rounded-2xl bg-gold-muted border border-gold/50 p-5 sm:p-6 flex items-start gap-3.5"
            >
              <Sparkles className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy mb-1">
                  Quick Answer Summary
                </p>
                <p className="text-sm sm:text-base text-navy leading-relaxed font-medium">
                  {guide.quickAnswer}
                </p>
              </div>
            </aside>
          )}

          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card space-y-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-slatepro-dark leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <Button href={guide.relatedLoanHref} variant="navy">
                <span>{guide.relatedLoanLabel}</span>
                <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
              </Button>
              <Button href="/emi-calculator" variant="outline">
                <Calculator className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                <span>Open EMI Calculator</span>
              </Button>
            </div>
          </div>
        </div>
      </article>

      <ContactCTASection />
    </div>
  );
}

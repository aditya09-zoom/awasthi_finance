import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calculator, Clock, Sparkles } from 'lucide-react';
import Button from '@/components/common/Button';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import PageHeroShell from '@/components/common/PageHeroShell';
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

      <PageHeroShell
        ariaLabel={`${guide.title} Hero`}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge={guide.category}
        title={guide.title}
        typingPhrases={
          GUIDE_HERO_TYPING_PHRASES[guide.slug] || [
            `${guide.category} Planning Guide`,
            'Objective Borrowing Insights',
          ]
        }
        description={guide.excerpt}
        metaRow={
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              {guide.readTime}
            </span>
            {guide.updatedDate && <span>Updated: {guide.updatedDate}</span>}
          </div>
        }
        media={{
          src: guide.image,
          alt: guide.title,
          caption: guide.category,
          tag: guide.readTime,
          iconName: 'Sparkles',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
        compact
        titleClassName="text-[clamp(1.75rem,3.3vw,2.65rem)] leading-[1.12]"
      >
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 text-xs font-bold text-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Financial Guides</span>
        </Link>
      </PageHeroShell>

      <article className="py-14 sm:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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

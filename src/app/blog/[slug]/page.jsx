import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import PageHeroShell from '@/components/common/PageHeroShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import FAQAccordion from '@/components/common/FAQAccordion';
import BlogCard from '@/components/blog/BlogCard';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
import {
  getPublishedBlogs,
  getBlogBySlug,
  getRecommendedBlogs,
  getAdjacentBlogs,
  formatBlogDate,
} from '@/data/blogs';
import { buildPageMetadata } from '@/lib/seo/metadata';
import {
  buildBlogArticleSchema,
  buildBreadcrumbSchema,
  buildFAQSchema,
} from '@/lib/seo/schema';
import { buildBlogBreadcrumbs } from '@/lib/seo/breadcrumbs';

export function generateStaticParams() {
  return getPublishedBlogs().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return {
      title: 'Article Not Found',
      robots: { index: false, follow: false },
    };
  }
  return buildPageMetadata(`/blog/${post.slug}`, {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    ogImage: post.coverImage,
    ogImageAlt: post.coverAlt || post.title,
    ogType: 'article',
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const breadcrumbs = buildBlogBreadcrumbs(post);
  const recommended = getRecommendedBlogs(post, 3);
  const { prev, next } = getAdjacentBlogs(post);

  const schemas = [
    buildBlogArticleSchema({ post }),
    buildBreadcrumbSchema(breadcrumbs),
    ...(post.faqs && post.faqs.length > 0 ? [buildFAQSchema(post.faqs)] : []),
  ];

  return (
    <div>
      <JsonLd data={schemas} />

      {/* Unified Obsidian-Navy Hero With Unique 16:9 Cover Image Card */}
      <PageHeroShell
        ariaLabel={`${post.title} Hero`}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge={post.section}
        title={post.title}
        typingPhrases={[
          post.section,
          'Practical Borrowing Clarity',
        ]}
        description={post.introduction}
        metaRow={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <time dateTime={post.publishedDate}>
                {formatBlogDate(post.publishedDate)}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>{post.readingTime}</span>
            </span>
          </div>
        }
        media={{
          src: post.coverImage,
          alt: post.coverAlt || post.title,
          caption: post.section,
          tag: post.readingTime,
          iconName: 'Sparkles',
          width: 1200,
          height: 675,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
        compact
        titleClassName="text-[clamp(1.7rem,3.1vw,2.6rem)] leading-[1.12]"
        typingClassName="text-[clamp(1rem,1.6vw,1.25rem)]"
      >
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gold hover:text-gold-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Blog Articles</span>
        </Link>
      </PageHeroShell>

      {/* Main Readable Article Body */}
      <article className="py-10 sm:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {/* Key Takeaways */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <aside
              aria-label="Key takeaways"
              className="rounded-2xl sm:rounded-3xl bg-gold-muted border border-gold/50 p-4 sm:p-7 space-y-2.5 sm:space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy">
                <Sparkles className="w-4 h-4 text-gold-dark shrink-0" aria-hidden="true" />
                <span>Key Takeaways</span>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-navy" role="list">
                {post.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2
                      className="w-4 h-4 text-gold-dark shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* Structured Sections */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-slate-200/90 shadow-card space-y-7 sm:space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy leading-snug">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((para) => (
                  <p
                    key={para}
                    className="text-sm sm:text-base text-slatepro-dark leading-[1.8]"
                  >
                    {para}
                  </p>
                ))}

                {section.subsections?.map((sub) => (
                  <div key={sub.heading} className="pt-2 space-y-2.5">
                    <h3 className="font-heading text-base sm:text-lg font-bold text-navy">
                      {sub.heading}
                    </h3>
                    {sub.paragraphs?.map((para) => (
                      <p
                        key={para}
                        className="text-sm sm:text-base text-slatepro-dark leading-[1.8]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-1" role="list">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slatepro-dark leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full bg-gold shrink-0 mt-2.5"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="mt-4 space-y-1.5">
                    <p className="text-[11px] font-medium text-slatepro sm:hidden">
                      Swipe table horizontally to view all columns →
                    </p>
                    <div
                      className="af-table-region rounded-xl sm:rounded-2xl border border-slate-200"
                      role="region"
                      aria-label={section.table.caption}
                      tabIndex={0}
                    >
                      <table className="w-full min-w-[520px] text-left border-collapse text-xs sm:text-sm">
                      <caption className="sr-only">{section.table.caption}</caption>
                      <thead>
                        <tr className="bg-navy text-white">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-4 py-3 font-semibold text-xs sm:text-sm"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={row[0]}
                            className={
                              rIdx % 2 === 0 ? 'bg-white' : 'bg-surface'
                            }
                          >
                            {row.map((cell, cIdx) =>
                              cIdx === 0 ? (
                                <th
                                  key={cell}
                                  scope="row"
                                  className="px-4 py-3 font-semibold text-navy align-top border-t border-slate-200"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={cell}
                                  className="px-4 py-3 text-slatepro-dark align-top border-t border-slate-200 leading-relaxed"
                                >
                                  {cell}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    </div>
                  </div>
                )}

                {section.inlineLinks && section.inlineLinks.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {section.inlineLinks.map((lnk) => (
                      <Link
                        key={`${lnk.href}-${lnk.label}`}
                        href={lnk.href}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface hover:bg-gold-muted text-[11px] sm:text-sm font-semibold text-navy border border-slate-200 hover:border-gold transition-colors min-h-[38px]"
                      >
                        <span>{lnk.label}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-gold-dark shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Informational Disclaimer */}
            <aside
              aria-label="Informational disclaimer"
              className="rounded-2xl bg-surface border border-slate-200 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-slatepro"
            >
              <ShieldAlert className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="text-navy">Informational Disclaimer:</strong> This article is for general educational planning only and does not constitute guaranteed loan approval, legal advice, or a specific interest-rate offer. Final eligibility, rates, charges, and sanction decisions remain strictly at the discretion of the respective regulated Bank or NBFC.
              </p>
            </aside>
          </div>

          {/* Relevant FAQs */}
          {post.faqs && post.faqs.length > 0 && (
            <section aria-label="Frequently asked questions" className="pt-4 space-y-5">
              <h2 className="font-heading text-2xl font-bold text-navy text-center">
                Frequently Asked Questions
              </h2>
              <FAQAccordion items={post.faqs} />
            </section>
          )}

          {/* Previous / Next Article Navigation — Compact 2-Column Native Bar */}
          {(prev || next) && (
            <nav
              aria-label="Article navigation"
              className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-2"
            >
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}`}
                  className={`group bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-200 hover:border-gold shadow-card transition-colors flex flex-col gap-1 min-w-0 ${
                    !next ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gold-dark">
                    <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                    <span>Previous</span>
                  </span>
                  <span className="font-heading text-xs sm:text-base font-bold text-navy group-hover:text-navy-light leading-snug line-clamp-2">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {next && (
                <Link
                  href={`/blog/${next.slug}`}
                  className={`group bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-200 hover:border-gold shadow-card transition-colors flex flex-col gap-1 text-right items-end min-w-0 ${
                    !prev ? 'col-span-2 sm:col-span-1 sm:col-start-2' : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gold-dark">
                    <span>Next</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-xs sm:text-base font-bold text-navy group-hover:text-navy-light leading-snug line-clamp-2">
                    {next.title}
                  </span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </article>

      {/* Recommended Articles (Always 3 unique, relevant, non-self posts) */}
      {recommended.length > 0 && (
        <section
          aria-label="Recommended Articles"
          className="py-12 sm:py-20 bg-white border-t border-slate-200/70"
        >
          <div className="max-w-container mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-10 px-0.5 sm:px-0">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-gold-muted text-navy border border-gold/40">
                  Keep Reading
                </span>
                <h2 className="font-heading text-xl sm:text-3xl font-extrabold text-navy mt-2.5 sm:mt-3">
                  Recommended Articles
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy hover:text-gold-dark transition-colors shrink-0"
              >
                <span>View All Articles</span>
                <ArrowRight className="w-4 h-4 text-gold-dark" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8 items-stretch">
              {recommended.map((rec, idx) => (
                <div
                  key={rec.id}
                  className={
                    recommended.length === 3 && idx === 2
                      ? 'col-span-2 md:col-span-1 min-w-0'
                      : 'min-w-0'
                  }
                >
                  <BlogCard
                    post={rec}
                    index={idx}
                    wideOnMobile={recommended.length === 3 && idx === 2}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTASection />
    </div>
  );
}

import PageHeroShell from '@/components/common/PageHeroShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import BlogListingClient from '@/components/blog/BlogListingClient';
import { ContactCTASection, FAQPreviewSection } from '@/components/home/HomeBottomSections';
import { getPublishedBlogs } from '@/data/blogs';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebPageSchema, buildBreadcrumbSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';

export const metadata = buildPageMetadata('/blog');

export default function BlogListingPage() {
  const posts = getPublishedBlogs();
  const breadcrumbs = buildSimpleBreadcrumbs('Blog', '/blog');

  return (
    <div>
      <JsonLd
        data={[
          buildWebPageSchema({
            pathname: '/blog',
            title: 'Insights & Financial Knowledge | AWASTHI FINANCE Blog',
            description: metadata.description,
            pageType: 'CollectionPage',
          }),
          buildBreadcrumbSchema(breadcrumbs),
        ]}
      />

      {/* Minimal, Premium Hero Matching Homepage Design */}
      <PageHeroShell
        ariaLabel="AWASTHI FINANCE Blog Hero"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} light />}
        badge="AWASTHI FINANCE Blog"
        title="Insights & Financial Knowledge"
        typingPhrases={HERO_TYPING_PHRASES.blog}
        description="Explore practical financial tips, loan eligibility guides, repayment planning insights, and documentation checklists written to help you make informed borrowing decisions."
        media={{
          src: '/images/heroes/guides-library.webp',
          alt: 'Financial planning library desk with brass lamp, navy hardcover books, graduation cap, and laptop',
          caption: 'Financial Knowledge Hub',
          tag: `${posts.length} Articles`,
          iconName: 'TrendingUp',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
        compact
      />

      {/* Clean Blog Listing — Zero Filters, Zero Search, Zero Sidebar */}
      <section className="py-10 sm:py-16 lg:py-20 bg-surface">
        <div className="max-w-container mx-auto px-3 sm:px-6 lg:px-8">
          <BlogListingClient posts={posts} />
        </div>
      </section>

      <FAQPreviewSection />
      <ContactCTASection />
    </div>
  );
}

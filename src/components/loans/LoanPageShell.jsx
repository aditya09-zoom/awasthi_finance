import LoanDetailTemplate from '@/components/loans/LoanDetailTemplate';
import RelatedPages from '@/components/seo/RelatedPages';
import RelatedArticles from '@/components/seo/RelatedArticles';
import JsonLd from '@/components/seo/JsonLd';
import { ContactCTASection } from '@/components/home/HomeBottomSections';
import {
  buildServiceSchema,
  buildFAQSchema,
  buildWebPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo/schema';
import { buildLoanBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { getRelatedPages, getRelatedGuides } from '@/lib/seo/internalLinks';

/**
 * Server Component wrapper for all 8 dedicated loan pages:
 * Emits SSR Service + FAQPage + WebPage + BreadcrumbList JSON-LD and silo internal links.
 */
export default function LoanPageShell({ service }) {
  const breadcrumbs = buildLoanBreadcrumbs(service);
  const relatedPages = getRelatedPages(service.href);
  const relatedGuides = getRelatedGuides(service.href);

  const schemas = [
    buildWebPageSchema({
      pathname: service.href,
      title: `${service.title} — AWASTHI FINANCE`,
      description: service.shortDescription,
    }),
    buildServiceSchema({
      name: service.title,
      serviceType: service.badge,
      description: service.overview,
      pathname: service.href,
      image: service.image,
    }),
    buildBreadcrumbSchema(breadcrumbs),
    ...(service.faqs && service.faqs.length > 0 ? [buildFAQSchema(service.faqs)] : []),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <LoanDetailTemplate service={service} />
      <RelatedPages
        title={`Compare Related Solutions to ${service.title}`}
        subtitle="Explore connected loan categories, repayment calculators, and guided enquiry options."
        pages={relatedPages}
      />
      <RelatedArticles
        title="Recommended Reading Before You Apply"
        subtitle="Objective planning guides covering eligibility, tenure math, and documentation readiness."
        guides={relatedGuides}
      />
      <ContactCTASection />
    </>
  );
}

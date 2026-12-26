import { FINANCIAL_GUIDES } from '@/data/guides';
import { PAGE_METADATA } from '@/data/seo/pageMetadata';
import { buildAbsoluteUrl } from '@/lib/seo/canonical';

export default function sitemap() {
  const defaultModified = new Date('2026-12-26');

  const staticRoutes = Object.entries(PAGE_METADATA).map(([route, meta]) => ({
    url: buildAbsoluteUrl(route),
    lastModified: defaultModified,
    changeFrequency: meta.changeFrequency || 'monthly',
    priority: meta.priority ?? 0.8,
  }));

  const guideRoutes = FINANCIAL_GUIDES.map((g) => ({
    url: buildAbsoluteUrl(`/guides/${g.slug}`),
    lastModified: new Date(g.updatedDate || g.publishedDate || '2026-12-26'),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...guideRoutes];
}

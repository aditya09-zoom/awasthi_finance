import { getPublishedBlogs } from '@/data/blogs';
import { PAGE_METADATA } from '@/data/seo/pageMetadata';
import { buildAbsoluteUrl } from '@/lib/seo/canonical';

export default function sitemap() {
  const defaultModified = new Date('2026-12-27');

  const staticRoutes = Object.entries(PAGE_METADATA).map(([route, meta]) => ({
    url: buildAbsoluteUrl(route),
    lastModified: defaultModified,
    changeFrequency: meta.changeFrequency || 'monthly',
    priority: meta.priority ?? 0.8,
  }));

  const blogRoutes = getPublishedBlogs().map((post) => ({
    url: buildAbsoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedDate || post.publishedDate || '2026-12-27'),
    changeFrequency: 'monthly',
    priority: 0.78,
  }));

  return [...staticRoutes, ...blogRoutes];
}

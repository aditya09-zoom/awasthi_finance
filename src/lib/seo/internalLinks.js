/**
 * Internal Link Helpers — Resolves Contextual Related Pages & Blog Articles
 */

import { INTERNAL_LINK_MAP } from '@/data/seo/internalLinkMap';
import { getPublishedBlogs } from '@/data/blogs';

export function getRelatedPages(pathname) {
  return INTERNAL_LINK_MAP[pathname]?.relatedPages || [];
}

export function getRelatedGuides(pathname) {
  const paths = INTERNAL_LINK_MAP[pathname]?.relatedGuides || [];
  if (!paths.length) return [];
  const blogPaths = new Set(paths);
  return getPublishedBlogs()
    .filter((post) => blogPaths.has(`/blog/${post.slug}`))
    .map((post) => ({
      slug: post.slug,
      href: `/blog/${post.slug}`,
      title: post.title,
      excerpt: post.excerpt,
      image: post.coverImage,
      category: post.section,
      readTime: post.readingTime,
    }));
}

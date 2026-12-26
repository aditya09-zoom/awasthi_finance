/**
 * Internal Link Helpers — Resolves Contextual Related Pages & Guides
 */

import { INTERNAL_LINK_MAP } from '@/data/seo/internalLinkMap';
import { FINANCIAL_GUIDES } from '@/data/guides';

export function getRelatedPages(pathname) {
  return INTERNAL_LINK_MAP[pathname]?.relatedPages || [];
}

export function getRelatedGuides(pathname) {
  const slugs = INTERNAL_LINK_MAP[pathname]?.relatedGuides || [];
  if (!slugs.length) return [];
  const guidePaths = new Set(slugs);
  return FINANCIAL_GUIDES.filter((g) => guidePaths.has(`/guides/${g.slug}`));
}

/**
 * Centralized Next.js App Router Metadata Builder — AWASTHI FINANCE
 */

import { PAGE_METADATA } from '@/data/seo/pageMetadata';
import { KEYWORD_MAP } from '@/data/seo/keywordMap';
import {
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  buildCanonicalPath,
  buildAbsoluteUrl,
} from '@/lib/seo/canonical';

export function buildPageMetadata(pathname, overrides = {}) {
  const canonicalPath = buildCanonicalPath(pathname);
  const pageEntry = PAGE_METADATA[canonicalPath] || {};
  const keywordEntry = KEYWORD_MAP[canonicalPath] || {};

  const title = overrides.title || pageEntry.title || `${SITE_NAME} — Trusted Finance Partner`;
  const description =
    overrides.description ||
    pageEntry.description ||
    'Explore transparent loan guidance and interactive EMI & Overdraft calculators with AWASTHI FINANCE.';

  const ogImagePath = overrides.ogImage || pageEntry.ogImage || DEFAULT_OG_IMAGE;
  const ogImageAlt = overrides.ogImageAlt || pageEntry.ogImageAlt || title;

  const keywords = Array.from(
    new Set([
      ...(keywordEntry.primaryKeyword ? [keywordEntry.primaryKeyword] : []),
      ...(keywordEntry.secondaryKeywords || []),
      ...(keywordEntry.supportingKeywords || []),
      'AWASTHI FINANCE',
    ])
  );

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: buildAbsoluteUrl(canonicalPath),
      type: overrides.ogType || 'website',
      locale: 'en_IN',
      siteName: SITE_NAME,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 750,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [ogImagePath],
    },
  };
}

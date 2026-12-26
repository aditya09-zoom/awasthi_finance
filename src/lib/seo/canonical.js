/**
 * Canonical Domain & Absolute URL Helpers — AWASTHI FINANCE
 * Single preferred HTTPS origin to eliminate WWW / non-WWW / trailing-slash conflicts.
 */

export const SITE_URL = 'https://www.awasthifinance.in';
export const SITE_NAME = 'AWASTHI FINANCE';
export const SITE_TAGLINE = 'TRUSTED FINANCE PARTNER';
export const DEFAULT_OG_IMAGE = '/images/hero/financial-growth-hero.webp';

export function buildCanonicalPath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleaned.replace(/\/+$/, '');
}

export function buildAbsoluteUrl(pathname = '/') {
  const pathPart = buildCanonicalPath(pathname);
  return pathPart === '/' ? SITE_URL : `${SITE_URL}${pathPart}`;
}

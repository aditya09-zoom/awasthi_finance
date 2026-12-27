/**
 * Breadcrumb Trail Resolver — Reflects Silo Hierarchy
 */

export function buildLoanBreadcrumbs(service) {
  return [
    { label: 'Home', href: '/' },
    { label: 'Loan Services', href: '/services' },
    { label: service.title, href: service.href },
  ];
}

export function buildGuideBreadcrumbs(guide) {
  return [
    { label: 'Home', href: '/' },
    { label: 'Financial Guides', href: '/guides' },
    { label: guide.category, href: `/guides/${guide.slug}` },
  ];
}

export function buildBlogBreadcrumbs(post) {
  return [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: post.title, href: `/blog/${post.slug}` },
  ];
}

export function buildSimpleBreadcrumbs(label, href) {
  return [
    { label: 'Home', href: '/' },
    { label, href },
  ];
}

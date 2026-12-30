import { CONTACT_CONFIG } from '@/data/contact';
import { SITE_URL, SITE_NAME, SITE_TAGLINE, buildAbsoluteUrl } from '@/lib/seo/canonical';

export function buildOrganizationSchema() {
  const sameAs = Object.values(CONTACT_CONFIG.socialLinks || {}).filter(
    (url) => typeof url === 'string' && url.startsWith('https://')
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    slogan: SITE_TAGLINE,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/branding/awasthi-finance-logo.webp`,
    },
    description:
      'Financial guidance and loan enquiry facilitation across Personal, Home, Business, Car, Used Car, Education, Property, and Securities financing, plus interactive EMI and Overdraft calculators.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. O-6, First Floor, Jugved Complex, Gejha Road, Bhangel',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201304',
      addressCountry: 'IN',
    },
    hasMap: CONTACT_CONFIG.googleMapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Noida' },
      { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      { '@type': 'Country', name: 'India' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Loan & Financial Guidance Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Personal Loan' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Home Loan' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Loan' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Car Loan' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Used Car Loan' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Education Loan' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Loan Against Property' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Loan Against Securities' } },
      ],
    },
  };

  if (CONTACT_CONFIG.phoneNumber) {
    schema.telephone = CONTACT_CONFIG.phoneNumber;
  }
  if (CONTACT_CONFIG.email) {
    schema.email = CONTACT_CONFIG.email;
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };
}

export function buildWebPageSchema({ pathname, title, description, pageType = 'WebPage' }) {
  return {
    '@context': 'https://schema.org',
    '@type': pageType,
    name: title,
    description,
    url: buildAbsoluteUrl(pathname),
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: buildAbsoluteUrl(item.href),
    })),
  };
}

export function buildServiceSchema({ name, description, pathname, image, serviceType }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: serviceType || name,
    description,
    url: buildAbsoluteUrl(pathname),
    image: image ? `${SITE_URL}${image}` : undefined,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };
}

export function buildFAQSchema(faqs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildWebAppCalculatorSchema({ name, description, pathname, image }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: buildAbsoluteUrl(pathname),
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript',
    image: image ? `${SITE_URL}${image}` : undefined,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    provider: { '@id': `${SITE_URL}/#organization` },
  };
}

export function buildArticleSchema({ guide }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.excerpt,
    image: guide.image ? [`${SITE_URL}${guide.image}`] : undefined,
    datePublished: guide.publishedDate || '2026-12-26',
    dateModified: guide.updatedDate || guide.publishedDate || '2026-12-26',
    author: {
      '@type': 'Organization',
      name: guide.author || SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': buildAbsoluteUrl(`/guides/${guide.slug}`),
    },
    articleSection: guide.category,
    inLanguage: 'en-IN',
  };
}

export function buildBlogArticleSchema({ post }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: post.coverImage ? [`${SITE_URL}${post.coverImage}`] : undefined,
    datePublished: post.publishedDate,
    dateModified: post.updatedDate || post.publishedDate,
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': buildAbsoluteUrl(`/blog/${post.slug}`),
    },
    articleSection: post.section,
    inLanguage: 'en-IN',
  };
}

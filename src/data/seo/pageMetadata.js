/**
 * Centralized Unique Page Metadata Registry — AWASTHI FINANCE
 * Every indexable HTML route owns a unique title, description, canonical path, and OG image.
 */

export const PAGE_METADATA = {
  '/': {
    title: 'AWASTHI FINANCE | Trusted Finance Partner — Loans, EMI & Overdraft Advisory',
    description:
      'Explore transparent loan guidance across Personal, Home, Business, Car, Used Car, Education, Property & Securities financing with interactive EMI and daily Overdraft calculators.',
    ogImage: '/images/hero/financial-growth-hero.webp',
    ogImageAlt: 'AWASTHI FINANCE — Trusted Finance Partner',
    priority: 1.0,
    changeFrequency: 'weekly',
  },
  '/about': {
    title: 'About AWASTHI FINANCE — Trusted Finance Partner',
    description:
      'Learn about AWASTHI FINANCE’s mission, integrity-first advisory philosophy, and structured loan documentation support for individuals, families, and enterprises.',
    ogImage: '/images/services/about-advisory.webp',
    ogImageAlt: 'AWASTHI FINANCE advisory values and institutional integrity',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  '/services': {
    title: 'All Loan & Financial Services Directory',
    description:
      'Compare 8 core loan categories—Personal, Home, Business, Car, Used Car, Education, Loan Against Property & Securities—plus Overdraft, Credit Card, and protection guidance.',
    ogImage: '/images/loans/personal-loan.webp',
    ogImageAlt: 'AWASTHI FINANCE complete loan services directory',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  '/personal-loan': {
    title: 'Personal Loan Guidance & Documentation Checklist',
    description:
      'Understand unsecured Personal Loan features, general eligibility factors, salaried & self-employed document checklists, and reducing-balance EMI planning.',
    ogImage: '/images/loans/personal-loan.webp',
    ogImageAlt: 'Personal loan financial planning lounge interior',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  '/home-loan': {
    title: 'Home Loan Guidance, Eligibility & Checklist',
    description:
      'Plan residential purchase, self-construction, renovation, or home loan balance transfer with co-applicant tips, property title checklists, and EMI amortization modeling.',
    ogImage: '/images/loans/home-loan.webp',
    ogImageAlt: 'Architectural house model and brass key representing home loan guidance',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  '/business-loan': {
    title: 'Business Loan & MSME Working Capital Guidance',
    description:
      'Compare MSME term business loans versus revolving overdraft credit lines for inventory, equipment, and expansion with GST/ITR document checklists.',
    ogImage: '/images/loans/business-loan.webp',
    ogImageAlt: 'Modern corporate boardroom symbolizing business loan growth',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  '/car-loan': {
    title: 'New Car Loan Guidance & Hypothecation Checklist',
    description:
      'Plan your new passenger car or EV purchase with down-payment modeling, dealership proforma invoice checklists, and vehicle hypothecation guidance.',
    ogImage: '/images/loans/car-loan.webp',
    ogImageAlt: 'Luxury deep navy executive sedan in white showroom for new car loan',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  '/used-car-loan': {
    title: 'Used Car Loan Guidance, Valuation & RC Transfer',
    description:
      'Explore pre-owned car financing rules covering independent valuation, manufacturing-year age caps, RC ownership transfer, and insurance endorsement checklists.',
    ogImage: '/images/loans/used-car-loan.webp',
    ogImageAlt: 'Modern graphite sedan in residential driveway for used car financing',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  '/education-loan': {
    title: 'Education Loan Guidance for India & Overseas Studies',
    description:
      'Plan domestic and international higher education financing with moratorium period clarity, co-applicant document checklists, and Section 80E awareness.',
    ogImage: '/images/loans/education-loan.webp',
    ogImageAlt: 'Study desk with navy books, laptop, lamp, and graduation cap for education loan',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  '/loan-against-property': {
    title: 'Loan Against Property (LAP) Guidance & LTV Checklist',
    description:
      'Unlock long-tenure capital against clear-title residential or commercial real estate while retaining ownership. Compare Term LAP and dropline overdraft options.',
    ogImage: '/images/loans/loan-against-property.webp',
    ogImageAlt: 'Contemporary commercial office complex representing Loan Against Property',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  '/loan-against-securities': {
    title: 'Loan Against Securities (LAS) & Demat Pledge Guide',
    description:
      'Access flexible overdraft liquidity against approved demat shares, mutual funds, or bonds via electronic lien marking without liquidating long-term investments.',
    ogImage: '/images/loans/loan-against-securities.webp',
    ogImageAlt: 'Minimalist navy folio, brass paperweight, and crystal prism representing investment assets',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  '/emi-calculator': {
    title: 'Loan EMI Calculator — Reducing Balance & Amortization Table',
    description:
      'Compute monthly reducing-balance EMIs with Months/Years toggle, 0% interest handling, principal vs interest donut chart, and expandable year/month schedules.',
    ogImage: '/images/services/emi-calculator.webp',
    ogImageAlt: 'AWASTHI FINANCE Interactive EMI Calculator',
    priority: 0.95,
    changeFrequency: 'monthly',
  },
  '/overdraft-calculator': {
    title: 'Overdraft Interest Calculator — Daily 365-Day Schedule',
    description:
      'Estimate daily overdraft interest strictly on utilized funds across constant draws, 2% daily paydown, equal daily reduction, and custom multi-period tranches.',
    ogImage: '/images/services/overdraft-calculator.webp',
    ogImageAlt: 'AWASTHI FINANCE Interactive Overdraft Calculator',
    priority: 0.95,
    changeFrequency: 'monthly',
  },
  '/partners': {
    title: 'Bank & Financial Institution Facilitation Categories',
    description:
      'See how AWASTHI FINANCE structures loan enquiries across Scheduled Commercial Banks, Housing Finance Institutions, RBI-Registered NBFCs, and Education Finance desks.',
    ogImage: '/images/partners/commercial-banks.webp',
    ogImageAlt: 'Prestigious commercial bank building representing lending institution categories',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  '/blog': {
    title: 'Insights & Financial Knowledge | AWASTHI FINANCE Blog',
    description:
      'Explore practical financial tips, loan eligibility articles, credit-score strategies, documentation checklists, and repayment planning insights from AWASTHI FINANCE.',
    ogImage: '/images/heroes/guides-library.webp',
    ogImageAlt: 'AWASTHI FINANCE Blog — Insights and Financial Knowledge',
    priority: 0.85,
    changeFrequency: 'weekly',
  },
  '/faq': {
    title: 'Frequently Asked Questions — Loans, EMI & Overdraft',
    description:
      'Search categorized answers on loan products, eligibility factors, credit scores, EMI vs overdraft differences, documentation, and WhatsApp enquiry steps.',
    ogImage: '/images/advantages/attentive-customer-assistance.webp',
    ogImageAlt: 'AWASTHI FINANCE FAQ knowledge center',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  '/contact': {
    title: 'Contact AWASTHI FINANCE — Loan Enquiry & Consultation',
    description:
      'Prepare a validated loan enquiry with instant WhatsApp pre-filled handoff or connect with our consultation desk during working hours.',
    ogImage: '/images/advantages/trusted-financial-relationships.webp',
    ogImageAlt: 'AWASTHI FINANCE consultation desk contact',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  '/apply': {
    title: 'Apply for Loan Enquiry Online — Guided Checklist Flow',
    description:
      'Select your loan category and target amount to validate your requirement locally and open a structured, pre-filled WhatsApp enquiry directly.',
    ogImage: '/images/advantages/multiple-loan-options.webp',
    ogImageAlt: 'AWASTHI FINANCE online loan enquiry portal',
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — Data Handling & Calculator Privacy',
    description:
      'Review how AWASTHI FINANCE handles voluntary loan enquiries, client consent, local browser calculator computations, and zero-sale data commitments.',
    ogImage: '/images/hero/financial-growth-hero.webp',
    ogImageAlt: 'AWASTHI FINANCE privacy policy',
    priority: 0.4,
    changeFrequency: 'yearly',
  },
  '/terms-conditions': {
    title: 'Terms & Conditions — Advisory & Calculator Disclosures',
    description:
      'Read terms governing AWASTHI FINANCE’s loan facilitation scope, lender discretion policy, no-guaranteed-approval notice, and illustrative calculator disclosures.',
    ogImage: '/images/hero/financial-growth-hero.webp',
    ogImageAlt: 'AWASTHI FINANCE terms and conditions',
    priority: 0.4,
    changeFrequency: 'yearly',
  },
};

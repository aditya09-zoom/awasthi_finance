/**
 * SEO Silo Architecture & Topical Content Clusters — AWASTHI FINANCE
 * Maps parent pillar pages -> child commercial pages -> utility calculators -> supporting guides.
 */

export const SILO_ARCHITECTURE = [
  {
    id: 'personal-family-silo',
    pillarTitle: 'Personal & Family Finance',
    pillarHref: '/services',
    childLoans: [
      { title: 'Personal Loan', href: '/personal-loan' },
      { title: 'Home Loan', href: '/home-loan' },
      { title: 'Education Loan', href: '/education-loan' },
    ],
    tools: [{ title: 'Loan EMI Calculator', href: '/emi-calculator' }],
    supportingGuides: [
      '/guides/personal-loan-planning-guide',
      '/guides/home-loan-buyers-guide',
    ],
  },
  {
    id: 'vehicle-mobility-silo',
    pillarTitle: 'Vehicle Mobility Loans',
    pillarHref: '/services',
    childLoans: [
      { title: 'Car Loan', href: '/car-loan' },
      { title: 'Used Car Loan', href: '/used-car-loan' },
    ],
    tools: [{ title: 'Loan EMI Calculator', href: '/emi-calculator' }],
    supportingGuides: ['/guides/new-and-used-car-financing-guide'],
  },
  {
    id: 'business-asset-silo',
    pillarTitle: 'Business & Asset-Backed Credit',
    pillarHref: '/services',
    childLoans: [
      { title: 'Business Loan', href: '/business-loan' },
      { title: 'Loan Against Property', href: '/loan-against-property' },
      { title: 'Loan Against Securities', href: '/loan-against-securities' },
    ],
    tools: [
      { title: 'Overdraft Interest Calculator', href: '/overdraft-calculator' },
      { title: 'Loan EMI Calculator', href: '/emi-calculator' },
    ],
    supportingGuides: ['/guides/loan-against-property-guide'],
  },
];

export const CONTENT_CLUSTER_ROADMAP = [
  {
    cluster: 'Repayment Math & Affordability',
    pillar: '/emi-calculator',
    existingAssets: ['/overdraft-calculator', '/guides/personal-loan-planning-guide'],
    recommendedNextTopics: [
      'How Reducing-Balance EMI Differs From Flat-Rate Interest',
      'Smart Part-Prepayment Planning for Long-Tenure Home Loans',
      'Fixed-EMI Term Loan vs. Revolving Overdraft for Seasonal Businesses',
    ],
  },
  {
    cluster: 'Housing & Real-Estate Equity',
    pillar: '/home-loan',
    existingAssets: ['/loan-against-property', '/guides/home-loan-buyers-guide', '/guides/loan-against-property-guide'],
    recommendedNextTopics: [
      'Complete Checklist of Property Title Documents Required by Housing Lenders',
      'When Does a Home Loan Balance Transfer Make Practical Sense?',
    ],
  },
  {
    cluster: 'Business & Securities Liquidity',
    pillar: '/business-loan',
    existingAssets: ['/loan-against-securities', '/overdraft-calculator'],
    recommendedNextTopics: [
      'Preparing Clean GST and Current-Account Statements Before MSME Credit Appraisal',
      'Understanding LTV Haircuts and Margin Calls in Loan Against Securities',
    ],
  },
  {
    cluster: 'Vehicle & Academic Milestones',
    pillar: '/car-loan',
    existingAssets: ['/used-car-loan', '/education-loan', '/guides/new-and-used-car-financing-guide'],
    recommendedNextTopics: [
      'Step-by-Step RTO Form 35 Hypothecation Removal Checklist After Car Loan Closure',
      'Education Loan Moratorium Interest Explained for Parents and Students',
    ],
  },
];

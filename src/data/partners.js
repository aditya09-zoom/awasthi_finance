/**
 * Bank & Financial Partners Data
 *
 * COMPLIANCE RULE:
 * Display specific partner bank/NBFC logos ONLY when partnerships are officially verified.
 * Do not invent or fabricate bank partnerships.
 */

export const VERIFIED_PARTNERS = [
  // Add verified partner objects here ONLY after formal institutional verification:
  // {
  //   id: 'example-bank',
  //   name: 'Verified Institution Name',
  //   category: 'Scheduled Commercial Bank',
  //   logo: '/images/partners/example-bank.webp',
  //   description: 'Verified institutional partner description.',
  // }
];

export const LENDING_INSTITUTION_CATEGORIES = [
  {
    id: 'commercial-banks',
    title: 'Scheduled Commercial Banks',
    iconName: 'Landmark',
    image: '/images/partners/commercial-banks.webp',
    imageAlt: 'Scheduled commercial bank architecture symbolizing regulated retail and corporate banking',
    summary:
      'Guidance for retail and commercial credit facilities offered by regulated banking institutions across home, vehicle, personal, and property-backed categories.',
    focusAreas: ['Home & Mortgage Loans', 'Salaried Personal & Auto Credit', 'Overdraft & Working Capital Lines'],
  },
  {
    id: 'housing-finance',
    title: 'Housing Finance Institutions (HFCs)',
    iconName: 'Home',
    image: '/images/partners/housing-finance.webp',
    imageAlt: 'Modern residential house architecture symbolizing housing finance institutions',
    summary:
      'Specialized long-tenure residential purchase, self-construction, home extension, and mortgage balance-transfer evaluation.',
    focusAreas: ['Residential Purchase & Construction', 'Home Loan Balance Transfer', 'Loan Against Residential Property'],
  },
  {
    id: 'registered-nbfcs',
    title: 'RBI-Registered NBFCs',
    iconName: 'Building2',
    image: '/images/partners/registered-nbfcs.webp',
    imageAlt: 'Corporate financial towers symbolizing RBI-registered NBFC lending institutions',
    summary:
      'Flexible credit assessment pathways for self-employed professionals, MSMEs, commercial asset financing, and pre-owned vehicle loans.',
    focusAreas: ['MSME & Business Expansion', 'Used Car & Fleet Financing', 'Loan Against Approved Securities'],
  },
  {
    id: 'education-specialists',
    title: 'Education & Academic Finance Desks',
    iconName: 'GraduationCap',
    image: '/images/partners/education-finance.webp',
    imageAlt: 'University campus architecture with graduation emblem symbolizing academic finance desks',
    summary:
      'Structured academic financing options covering tuition, living expenses, and moratorium periods for domestic and international higher studies.',
    focusAreas: ['Undergraduate & Postgraduate Studies', 'Overseas University Admissions', 'Co-Applicant & Collateral Structuring'],
  },
];

export const FACILITATION_DISCLOSURE = {
  heading: 'Our Role as Your Financial Advisory & Loan Facilitation Partner',
  paragraphs: [
    'AWASTHI FINANCE assists individuals, families, professionals, and business owners in understanding suitable financing structures, organizing complete documentation checklists, comparing repayment commitments, and preparing loan enquiries for regulated lending institutions.',
    'Specific bank or NBFC logos are displayed exclusively upon formal verification of active institutional empanelment. Loan sanction, final interest rates, processing charges, credit appraisal, and disbursement timelines remain strictly at the sole discretion of the respective regulated Bank or NBFC.',
  ],
};

export const PARTNER_CATEGORY_ORDER = [
  'Government Banks',
  'Private Banks',
  'NBFCs',
];

export const VERIFIED_PARTNERS = [
  // Government Banks
  { id: 'sbi', name: 'State Bank of India (SBI)', shortCode: 'SBI', category: 'Government Banks', logo: null },
  { id: 'pnb', name: 'Punjab National Bank (PNB)', shortCode: 'PNB', category: 'Government Banks', logo: '/images/partners/logos/pnb.svg' },
  { id: 'bob', name: 'Bank of Baroda', shortCode: 'BOB', category: 'Government Banks', logo: '/images/partners/logos/bob.svg' },
  { id: 'canara-bank', name: 'Canara Bank', shortCode: 'CB', category: 'Government Banks', logo: '/images/partners/logos/canara-bank.svg' },
  { id: 'union-bank', name: 'Union Bank of India', shortCode: 'UBI', category: 'Government Banks', logo: '/images/partners/logos/union-bank.svg' },
  { id: 'indian-bank', name: 'Indian Bank', shortCode: 'IB', category: 'Government Banks', logo: '/images/partners/logos/indian-bank.png' },
  { id: 'bank-of-india', name: 'Bank of India', shortCode: 'BOI', category: 'Government Banks', logo: null },
  { id: 'central-bank', name: 'Central Bank of India', shortCode: 'CBI', category: 'Government Banks', logo: '/images/partners/logos/central-bank.svg' },
  { id: 'uco-bank', name: 'UCO Bank', shortCode: 'UCO', category: 'Government Banks', logo: '/images/partners/logos/uco-bank.png' },
  { id: 'bank-of-maharashtra', name: 'Bank of Maharashtra', shortCode: 'BOM', category: 'Government Banks', logo: '/images/partners/logos/bank-of-maharashtra.svg' },
  { id: 'iob', name: 'Indian Overseas Bank', shortCode: 'IOB', category: 'Government Banks', logo: '/images/partners/logos/iob.svg' },
  { id: 'psb', name: 'Punjab & Sind Bank', shortCode: 'PSB', category: 'Government Banks', logo: '/images/partners/logos/psb.svg' },

  // Private Banks
  { id: 'hdfc-bank', name: 'HDFC Bank', shortCode: 'HDFC', category: 'Private Banks', logo: '/images/partners/logos/hdfc-bank.svg' },
  { id: 'icici-bank', name: 'ICICI Bank', shortCode: 'ICICI', category: 'Private Banks', logo: '/images/partners/logos/icici-bank.svg' },
  { id: 'axis-bank', name: 'Axis Bank', shortCode: 'AXIS', category: 'Private Banks', logo: '/images/partners/logos/axis-bank.svg' },
  { id: 'kotak-bank', name: 'Kotak Mahindra Bank', shortCode: 'KOTAK', category: 'Private Banks', logo: '/images/partners/logos/kotak-bank.svg' },
  { id: 'indusind-bank', name: 'IndusInd Bank', shortCode: 'IIB', category: 'Private Banks', logo: '/images/partners/logos/indusind-bank.svg' },
  { id: 'idfc-first-bank', name: 'IDFC FIRST Bank', shortCode: 'IDFC', category: 'Private Banks', logo: '/images/partners/logos/idfc-first-bank.svg' },
  { id: 'yes-bank', name: 'YES BANK', shortCode: 'YES', category: 'Private Banks', logo: '/images/partners/logos/yes-bank.svg' },
  { id: 'federal-bank', name: 'Federal Bank', shortCode: 'FED', category: 'Private Banks', logo: '/images/partners/logos/federal-bank.svg' },
  { id: 'bandhan-bank', name: 'Bandhan Bank', shortCode: 'BB', category: 'Private Banks', logo: '/images/partners/logos/bandhan-bank.svg' },
  { id: 'rbl-bank', name: 'RBL Bank', shortCode: 'RBL', category: 'Private Banks', logo: '/images/partners/logos/rbl-bank.png' },
  { id: 'south-indian-bank', name: 'South Indian Bank', shortCode: 'SIB', category: 'Private Banks', logo: '/images/partners/logos/south-indian-bank.svg' },
  { id: 'au-small-finance', name: 'AU Small Finance Bank', shortCode: 'AU', category: 'Private Banks', logo: '/images/partners/logos/au-small-finance.png' },

  // NBFCs
  { id: 'bajaj-finance', name: 'Bajaj Finance', shortCode: 'BF', category: 'NBFCs', logo: '/images/partners/logos/bajaj-finance.svg' },
  { id: 'tata-capital', name: 'Tata Capital', shortCode: 'TC', category: 'NBFCs', logo: '/images/partners/logos/tata-capital.jpg' },
  { id: 'aditya-birla-finance', name: 'Aditya Birla Finance', shortCode: 'ABFL', category: 'NBFCs', logo: '/images/partners/logos/aditya-birla-finance.png' },
  { id: 'lt-finance', name: 'L&T Finance', shortCode: 'LTF', category: 'NBFCs', logo: '/images/partners/logos/lt-finance.png' },
  { id: 'muthoot-finance', name: 'Muthoot Finance', shortCode: 'MF', category: 'NBFCs', logo: '/images/partners/logos/muthoot-finance.svg' },
  { id: 'manappuram-finance', name: 'Manappuram Finance', shortCode: 'MFL', category: 'NBFCs', logo: '/images/partners/logos/manappuram-finance.png' },
  { id: 'mahindra-finance', name: 'Mahindra Finance', shortCode: 'MMF', category: 'NBFCs', logo: '/images/partners/logos/mahindra-finance.png' },
  { id: 'cholamandalam', name: 'Cholamandalam Investment and Finance', shortCode: 'CHOLA', category: 'NBFCs', logo: '/images/partners/logos/cholamandalam.svg' },
  { id: 'poonawalla-fincorp', name: 'Poonawalla Fincorp', shortCode: 'PF', category: 'NBFCs', logo: '/images/partners/logos/poonawalla-fincorp.png' },
  { id: 'hero-fincorp', name: 'Hero FinCorp', shortCode: 'HERO', category: 'NBFCs', logo: '/images/partners/logos/hero-fincorp.svg' },
  { id: 'iifl-finance', name: 'IIFL Finance', shortCode: 'IIFL', category: 'NBFCs', logo: '/images/partners/logos/iifl-finance.png' },
  { id: 'smfg-india-credit', name: 'SMFG India Credit', shortCode: 'SMFG', category: 'NBFCs', logo: null },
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

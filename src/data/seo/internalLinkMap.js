/**
 * Contextual Internal Link Map — Eliminates Orphan Pages & Strengthens Silo Authority
 */

export const INTERNAL_LINK_MAP = {
  '/personal-loan': {
    relatedPages: [
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Model monthly reducing-balance EMIs across 12–60 months.' },
      { href: '/home-loan', title: 'Home Loan', desc: 'Explore long-tenure secured housing finance options.' },
      { href: '/education-loan', title: 'Education Loan', desc: 'Compare dedicated academic financing for studies in India or abroad.' },
      { href: '/apply', title: 'Apply Now', desc: 'Prepare your Personal Loan enquiry and checklist via WhatsApp.' },
    ],
    relatedGuides: ['/blog/personal-loan-eligibility', '/blog/personal-loan-required-documents'],
  },
  '/home-loan': {
    relatedPages: [
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Compare 15, 20, and 25-year housing loan amortization schedules.' },
      { href: '/loan-against-property', title: 'Loan Against Property', desc: 'Unlock equity from an already owned residential or commercial asset.' },
      { href: '/partners', title: 'Institutional Lending Channels', desc: 'See how Housing Finance Companies & Banks evaluate applications.' },
      { href: '/apply', title: 'Apply Now', desc: 'Start your structured Home Loan consultation enquiry.' },
    ],
    relatedGuides: ['/blog/home-loan-eligibility-documents-process', '/blog/loan-against-property-guide'],
  },
  '/business-loan': {
    relatedPages: [
      { href: '/overdraft-calculator', title: 'Overdraft Calculator', desc: 'Estimate daily working-capital interest strictly on utilized funds.' },
      { href: '/loan-against-property', title: 'Loan Against Property', desc: 'Compare higher-value, longer-tenure property-backed capital.' },
      { href: '/loan-against-securities', title: 'Loan Against Securities', desc: 'Bridge short-term cash cycles without liquidating holdings.' },
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Model fixed monthly installments for term business loans.' },
    ],
    relatedGuides: ['/blog/business-loan-types-benefits-eligibility', '/blog/loan-against-property-guide'],
  },
  '/car-loan': {
    relatedPages: [
      { href: '/used-car-loan', title: 'Used Car Loan', desc: 'Compare pre-owned vehicle valuation and age-cap rules.' },
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Balance down payment and tenure for comfortable auto EMIs.' },
      { href: '/services', title: 'All Loan Services', desc: 'Browse all retail, vehicle, and asset-backed credit categories.' },
      { href: '/apply', title: 'Apply Now', desc: 'Initiate your new car financing enquiry via WhatsApp.' },
    ],
    relatedGuides: ['/blog/car-loan-vs-used-car-loan'],
  },
  '/used-car-loan': {
    relatedPages: [
      { href: '/car-loan', title: 'New Car Loan', desc: 'Compare showroom financing against pre-owned auto loans.' },
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Estimate EMIs across 2, 3, 4, and 5-year tenures.' },
      { href: '/services', title: 'All Loan Services', desc: 'Explore personal, housing, vehicle, and business loans.' },
      { href: '/apply', title: 'Apply Now', desc: 'Prepare your Used Car Loan valuation enquiry.' },
    ],
    relatedGuides: ['/blog/car-loan-vs-used-car-loan'],
  },
  '/education-loan': {
    relatedPages: [
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Plan post-moratorium monthly repayments realistically.' },
      { href: '/loan-against-property', title: 'Loan Against Property', desc: 'Explore collateral-backed options for larger overseas tuition needs.' },
      { href: '/faq', title: 'Frequently Asked Questions', desc: 'Review common academic financing & moratorium clarifications.' },
      { href: '/apply', title: 'Apply Now', desc: 'Start your Education Loan documentation consultation.' },
    ],
    relatedGuides: ['/blog/education-loan-complete-guide'],
  },
  '/loan-against-property': {
    relatedPages: [
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Model long-tenure mortgage amortization year by year.' },
      { href: '/overdraft-calculator', title: 'Overdraft Calculator', desc: 'Evaluate daily interest on dropline overdraft LAP structures.' },
      { href: '/home-loan', title: 'Home Loan', desc: 'Looking to purchase a new home instead? View housing finance.' },
      { href: '/business-loan', title: 'Business Loan', desc: 'Compare unsecured MSME capital against property-backed credit.' },
    ],
    relatedGuides: ['/blog/loan-against-property-guide', '/blog/home-loan-eligibility-documents-process'],
  },
  '/loan-against-securities': {
    relatedPages: [
      { href: '/overdraft-calculator', title: 'Overdraft Calculator', desc: 'Model daily interest strictly on active LAS utilization days.' },
      { href: '/business-loan', title: 'Business Loan', desc: 'Explore term working-capital alternatives for enterprises.' },
      { href: '/partners', title: 'Institutional Lending Channels', desc: 'Understand how Banks & NBFCs manage demat pledge margins.' },
      { href: '/apply', title: 'Apply Now', desc: 'Share your LAS liquidity requirement via WhatsApp.' },
    ],
    relatedGuides: ['/blog/loan-against-property-guide'],
  },
  '/emi-calculator': {
    relatedPages: [
      { href: '/overdraft-calculator', title: 'Overdraft Calculator', desc: 'Compare fixed EMIs against daily-interest overdraft lines.' },
      { href: '/home-loan', title: 'Home Loan', desc: 'Plan long-tenure mortgage down payments and co-applicants.' },
      { href: '/personal-loan', title: 'Personal Loan', desc: 'Explore unsecured personal credit checklists.' },
      { href: '/car-loan', title: 'Car Loan', desc: 'Check new vehicle financing & hypothecation details.' },
    ],
    relatedGuides: ['/blog/personal-loan-eligibility', '/blog/home-loan-eligibility-documents-process'],
  },
  '/overdraft-calculator': {
    relatedPages: [
      { href: '/emi-calculator', title: 'Loan EMI Calculator', desc: 'Compare daily credit lines against fixed-EMI term loans.' },
      { href: '/business-loan', title: 'Business Loan', desc: 'Review MSME working capital & overdraft eligibility factors.' },
      { href: '/loan-against-securities', title: 'Loan Against Securities', desc: 'Explore renewable overdraft lines backed by investments.' },
      { href: '/loan-against-property', title: 'Loan Against Property', desc: 'See how dropline overdraft works against property equity.' },
    ],
    relatedGuides: ['/blog/loan-against-property-guide'],
  },
};

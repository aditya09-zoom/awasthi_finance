/**
 * Client Experience & Testimonials Data
 *
 * COMPLIANCE RULE:
 * Do not invent real customer identities, fabricated names, or fake reviews.
 * Populate `VERIFIED_TESTIMONIALS` only with authentic, consented client testimonials.
 * When empty, the UI transparently presents AWASTHI FINANCE's Client Experience Commitments.
 */

export const VERIFIED_TESTIMONIALS = [
  // Add authentic, written-consent client reviews here when collected:
  // {
  //   id: 'client-1',
  //   name: 'Verified Client Name',
  //   role: 'Business Owner',
  //   loanCategory: 'Business Loan',
  //   quote: 'Exact verified client feedback...',
  //   avatar: '/images/testimonials/client-1.webp',
  // }
];

export const CLIENT_EXPERIENCE_COMMITMENTS = [
  {
    id: 'clarity-first',
    badge: 'Commitment 01',
    title: 'Transparent Repayment Clarity Before You Apply',
    category: 'Structured Pre-Application Guidance',
    description:
      'Every consultation begins with realistic EMI and overdraft cash-flow modeling so borrowers understand principal, total interest outgo, and tenure commitments upfront.',
  },
  {
    id: 'documentation-readiness',
    badge: 'Commitment 02',
    title: 'Organized Documentation & Checklist Assistance',
    category: 'Reduced Back-and-Forth Processing',
    description:
      'We guide salaried applicants, self-employed professionals, and MSMEs in preparing complete KYC, financial, and collateral records prior to lender submission.',
  },
  {
    id: 'ethical-communication',
    badge: 'Commitment 03',
    title: 'Honest Communication Without Unrealistic Promises',
    category: 'Responsible Financial Advisory',
    description:
      'We never make unverified rate claims or guaranteed-approval promises. All credit terms and lender requirements are communicated with straightforward professionalism.',
  },
];

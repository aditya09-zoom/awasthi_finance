/**
 * Educational Financial Guides — AWASTHI FINANCE
 * Preserves the 4 core guide topics from the reference website (Personal Loan, Home Loan,
 * Car & Used Car Loan, and Loan Against Property) with clean, objective, verified financial education.
 */

export const FINANCIAL_GUIDES = [
  {
    slug: 'personal-loan-planning-guide',
    title: 'Personal Loan Planning Guide: Assessing Tenure, EMI & Documentation Readiness',
    category: 'Personal Finance',
    readTime: '6 min read',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    author: 'AWASTHI FINANCE Editorial Desk',
    quickAnswer:
      'Choose an unsecured Personal Loan for well-defined short-to-medium-term expenses without pledging collateral, and pick the shortest tenure whose reducing-balance EMI fits comfortably within monthly disposable income.',
    relatedLoanHref: '/personal-loan',
    relatedLoanLabel: 'Explore Personal Loan',
    image: '/images/advantages/precision-planning-calculators.webp',
    excerpt:
      'Learn how reducing-balance personal loan EMIs work, what factors regulated lenders review during appraisal, and how to structure a comfortable repayment horizon.',
    sections: [
      {
        heading: '1. Understanding When an Unsecured Personal Loan Fits Best',
        body: 'Personal loans are designed for well-defined short-to-medium-term liquidity needs where pledging physical collateral is impractical—such as medical contingencies, planned family ceremonies, home interior upgrades, or consolidating higher-cost revolving debt into a fixed payoff schedule.',
      },
      {
        heading: '2. Balancing Monthly EMI Against Total Interest Outgo',
        body: 'While extending tenure from 24 months to 60 months lowers your monthly installment, it increases cumulative interest paid over the life of the loan. A practical rule of thumb is keeping total household EMIs comfortably within sustainable monthly disposable income while selecting the shortest comfortable tenure.',
      },
      {
        heading: '3. Key Credit & Documentation Readiness Habits',
        body: 'Before submitting an application, ensure your PAN and address records match across KYC documents, gather 3–6 months of salary slips (or 2 years of ITR for self-employed applicants) alongside clean bank statements, and review prepayment/foreclosure terms in the lender’s sanction disclosure.',
      },
    ],
  },
  {
    slug: 'home-loan-buyers-guide',
    title: 'Home Loan Buyer’s Guide: Down Payment, Co-Applicants & Long-Term Amortization',
    category: 'Housing & Mortgage',
    readTime: '8 min read',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    author: 'AWASTHI FINANCE Editorial Desk',
    quickAnswer:
      'A Home Loan combines buyer margin contribution with lender financing after independent legal title and technical property checks. Adding an earning co-applicant and modeling periodic part-prepayments can meaningfully improve affordability and reduce total interest.',
    relatedLoanHref: '/home-loan',
    relatedLoanLabel: 'Explore Home Loan',
    image: '/images/heroes/guide-home-loan-hero.webp',
    excerpt:
      'A practical walkthrough of margin-money planning, legal & technical property verification, co-borrower structuring, and evaluating long-term housing finance schedules.',
    sections: [
      {
        heading: '1. Preparing Margin Contribution & Ancillary Purchase Costs',
        body: 'Regulated housing lenders finance up to statutory Loan-to-Value (LTV) limits of the property cost, while buyers contribute the remaining margin from own funds. Remember to budget separately for stamp duty, registration charges, interiors, and contingency reserves.',
      },
      {
        heading: '2. Legal Title Chain & Technical Property Appraisal',
        body: 'Every housing loan undergoes two independent checks by the lending institution: a legal title verification confirming clear ownership and encumbrance-free status, and a technical valuation assessing approved building plans, construction stage, and market value.',
      },
      {
        heading: '3. Managing Long-Term Amortization Proactively',
        body: 'During the early years of a 20-year home loan, a larger share of each EMI services interest. Modeling periodic principal part-prepayments or comparing a 15-year vs. 20-year schedule in our EMI Calculator can reveal substantial long-term interest savings.',
      },
    ],
  },
  {
    slug: 'new-and-used-car-financing-guide',
    title: 'New Car vs. Used Car Financing: Valuation, Hypothecation & Tenure Strategy',
    category: 'Vehicle Mobility',
    readTime: '7 min read',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    author: 'AWASTHI FINANCE Editorial Desk',
    quickAnswer:
      'New car loans are benchmarked against the authorized dealer proforma invoice, whereas pre-owned car loans rely on independent technical valuation and manufacturing-year age caps. Always collect Form 35 / NOC after final closure to clear RC hypothecation.',
    relatedLoanHref: '/car-loan',
    relatedLoanLabel: 'Explore Car Loans',
    image: '/images/heroes/guide-car-financing-hero.webp',
    excerpt:
      'Compare how auto financing works across brand-new showroom vehicles and pre-owned cars, including RC hypothecation, vehicle age norms, and total ownership cost.',
    sections: [
      {
        heading: '1. New Car Financing vs. Pre-Owned Vehicle Valuation',
        body: 'For a new vehicle, financing is benchmarked against the authorized dealership proforma invoice. For a pre-owned car, lenders conduct an independent valuation of the vehicle’s condition and age, and cap loan maturity based on the car’s manufacturing year.',
      },
      {
        heading: '2. Choosing a Depreciation-Aware Loan Tenure',
        body: 'Because automobiles depreciate over time, matching your loan tenure sensibly to your expected ownership period prevents owing more than the vehicle’s resale value midway through ownership.',
      },
      {
        heading: '3. RC Hypothecation & Post-Closure NOC Checklist',
        body: 'Ensure hypothecation is accurately reflected on the Registration Certificate and comprehensive motor insurance policy during the loan term—and remember to collect the lender’s Form 35 / NOC promptly upon final EMI closure to remove hypothecation at the RTO.',
      },
    ],
  },
  {
    slug: 'loan-against-property-guide',
    title: 'Loan Against Property (LAP) Explained: Unlocking Real-Estate Equity Responsibly',
    category: 'Asset-Backed Credit',
    readTime: '7 min read',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    author: 'AWASTHI FINANCE Editorial Desk',
    quickAnswer:
      'Loan Against Property (LAP) sanction quantum depends on both the lender-assessed Loan-to-Value (LTV) ratio of clear-title real estate and verifiable income repayment capacity—allowing owners to keep occupying the property while raising long-term capital.',
    relatedLoanHref: '/loan-against-property',
    relatedLoanLabel: 'Explore Loan Against Property',
    image: '/images/heroes/guide-lap-hero.webp',
    excerpt:
      'Understand how residential and commercial property owners leverage asset equity for business expansion or long-term capital needs while retaining property ownership.',
    sections: [
      {
        heading: '1. How Loan-to-Value (LTV) & Income Appraisal Work Together',
        body: 'A common misconception is that property value alone determines LAP sanction quantum. Regulated banks and NBFCs evaluate both the assessed market value of the clear-title property (LTV norm) and verifiable cash-flow capacity from business, salary, or rental income.',
      },
      {
        heading: '2. Term LAP vs. Dropline Overdraft LAP',
        body: 'Enterprises with steady long-term capex plans often prefer a fixed-tenure Term LAP, whereas businesses with seasonal inflows may explore property-backed Overdraft structures where interest applies only on utilized balances.',
      },
      {
        heading: '3. Organizing Title Deeds Before Application',
        body: 'Assembling the complete chain of registered sale deeds, approved municipal building plans, occupancy certificates, and latest property tax receipts upfront helps avoid delays during the lender’s legal verification process.',
      },
    ],
  },
];

export function getGuideBySlug(slug) {
  return FINANCIAL_GUIDES.find((g) => g.slug === slug) || null;
}

/**
 * Site-wide Navigation Structure (Header, Dropdowns, Mobile Drawer & Footer)
 */

export const LOAN_DROPDOWN_GROUPS = [
  {
    groupTitle: 'Personal & Family Finance',
    items: [
      {
        title: 'Personal Loan',
        href: '/personal-loan',
        shortDesc: 'Unsecured financing for medical, wedding, travel, or personal milestones.',
        iconName: 'UserCheck',
      },
      {
        title: 'Home Loan',
        href: '/home-loan',
        shortDesc: 'Structured financing for home purchase, construction, or balance transfer.',
        iconName: 'Home',
      },
      {
        title: 'Education Loan',
        href: '/education-loan',
        shortDesc: 'Academic financing for higher studies in India and international universities.',
        iconName: 'GraduationCap',
      },
    ],
  },
  {
    groupTitle: 'Vehicle Mobility Loans',
    items: [
      {
        title: 'Car Loan',
        href: '/car-loan',
        shortDesc: 'New passenger vehicle financing with structured EMI planning.',
        iconName: 'Car',
      },
      {
        title: 'Used Car Loan',
        href: '/used-car-loan',
        shortDesc: 'Pre-owned car purchase financing and vehicle valuation guidance.',
        iconName: 'KeyRound',
      },
    ],
  },
  {
    groupTitle: 'Business & Asset-Backed Credit',
    items: [
      {
        title: 'Business Loan',
        href: '/business-loan',
        shortDesc: 'Working capital, equipment finance, and MSME growth solutions.',
        iconName: 'Briefcase',
      },
      {
        title: 'Loan Against Property',
        href: '/loan-against-property',
        shortDesc: 'Unlock long-term capital against residential or commercial real estate.',
        iconName: 'Building2',
      },
      {
        title: 'Loan Against Securities',
        href: '/loan-against-securities',
        shortDesc: 'Access liquidity against approved investments without selling holdings.',
        iconName: 'TrendingUp',
      },
    ],
  },
];

export const CALCULATOR_DROPDOWN_ITEMS = [
  {
    title: 'EMI Calculator',
    href: '/emi-calculator',
    shortDesc: 'Calculate monthly reducing-balance EMIs, interest breakdown, and yearly schedule.',
    iconName: 'Calculator',
  },
  {
    title: 'Overdraft Calculator',
    href: '/overdraft-calculator',
    shortDesc: 'Estimate daily overdraft interest across constant or variable utilization scenarios.',
    iconName: 'Layers',
  },
];

export const MAIN_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Loan Services',
    href: '/services',
    hasMegaDropdown: true,
  },
  {
    label: 'Calculators',
    href: '/emi-calculator',
    hasCalculatorDropdown: true,
  },
  { label: 'Partners', href: '/partners' },
  { label: 'Guides', href: '/guides' },
  { label: 'FAQ', href: '/faq' },
];

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'All Loan Services', href: '/services' },
    { label: 'Financial Partners', href: '/partners' },
    { label: 'Financial Guides', href: '/guides' },
    { label: 'Frequently Asked Questions', href: '/faq' },
    { label: 'Apply Now', href: '/apply' },
    { label: 'Contact Us', href: '/contact' },
  ],
  loanServices: [
    { label: 'Personal Loan', href: '/personal-loan' },
    { label: 'Home Loan', href: '/home-loan' },
    { label: 'Business Loan', href: '/business-loan' },
    { label: 'Car Loan', href: '/car-loan' },
    { label: 'Used Car Loan', href: '/used-car-loan' },
    { label: 'Education Loan', href: '/education-loan' },
    { label: 'Loan Against Property', href: '/loan-against-property' },
    { label: 'Loan Against Securities', href: '/loan-against-securities' },
  ],
  calculators: [
    { label: 'Loan EMI Calculator', href: '/emi-calculator' },
    { label: 'Overdraft Interest Calculator', href: '/overdraft-calculator' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-conditions' },
  ],
};

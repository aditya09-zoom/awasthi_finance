/**
 * Complete Loan & Financial Services Catalog — AWASTHI FINANCE
 *
 * Preserves all loan categories and helpful educational structure from the reference website,
 * completely redesigned with verified, responsible financial guidance (no invented interest rates,
 * no fake bank claims, and no guaranteed approval promises).
 */

export const CORE_LOAN_SERVICES = [
  {
    id: 'personal-loan',
    slug: 'personal-loan',
    href: '/personal-loan',
    title: 'Personal Loan',
    category: 'Personal & Family',
    featuredOnHome: true,
    badge: 'Unsecured Personal Credit',
    shortDescription:
      'Flexible unsecured financing to manage medical expenses, family weddings, home upgrades, travel, or planned personal milestones without pledging collateral.',
    heroTagline: 'Structured Unsecured Financing for Planned Milestones & Urgent Priorities',
    overview:
      'A Personal Loan provides multipurpose liquidity without requiring residential or commercial collateral. AWASTHI FINANCE helps salaried professionals and self-employed individuals evaluate suitable tenure structures, prepare accurate income documentation, and understand monthly EMI obligations clearly before submitting a lender application.',
    image: '/images/loans/personal-loan.webp',
    imageAlt: 'Modern family reviewing personal financial planning and loan repayment options with confidence',
    iconName: 'UserCheck',
    typicalTenureNote: 'Commonly structured between 12 and 60 months (subject to lender policy)',
    securityType: 'Unsecured (No physical collateral required)',
    calculatorType: 'emi',
    calculatorPreset: { amount: 500000, tenureYears: 3 },
    keyHighlights: [
      'No physical asset or property collateral requirement',
      'Multipurpose usage across medical, wedding, travel, or debt consolidation needs',
      'Predictable monthly reducing-balance EMI structure',
      'Guided KYC and income documentation preparation',
      'Transparent explanation of processing charges and prepayment rules',
      'Dedicated assistance from initial assessment through lender submission',
    ],
    useCases: [
      {
        title: 'Medical & Healthcare Contingencies',
        desc: 'Bridge planned procedures or unforeseen family medical expenses while preserving core emergency savings.',
        image: '/images/use-cases/personal-medical.webp',
        imageAlt: 'Calm private clinic lounge with navy leather sofa, brass stethoscope, and white folder on marble table',
      },
      {
        title: 'Weddings & Family Celebrations',
        desc: 'Plan major family events with structured monthly installments aligned to your household cash flow.',
        image: '/images/use-cases/personal-wedding.webp',
        imageAlt: 'Luxury wedding table setting with gold rings in navy velvet box and white floral arrangement',
      },
      {
        title: 'Home Renovation & Interiors',
        desc: 'Upgrade home interiors, modular kitchens, or structural repairs without taking a long-term mortgage.',
        image: '/images/use-cases/personal-renovation.webp',
        imageAlt: 'Contemporary living room with navy cabinetry, gold pendant lighting, and interior material swatches',
      },
      {
        title: 'Debt Consolidation',
        desc: 'Consolidate multiple high-cost revolving balances into a single trackable repayment schedule.',
        image: '/images/use-cases/personal-consolidation.webp',
        imageAlt: 'Three document slips converging into a navy folio beside calculator and gold pen on dark slate',
      },
    ],
    eligibilityFactors: [
      'Indian resident aged within the applicable lender age bracket (typically 21 years and above at application)',
      'Salaried employment with a recognized organization or established self-employed professional/business continuity',
      'Consistent monthly income and verifiable bank account credits supporting comfortable EMI servicing',
      'Healthy credit history and disciplined repayment track record across existing credit obligations',
    ],
    requiredDocuments: {
      salaried: [
        'PAN Card and valid Government Photo ID / Address Proof (Aadhaar, Passport, Voter ID, or Driving Licence)',
        'Recent 3 to 6 months salary slips along with Form 16 or employment confirmation',
        'Last 6 months primary salary bank account statement',
        'Passport-size photograph',
      ],
      selfEmployed: [
        'PAN Card and valid Identity & Residence Address Proof',
        'Business registration / professional qualification proof (GST, Shop Act, Udyam, or Practice Certificate)',
        'Income Tax Returns (ITR) with computation of income for the past 2 financial years',
        'Last 6 to 12 months operative bank account statements',
      ],
    },
    faqs: [
      {
        question: 'Do I need to pledge collateral for a Personal Loan?',
        answer:
          'No. Standard personal loans are unsecured credit facilities evaluated primarily on your income stability, repayment capacity, employment continuity, and credit bureau profile.',
      },
      {
        question: 'How is my Personal Loan EMI determined?',
        answer:
          'Your monthly EMI depends on three variables: sanctioned principal amount, annual reducing-balance interest rate offered by the lending institution, and chosen repayment tenure in months or years. You can model different scenarios anytime using our EMI Calculator.',
      },
      {
        question: 'Can a Personal Loan be prepaid or foreclosed early?',
        answer:
          'Most banks and NBFCs permit part-prepayment or foreclosure after a specified lock-in period. Applicable prepayment terms and charges vary by lending institution and are disclosed in the lender sanction key fact statement.',
      },
    ],
  },
  {
    id: 'home-loan',
    slug: 'home-loan',
    href: '/home-loan',
    title: 'Home Loan',
    category: 'Property & Housing',
    featuredOnHome: true,
    badge: 'Residential Mortgage Advisory',
    shortDescription:
      'Long-tenure housing finance guidance for purchasing a new apartment, constructing an independent home, renovating, or evaluating a home loan balance transfer.',
    heroTagline: 'Thoughtful Mortgage Guidance to Turn Homeownership Into a Well-Planned Reality',
    overview:
      'Purchasing or building a home is one of life’s largest financial commitments. AWASTHI FINANCE guides prospective homeowners through eligibility assessment, co-applicant structuring, property title checklist readiness, and long-term amortization planning so every milestone from booking to disbursement stays organized.',
    image: '/images/loans/home-loan.webp',
    imageAlt: 'Contemporary modern residential home exterior at golden hour representing home loan financing',
    iconName: 'Home',
    typicalTenureNote: 'Long-term tenures commonly up to 15–30 years (subject to applicant age & lender terms)',
    securityType: 'Secured by equitable/registered mortgage of the financed residential property',
    calculatorType: 'emi',
    calculatorPreset: { amount: 3500000, tenureYears: 20 },
    keyHighlights: [
      'Support for ready-to-move, under-construction, resale, and self-construction homes',
      'Home Loan Balance Transfer & top-up evaluation for existing borrowers',
      'Co-applicant structuring guidance to optimize household eligibility',
      'Comprehensive property & financial document checklist review',
      'Long-term year-wise principal and interest amortization planning',
      'Clear guidance on statutory tax deduction provisions where applicable under prevailing tax laws',
    ],
    useCases: [
      {
        title: 'New or Resale Home Purchase',
        desc: 'Structured mortgage financing for builder apartments, society flats, or independent residential houses.',
        image: '/images/use-cases/home-purchase.webp',
        imageAlt: 'Contemporary apartment building with brass house keys on white marble ledge',
      },
      {
        title: 'Self-Construction on Owned Plot',
        desc: 'Stage-linked construction disbursement aligned with architectural progress on your residential plot.',
        image: '/images/use-cases/home-self-construction.webp',
        imageAlt: 'Architectural wooden house scale model on blueprints with gold ruler and brass compass',
      },
      {
        title: 'Home Extension & Structural Upgrade',
        desc: 'Add rooms, additional floors, or major structural enhancements to your existing residence.',
        image: '/images/use-cases/home-extension.webp',
        imageAlt: 'Modern two-story residence with warm illuminated glass terrace extension at twilight',
      },
      {
        title: 'Home Loan Balance Transfer',
        desc: 'Evaluate transferring an existing housing loan to restructure tenure or optimize overall repayment outgo.',
        image: '/images/use-cases/home-balance-transfer.webp',
        imageAlt: 'White document folder, navy calculator, gold pen, and miniature house model on dark slate',
      },
    ],
    eligibilityFactors: [
      'Indian resident (or NRI where supported by the participating lending institution)',
      'Age profile allowing loan maturity prior to retirement or lender-specified maximum maturity age',
      'Verifiable regular income from salaried employment, professional practice, or established business',
      'Clear, marketable property title and approved building plan meeting lender legal & technical valuation norms',
    ],
    requiredDocuments: {
      salaried: [
        'PAN Card, Identity Proof, and Current Residence Proof of applicant(s) and co-applicant(s)',
        'Last 3–6 months salary slips, Form 16 for past 2 years, and 6 months salary bank statements',
        'Property documents: Allotment letter / Agreement to Sell, approved building plan, title chain',
        'Own-contribution / down-payment proof as required by the lending institution',
      ],
      selfEmployed: [
        'PAN Card, Identity Proof, and Residence / Office Address Proofs',
        'Business existence proof, GST returns, and CA-certified financials (Balance Sheet & P&L) for 2–3 years',
        'ITR with computation of income for past 2–3 assessment years and 12 months operative bank statements',
        'Complete property title chain, approved layout plan, and agreement copies',
      ],
    },
    faqs: [
      {
        question: 'Can adding a co-applicant help with Home Loan planning?',
        answer:
          'Yes. Adding an earning family member (such as a spouse or parent) as a co-applicant commonly allows lending institutions to consider combined eligible household income during credit appraisal.',
      },
      {
        question: 'What property checks do lenders perform for a Home Loan?',
        answer:
          'Regulated banks and housing finance institutions conduct an independent legal title search and a physical technical valuation of the property before final loan disbursement.',
      },
      {
        question: 'How does tenure length affect total Home Loan interest?',
        answer:
          'A longer tenure reduces the monthly EMI commitment but increases cumulative interest paid over the life of the loan. Use our EMI Calculator to compare 15-year, 20-year, and 25-year repayment schedules side by side.',
      },
    ],
  },
  {
    id: 'business-loan',
    slug: 'business-loan',
    href: '/business-loan',
    title: 'Business Loan',
    category: 'Business & Commercial',
    featuredOnHome: true,
    badge: 'MSME & Enterprise Growth',
    shortDescription:
      'Tailored working capital, business expansion, equipment financing, and overdraft advisory designed for MSMEs, traders, manufacturers, and service enterprises.',
    heroTagline: 'Strategic Capital Solutions to Scale Operations, Inventory & Enterprise Growth',
    overview:
      'Growing enterprises require timely capital aligned with cash-flow cycles. AWASTHI FINANCE works with proprietorships, partnerships, LLPs, private limited companies, and self-employed professionals to evaluate term business loans and revolving overdraft structures suited to operational realities.',
    image: '/images/loans/business-loan.webp',
    imageAlt: 'Indian entrepreneur reviewing business growth projections and working capital financing plans',
    iconName: 'Briefcase',
    typicalTenureNote: 'Term loans commonly 12–60 months; Overdraft lines subject to annual renewal',
    securityType: 'Unsecured MSME term loans or collateral-backed commercial facilities depending on ticket size',
    calculatorType: 'both',
    calculatorPreset: { amount: 1500000, tenureYears: 3 },
    keyHighlights: [
      'Guidance across both fixed-EMI Term Loans and flexible Overdraft / Cash Credit lines',
      'Support for working capital, seasonal inventory, machinery purchase, and branch expansion',
      'Structured financial dossier preparation (GST, banking turnover, and ITR review)',
      'Suitable pathways for traders, manufacturers, retailers, and professional firms',
      'Cash-flow-aligned repayment modeling using both EMI and Daily Overdraft calculators',
      'Transparent advisory without disruptive operational delays',
    ],
    useCases: [
      {
        title: 'Working Capital & Inventory Cycles',
        desc: 'Manage raw-material procurement, seasonal stock buildup, and receivable cycles smoothly.',
        image: '/images/use-cases/business-working-capital.webp',
        imageAlt: 'Organized logistics storage room with navy and white inventory shelves and tablet on wooden counter',
      },
      {
        title: 'Machinery & Equipment Upgrades',
        desc: 'Acquire modern production equipment, commercial technology, or operational infrastructure.',
        image: '/images/use-cases/business-machinery.webp',
        imageAlt: 'Pristine industrial workshop featuring dark-navy and brushed-steel CNC manufacturing machinery',
      },
      {
        title: 'Office, Retail & Warehouse Expansion',
        desc: 'Fund new storefronts, commercial fit-outs, distribution hubs, or team expansion.',
        image: '/images/use-cases/business-expansion.webp',
        imageAlt: 'Contemporary glass-and-limestone commercial office and retail storefront illuminated at twilight',
      },
      {
        title: 'Revolving Overdraft Facility Planning',
        desc: 'Pay daily interest strictly on utilized funds rather than the entire sanctioned credit limit.',
        image: '/images/use-cases/business-overdraft.webp',
        imageAlt: 'Executive desk with brushed-gold circular sculpture, navy folio, calculator, gold pen, and folders',
      },
    ],
    eligibilityFactors: [
      'Established operational vintage (commonly 2 to 3 years of business continuity, subject to lender program)',
      'Verifiable business turnover reflected in GST filings and operative current account banking',
      'Consistent ITR filings and positive business cash-flow indicators',
      'Satisfactory promoter and commercial credit bureau history',
    ],
    requiredDocuments: {
      salaried: [
        'Note: Business Loans are designed for self-employed individuals, professionals, and registered business entities. Salaried applicants seeking personal liquidity may explore our Personal Loan page.',
      ],
      selfEmployed: [
        'Promoter / Partner / Director KYC (PAN, Aadhaar / Passport, Residence Proof)',
        'Entity constitution documents (GST Certificate, Udyam Registration, Partnership Deed, or MOA/AOA & COI)',
        'Last 2–3 years ITR with audited/CA-certified Balance Sheet and Profit & Loss statements',
        'Last 12 months Current Account bank statements and recent 12 months GST returns (where applicable)',
      ],
    },
    faqs: [
      {
        question: 'Should my business choose a Term Business Loan or an Overdraft facility?',
        answer:
          'A Term Business Loan works well for one-time capital expenditure or expansion repaid via fixed monthly EMIs. An Overdraft facility suits fluctuating short-term working capital gaps because interest accrues daily only on the utilized amount. Compare both using our EMI and Overdraft Calculators.',
      },
      {
        question: 'What financial records help strengthen a Business Loan enquiry?',
        answer:
          'Clean current account banking habits (avoiding cheque bounces), timely GST and ITR filings, and organized financial statements significantly assist lenders during credit appraisal.',
      },
      {
        question: 'Can self-employed professionals like doctors or chartered accountants apply?',
        answer:
          'Yes. Many banks and NBFCs maintain dedicated professional credit programs for qualified doctors, CAs, architects, and consultants based on practice vintage and gross receipts.',
      },
    ],
  },
  {
    id: 'car-loan',
    slug: 'car-loan',
    href: '/car-loan',
    title: 'Car Loan',
    category: 'Vehicle Mobility',
    featuredOnHome: true,
    badge: 'New Vehicle Financing',
    shortDescription:
      'Streamlined financing assistance for purchasing a new passenger car or SUV with clear on-road budget planning and predictable monthly installments.',
    heroTagline: 'Drive Home Your New Vehicle With Transparent EMI & Down-Payment Planning',
    overview:
      'Buying a new car involves balancing ex-showroom pricing, registration, insurance, down payment, and comfortable monthly EMIs. AWASTHI FINANCE helps salaried and self-employed buyers compare repayment tenures and organize documentation for smooth showroom delivery coordination.',
    image: '/images/loans/car-loan.webp',
    imageAlt: 'Sleek modern executive passenger vehicle in architectural courtyard representing new car financing',
    iconName: 'Car',
    typicalTenureNote: 'Commonly structured between 12 and 84 months (subject to vehicle segment & lender norms)',
    securityType: 'Secured via hypothecation of the financed vehicle on the Registration Certificate (RC)',
    calculatorType: 'emi',
    calculatorPreset: { amount: 800000, tenureYears: 5 },
    keyHighlights: [
      'Financing guidance across hatchbacks, sedans, SUVs, and electric passenger vehicles',
      'Clear breakdown of down payment versus financed amount and monthly EMI impact',
      'Flexible tenure modeling from 1 to 7 years to match monthly cash flow',
      'Dedicated assistance for both salaried individuals and business entities',
      'Guidance on hypothecation and insurance documentation readiness',
      'Seamless comparison alongside pre-owned vehicle financing options',
    ],
    useCases: [
      {
        title: 'Individual & Family Passenger Cars',
        desc: 'Purchase a brand-new car for daily commuting and family travel with predictable monthly EMIs.',
        image: '/images/use-cases/car-family-suv.webp',
        imageAlt: 'Pearl-white family SUV parked in the sunlit driveway of a contemporary limestone home',
      },
      {
        title: 'Electric & Hybrid Vehicle Purchases',
        desc: 'Explore structured auto financing options for modern EV and hybrid models.',
        image: '/images/use-cases/car-electric-hybrid.webp',
        imageAlt: 'Deep-navy electric crossover parked beside a wall-mounted EV home charger in a clean garage',
      },
      {
        title: 'Company & Executive Car Purchase',
        desc: 'Acquire vehicles registered under a proprietorship, partnership, or corporate entity.',
        image: '/images/use-cases/car-executive-sedan.webp',
        imageAlt: 'Deep-navy executive sedan parked outside a modern glass-and-limestone corporate office plaza',
      },
    ],
    eligibilityFactors: [
      'Applicant within lender-permitted age bracket (commonly 21 to 60/65 years at loan maturity)',
      'Stable salaried employment (typically 1–2 years overall experience) or steady business/professional income',
      'Proforma invoice from an authorized automobile dealership',
      'Satisfactory credit history and healthy debt-to-income ratio',
    ],
    requiredDocuments: {
      salaried: [
        'PAN Card, valid Driving Licence / Government Photo ID, and Current Address Proof',
        'Last 3 months salary slips, latest Form 16, and 6 months bank account statements',
        'Authorized dealer proforma invoice / quotation and booking receipt',
      ],
      selfEmployed: [
        'PAN Card, Photo ID, Address Proof, and Business Registration Proof',
        'Last 2 years Income Tax Returns with computation of income',
        'Last 6 months bank statements and authorized dealership proforma invoice',
      ],
    },
    faqs: [
      {
        question: 'What does vehicle hypothecation mean in a Car Loan?',
        answer:
          'In an auto loan, the vehicle serves as security and the lending institution’s hypothecation is noted on the RC until the loan is repaid in full, after which a No Objection Certificate (NOC) is issued to remove hypothecation.',
      },
      {
        question: 'How much down payment should I plan for a new car?',
        answer:
          'Lenders finance a percentage of the ex-showroom or on-road price depending on vehicle category and credit profile, while the buyer contributes the margin money (down payment). Increasing your down payment lowers both your monthly EMI and total interest cost.',
      },
    ],
  },
  {
    id: 'education-loan',
    slug: 'education-loan',
    href: '/education-loan',
    title: 'Education Loan',
    category: 'Personal & Family',
    featuredOnHome: true,
    badge: 'Domestic & Global Studies',
    shortDescription:
      'Academic financing guidance for undergraduate, postgraduate, technical, and professional courses at recognized institutions in India and abroad.',
    heroTagline: 'Invest in Academic Excellence With Structured Higher-Education Financing Guidance',
    overview:
      'Higher education in India or overseas involves tuition fees, hostel accommodation, travel, books, and equipment costs. AWASTHI FINANCE assists students and parent co-applicants in understanding course eligibility, moratorium periods, collateral thresholds, and post-graduation EMI planning.',
    image: '/images/loans/education-loan.webp',
    imageAlt: 'University student on a modern academic campus representing higher education financing',
    iconName: 'GraduationCap',
    typicalTenureNote: 'Repayment tenures commonly span 5 to 15 years post-moratorium (subject to lender policy)',
    securityType: 'Unsecured up to lender-defined limits or collateral-backed for higher overseas ticket sizes',
    calculatorType: 'emi',
    calculatorPreset: { amount: 1500000, tenureYears: 10 },
    keyHighlights: [
      'Coverage guidance for recognized undergraduate, postgraduate, MBA, STEM, and medical programs',
      'Support for both premier Indian institutes and accredited international universities',
      'Clear explanation of study moratorium period and simple-interest servicing options',
      'Parent / guardian co-applicant financial dossier preparation',
      'Guidance on Section 80E interest deduction framework (subject to prevailing tax rules)',
      'Timely pre-visa sanction documentation checklist assistance for overseas admits',
    ],
    useCases: [
      {
        title: 'Overseas Masters & STEM Programs',
        desc: 'Coordinate financial documentation for tuition, living expenses, and visa solvency requirements.',
        image: '/images/use-cases/education-overseas-stem.webp',
        imageAlt: 'Study desk with brass globe, STEM glass prisms, navy travel folio, laptop, and brass lamp',
      },
      {
        title: 'Premier Indian University Degrees',
        desc: 'Finance engineering, management, medical, law, and specialized professional degrees in India.',
        image: '/images/use-cases/education-indian-university.webp',
        imageAlt: 'Sunlit limestone university colonnades with stacked navy hardcover books on stone bench',
      },
      {
        title: 'Executive & Skill Upgradation Programs',
        desc: 'Explore financing options for accredited executive and career-advancement certifications.',
        image: '/images/use-cases/education-executive-skills.webp',
        imageAlt: 'Executive desk with graduation cap, gold tassel, tablet, navy notebook, and gold pen',
      },
    ],
    eligibilityFactors: [
      'Confirmed admission or offer letter from a recognized university/institution in India or abroad',
      'Consistent academic track record of the student applicant',
      'Earning parent, spouse, or guardian joining as financial co-applicant with verifiable income & credit history',
      'Acceptable tangible collateral (property or fixed deposit) where required for higher loan amounts',
    ],
    requiredDocuments: {
      salaried: [
        'Student KYC, academic mark sheets (10th, 12th, Graduation), entrance test scores, and official admission letter',
        'Fee schedule breakdown issued by the university / institution',
        'Co-applicant KYC, last 3–6 months salary slips, Form 16 (2 years), and 6 months bank statements',
        'Collateral documents (if applicable for higher ticket-size loans)',
      ],
      selfEmployed: [
        'Student KYC, academic transcripts, admission offer letter, and official university cost sheet',
        'Co-applicant KYC, business proof, 2–3 years ITR with financials, and 6–12 months bank statements',
        'Collateral title or fixed-deposit documents (where required by the lending institution)',
      ],
    },
    faqs: [
      {
        question: 'What is a moratorium period in an Education Loan?',
        answer:
          'A moratorium (or repayment holiday) typically covers the course duration plus a lender-specified grace window (often 6 to 12 months after course completion) before full principal-plus-interest EMIs begin. Note that simple interest generally accrues during the moratorium period.',
      },
      {
        question: 'Is a co-applicant required for an Education Loan?',
        answer:
          'Yes, most Indian banks and NBFCs require a parent, legal guardian, sibling, or spouse with verifiable income and credit history to join as a co-borrower.',
      },
    ],
  },
  {
    id: 'loan-against-property',
    slug: 'loan-against-property',
    href: '/loan-against-property',
    title: 'Loan Against Property',
    category: 'Property & Housing',
    featuredOnHome: true,
    badge: 'High-Value Asset Liquidity',
    shortDescription:
      'Unlock substantial, long-tenure capital by leveraging your self-occupied or rented residential or commercial property while retaining ownership.',
    heroTagline: 'Transform Idle Real-Estate Equity Into Structured Long-Term Growth Capital',
    overview:
      'A Loan Against Property (LAP) allows property owners to raise sizable funds at longer repayment horizons compared to unsecured credit, while continuing to occupy or earn rental income from their real estate. AWASTHI FINANCE assists clients in evaluating Loan-to-Value (LTV) norms, title readiness, and term-loan vs. dropline-overdraft structures.',
    image: '/images/loans/loan-against-property.webp',
    imageAlt: 'Modern commercial and residential property architecture representing Loan Against Property equity',
    iconName: 'Building2',
    typicalTenureNote: 'Long-term tenures commonly 5 to 15/20 years (subject to lender & applicant age profile)',
    securityType: 'Secured by mortgage of clear-title residential, commercial, or approved industrial property',
    calculatorType: 'emi',
    calculatorPreset: { amount: 5000000, tenureYears: 12 },
    keyHighlights: [
      'Unlock higher ticket sizes against residential apartments, independent houses, or commercial offices',
      'Retain ownership and continued usage of your mortgaged property',
      'Longer repayment horizon keeps monthly debt-servicing manageable',
      'Suitable for business expansion, debt consolidation, higher education, or major capital needs',
      'Option to explore LAP Overdraft structures with participating lenders',
      'Thorough pre-check of property title chain and financial statements',
    ],
    useCases: [
      {
        title: 'Business Expansion & Capex',
        desc: 'Raise long-tenure capital for plant expansion, commercial acquisition, or working capital strengthening.',
      },
      {
        title: 'High-Cost Debt Consolidation',
        desc: 'Replace multiple short-term unsecured obligations with a single structured long-term mortgage schedule.',
      },
      {
        title: 'Major Family Milestones',
        desc: 'Fund overseas university education, medical requirements, or large family commitments responsibly.',
      },
    ],
    eligibilityFactors: [
      'Clear, unencumbered marketable title over residential or commercial property owned by applicant/co-applicant',
      'Demonstrable repayment capacity verified through salaried income, business financials, or rental cash flows',
      'Property meeting local municipal approval norms and lender technical valuation criteria',
      'Satisfactory credit bureau history across applicants and business entities',
    ],
    requiredDocuments: {
      salaried: [
        'KYC documents (PAN, Identity & Address Proof) of all applicants and property co-owners',
        'Last 6 months salary slips, 2 years Form 16, and 6–12 months bank account statements',
        'Complete chain of property title deeds, approved building plan, and latest property tax receipts',
      ],
      selfEmployed: [
        'KYC of individual applicants, property co-owners, and business entity',
        'Business registration proof, 3 years ITR with audited financials (Balance Sheet, P&L), and GST returns',
        'Last 12 months operative current/savings bank statements',
        'Complete property title deeds, sanctioned layout plan, and occupancy/completion certificates',
      ],
    },
    faqs: [
      {
        question: 'How much can typically be borrowed in a Loan Against Property?',
        answer:
          'Lending institutions determine eligible quantum based on both your income repayment capacity and a Loan-to-Value (LTV) percentage of the lender-assessed market value of the residential or commercial property.',
      },
      {
        question: 'Can I continue using my house or office after taking a Loan Against Property?',
        answer:
          'Yes. You retain ownership and normal occupancy/usage of the property while title deeds remain mortgaged with the lender until full repayment of the loan.',
      },
    ],
  },
  {
    id: 'used-car-loan',
    slug: 'used-car-loan',
    href: '/used-car-loan',
    title: 'Used Car Loan',
    category: 'Vehicle Mobility',
    featuredOnHome: false,
    badge: 'Pre-Owned Vehicle Finance',
    shortDescription:
      'Dedicated financing and RC-transfer documentation guidance for purchasing quality certified or private-seller pre-owned passenger cars.',
    heroTagline: 'Smart Financing for Quality Pre-Owned Vehicles With Clear Valuation & EMI Guidance',
    overview:
      'Pre-owned cars offer compelling value when paired with transparent vehicle valuation and sensible loan tenures. AWASTHI FINANCE guides buyers through vehicle age rules, inspection valuation considerations, RC transfer & insurance endorsement steps, and affordable repayment planning.',
    image: '/images/loans/used-car-loan.webp',
    imageAlt: 'Well-maintained modern pre-owned sedan in clean urban residential setting for used car loan financing',
    iconName: 'KeyRound',
    typicalTenureNote: 'Commonly 12 to 60 months (subject to vehicle manufacturing year & lender age cap)',
    securityType: 'Secured by hypothecation of the pre-owned vehicle upon RC transfer',
    calculatorType: 'emi',
    calculatorPreset: { amount: 450000, tenureYears: 4 },
    keyHighlights: [
      'Support for purchases from organized certified dealerships as well as direct individual sellers',
      'Clear explanation of lender vehicle-valuation vs. agreed purchase price',
      'Guidance on vehicle age eligibility (manufacturing year + loan tenure rules)',
      'Step-by-step checklist for RC ownership transfer, hypothecation endorsement, and comprehensive insurance',
      'Pre-owned car refinance evaluation for existing debt-free vehicles',
      'Instant EMI comparison across 2, 3, 4, and 5-year tenures',
    ],
    useCases: [
      {
        title: 'Certified Dealership Pre-Owned Cars',
        desc: 'Finance inspected pre-owned hatchbacks, sedans, or SUVs from established used-car outlets.',
      },
      {
        title: 'Direct Individual-to-Individual Purchase',
        desc: 'Structured documentation guidance when purchasing a well-maintained car directly from a private owner.',
      },
      {
        title: 'Refinance Against Existing Car',
        desc: 'Explore liquidity options against an eligible unencumbered passenger car subject to lender valuation.',
      },
    ],
    eligibilityFactors: [
      'Salaried or self-employed applicant with stable verifiable income and satisfactory credit track record',
      'Vehicle age at loan maturity generally required to remain within lender-specified total age cap (often 8–10 years from manufacture)',
      'Clear original Registration Certificate (RC), valid insurance, and clean ownership history free of unresolved challans or encumbrances',
      'Satisfactory physical inspection and valuation report conducted by the lender’s authorized valuer',
    ],
    requiredDocuments: {
      salaried: [
        'Buyer KYC (PAN, Photo ID, Current Residence Proof) and Driving Licence',
        'Last 3 months salary slips, Form 16, and 6 months bank statements',
        'Vehicle documents: Copy of existing RC, valid comprehensive insurance policy, and sale agreement / dealer quotation',
      ],
      selfEmployed: [
        'Buyer KYC, Business Existence Proof, and Residence Proof',
        'Last 2 years ITR with income computation and 6 months operative bank statements',
        'Vehicle RC copy, insurance copy, and sale agreement',
      ],
    },
    faqs: [
      {
        question: 'How does vehicle age affect Used Car Loan tenure?',
        answer:
          'Most banks and NBFCs cap the combined age of the car plus loan tenure (for example, a 4-year-old vehicle may qualify for a 4- to 5-year tenure depending on lender policy).',
      },
      {
        question: 'Is financing calculated on my purchase price or the lender’s valuation?',
        answer:
          'Lenders typically arrange an independent technical valuation of the used car and compute the eligible loan percentage on the assessed market valuation.',
      },
    ],
  },
  {
    id: 'loan-against-securities',
    slug: 'loan-against-securities',
    href: '/loan-against-securities',
    title: 'Loan Against Securities',
    category: 'Business & Commercial',
    featuredOnHome: false,
    badge: 'Investment-Backed Liquidity',
    shortDescription:
      'Access timely short-to-medium-term liquidity by pledging approved equity shares, mutual fund units, bonds, or life policies without selling long-term investments.',
    heroTagline: 'Preserve Your Long-Term Portfolio While Unlocking Flexible Credit Liquidity',
    overview:
      'Liquidating quality equity or mutual fund investments during temporary liquidity needs can disrupt compounding and trigger premature capital-gains events. A Loan Against Securities (LAS) enables investors to pledge lender-approved financial instruments electronically to establish an overdraft or demand loan facility while retaining market ownership benefits.',
    image: '/images/loans/loan-against-securities.webp',
    imageAlt: 'Executive portfolio tablet and wealth management visual representing Loan Against Securities',
    iconName: 'TrendingUp',
    typicalTenureNote: 'Commonly structured as a 12-month renewable overdraft / credit facility (subject to lender list)',
    securityType: 'Secured via electronic pledge / lien on lender-approved demat shares, mutual funds, or bonds',
    calculatorType: 'overdraft',
    calculatorPreset: { amount: 1000000, tenureYears: 1 },
    keyHighlights: [
      'Retain ownership, dividends, and long-term portfolio participation on pledged securities',
      'Frequently structured as an Overdraft line — interest applies only on utilized amount and days used',
      'Digital lien marking via NSDL / CDSL / RTA workflows across participating lenders',
      'Clear guidance on approved-scrip lists and statutory Loan-to-Value (LTV) margin requirements',
      'Flexible principal repayment and re-draw capability within sanctioned drawing power',
      'Ideal for short-term business bridges, tax payments, or tactical liquidity needs',
    ],
    useCases: [
      {
        title: 'Short-Term Working Capital Bridge',
        desc: 'Meet brief business cash-flow mismatches without liquidating core personal or corporate investments.',
      },
      {
        title: 'Preserving Long-Term Compounding',
        desc: 'Handle large planned expenses while keeping quality mutual fund or equity holdings intact.',
      },
      {
        title: 'Flexible Revolving Liquidity Line',
        desc: 'Maintain a standby overdraft limit and pay daily interest solely during active utilization days.',
      },
    ],
    eligibilityFactors: [
      'Resident individual, HUF, or eligible corporate entity holding securities in demat / statement form',
      'Securities must belong to the specific lending institution’s approved list of shares, mutual funds, ETFs, or bonds',
      'Compliance with regulatory and lender Loan-to-Value (LTV) haircut & margin maintenance rules',
      'Complete KYC and satisfactory credit check as required by the lending institution',
    ],
    requiredDocuments: {
      salaried: [
        'PAN Card, Aadhaar / Passport, and Current Address Proof',
        'Latest Demat Holding Statement (NSDL/CDSL) or Consolidated Account Statement (CAS) for Mutual Funds',
        'Cancelled cheque and recent 3–6 months bank account statements',
      ],
      selfEmployed: [
        'Individual / Entity PAN, KYC documents, and Entity Constitution Docs (for corporate holdings)',
        'Latest Demat Holding Statement or Mutual Fund CAS showing clear unencumbered holdings',
        'Cancelled cheque, recent bank statements, and income/ITR records if requested by the lender',
      ],
    },
    faqs: [
      {
        question: 'Do I still receive dividends or bonuses on pledged shares?',
        answer:
          'Yes. Unless there is an event of default enforcing the pledge, you remain the beneficial owner and continue receiving corporate actions such as dividends while the lien is active.',
      },
      {
        question: 'What happens if market prices of pledged securities fluctuate?',
        answer:
          'Drawing power in a Loan Against Securities tracks the market value of pledged holdings within statutory LTV limits. If market value declines beyond threshold margins, lenders issue a margin call requiring partial repayment or pledging additional approved securities.',
      },
    ],
  },
];

/**
 * Complementary Financial Services (also referenced on the reference website's `/services` and `/apply` pages)
 */
export const COMPLEMENTARY_SERVICES = [
  {
    id: 'overdraft-working-capital',
    title: 'Overdraft & Revolving Credit Advisory',
    category: 'Business & Commercial',
    summary:
      'Evaluate unsecured business overdrafts, property-backed dropline overdrafts, and securities-backed credit lines where interest accrues strictly on daily utilized balances.',
    ctaLabel: 'Open Overdraft Calculator',
    ctaHref: '/overdraft-calculator',
    iconName: 'Layers',
  },
  {
    id: 'credit-card-advisory',
    title: 'Credit Card Selection Guidance',
    category: 'Personal & Family',
    summary:
      'Understand fee structures, billing cycles, credit utilization best practices, and suitable card categories aligned to travel, fuel, or everyday business expenses.',
    ctaLabel: 'Enquire Now',
    ctaHref: '/apply?type=Credit+Card',
    iconName: 'CreditCard',
  },
  {
    id: 'insurance-assistance',
    title: 'Term & Health Protection Guidance',
    category: 'Protection Planning',
    summary:
      'Complement your borrowing plan with prudent risk protection guidance covering family term life protection, health coverage, and asset insurance awareness.',
    ctaLabel: 'Request Consultation',
    ctaHref: '/apply?type=Insurance+Assistance',
    iconName: 'ShieldCheck',
  },
];

/**
 * Dropdown list of all loan/service categories for Apply Now & Contact Forms
 */
export const ENQUIRY_LOAN_OPTIONS = [
  'Personal Loan',
  'Home Loan',
  'Business Loan',
  'Car Loan',
  'Used Car Loan',
  'Education Loan',
  'Loan Against Property',
  'Loan Against Securities',
  'Overdraft / Working Capital Facility',
  'Credit Card',
  'Insurance Assistance',
];

export function getLoanServiceBySlug(slug) {
  return CORE_LOAN_SERVICES.find((service) => service.slug === slug) || null;
}

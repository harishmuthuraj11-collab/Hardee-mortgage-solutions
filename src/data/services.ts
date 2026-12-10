export interface SubLoanOption {
  title: string;
  description: string;
  isVerbatim?: boolean;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  path: string;
  category: 'Mortgage Services' | 'Business & Asset Finance' | 'Personal Finance' | 'Specialist Finance';
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  eyebrow: string;
  h1: string;
  cardSummary: string;
  isCardSummaryVerbatim?: boolean;
  introCopy: string[];
  isIntroVerbatim?: boolean;
  verificationNotice?: string;
  subOptions: SubLoanOption[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  processSteps?: string[];
  faqs: ServiceFaq[];
  relatedPaths: string[];
  ctaLabel: string;
}

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  'home-loans': {
    slug: 'home-loans',
    path: '/home-loans/',
    category: 'Mortgage Services',
    title: 'Home Loans',
    shortTitle: 'Home Loan',
    seoTitle: 'Home Loan Broker Sydney | Hardee Mortgage Solutions',
    metaDescription:
      'Compare Australian home loan options across 30+ lending institutions with Hardee Mortgage Solutions in Denham Court and South-West Sydney.',
    primaryKeyword: 'Home loan broker Sydney',
    supportingKeywords: [
      'home loans Denham Court',
      'mortgage broker Sydney',
      'home loan assistance',
      'compare home loan lenders',
      'home loan options Australia',
      'home loan pre-approval assistance',
    ],
    eyebrow: 'MORTGAGE SERVICES · SYDNEY & AUSTRALIA-WIDE',
    h1: 'Home Loan Broker Sydney & South-West Sydney',
    cardSummary: 'Bridging Loan, Construction Loan, Fixed vs Variable Home Loan, Interest Only Home Loan...',
    isCardSummaryVerbatim: true,
    introCopy: [
      'Hardee Mortgage Solutions is a new, energetic finance company situated in Sydney founded by Jay Arumugam that specialises in finding the best home financing options from a network of 30+ trustworthy lending institutions.',
      'Mortgages can be one of your biggest assets and we guarantee to give you competent guidance that is ethical and best suits your objectives and financial situation.',
    ],
    isIntroVerbatim: true,
    subOptions: [
      {
        title: 'Construction Loan',
        description:
          'A construction loan is a specialised loan that assists you in meeting the one-of-a-kind needs of ongoing payments during the construction process. The primary distinction between a construction loan and a traditional home loan is that a construction loan allows you to draw down on the loan balance, whereas a traditional home loan is made available to the borrower in one lump sum.',
        isVerbatim: true,
      },
      {
        title: 'Bridging Loan',
        description:
          'If you are buying a new home while still trying to sell your old one, you may want to consider a bridging loan. A bridging loan is a short-term loan that allows you up to 6 months to sell your existing property, easing the transition to your new home.',
        isVerbatim: true,
      },
      {
        title: 'Fixed vs Variable Home Loan',
        description:
          'Compare certainty of scheduled repayments during a fixed term against the flexibility of variable rates, offset accounts and redraw facilities based on your financial situation.',
      },
      {
        title: 'Interest Only Home Loan',
        description:
          'Where appropriate to your structure and lender criteria, interest-only periods may be considered alongside principal-and-interest options—subject to lender assessment and your objectives.',
      },
    ],
    sections: [
      {
        heading: 'Owner-Occupied Home Loans Tailored to Your Circumstances',
        paragraphs: [
          'Whether you are purchasing an established residence in South-West Sydney, building a new home in a growth corridor like Denham Court or Leppington, or upgrading to your next family property, selecting the right home loan structure involves looking beyond the headline rate.',
          'We view our customers as lifelong clients. Your immediate demands will be met, and we will also take future needs into account so the facility continues to suit your household over time.',
        ],
        bullets: [
          'Compare home loan options across a panel of 30+ trustworthy lending institutions',
          'Guidance on fixed, variable, split-rate, offset, construction and bridging structures',
          'Home loan pre-approval preparation so you can inspect and negotiate with confidence',
          'Clear explanation of lender fees, valuation steps and settlement milestones',
        ],
      },
      {
        heading: 'Pre-Approval & Home Loan Application Assistance',
        paragraphs: [
          'Obtaining conditional pre-approval helps establish an indicative borrowing ceiling before you make an offer at private treaty or bid at auction. Jay Arumugam helps you organise income verification, deposit evidence and liability summaries upfront to support a smooth assessment.',
          'We do not believe in lock-in contracts—you receive ethical, transparent guidance with no obligation to proceed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does Hardee Mortgage Solutions compare different home loan lenders?',
        answer:
          'We review your income, deposit, property type and future plans, then search across our network of 30+ trustworthy lending institutions to compare suitable loan structures, features, fees and policy fit.',
      },
      {
        question: 'What is the difference between a construction loan and a standard home loan?',
        answer:
          'A construction loan allows you to draw down on the loan balance in stages to cover ongoing progress payments during the build, whereas a traditional home loan is made available to the borrower in one lump sum at settlement.',
      },
      {
        question: 'Can I get home loan pre-approval before making an offer?',
        answer:
          'Yes, where eligible under lender criteria, we can assist with preparing and submitting a pre-approval application so you understand your indicative budget before purchasing.',
      },
    ],
    relatedPaths: [
      '/first-home-buyer-loans/',
      '/home-loan-refinancing/',
      '/investment-property-loans/',
      '/calculators/',
    ],
    ctaLabel: 'Explore Home Loan Options',
  },

  'first-home-buyer-loans': {
    slug: 'first-home-buyer-loans',
    path: '/first-home-buyer-loans/',
    category: 'Mortgage Services',
    title: 'First Home Buyer Loans',
    shortTitle: 'First Home Buyer',
    seoTitle: 'First Home Buyer Broker Sydney | Hardee Mortgage Solutions',
    metaDescription:
      'Step-by-step first home buyer mortgage broker support in Sydney and Denham Court. Understand borrowing capacity, deposit requirements and pre-approval.',
    primaryKeyword: 'First home buyer mortgage broker Sydney',
    supportingKeywords: [
      'first home buyer home loans NSW',
      'first home buyer finance assistance',
      'first home loan pre-approval Sydney',
      'first home buyer mortgage advice',
      'first home buyer deposit assistance',
    ],
    eyebrow: 'FIRST HOME BUYERS · NSW & AUSTRALIA',
    h1: 'First Home Buyer Mortgage Broker Sydney',
    cardSummary:
      'Dedicated support for first-time buyers—navigating deposits, borrowing capacity, pre-approval and settlement with confidence.',
    introCopy: [
      'Buying your first home is an exciting milestone, yet navigating lender policies, deposit rules and approval stages can feel overwhelming. Hardee Mortgage Solutions guides first home buyers in Denham Court, South-West Sydney and across Australia through every stage with patience and clarity.',
      'Our first home buyer clients regularly highlight how clear explanations and prompt communication remove the stress from securing their first property.',
    ],
    subOptions: [
      {
        title: 'Borrowing Capacity & Budget Planning',
        description:
          'Understand how different lenders assess your salary, overtime, HECS/HELP commitments, living expenses and existing credit limits before you begin property inspections.',
      },
      {
        title: 'Deposit & Genuine Savings Assessment',
        description:
          'Review how much deposit is required, what counts as genuine savings, when Lenders Mortgage Insurance (LMI) applies, and whether family guarantor structures may be relevant.',
      },
      {
        title: 'Pre-Approval Before You Buy',
        description:
          'Secure conditional approval so you can attend open homes in suburbs like Edmondson Park, Leppington, Liverpool or Campbelltown with clear parameters.',
      },
      {
        title: 'NSW & Federal Scheme Eligibility Checks',
        description:
          'Discuss current First Home Owner Grant or stamp duty concession rules and verify up-to-date government eligibility criteria prior to signing contracts.',
      },
    ],
    sections: [
      {
        heading: 'Deposit Requirements & Borrowing Power',
        paragraphs: [
          'While a 20% deposit generally avoids Lenders Mortgage Insurance (LMI), many lenders consider applications with smaller deposits depending on your employment stability, credit history and property location.',
          'We calculate scenarios across multiple lenders—because borrowing capacity and policy treatment for casual income, bonuses or living expenses can vary noticeably between institutions.',
        ],
        bullets: [
          'Assessment of genuine savings, gifted funds and equity/guarantor pathways where eligible',
          'Clear breakdown of upfront purchase costs including stamp duty, conveyancing and building inspections',
          'Guidance on timing pre-approval validity windows against property settlement timeframes',
        ],
      },
      {
        heading: 'Relevant Government Schemes — Verify Current Eligibility',
        paragraphs: [
          'First home buyer concessions, stamp duty exemptions and federal guarantee schemes are subject to strict property price caps, residency rules and income thresholds set by NSW Revenue and Housing Australia.',
          'During your consultation, we review publicly available eligibility requirements relevant to your circumstances and encourage verifying current statutory thresholds before exchanging contracts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How early should first home buyers speak with a mortgage broker?',
        answer:
          'Speaking with a broker 3 to 6 months before you intend to buy allows time to review your credit file, tidy up existing debts or credit card limits, and clarify genuine savings requirements.',
      },
      {
        question: 'What documents are usually needed for a first home loan application?',
        answer:
          'Typically lenders request photo identification, recent payslips and tax returns/notice of assessment, 3 to 6 months of bank statements showing savings and expenses, and details of any existing debts.',
      },
      {
        question: 'Is there an upfront contract to work with Hardee Mortgage Solutions?',
        answer:
          'No. As we state across our practice, we do not believe in lock-in contracts and you are under no obligation when you book an initial consultation.',
      },
    ],
    relatedPaths: ['/home-loans/', '/locations/mortgage-broker-denham-court/', '/calculators/', '/resources/first-home-buyer-guides/'],
    ctaLabel: 'Book a First Home Consultation',
  },

  'home-loan-refinancing': {
    slug: 'home-loan-refinancing',
    path: '/home-loan-refinancing/',
    category: 'Mortgage Services',
    title: 'Home Loan Refinancing',
    shortTitle: 'Refinancing',
    seoTitle: 'Mortgage Refinancing Sydney | Hardee Mortgage Solutions',
    metaDescription:
      'Review your existing home loan rate, features and equity with a Sydney mortgage refinance broker. Compare 30+ lenders with Hardee Mortgage Solutions.',
    primaryKeyword: 'Mortgage refinance broker Sydney',
    supportingKeywords: [
      'home loan refinancing NSW',
      'refinance home loan Australia',
      'compare home loan refinance rates',
      'home equity refinancing',
      'debt consolidation through home loan',
    ],
    eyebrow: 'REFINANCING · RATE & STRUCTURE REVIEW',
    h1: 'Mortgage Refinance Broker Sydney',
    cardSummary:
      'Review your current interest rate, compare 30+ lenders, consolidate eligible debts or restructure home equity for future goals.',
    introCopy: [
      'Even a small difference in interest rate or ongoing package fees can compound over the life of a mortgage. Hardee Mortgage Solutions helps homeowners review whether their current facility still aligns with their financial position.',
      'From renegotiating with your existing bank to refinancing across our panel of 30+ trustworthy lending institutions, Jay Arumugam provides transparent comparisons focused on genuine net benefit.',
    ],
    subOptions: [
      {
        title: 'Rate & Fee Health Check',
        description:
          'Benchmark your current interest rate, annual package fee and loan features against current offers from over 30 lending institutions.',
      },
      {
        title: 'Fixed-Term Expiry Transition',
        description:
          'Plan ahead before a fixed-rate period rolls onto a higher revert rate so you are not caught paying an uncompetitive variable rate.',
      },
      {
        title: 'Accessing Home Equity',
        description:
          'Where property value and serviceability allow, explore releasing usable equity for renovations, property investment or major family goals.',
      },
      {
        title: 'Debt Consolidation Assessment',
        description:
          'Evaluate whether consolidating higher-interest personal loans or credit cards into a single structured facility is appropriate for your situation, considering total long-term interest costs.',
      },
    ],
    sections: [
      {
        heading: 'When Borrowers Consider Refinancing',
        paragraphs: [
          'Refinancing is not solely about chasing a headline rate. Borrowers commonly review their mortgage when coming off a fixed rate, when their property value has grown, when their income or family budget has changed, or when they need offset and redraw flexibility their current product lacks.',
          'We evaluate discharge fees, application costs and break fees alongside potential interest savings so you have the complete picture before switching.',
        ],
        bullets: [
          'Side-by-side comparison of rates, comparison rates, offset features and switching costs',
          'Practical guidance whether staying with your current lender via repricing or moving to a new lender makes more sense',
          'End-to-end management of property valuation, discharge paperwork and new loan settlement',
        ],
      },
    ],
    faqs: [
      {
        question: 'Will I need to switch banks if my current lender can offer a better rate?',
        answer:
          'Not always. Sometimes requesting a rate review with your current lender delivers strong savings without switching costs; other times another lender offers superior structure or pricing. We help you compare both paths objectively.',
      },
      {
        question: 'What costs should I consider when refinancing a home loan?',
        answer:
          'Potential costs can include your outgoing lender discharge fee, government mortgage registration/deregistration fees, new lender application or valuation fees, and break costs if exiting a fixed-rate period early.',
      },
      {
        question: 'How long does a typical refinance take?',
        answer:
          'Timeframes depend on lender processing times, property valuation scheduling and document completeness. Preparing payslips, loan statements and ID upfront helps keep turnaround times fast.',
      },
    ],
    relatedPaths: ['/home-loans/', '/investment-property-loans/', '/calculators/', '/resources/refinancing-guides/'],
    ctaLabel: 'Request a Refinance Review',
  },

  'investment-property-loans': {
    slug: 'investment-property-loans',
    path: '/investment-property-loans/',
    category: 'Mortgage Services',
    title: 'Investment Property Loans',
    shortTitle: 'Investment Loans',
    seoTitle: 'Investment Property Loans NSW | Hardee Mortgage Solutions',
    metaDescription:
      'Investment property loan broker in Sydney & NSW. Compare residential investment loan structures, interest-only or principal-and-interest options across 30+ lenders.',
    primaryKeyword: 'Investment property loan broker Sydney',
    supportingKeywords: [
      'investment property loans Australia',
      'property investment finance NSW',
      'investment loan broker',
      'residential investment loan options',
    ],
    eyebrow: 'PROPERTY INVESTMENT · PORTFOLIO STRUCTURE',
    h1: 'Investment Property Loan Broker Sydney',
    cardSummary:
      'Navigate residential investment finance, ownership structures, interest-only or P&I options and equity leverage across 30+ lenders.',
    introCopy: [
      'Structuring an investment property loan correctly from day one protects both your cash flow and your future borrowing capacity. Hardee Mortgage Solutions works with first-time investors and experienced property owners across Sydney and Australia.',
      'We take both your immediate purchase and your longer-term portfolio plans into account when comparing lenders.',
    ],
    subOptions: [
      {
        title: 'Residential Investment Loans',
        description:
          'Finance for established houses, townhouses, apartments or house-and-land investment builds across NSW and Australia.',
      },
      {
        title: 'Principal & Interest vs Interest-Only',
        description:
          'Compare cash-flow and repayment implications of principal-and-interest versus interest-only structures, subject to lender limits and your accountant’s advice.',
      },
      {
        title: 'Equity Release for Investment Deposits',
        description:
          'Assess usable equity in your existing home or investment properties to structure a deposit cleanly without unnecessarily cross-collateralising.',
      },
      {
        title: 'Rental Income & Policy Shading',
        description:
          'Different lenders shade projected rental income and treat existing debt differently; we match your profile to lenders whose assessment rules suit your scenario.',
      },
    ],
    sections: [
      {
        heading: 'Structuring Investment Finance for Long-Term Flexibility',
        paragraphs: [
          'Tax deductibility and legal ownership structures should always be confirmed with your licensed accountant or solicitor. Our role as your finance broker is to structure lending facilities cleanly—keeping owner-occupied and investment borrowings distinct and transparent.',
          'Clients such as Mageshwaran Irulappan have relied on Jay Arumugam to cut through the confusion of investment finance and move smoothly from options comparison to approval.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I use equity in my current home as a deposit for an investment property?',
        answer:
          'In many cases, usable equity above a lender’s LVR threshold can be accessed via a separate equity split, subject to property valuation and borrowing capacity assessment.',
      },
      {
        question: 'How do lenders assess rental income from the investment property?',
        answer:
          'Lenders typically include a percentage (commonly around 75% to 80%, varying by lender) of verified or estimated rental income when calculating your serviceability.',
      },
      {
        question: 'Should I choose interest-only or principal and interest?',
        answer:
          'Interest-only repayments lower initial monthly cash outlay while principal-and-interest reduces the loan balance from day one and often carries lower interest rates. Your accountant and broker can help evaluate what fits your goals.',
      },
    ],
    relatedPaths: ['/home-loan-refinancing/', '/commercial-loans/', '/resources/investment-finance-guides/', '/contact-us/'],
    ctaLabel: 'Discuss Investment Finance',
  },

  'commercial-loans': {
    slug: 'commercial-loans',
    path: '/commercial-loans/',
    category: 'Business & Asset Finance',
    title: 'Commercial Loans',
    shortTitle: 'Commercial Loan',
    seoTitle: 'Commercial Finance Broker Sydney | Hardee Mortgage Solutions',
    metaDescription:
      'Commercial finance broker in Sydney assisting with commercial property loans for office, industrial and retail space, equipment and business expansion.',
    primaryKeyword: 'Commercial finance broker Sydney',
    supportingKeywords: [
      'commercial property finance Australia',
      'commercial mortgage broker',
      'commercial property loans NSW',
      'commercial investment finance',
    ],
    eyebrow: 'COMMERCIAL FINANCE · PROPERTY & PREMISES',
    h1: 'Commercial Finance Broker Sydney',
    cardSummary: 'How do I get a commercial loan & Reason for getting a commercial loan',
    isCardSummaryVerbatim: true,
    introCopy: [
      'Commercial loan often referred to as business loans, can be used for funding a commercial property, buying new equipment, increasing your working capital or funding other business activities.',
    ],
    isIntroVerbatim: true,
    subOptions: [
      {
        title: 'How do I get a commercial loan',
        description:
          'To get commercial loan you will need to have a good reason and financial to back it, it can include buying commercial property or purchasing a business.',
        isVerbatim: true,
      },
      {
        title: 'Reason for getting a commercial loan',
        description:
          'These business loans are often used for buying commercial property such as office, industrial or retail space. The commercial properties have higher vacancy periods than residential properties.',
        isVerbatim: true,
      },
    ],
    sections: [
      {
        heading: 'Commercial Property & Business Premises Lending',
        paragraphs: [
          'Commercial lending assessments differ significantly from standard residential mortgages. Lenders closely examine lease covenants, tenant strength, property zoning, LVR limits, business financials and industry risk.',
          'Whether you are an owner-occupier acquiring a warehouse, office suite or retail shopfront in South-West Sydney, or a commercial investor expanding your holdings, we help package your financials clearly for commercial credit teams.',
        ],
        bullets: [
          'Owner-occupied and investment commercial property acquisitions (office, industrial, retail)',
          'Preparation of business financial statements, BAS, lease schedules and cash-flow projections',
          'Comparison of loan terms, amortisation profiles and security requirements across specialist lenders',
        ],
      },
    ],
    faqs: [
      {
        question: 'What financial documents are typically required for a commercial loan?',
        answer:
          'Lenders generally review 2 years of business financial statements and tax returns, current BAS statements, a statement of assets and liabilities, lease agreements (if tenanted), and a clear outline of the commercial purpose.',
      },
      {
        question: 'How do commercial loans differ from residential home loans?',
        answer:
          'Commercial properties often have higher vacancy periods than residential properties, so lenders typically apply more conservative LVR thresholds, shorter loan terms and tailored interest-rate pricing based on risk assessment.',
      },
    ],
    relatedPaths: ['/business-loans/', '/vehicle-equipment-finance/', '/investment-property-loans/', '/contact-us/'],
    ctaLabel: 'Speak About Commercial Finance',
  },

  'business-loans': {
    slug: 'business-loans',
    path: '/business-loans/',
    category: 'Business & Asset Finance',
    title: 'Business Loans',
    shortTitle: 'Business Loan',
    seoTitle: 'Business Loan Broker NSW | Hardee Mortgage Solutions',
    metaDescription:
      'Business loan broker in NSW offering guidance on Business Term Loans, Business Line of Credit, working capital and business growth funding.',
    primaryKeyword: 'Business loan broker NSW',
    supportingKeywords: [
      'business finance broker Sydney',
      'small business finance broker',
      'business expansion loans',
      'working capital finance',
    ],
    eyebrow: 'BUSINESS FINANCE · GROWTH & WORKING CAPITAL',
    h1: 'Business Loan Broker NSW',
    cardSummary: 'Business line of credit & Business Term Loans',
    isCardSummaryVerbatim: true,
    introCopy: [
      'Access structured business funding tailored to your cash-flow cycle, expansion plans or working capital requirements with guidance from Hardee Mortgage Solutions.',
    ],
    subOptions: [
      {
        title: 'Business Term Loans',
        description:
          'A business term loan is similar to a personal loan, mortgage, or other types of loans that you are likely to be familiar with. You borrow a lump sum and repay it monthly at a fixed interest rate for a set period of time.',
        isVerbatim: true,
      },
      {
        title: 'Business line of credit',
        description:
          'A business line of credit is similar to a credit card in that funds can be drawn and repaid as needed (up to the credit limit). It means that instead of paying interest on the entire credit amount, you only pay interest on the amount you use.',
        isVerbatim: true,
      },
    ],
    sections: [
      {
        heading: 'Matching Finance Structure to Business Cash Flow',
        paragraphs: [
          'Every business faces distinct seasonal cycles, debtor terms and capital expenditure requirements. Choosing between a fixed lump-sum Business Term Loan and a revolving Business Line of Credit depends on whether you are funding a specific growth project or smoothing day-to-day working capital.',
          'We assess your business financials, ABN trading history and security preferences before presenting suitable lender options.',
        ],
        bullets: [
          'Clear comparison of secured vs unsecured business funding pathways',
          'Practical checklist of BAS, profit & loss statements and bank statements needed for assessment',
          'Coordinated support alongside vehicle, equipment or commercial property finance',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the difference between a Business Term Loan and a Business Line of Credit?',
        answer:
          'With a Business Term Loan, you borrow a lump sum and repay it on a set schedule over a fixed term. A Business Line of Credit lets you draw and repay funds as needed up to an approved limit, paying interest only on the amount you use.',
      },
      {
        question: 'What information is usually required to apply for a business loan?',
        answer:
          'Lenders commonly request ABN registration details, recent BAS statements, business bank statements, financial reports (P&L and balance sheet) and identification for business directors.',
      },
    ],
    relatedPaths: ['/commercial-loans/', '/vehicle-equipment-finance/', '/contact-us/'],
    ctaLabel: 'Discuss Business Funding',
  },

  'vehicle-equipment-finance': {
    slug: 'vehicle-equipment-finance',
    path: '/vehicle-equipment-finance/',
    category: 'Business & Asset Finance',
    title: 'Vehicle & Equipment Finance',
    shortTitle: 'Vehicle & Equipment',
    seoTitle: 'Equipment Finance Sydney | Hardee Mortgage Solutions',
    metaDescription:
      'Car loan, truck finance and business equipment finance broker in Sydney & NSW. Compare Standard Loan, Commercial Hire Purchase, Finance Lease, Novated Lease and Asset Lease.',
    primaryKeyword: 'Equipment finance broker Sydney',
    supportingKeywords: [
      'car finance broker NSW',
      'commercial vehicle finance Australia',
      'truck finance broker Sydney',
      'business equipment loans',
      'machinery finance Australia',
    ],
    eyebrow: 'VEHICLE & ASSET FINANCE · PERSONAL & COMMERCIAL',
    h1: 'Vehicle & Equipment Finance Broker Sydney',
    cardSummary:
      'Car Loans (Standard Loan, Commercial Hire Purchase, Finance Lease & Novated Lease) and Equipment Loans (Asset Lease, Commercial Chattel Mortgage, Equipment Rental & Cashflow Funding).',
    isCardSummaryVerbatim: true,
    introCopy: [
      'Whether you are purchasing a personal car, upgrading a commercial fleet or financing essential machinery for your business, Hardee Mortgage Solutions helps compare vehicle and asset finance structures across multiple lenders.',
    ],
    subOptions: [
      {
        title: 'Standard Loan (Car Finance)',
        description:
          'The financier lends the customer money to purchase a new or used car. It is the simplest of loans, but you must be financially stable and prepared to incur some additional costs. It can be either secured or unsecured (higher interest rate). Because the vehicle serves as collateral for the loan, the financier will require that it be fully insured.',
        isVerbatim: true,
      },
      {
        title: 'Asset Lease (Equipment Finance)',
        description:
          'The financier purchases the equipment with an asset lease, but your company can use it while paying the financier a monthly repayment for the duration of the lease term. When this term expires, you will have the option of paying a residual amount, which will give you total ownership of the equipment, refinancing the residual to continue the lease, or selling the equipment and starting a new lease with new equipment.',
        isVerbatim: true,
      },
      {
        title: 'Commercial Hire Purchase, Finance Lease & Novated Lease',
        description:
          'Structured car and commercial vehicle options tailored to individual salary-packaging arrangements or business balance-sheet and tax considerations (confirm tax treatment with your accountant).',
      },
      {
        title: 'Commercial Chattel Mortgage, Equipment Rental & Cashflow Funding',
        description:
          'Additional commercial asset finance pathways allowing businesses to acquire tools, trucks, earthmoving machinery or operational equipment without tying up working capital.',
      },
    ],
    sections: [
      {
        heading: 'New & Used Vehicles, Trucks and Business Machinery',
        paragraphs: [
          'Dealer finance is not your only option. Working with a finance broker lets you compare terms, balloon/residual structures, upfront fees and comprehensive insurance requirements before signing at the dealership or equipment supplier.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What happens at the end of an Asset Lease term?',
        answer:
          'When the lease term expires, you generally have the option of paying the residual amount for full ownership, refinancing the residual to continue the lease, or selling/trading the equipment to start a new lease on updated equipment.',
      },
      {
        question: 'Does a secured car loan require comprehensive insurance?',
        answer:
          'Yes. Because the vehicle serves as collateral for a secured loan, the financier will require that the vehicle be fully insured throughout the loan term.',
      },
    ],
    relatedPaths: ['/business-loans/', '/commercial-loans/', '/personal-loans/', '/contact-us/'],
    ctaLabel: 'Explore Vehicle & Equipment Finance',
  },

  'personal-loans': {
    slug: 'personal-loans',
    path: '/personal-loans/',
    category: 'Personal Finance',
    title: 'Personal Loans',
    shortTitle: 'Personal Loan',
    seoTitle: 'Personal Loan Assistance Sydney | Hardee Mortgage Solutions',
    metaDescription:
      'Compare Fixed Rate, Variable Rate and Secured Personal Loan options in Sydney and across Australia with Hardee Mortgage Solutions.',
    primaryKeyword: 'Personal loan broker Sydney',
    supportingKeywords: [
      'personal loan options NSW',
      'personal finance assistance Australia',
      'personal loan consultation',
      'personal loan broker Australia',
    ],
    eyebrow: 'PERSONAL FINANCE · FIXED, VARIABLE & SECURED',
    h1: 'Personal Loan Assistance Sydney',
    cardSummary: 'Fixed Rate Personal Loan, Variable Rate Personal Loan & Secured Personal Loan.',
    isCardSummaryVerbatim: true,
    introCopy: [
      'Explore structured personal lending options for home improvements, major life expenses, vehicle purchases or consolidating existing commitments.',
    ],
    subOptions: [
      {
        title: 'Fixed Rate Personal Loan',
        description:
          'A fixed-rate personal loan ensures financial security in the future. The loan terms are fixed, so you can plan for the future knowing that your interest rate and minimum repayment amounts will not change.',
        isVerbatim: true,
      },
      {
        title: 'Variable Rate Personal Loan',
        description:
          'Offers repayment flexibility—often allowing additional repayments without fixed-rate break fees, while rates may move with lender pricing changes.',
      },
      {
        title: 'Secured Personal Loan',
        description:
          'Backed by an acceptable asset as security (such as a vehicle), which may allow lower rates or higher borrowing limits compared to unsecured lending, subject to asset and credit criteria.',
      },
    ],
    sections: [
      {
        heading: 'Responsible Assessment & Clear Repayment Terms',
        paragraphs: [
          'Every personal loan application is assessed against income stability, existing commitments and credit history. We help you understand total repayment cost, comparison rates and early payout rules before applying so you avoid unnecessary credit enquiries.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why choose a fixed-rate personal loan?',
        answer:
          'A fixed-rate personal loan provides certainty over your loan term, meaning your interest rate and minimum scheduled repayments remain unchanged so you can budget confidently.',
      },
      {
        question: 'Does applying for multiple loans affect my credit score?',
        answer:
          'Yes—submitting multiple direct applications can leave multiple credit enquiries on your file. Discussing options with a broker first helps identify suitable criteria before submitting a formal application.',
      },
    ],
    relatedPaths: ['/vehicle-equipment-finance/', '/home-loan-refinancing/', '/contact-us/'],
    ctaLabel: 'Request Personal Loan Assistance',
  },

  'ndis-finance': {
    slug: 'ndis-finance',
    path: '/ndis-finance/',
    category: 'Specialist Finance',
    title: 'NDIS Finance',
    shortTitle: 'NDIS Finance',
    seoTitle: 'NDIS Finance Enquiry & Verification | Hardee Mortgage Solutions',
    metaDescription:
      'Enquire with Hardee Mortgage Solutions regarding NDIS-related property or business finance options in Australia. Subject to lender verification and eligibility.',
    primaryKeyword: 'NDIS finance Australia',
    supportingKeywords: ['NDIS property finance', 'NDIS-related finance options'],
    eyebrow: 'SPECIALIST FINANCE · VERIFICATION REQUIRED',
    h1: 'NDIS Finance — Enquiry & Eligibility Check',
    cardSummary:
      'Specialist NDIS-related property or provider finance enquiries. Availability, product structure and lender eligibility must be confirmed directly.',
    verificationNotice:
      'Service Verification Notice: Per Hardee Mortgage Solutions publishing guidelines, exact NDIS-related lending products, eligible applicant types and lender arrangements must be confirmed directly with Jay Arumugam before applying. An NDIS plan or participant funding does not guarantee loan approval and is not collateral.',
    introCopy: [
      'Specialised property or registered-provider finance involving Specialist Disability Accommodation (SDA) or NDIS service operations involves strict lender policy rules, valuation methods and compliance checks.',
      'Please contact Hardee Mortgage Solutions directly to verify current lender panel support and product scope for your circumstances.',
    ],
    subOptions: [
      {
        title: 'Direct Eligibility & Product Confirmation',
        description:
          'Speak with Jay Arumugam to confirm whether current lending partners support your specific residential, SDA or provider-business proposal.',
      },
    ],
    sections: [
      {
        heading: 'Important Lending Clarifications',
        paragraphs: [
          'Lenders assess any property or commercial loan on verifiable borrower income, serviceability, property valuation and security suitability under standard credit criteria. An NDIS plan itself is never treated as security or a guarantee of finance approval.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Hardee Mortgage Solutions offer NDIS finance?',
        answer:
          'Specialist NDIS-related lending options are subject to direct product and lender panel verification. Contact +61 402 034 287 or jay@hardee.com.au to confirm whether a suitable lender pathway exists for your situation.',
      },
    ],
    relatedPaths: ['/commercial-loans/', '/investment-property-loans/', '/contact-us/'],
    ctaLabel: 'Confirm NDIS Eligibility',
  },

  'smsf-property-loans': {
    slug: 'smsf-property-loans',
    path: '/smsf-property-loans/',
    category: 'Specialist Finance',
    title: 'SMSF Property Loans',
    shortTitle: 'SMSF Property Loans',
    seoTitle: 'SMSF Property Loans Enquiry | Hardee Mortgage Solutions',
    metaDescription:
      'Enquire about SMSF property lending requirements in Australia with Hardee Mortgage Solutions. Subject to service verification and independent financial/legal advice.',
    primaryKeyword: 'SMSF property loans Australia',
    supportingKeywords: [
      'SMSF mortgage broker Sydney',
      'self-managed super fund lending',
      'SMSF property finance',
      'SMSF loan requirements',
    ],
    eyebrow: 'SPECIALIST FINANCE · VERIFICATION & ADVICE REQUIRED',
    h1: 'SMSF Property Loans — Requirements & Verification',
    cardSummary:
      'Self-Managed Super Fund limited recourse borrowing enquiries. Subject to product verification and independent licensed financial, tax and legal advice.',
    verificationNotice:
      'Compliance & Verification Notice: SMSF property borrowing involves strict superannuation law (LRBA) rules, higher deposit requirements and specialist lender criteria. Nothing on this page constitutes personal financial, tax or legal advice. Confirm product availability with Hardee Mortgage Solutions and obtain independent licensed advice before establishing an SMSF or bare trust.',
    introCopy: [
      'Borrowing inside a Self-Managed Super Fund (SMSF) to acquire residential or commercial property requires a Limited Recourse Borrowing Arrangement (LRBA), compliant trust deeds and specialist lender assessment.',
      'Contact Jay Arumugam to confirm current SMSF lender availability and documentation expectations alongside your SMSF accountant and solicitor.',
    ],
    subOptions: [
      {
        title: 'Confirming Lender Criteria & LVR Limits',
        description:
          'SMSF lenders generally require lower loan-to-value ratios, liquidity buffers inside the fund and compliant bare trust documentation.',
      },
    ],
    sections: [
      {
        heading: 'Independent Advice & Product Confirmation',
        paragraphs: [
          'Before pursuing an SMSF property purchase, confirm with your licensed financial adviser, SMSF accountant and legal practitioner that property acquisition aligns with your fund’s investment strategy and trust deed.',
          'Once your advisers confirm suitability, Hardee Mortgage Solutions can discuss whether specialist SMSF lending options are available for your fund’s profile.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this website provide SMSF financial or tax advice?',
        answer:
          'No. All information on this website is for illustrative and discussion purposes only. Always consult a licensed financial adviser, accountant and solicitor regarding SMSF compliance.',
      },
    ],
    relatedPaths: ['/investment-property-loans/', '/commercial-loans/', '/contact-us/'],
    ctaLabel: 'Verify SMSF Lending Options',
  },

  'australian-home-loans-for-expats': {
    slug: 'australian-home-loans-for-expats',
    path: '/australian-home-loans-for-expats/',
    category: 'Specialist Finance',
    title: 'Australian Home Loans for Expats & Non-Residents',
    shortTitle: 'Expat & Overseas Loans',
    seoTitle: 'Australian Home Loans for Expats | Hardee Mortgage Solutions',
    metaDescription:
      'Enquire about Australian home loans for expats, returning Australians, temporary residents and foreign income earners—subject to lender and residency verification.',
    primaryKeyword: 'Australian mortgage broker for expats',
    supportingKeywords: [
      'Australian home loans for overseas residents',
      'Australian property loans for non-residents',
      'home loans for returning Australians',
      'foreign income home loans Australia',
    ],
    eyebrow: 'OVERSEAS & RETURNING BORROWERS · VERIFICATION REQUIRED',
    h1: 'Australian Home Loans for Expats & Overseas Residents',
    cardSummary:
      'Enquiries for Australian citizens living overseas, returning Australians and eligible visa holders—subject to lender currency, visa and FIRB checks.',
    verificationNotice:
      'Eligibility Verification Notice: Lender acceptance of overseas residents, non-residents, temporary visa holders and foreign-currency income varies substantially across lenders and jurisdictions. Confirm accepted visas, currencies, deposit thresholds and FIRB requirements directly with Jay Arumugam.',
    introCopy: [
      'Australian citizens working abroad, returning expats and eligible resident visa holders frequently face stricter income shading, currency conversion discounts and deposit rules when applying for Australian property finance.',
      'Reach out to Hardee Mortgage Solutions to check which lending institutions currently assess your residency status and income currency.',
    ],
    subOptions: [
      {
        title: 'Residency, Visa & Foreign Income Assessment',
        description:
          'Confirm directly how Australian lenders treat your citizenship/visa category, acceptable employment currencies and required deposit ratios.',
      },
    ],
    sections: [
      {
        heading: 'What Must Be Confirmed Before Applying',
        paragraphs: [
          'Before lodging any application involving overseas income or non-resident status, we verify accepted visa categories, supported countries and currencies, deposit requirements and whether Foreign Investment Review Board (FIRB) approval is required.',
          'No loan approval or eligibility is guaranteed; all applications remain subject to normal lending criteria.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can foreign income be used for an Australian home loan?',
        answer:
          'Some Australian lenders consider selected foreign currencies with currency-shading applied, depending on applicant residency status and lender policy. Contact us directly to check current eligibility.',
      },
    ],
    relatedPaths: ['/home-loans/', '/investment-property-loans/', '/contact-us/'],
    ctaLabel: 'Check Expat Eligibility',
  },
};

export const CORE_HOMEPAGE_SERVICES = [
  {
    key: 'home-loans',
    title: 'Home Loan',
    summary: 'Bridging Loan, Construction Loan, Fixed vs Variable Home Loan, Interest Only Home Loan...',
    to: '/home-loans/',
    tag: 'Residential',
  },
  {
    key: 'first-home-buyer-loans',
    title: 'First Home Buyer',
    summary: 'Deposit guidance, borrowing capacity assessment and pre-approval support across 30+ lenders.',
    to: '/first-home-buyer-loans/',
    tag: 'First Home',
  },
  {
    key: 'home-loan-refinancing',
    title: 'Refinancing',
    summary: 'Compare current mortgage rates, unlock home equity and consolidate eligible commitments.',
    to: '/home-loan-refinancing/',
    tag: 'Refinance',
  },
  {
    key: 'investment-property-loans',
    title: 'Investment Loans',
    summary: 'Structured residential investment finance aligned to your immediate and future portfolio goals.',
    to: '/investment-property-loans/',
    tag: 'Investment',
  },
  {
    key: 'business-loans',
    title: 'Business Loan',
    summary: 'Business line of credit & Business Term Loans',
    to: '/business-loans/',
    tag: 'Business',
  },
  {
    key: 'commercial-loans',
    title: 'Commercial Loan',
    summary: 'How do I get a commercial loan & Reason for getting a commercial loan',
    to: '/commercial-loans/',
    tag: 'Commercial',
  },
  {
    key: 'vehicle-equipment-finance',
    title: 'Car & Equipment Finance',
    summary: 'Standard Loan, Commercial Hire Purchase, Finance Lease, Novated Lease & Asset Lease.',
    to: '/vehicle-equipment-finance/',
    tag: 'Asset Finance',
  },
  {
    key: 'personal-loans',
    title: 'Personal Loan',
    summary: 'Fixed Rate Personal Loan, Variable Rate Personal Loan & Secured Personal Loan.',
    to: '/personal-loans/',
    tag: 'Personal',
  },
];

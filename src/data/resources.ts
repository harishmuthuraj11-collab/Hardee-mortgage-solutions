export interface ResourceArticle {
  slug: string;
  categorySlug: 'home-loan-guides' | 'first-home-buyer-guides' | 'refinancing-guides' | 'investment-finance-guides' | 'business-commercial-guides';
  categoryLabel: string;
  title: string;
  summary: string;
  readTime: string;
  relatedServicePath: string;
  relatedServiceLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface FaqItem {
  category: 'General & Working With Hardee' | 'Home Loans & First Home Buyers' | 'Refinancing & Investment' | 'Business, Commercial & Asset Finance';
  question: string;
  answer: string;
}

export const RESOURCE_CATEGORIES = [
  {
    slug: 'home-loan-guides',
    path: '/resources/home-loan-guides/',
    title: 'Home Loan Guides',
    description: 'Essential guides on choosing a broker, preparing documents, pre-approval and comparing fixed vs variable home loans.',
  },
  {
    slug: 'first-home-buyer-guides',
    path: '/resources/first-home-buyer-guides/',
    title: 'First Home Buyer Guides',
    description: 'Understand deposit thresholds, genuine savings, pre-approval timing and first-time purchase checklists.',
  },
  {
    slug: 'refinancing-guides',
    path: '/resources/refinancing-guides/',
    title: 'Refinancing Guides',
    description: 'Learn when to review your mortgage rate, how equity works and what switching costs to consider.',
  },
  {
    slug: 'investment-finance-guides',
    path: '/resources/investment-finance-guides/',
    title: 'Investment Finance Guides',
    description: 'Insights on investment property loans, commercial lending distinctions and equipment or business funding preparation.',
  },
];

/**
 * Educational guides aligned with Section 7 of the MD Blueprint (general illustrative information only).
 */
export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'how-to-choose-a-mortgage-broker-in-sydney',
    categorySlug: 'home-loan-guides',
    categoryLabel: 'Home Loans',
    title: 'How to Choose a Mortgage Broker in Sydney',
    summary: 'Key questions to ask about lender panels, communication style, transparency and long-term support before choosing a broker.',
    readTime: '4 min read',
    relatedServicePath: '/home-loans/',
    relatedServiceLabel: 'Explore Home Loans',
    sections: [
      {
        heading: 'Look Beyond Rates to Policy Fit and Communication',
        paragraphs: [
          'A mortgage is often one of your largest financial commitments, so choosing a broker involves more than checking a single advertised rate. Look for a broker who takes time to understand your income structure, household goals and future plans.',
          'Ask how many lending institutions they compare, how updates are communicated during credit assessment, and whether they continue reviewing your loan after settlement.',
        ],
        bullets: [
          'Confirm lender panel breadth—for example, Hardee Mortgage Solutions compares options across 30+ lending institutions',
          'Check responsiveness and clarity when explaining loan features, fees and conditions',
          'Ensure there are no hidden lock-in obligations for an initial consultation',
        ],
      },
    ],
  },
  {
    slug: 'what-documents-are-required-for-a-home-loan-in-australia',
    categorySlug: 'home-loan-guides',
    categoryLabel: 'Home Loans',
    title: 'What Documents Are Required for a Home Loan in Australia?',
    summary: 'A practical checklist of identification, income, savings and liability records lenders typically review during assessment.',
    readTime: '5 min read',
    relatedServicePath: '/home-loans/',
    relatedServiceLabel: 'Home Loan Assistance',
    sections: [
      {
        heading: 'Standard Documentation Categories',
        paragraphs: [
          'Having organised paperwork upfront helps reduce back-and-forth with credit assessors and supports faster turnaround times.',
        ],
        bullets: [
          'Identity: Australian driver’s licence, passport or Medicare card (100-point ID check)',
          'PAYG Income: Most recent 2–3 payslips and latest ATO Income Statement or tax return',
          'Self-Employed Income: Last 2 years of personal and business tax returns, ATO Notices of Assessment and financial statements',
          'Savings & Bank Statements: 3 to 6 months of transaction and savings account statements',
          'Existing Commitments: Statements for current mortgages, credit cards, personal loans, car finance or HECS/HELP balances',
        ],
      },
    ],
  },
  {
    slug: 'how-does-home-loan-pre-approval-work',
    categorySlug: 'home-loan-guides',
    categoryLabel: 'Home Loans',
    title: 'How Does Home Loan Pre-Approval Work?',
    summary: 'What conditional pre-approval covers, how long it typically lasts and why final approval still depends on the property valuation.',
    readTime: '4 min read',
    relatedServicePath: '/first-home-buyer-loans/',
    relatedServiceLabel: 'First Home Buyer Loans',
    sections: [
      {
        heading: 'Establishing a Realistic Purchasing Budget',
        paragraphs: [
          'Home loan pre-approval (also called conditional approval) is an indication from a lender of how much you may be able to borrow based on verified financial information, subject to final conditions.',
          'Most pre-approvals remain valid for around 90 days. Formal unconditional approval still depends on a satisfactory property valuation, contract review and no material change to your income or debts.',
        ],
      },
    ],
  },
  {
    slug: 'how-do-mortgage-brokers-compare-different-lenders',
    categorySlug: 'home-loan-guides',
    categoryLabel: 'Home Loans',
    title: 'How Do Mortgage Brokers Compare Different Lenders?',
    summary: 'Why two borrowers with identical incomes can receive different outcomes across different Australian lenders.',
    readTime: '4 min read',
    relatedServicePath: '/home-loans/',
    relatedServiceLabel: 'Compare Loan Options',
    sections: [
      {
        heading: 'Rates, Fees and Credit Policy Nuances',
        paragraphs: [
          'Lenders differ widely on how they assess overtime, casual hours, bonus income, rental income shading, self-employed add-backs and living expenses.',
          'When comparing across 30+ lending institutions, a broker weighs interest rates and comparison rates alongside offset functionality, redraw flexibility, ongoing annual fees and credit policy suitability.',
        ],
      },
    ],
  },
  {
    slug: 'fixed-vs-variable-home-loans-what-should-you-know',
    categorySlug: 'home-loan-guides',
    categoryLabel: 'Home Loans',
    title: 'Fixed vs Variable Home Loans: What Should You Know?',
    summary: 'Comparing repayment predictability against offset access, extra repayment flexibility and split-loan structures.',
    readTime: '5 min read',
    relatedServicePath: '/home-loans/',
    relatedServiceLabel: 'Explore Home Loans',
    sections: [
      {
        heading: 'Balancing Certainty and Flexibility',
        paragraphs: [
          'A fixed-rate home loan locks your interest rate and scheduled repayments for an agreed period (commonly 1 to 5 years), helping protect household cash flow against rate rises. However, fixed loans often cap extra repayments and may incur break costs if refinanced early.',
          'A variable-rate loan moves with lender rate adjustments, typically provides unlimited extra repayments, redraw access and full offset account capability. Many borrowers choose a split loan to combine features of both.',
        ],
      },
    ],
  },
  {
    slug: 'how-much-deposit-do-you-need-to-buy-your-first-home',
    categorySlug: 'first-home-buyer-guides',
    categoryLabel: 'First Home Buyers',
    title: 'How Much Deposit Do You Need to Buy Your First Home?',
    summary: 'Exploring 20% deposits, Lenders Mortgage Insurance (LMI), genuine savings rules and upfront purchase costs in NSW.',
    readTime: '5 min read',
    relatedServicePath: '/first-home-buyer-loans/',
    relatedServiceLabel: 'First Home Buyer Support',
    sections: [
      {
        heading: 'Understanding Deposit Thresholds and Upfront Costs',
        paragraphs: [
          'Saving a 20% deposit generally avoids Lenders Mortgage Insurance (LMI), though many lenders assess eligible borrowers with smaller deposits (such as 5% to 15%) where LMI or an eligible government guarantee applies.',
          'Remember to budget separately for stamp duty (subject to any applicable NSW first home buyer concessions), legal conveyancing fees, building/pest inspections and settlement adjustments.',
        ],
      },
    ],
  },
  {
    slug: 'when-should-you-refinance-your-home-loan',
    categorySlug: 'refinancing-guides',
    categoryLabel: 'Refinancing',
    title: 'When Should You Refinance Your Home Loan?',
    summary: 'Common triggers for reviewing your mortgage, from expiring fixed terms to improved equity positions and rate gaps.',
    readTime: '4 min read',
    relatedServicePath: '/home-loan-refinancing/',
    relatedServiceLabel: 'Home Loan Refinancing',
    sections: [
      {
        heading: 'Signs It May Be Time for a Loan Health Check',
        paragraphs: [
          'Common moments to review your mortgage include when a fixed-rate period is about to end, when your property value has risen enough to lower your LVR below 80%, or when your current rate sits noticeably above offers available to new borrowers.',
          'Always weigh potential interest savings against discharge fees, government registration costs and any new lender fees.',
        ],
      },
    ],
  },
  {
    slug: 'how-can-home-equity-be-used',
    categorySlug: 'refinancing-guides',
    categoryLabel: 'Refinancing',
    title: 'How Can Home Equity Be Used?',
    summary: 'How usable equity is calculated and how homeowners use equity for renovations or investment deposits.',
    readTime: '4 min read',
    relatedServicePath: '/home-loan-refinancing/',
    relatedServiceLabel: 'Explore Refinancing',
    sections: [
      {
        heading: 'Total Equity vs Usable Equity',
        paragraphs: [
          'Total equity is the difference between your property’s current market value and your remaining mortgage balance. Usable equity is typically calculated at up to 80% of the property’s valuation minus your existing debt—subject to borrowing capacity.',
          'Homeowners commonly consider accessing usable equity to fund renovations or contribute toward an investment property deposit via a separate loan split.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-an-investment-property-loan',
    categorySlug: 'investment-finance-guides',
    categoryLabel: 'Investment Finance',
    title: 'What Is an Investment Property Loan?',
    summary: 'How residential investment lending differs from owner-occupied mortgages in rates, assessment and repayment options.',
    readTime: '4 min read',
    relatedServicePath: '/investment-property-loans/',
    relatedServiceLabel: 'Investment Property Loans',
    sections: [
      {
        heading: 'Key Features of Investment Lending',
        paragraphs: [
          'Investment property loans are designed for purchasing or refinancing a property intended to generate rental income rather than serve as your primary residence.',
          'Lenders consider expected rental income (typically shaded), existing living costs and total portfolio exposure, and offer principal-and-interest or interest-only repayment options subject to credit policy.',
        ],
      },
    ],
  },
  {
    slug: 'difference-between-home-loan-and-commercial-loan',
    categorySlug: 'investment-finance-guides',
    categoryLabel: 'Business & Commercial Finance',
    title: 'What Is the Difference Between a Home Loan and a Commercial Loan?',
    summary: 'Comparing security types, vacancy considerations, loan terms and financial documentation requirements.',
    readTime: '5 min read',
    relatedServicePath: '/commercial-loans/',
    relatedServiceLabel: 'Commercial Loans',
    sections: [
      {
        heading: 'Residential vs Commercial Risk Assessment',
        paragraphs: [
          'Commercial loans are commonly used for buying commercial property such as office, industrial or retail space, or funding business acquisitions and working capital.',
          'Because commercial properties can experience longer vacancy periods than residential homes, lenders review business financials, lease terms and lower LVR thresholds carefully.',
        ],
      },
    ],
  },
  {
    slug: 'what-to-consider-before-applying-for-equipment-finance',
    categorySlug: 'investment-finance-guides',
    categoryLabel: 'Vehicle & Equipment Finance',
    title: 'What Should You Consider Before Applying for Equipment Finance?',
    summary: 'Comparing Asset Lease, Chattel Mortgage and residual/balloon options before acquiring business machinery or vehicles.',
    readTime: '4 min read',
    relatedServicePath: '/vehicle-equipment-finance/',
    relatedServiceLabel: 'Vehicle & Equipment Finance',
    sections: [
      {
        heading: 'Matching Asset Life to Finance Structure',
        paragraphs: [
          'With structures such as an Asset Lease, the financier purchases the equipment while your business uses it for a monthly repayment over the lease term—with options at expiry to pay a residual for ownership, refinance the residual, or upgrade.',
          'Always review total repayments, residual commitments, GST/tax implications (with your accountant) and insurance requirements before signing supplier contracts.',
        ],
      },
    ],
  },
  {
    slug: 'what-information-may-be-required-for-a-business-loan-application',
    categorySlug: 'investment-finance-guides',
    categoryLabel: 'Business Finance',
    title: 'What Information May Be Required for a Business Loan Application?',
    summary: 'Preparing ABN history, BAS statements, financial accounts and funding purpose before applying for business credit.',
    readTime: '4 min read',
    relatedServicePath: '/business-loans/',
    relatedServiceLabel: 'Business Loans',
    sections: [
      {
        heading: 'Preparing a Clear Business Credit Summary',
        paragraphs: [
          'Whether applying for a fixed Business Term Loan or a flexible Business Line of Credit, lenders typically ask for ABN registration details, recent BAS statements, business bank statements, financial statements (Profit & Loss and Balance Sheet) and a clear explanation of how the funds will support business operations or expansion.',
        ],
      },
    ],
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    category: 'General & Working With Hardee',
    question: 'Who is Hardee Mortgage Solutions and where are you based?',
    answer:
      'Hardee Mortgage Solutions is a Sydney-based finance company founded by Jay Arumugam (Jayaprakash Arumugam), headquartered in Denham Court, NSW 2565. We assist clients locally across South-West Sydney as well as across Greater Sydney and Australia.',
  },
  {
    category: 'General & Working With Hardee',
    question: 'How many lending institutions can Hardee Mortgage Solutions compare?',
    answer:
      'We specialise in finding financing options from a network of 30+ trustworthy lending institutions, allowing us to search for loan offers tailored to your needs and financial situation.',
  },
  {
    category: 'General & Working With Hardee',
    question: 'Am I locked into a contract when I enquire with Hardee?',
    answer:
      'No. We do not believe in contracts therefore we do not have one. You are under no obligation to continue with the services provided, and our focus is on transparent, ethical guidance.',
  },
  {
    category: 'General & Working With Hardee',
    question: 'What are your operating hours and how can I contact Jay Arumugam?',
    answer:
      'Our open hours are Monday to Saturday, 8 am to 5 pm (Sunday closed). You can call +61 402 034 287, email jay@hardee.com.au, or submit an enquiry through our Contact page.',
  },
  {
    category: 'Home Loans & First Home Buyers',
    question: 'What types of home loans can you assist with?',
    answer:
      'We assist with owner-occupied home loans, first home buyer loans, construction loans (with staged drawdowns during building), bridging loans (up to 6 months while selling an existing property), fixed vs variable home loans, interest-only loans and investment property loans.',
  },
  {
    category: 'Home Loans & First Home Buyers',
    question: 'Can you help first home buyers understand how much they can borrow?',
    answer:
      'Yes. We review your income, deposit savings, existing commitments and lender policies to provide an indicative borrowing assessment and help prepare conditional pre-approval before you make an offer.',
  },
  {
    category: 'Refinancing & Investment',
    question: 'Can Hardee help me refinance or negotiate a better rate on my existing home loan?',
    answer:
      'Yes. We review your current interest rate, fees and loan structure against options across our lender network—helping you evaluate whether repricing with your current bank or refinancing to another lender better serves your objectives.',
  },
  {
    category: 'Refinancing & Investment',
    question: 'Do you assist with investment property loans?',
    answer:
      'Yes. We guide both first-time investors and experienced property owners through residential investment loan structures, rental income assessment and equity considerations.',
  },
  {
    category: 'Business, Commercial & Asset Finance',
    question: 'What business, commercial, vehicle and equipment loans do you offer?',
    answer:
      'We assist with Business Term Loans, Business Lines of Credit, Commercial Loans (including commercial property such as office, industrial or retail space), Car Loans (Standard Loan, Commercial Hire Purchase, Finance Lease and Novated Lease), Equipment Loans (Asset Lease, Commercial Chattel Mortgage, Equipment Rental and Cashflow Funding) and Personal Loans.',
  },
  {
    category: 'Business, Commercial & Asset Finance',
    question: 'How do I check eligibility for NDIS finance, SMSF loans or expat home loans?',
    answer:
      'Because specialist lending depends on current lender panel rules, residency/visa categories and independent tax/legal compliance, please contact Jay Arumugam directly on +61 402 034 287 to verify current eligibility and lender availability.',
  },
];

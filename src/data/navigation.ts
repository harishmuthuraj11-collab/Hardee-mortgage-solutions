export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
  badge?: string;
}

export interface NavGroup {
  label: string;
  to?: string;
  items?: NavLinkItem[];
}

export const MAIN_NAV: NavGroup[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us/' },
  {
    label: 'Home Loans',
    to: '/home-loans/',
    items: [
      {
        label: 'Home Loans',
        to: '/home-loans/',
        description: 'Owner-occupied, construction, bridging, fixed & variable options',
      },
      {
        label: 'First Home Buyer Loans',
        to: '/first-home-buyer-loans/',
        description: 'Guidance from borrowing capacity & deposit planning to settlement',
      },
      {
        label: 'Home Loan Refinancing',
        to: '/home-loan-refinancing/',
        description: 'Reviewing rates, features, home equity and loan structure',
      },
      {
        label: 'Investment Property Loans',
        to: '/investment-property-loans/',
        description: 'Tailored residential investment lending structures across 30+ lenders',
      },
      {
        label: 'Loan Calculators',
        to: '/calculators/',
        description: 'Illustrative borrowing capacity, repayment & extra repayment tools',
      },
    ],
  },
  {
    label: 'Business & Commercial',
    to: '/business-loans/',
    items: [
      {
        label: 'Business Loans',
        to: '/business-loans/',
        description: 'Business Term Loans and Business Line of Credit solutions',
      },
      {
        label: 'Commercial Loans',
        to: '/commercial-loans/',
        description: 'Commercial property, equipment and business funding options',
      },
      {
        label: 'Vehicle & Equipment Finance',
        to: '/vehicle-equipment-finance/',
        description: 'Car loans, Asset Lease, Chattel Mortgage & equipment funding',
      },
      {
        label: 'Personal Loans',
        to: '/personal-loans/',
        description: 'Fixed Rate, Variable Rate & Secured Personal Loan options',
      },
      {
        label: 'NDIS Finance',
        to: '/ndis-finance/',
        description: 'Enquire to confirm lender eligibility & product scope',
        badge: 'Verify',
      },
      {
        label: 'SMSF Property Loans',
        to: '/smsf-property-loans/',
        description: 'Self-managed super fund lending subject to verification',
        badge: 'Verify',
      },
      {
        label: 'Expat & Non-Resident Loans',
        to: '/australian-home-loans-for-expats/',
        description: 'Overseas & returning Australian borrower enquiries',
        badge: 'Verify',
      },
    ],
  },
  {
    label: 'Locations',
    to: '/locations/',
    items: [
      { label: 'Denham Court (Head Office)', to: '/locations/mortgage-broker-denham-court/' },
      { label: 'Liverpool NSW', to: '/locations/mortgage-broker-liverpool/' },
      { label: 'Campbelltown', to: '/locations/mortgage-broker-campbelltown/' },
      { label: 'Leppington', to: '/locations/mortgage-broker-leppington/' },
      { label: 'Ingleburn', to: '/locations/mortgage-broker-ingleburn/' },
      { label: 'Edmondson Park', to: '/locations/mortgage-broker-edmondson-park/' },
      { label: 'Camden', to: '/locations/mortgage-broker-camden/' },
      { label: 'Sydney & Australia-Wide', to: '/locations/mortgage-broker-sydney/' },
    ],
  },
  {
    label: 'Resources',
    to: '/resources/',
    items: [
      { label: 'Resource Library & Blog', to: '/resources/' },
      { label: 'Home Loan Guides', to: '/resources/home-loan-guides/' },
      { label: 'First Home Buyer Guides', to: '/resources/first-home-buyer-guides/' },
      { label: 'Refinancing Guides', to: '/resources/refinancing-guides/' },
      { label: 'Investment Finance Guides', to: '/resources/investment-finance-guides/' },
      { label: 'Frequently Asked Questions', to: '/resources/faqs/' },
    ],
  },
  { label: 'Contact Us', to: '/contact-us/' },
];

export const FOOTER_COLUMNS = {
  mortgageServices: [
    { label: 'Home Loans', to: '/home-loans/' },
    { label: 'First Home Buyer Loans', to: '/first-home-buyer-loans/' },
    { label: 'Home Loan Refinancing', to: '/home-loan-refinancing/' },
    { label: 'Investment Property Loans', to: '/investment-property-loans/' },
    { label: 'Loan Calculators', to: '/calculators/' },
  ],
  businessAndOther: [
    { label: 'Business Loans', to: '/business-loans/' },
    { label: 'Commercial Loans', to: '/commercial-loans/' },
    { label: 'Vehicle & Equipment Finance', to: '/vehicle-equipment-finance/' },
    { label: 'Personal Loans', to: '/personal-loans/' },
    { label: 'NDIS Finance (Verify)', to: '/ndis-finance/' },
    { label: 'SMSF Property Loans (Verify)', to: '/smsf-property-loans/' },
    { label: 'Australian Loans for Expats (Verify)', to: '/australian-home-loans-for-expats/' },
  ],
  locations: [
    { label: 'Denham Court', to: '/locations/mortgage-broker-denham-court/' },
    { label: 'Liverpool', to: '/locations/mortgage-broker-liverpool/' },
    { label: 'Campbelltown', to: '/locations/mortgage-broker-campbelltown/' },
    { label: 'Leppington', to: '/locations/mortgage-broker-leppington/' },
    { label: 'Ingleburn', to: '/locations/mortgage-broker-ingleburn/' },
    { label: 'Edmondson Park', to: '/locations/mortgage-broker-edmondson-park/' },
    { label: 'Camden', to: '/locations/mortgage-broker-camden/' },
    { label: 'Sydney NSW', to: '/locations/mortgage-broker-sydney/' },
  ],
  companyAndResources: [
    { label: 'About Hardee', to: '/about-us/' },
    { label: 'Resources & Guides', to: '/resources/' },
    { label: 'FAQs', to: '/resources/faqs/' },
    { label: 'Contact Us', to: '/contact-us/' },
    { label: 'Disclaimer', to: '/disclaimer/' },
    { label: 'Privacy Policy', to: '/privacy-policy/' },
  ],
};

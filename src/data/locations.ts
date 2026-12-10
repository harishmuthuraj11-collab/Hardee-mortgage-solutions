export interface LocationPageData {
  slug: string;
  path: string;
  suburb: string;
  region: string;
  postcode?: string;
  isHeadOffice?: boolean;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  h1: string;
  eyebrow: string;
  intro: string;
  localContextHeading: string;
  localContextParagraphs: string[];
  propertyProfilePoints: string[];
  howWeWorkHeading: string;
  howWeWorkCopy: string;
  nearbySuburbs: string[];
  faqs: { question: string; answer: string }[];
}

export const LOCATION_PAGES: Record<string, LocationPageData> = {
  'mortgage-broker-denham-court': {
    slug: 'mortgage-broker-denham-court',
    path: '/locations/mortgage-broker-denham-court/',
    suburb: 'Denham Court',
    region: 'South-West Sydney, NSW',
    postcode: '2565',
    isHeadOffice: true,
    seoTitle: 'Mortgage Broker Denham Court | Hardee Mortgage Solutions',
    metaDescription:
      'Headquartered in Denham Court NSW 2565. Speak with Jay Arumugam at Hardee Mortgage Solutions for home loans, construction loans, refinancing and investment finance.',
    primaryKeyword: 'Mortgage broker Denham Court',
    h1: 'Mortgage Broker Denham Court, NSW 2565',
    eyebrow: 'HEAD OFFICE · DENHAM COURT NSW 2565',
    intro:
      'Hardee Mortgage Solutions is based right here in Denham Court, NSW 2565. Founded by Jay Arumugam, we assist local families, first home buyers, builders and property investors across Denham Court and the wider Camden and Liverpool corridor.',
    localContextHeading: 'Financing Homes & Builds in Denham Court',
    localContextParagraphs: [
      'Denham Court combines established acreage pockets with rapidly growing master-planned estates such as Willowdale and surrounding new land releases. Because many local purchases involve land-and-house packages or custom builds, understanding progressive construction drawdowns and land-settlement timeframes is essential.',
      'From our Denham Court base, we compare home loan, construction loan, bridging and refinancing options across 30+ trustworthy lending institutions—helping you match lender policy to your specific property and household goals.',
    ],
    propertyProfilePoints: [
      'House-and-land packages and progressive-drawdown construction loans for new estates',
      'Refinancing reviews for homeowners coming off fixed terms in Willowdale and Denham Court',
      'First home buyer guidance including deposit planning and pre-approval preparation',
      'Convenient local consultations in Denham Court (Mon – Sat, 8 am – 5 pm) or online',
    ],
    howWeWorkHeading: 'Local Support From Denham Court, NSW 2565',
    howWeWorkCopy:
      'Because our head office is located in Denham Court, NSW 2565, you can arrange direct consultations by appointment, phone (+61 402 034 287) or video—with no lock-in contracts or obligation.',
    nearbySuburbs: ['Leppington', 'Edmondson Park', 'Bardia', 'Ingleburn', 'Gregory Hills', 'Austral'],
    faqs: [
      {
        question: 'Where is Hardee Mortgage Solutions located in Denham Court?',
        answer:
          'Hardee Mortgage Solutions operates from Denham Court, NSW 2565, Australia. You can reach Jay Arumugam on +61 402 034 287 or jay@hardee.com.au Monday to Saturday, 8 am to 5 pm.',
      },
      {
        question: 'Can you assist with construction loans for new builds in Denham Court?',
        answer:
          'Yes. We assist borrowers with construction loans that allow staged drawdowns aligned to building progress payments, as well as standard established-home purchases.',
      },
    ],
  },

  'mortgage-broker-liverpool': {
    slug: 'mortgage-broker-liverpool',
    path: '/locations/mortgage-broker-liverpool/',
    suburb: 'Liverpool',
    region: 'South-West Sydney, NSW',
    postcode: '2170',
    seoTitle: 'Mortgage Broker Liverpool NSW | Hardee Mortgage Solutions',
    metaDescription:
      'Looking for a mortgage broker near Liverpool NSW? Hardee Mortgage Solutions in nearby Denham Court assists Liverpool buyers, refinancers and business owners across 30+ lenders.',
    primaryKeyword: 'Mortgage broker Liverpool',
    h1: 'Mortgage Broker Serving Liverpool, NSW',
    eyebrow: 'SOUTH-WEST SYDNEY SERVICE AREA · LIVERPOOL NSW',
    intro:
      'Serving clients across Liverpool and surrounding suburbs from our nearby Denham Court head office (NSW 2565), Hardee Mortgage Solutions helps owner-occupiers, investors and local businesses compare lending options across 30+ institutions.',
    localContextHeading: 'Property & Commercial Lending Across the Liverpool Region',
    localContextParagraphs: [
      'As a major regional hub for South-West Sydney, Liverpool spans high-density CBD apartments, established family residences in Casula and Prestons, and thriving commercial and industrial precincts.',
      'Apartment LVR rules, strata assessments and commercial lease covenants vary widely between banks. Working with an independent-minded broker helps identify lenders whose policies genuinely fit the Liverpool property you are purchasing or refinancing.',
    ],
    propertyProfilePoints: [
      'Unit and apartment lending criteria checks for Liverpool CBD developments',
      'Established family home purchases and refinancing in Casula, Prestons and Moorebank',
      'Commercial property and business loan support for Liverpool-based enterprises',
      'In-person or remote appointments arranged from our nearby Denham Court office',
    ],
    howWeWorkHeading: 'How Liverpool Clients Work With Hardee',
    howWeWorkCopy:
      'While our head office is in nearby Denham Court (NSW 2565), we regularly assist Liverpool residents and business owners via phone, video meetings and scheduled South-West Sydney consultations.',
    nearbySuburbs: ['Casula', 'Prestons', 'Edmondson Park', 'Moorebank', 'Lurnea', 'Denham Court'],
    faqs: [
      {
        question: 'Does Hardee Mortgage Solutions have a physical branch in Liverpool CBD?',
        answer:
          'Our head office is located nearby in Denham Court, NSW 2565. We serve clients throughout Liverpool via scheduled consultations, phone and online document review.',
      },
      {
        question: 'Can you compare lenders for Liverpool apartments and townhouses?',
        answer:
          'Yes. Lenders apply different postcode, floor-size and high-density rules for apartments, so we compare policies across 30+ lending institutions before submitting your application.',
      },
    ],
  },

  'mortgage-broker-campbelltown': {
    slug: 'mortgage-broker-campbelltown',
    path: '/locations/mortgage-broker-campbelltown/',
    suburb: 'Campbelltown',
    region: 'Macarthur & South-West Sydney, NSW',
    postcode: '2560',
    seoTitle: 'Mortgage Broker Campbelltown | Hardee Mortgage Solutions',
    metaDescription:
      'Mortgage broker assisting Campbelltown and Macarthur borrowers. Compare home loans, refinancing, investment and vehicle finance from nearby Denham Court.',
    primaryKeyword: 'Mortgage broker Campbelltown',
    h1: 'Mortgage Broker Serving Campbelltown & Macarthur',
    eyebrow: 'MACARTHUR SERVICE AREA · CAMPBELLTOWN NSW',
    intro:
      'Just minutes north in Denham Court, Hardee Mortgage Solutions supports Campbelltown families, first home buyers, upgraders and tradespeople with tailored residential, vehicle and business finance.',
    localContextHeading: 'Home Loans, Upgrading & Refinancing in Campbelltown',
    localContextParagraphs: [
      'Campbelltown offers diverse housing—from established brick residences in Bradbury, Blair Athol and Glen Alpine to newer estates and townhouse precincts near Macarthur Square and the hospital/university precinct.',
      'Whether you are upgrading to a larger family home using a bridging loan, refinancing to review your interest rate, or financing a commercial vehicle or trade equipment, Jay Arumugam provides transparent comparisons without lock-in contracts.',
    ],
    propertyProfilePoints: [
      'Upgrader and bridging loan planning when buying and selling in Macarthur',
      'First home buyer borrowing capacity reviews and conditional pre-approval',
      'Refinancing and debt review for established Campbelltown homeowners',
      'Vehicle, truck and equipment finance for local contractors and businesses',
    ],
    howWeWorkHeading: 'Working Together Across Campbelltown',
    howWeWorkCopy:
      'Headquartered close by in Denham Court (NSW 2565), we assist Campbelltown and Macarthur clients smoothly by phone, video or pre-arranged consultation.',
    nearbySuburbs: ['Macquarie Fields', 'Minto', 'Ingleburn', 'Glen Alpine', 'Blair Athol', 'Camden'],
    faqs: [
      {
        question: 'How close is Hardee Mortgage Solutions to Campbelltown?',
        answer:
          'Our head office is in Denham Court, NSW 2565—around a short drive up Camden Valley Way or the Hume Motorway—and we assist Campbelltown clients both remotely and by appointment.',
      },
      {
        question: 'Do you help Campbelltown tradies with ute or equipment loans?',
        answer:
          'Yes. Alongside residential mortgages, we arrange car loans, commercial hire purchase and equipment asset leases for sole traders and companies.',
      },
    ],
  },

  'mortgage-broker-leppington': {
    slug: 'mortgage-broker-leppington',
    path: '/locations/mortgage-broker-leppington/',
    suburb: 'Leppington',
    region: 'South-West Growth Area, NSW',
    postcode: '2179',
    seoTitle: 'Mortgage Broker Leppington | Hardee Mortgage Solutions',
    metaDescription:
      'Construction loans, house-and-land finance and home loans for Leppington buyers. Hardee Mortgage Solutions in neighbouring Denham Court compares 30+ lenders.',
    primaryKeyword: 'Mortgage broker Leppington',
    h1: 'Mortgage Broker Serving Leppington, NSW',
    eyebrow: 'SOUTH-WEST GROWTH CORRIDOR · LEPPINGTON NSW',
    intro:
      'Positioned right beside Leppington in Denham Court (NSW 2565), Hardee Mortgage Solutions specialises in helping Leppington and Austral buyers navigate land settlements, construction loans and new-build finance.',
    localContextHeading: 'Navigating Land Registration & Builds in Leppington',
    localContextParagraphs: [
      'Leppington is one of South-West Sydney’s busiest new residential corridors, anchored by Leppington Train Station and major infrastructure heading toward Western Sydney International Airport.',
      'Delayed land registrations, split land-and-build contracts and progress-payment schedules require careful lender selection—especially ensuring your pre-approval and valuation timing align with developer registration milestones.',
    ],
    propertyProfilePoints: [
      'Two-part land and construction loan structuring for registered or soon-to-register lots',
      'Understanding builder progress payments and progressive interest calculations',
      'First home buyer assistance on new builds across Leppington and Austral',
      'Investment property finance for dual-key or new residential builds',
    ],
    howWeWorkHeading: 'Neighbouring Denham Court Expertise',
    howWeWorkCopy:
      'From our neighbouring head office in Denham Court, NSW 2565, we provide rapid document turnaround and responsive lender follow-up for Leppington buyers.',
    nearbySuburbs: ['Denham Court', 'Austral', 'Edmondson Park', 'Catherine Field', 'Oran Park'],
    faqs: [
      {
        question: 'Why does lender choice matter for unregistered land in Leppington?',
        answer:
          'Pre-approvals typically expire after 90 days, while land registration can take longer. Selecting a lender with sensible re-verification processes and clear construction drawdown rules helps avoid surprises.',
      },
    ],
  },

  'mortgage-broker-ingleburn': {
    slug: 'mortgage-broker-ingleburn',
    path: '/locations/mortgage-broker-ingleburn/',
    suburb: 'Ingleburn',
    region: 'South-West Sydney, NSW',
    postcode: '2565',
    seoTitle: 'Mortgage Broker Ingleburn | Hardee Mortgage Solutions',
    metaDescription:
      'Mortgage and commercial finance broker serving Ingleburn NSW 2565 from neighbouring Denham Court. Home loans, refinancing, business and industrial property loans.',
    primaryKeyword: 'Mortgage broker Ingleburn',
    h1: 'Mortgage Broker Serving Ingleburn, NSW',
    eyebrow: 'RESIDENTIAL & INDUSTRIAL PRECINCT · INGLEBURN NSW',
    intro:
      'Sharing the 2565 postcode with neighbouring Denham Court, Hardee Mortgage Solutions assists Ingleburn homeowners, investors and industrial business owners with residential mortgages and commercial finance.',
    localContextHeading: 'Residential & Commercial Finance in Ingleburn',
    localContextParagraphs: [
      'Ingleburn blends established family homes, granny-flat and duplex investment properties, and a major industrial estate along Williamson Road and Lancaster Street.',
      'This mix makes Ingleburn equally active for residential refinancing, investment property purchases, warehouse commercial loans and business equipment leasing.',
    ],
    propertyProfilePoints: [
      'Home loan refinancing and equity access for established Ingleburn homeowners',
      'Investment finance for dual-income and established residential dwellings',
      'Commercial loans for industrial units, warehouses and business premises',
      'Asset lease and machinery funding for local manufacturing and logistics operators',
    ],
    howWeWorkHeading: 'Local Service Across the 2565 Postcode',
    howWeWorkCopy:
      'Our head office is situated just next door in Denham Court, NSW 2565, making consultations effortless by phone, online or scheduled appointment.',
    nearbySuburbs: ['Denham Court', 'Macquarie Fields', 'Minto', 'Bardia', 'Glenfield'],
    faqs: [
      {
        question: 'Can Hardee assist Ingleburn businesses with commercial property or machinery loans?',
        answer:
          'Yes. We assist with commercial property finance (such as industrial and warehouse spaces) as well as business term loans, lines of credit and equipment asset leases.',
      },
    ],
  },

  'mortgage-broker-edmondson-park': {
    slug: 'mortgage-broker-edmondson-park',
    path: '/locations/mortgage-broker-edmondson-park/',
    suburb: 'Edmondson Park',
    region: 'South-West Sydney, NSW',
    postcode: '2174',
    seoTitle: 'Mortgage Broker Edmondson Park | Hardee Mortgage Solutions',
    metaDescription:
      'Mortgage broker for Edmondson Park & Bardia buyers. Compare home loans, townhouse & apartment lending and refinancing options with Hardee Mortgage Solutions.',
    primaryKeyword: 'Mortgage broker Edmondson Park',
    h1: 'Mortgage Broker Serving Edmondson Park & Bardia',
    eyebrow: 'ED.SQUARE & BARDIA PRECINCT · EDMONDSON PARK NSW',
    intro:
      'Located moments away in Denham Court, Hardee Mortgage Solutions helps Edmondson Park and Bardia residents secure competitive finance for modern townhouses, apartments, freestanding homes and refinancing.',
    localContextHeading: 'Financing Homes & Townhouses in Edmondson Park',
    localContextParagraphs: [
      'Surrounding Edmondson Park Station and Ed.Square, the suburb features contemporary townhouses, medium-density apartments and modern family homes attracting commuters, young families and investors.',
      'We compare lender policies across 30+ institutions—helping clarify strata considerations, off-the-plan settlement timelines and refinancing options once initial fixed periods expire.',
    ],
    propertyProfilePoints: [
      'First home buyer pre-approvals for townhouses, apartments and new dwellings',
      'Off-the-plan and short-settlement financing coordination',
      'Refinancing reviews for Bardia and Edmondson Park homeowners seeking sharper terms',
      'Clear communication with quick document turnaround for busy Sydney commuters',
    ],
    howWeWorkHeading: 'Responsive Support Minutes From Edmondson Park',
    howWeWorkCopy:
      'With our head office adjacent in Denham Court (NSW 2565), Edmondson Park clients benefit from local South-West Sydney market familiarity and flexible Monday–Saturday consultation hours.',
    nearbySuburbs: ['Bardia', 'Denham Court', 'Casula', 'Prestons', 'Leppington'],
    faqs: [
      {
        question: 'Do you work with buyers purchasing townhouses or apartments near Ed.Square?',
        answer:
          'Yes. We verify each lender’s property-type and strata criteria early so your application goes to institutions comfortable with the specific development.',
      },
    ],
  },

  'mortgage-broker-camden': {
    slug: 'mortgage-broker-camden',
    path: '/locations/mortgage-broker-camden/',
    suburb: 'Camden',
    region: 'Macarthur Region, NSW',
    postcode: '2570',
    seoTitle: 'Mortgage Broker Camden | Hardee Mortgage Solutions',
    metaDescription:
      'Mortgage broker serving Camden, Oran Park, Gregory Hills and Narellan from nearby Denham Court. Home loans, acreage & construction finance across 30+ lenders.',
    primaryKeyword: 'Mortgage broker Camden',
    h1: 'Mortgage Broker Serving Camden, Oran Park & Narellan',
    eyebrow: 'CAMDEN & MACARTHUR · CAMDEN NSW',
    intro:
      'Serving clients throughout Camden, Oran Park, Gregory Hills and Narellan from our Denham Court head office (NSW 2565), Hardee Mortgage Solutions offers residential, rural-residential and business finance guidance.',
    localContextHeading: 'From Heritage Camden Homes to Oran Park & Gregory Hills Estates',
    localContextParagraphs: [
      'The Camden LGA spans historic township residences, semi-rural acreage blocks and modern master-planned communities in Oran Park and Gregory Hills.',
      'Because larger land sizes or semi-rural zoning can trigger specific lender valuation rules, comparing policies across 30+ lending institutions helps match your property to the right credit guidelines.',
    ],
    propertyProfilePoints: [
      'Home loans and refinancing across Camden, Narellan, Oran Park and Gregory Hills',
      'Lender policy checks for larger residential lots and semi-rural properties',
      'Construction and bridging loans for families upgrading in the Macarthur area',
      'Business, vehicle and equipment finance for local Camden operators',
    ],
    howWeWorkHeading: 'Serving Camden From Denham Court',
    howWeWorkCopy:
      'Our head office in Denham Court (NSW 2565) serves the Camden and Macarthur community through tailored phone, video and appointment-based consultations.',
    nearbySuburbs: ['Gregory Hills', 'Oran Park', 'Narellan', 'Harrington Park', 'Elderslie'],
    faqs: [
      {
        question: 'Do different lenders have different rules for larger acreage properties around Camden?',
        answer:
          'Yes. Land size limits and zoning classifications vary across lenders, so checking property eligibility before formal submission helps avoid valuation delays.',
      },
    ],
  },

  'mortgage-broker-sydney': {
    slug: 'mortgage-broker-sydney',
    path: '/locations/mortgage-broker-sydney/',
    suburb: 'Sydney & Australia-Wide',
    region: 'Greater Sydney & National',
    postcode: 'NSW',
    seoTitle: 'Mortgage Broker Sydney | Hardee Mortgage Solutions',
    metaDescription:
      'Sydney mortgage broker headquartered in Denham Court, NSW. Compare home loans, refinancing, investment, business and commercial loans across 30+ Australian lenders.',
    primaryKeyword: 'Mortgage broker Sydney',
    h1: 'Mortgage Broker Sydney & Australia-Wide',
    eyebrow: 'GREATER SYDNEY & AUSTRALIA-WIDE',
    intro:
      'Headquartered in Denham Court in South-West Sydney, Hardee Mortgage Solutions works with clients across Greater Sydney and Australia-wide—connecting borrowers with tailored lending options from a network of 30+ trustworthy lending institutions.',
    localContextHeading: 'Personalised Lending Guidance Across Greater Sydney & Australia',
    localContextParagraphs: [
      'Whether you are purchasing in Inner West, Parramatta, North Shore, the Hills District, South-West Sydney or interstate, digital verification and streamlined lender portals make working with a dedicated broker seamless from anywhere in Australia.',
      'Every client deals directly with Jay Arumugam—receiving ethical guidance focused on both your present lending needs and your longer-term financial flexibility.',
    ],
    propertyProfilePoints: [
      'Full access to 30+ Australian banks and non-bank lending institutions',
      'Residential home loans, first home buyer support, refinancing and investment lending',
      'Business term loans, lines of credit, commercial property and vehicle/equipment finance',
      'Transparent, obligation-free consultations Monday to Saturday, 8 am – 5 pm',
    ],
    howWeWorkHeading: 'Sydney Head Office, National Reach',
    howWeWorkCopy:
      'From our Denham Court, NSW 2565 base, we support clients throughout Sydney and across Australia via phone, video meetings and secure digital document exchange.',
    nearbySuburbs: ['South-West Sydney', 'Parramatta', 'Liverpool', 'Campbelltown', 'Greater Sydney'],
    faqs: [
      {
        question: 'Can I work with Hardee Mortgage Solutions if I live outside South-West Sydney?',
        answer:
          'Yes. While our head office is in Denham Court, NSW 2565, we assist clients across Greater Sydney and interstate across Australia.',
      },
      {
        question: 'How many lenders does Hardee Mortgage Solutions compare?',
        answer:
          'Hardee Mortgage Solutions finds financing options from a network of 30+ trustworthy lending institutions.',
      },
    ],
  },
};

export const ALL_LOCATIONS = Object.values(LOCATION_PAGES);

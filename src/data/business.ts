export interface Testimonial {
  id: string;
  author: string;
  headline?: string;
  quote: string;
  loanContext: string;
}

export const BUSINESS_INFO = {
  name: 'HARDEE MORTGAGE SOLUTIONS',
  displayName: 'Hardee Mortgage Solutions',
  websiteUrl: 'https://www.hardee.com.au',
  principalBroker: 'Jay Arumugam',
  principalFullName: 'Jayaprakash Arumugam',
  phoneDisplay: '+61 402 034 287',
  phoneHref: 'tel:+61402034287',
  email: 'jay@hardee.com.au',
  emailHref: 'mailto:jay@hardee.com.au',
  addressShort: 'Denham Court, NSW 2565',
  addressFull: 'Denham Court, NSW 2565, Australia',
  openHours: [
    { days: 'Mon – Sat', hours: '8 am – 5 pm' },
    { days: 'Sunday', hours: 'CLOSED' },
  ],
  openHoursSummary: 'Mon – Sat: 8 am – 5 pm | Sunday: CLOSED',
  lenderPanelStatement: '30+ trustworthy lending institutions',
  privacyPolicyPdfUrl: 'https://hardee.com.au/wp-content/uploads/2025/07/HARDEE-Privacy-Policy.pdf',
  social: {
    facebook: 'https://www.facebook.com/Hardeemortgage',
    linkedin: 'https://www.linkedin.com/in/jayaprakash-arumugam-24521b275/',
    instagram: 'https://instagram.com/jayaprakasharumugam?igshid=MjEwN2IyYWYwYw==',
    whatsapp: 'https://api.whatsapp.com/send?phone=61469028212',
  },
} as const;

/**
 * Verbatim copy preserved from the existing Hardee Mortgage Solutions website (https://www.hardee.com.au/).
 */
export const VERBATIM_COPY = {
  heroHeadlineLine1: 'Your Path to',
  heroHeadlineLine2: 'Homeownership.',
  heroTagline: 'Building Trust, Delivering Quality',
  aboutParagraphs: [
    'Hardee Mortgage Solutions is a new, energetic finance company situated in Sydney founded by Jay Arumugam that specialises in finding the best home financing options from a network of 30+ trustworthy lending institutions.',
    'Mortgages can be one of your biggest assets and we guarantee to give you competent guidance that is ethical and best suits your objectives and financial situation.',
    'We are determined to provide you the best possible service at all times by searching for the best offers tailored to your needs and circumstances.',
    "We view our customers as lifelong clients. Your immediate demands will be met, we'll also take future needs into account. We want you to have the assurance that the person you are dealing with has both your present and future interests in mind.",
  ],
  noContractsStatement: 'We do not believe in contracts therefore we do not have one. We are fully invested.',
  noObligationStatement:
    'You will be fully satisfied, you are under no obligation to continue with the services I provide.',
  servicesIntro: 'We are determined to provide you the best possible service at all times',
  testimonialsIntro:
    "It's always a joy to hear that the work I do has positively impacted our clients and that they are happy to share their experience.",
  disclaimer:
    'The information provided on this site is on the understanding that it is for illustrative and discussion purposes only. Whilst all care and attention is taken in its preparation any party seeking to rely on its content or otherwise should make their own enquiries and research to ensure its relevance to your specific personal and business requirements and circumstances. Terms, conditions, fees and charges may apply. Normal lending criteria apply. Rates subject to change. Approved applicants only.',
} as const;

/**
 * Verbatim client testimonials published on https://www.hardee.com.au/.
 */
export const VERIFIED_TESTIMONIALS: Testimonial[] = [
  {
    id: 'sathya-daggumalli',
    author: 'Sathya Daggumalli',
    loanContext: 'Home Loan',
    quote:
      'Our Loan process went very smoothly with Jay from Hardee Mortgage Solutions, in a very professional way. He was knowledgeable, and responsive throughout the entire process. He explained everything clearly and worked hard to find the best Loan options for us. I highly recommend Jay to anyone looking for a reliable and trustworthy professional to help with their mortgage needs.',
  },
  {
    id: 'venkata-subramanian',
    author: 'Venkata Subramanian',
    headline: 'Exceptional Service and Expertise - A Five-Star Mortgage Broker!',
    loanContext: 'Mortgage Finance',
    quote:
      'We cannot express enough gratitude and appreciation for the outstanding assistance provided by our mortgage broker. His professionalism, knowledge, and unwavering commitment to helping us secure the best mortgage deal were truly exceptional. It is with great pleasure that I write this glowing five-star review to acknowledge his invaluable contributions.',
  },
  {
    id: 'mageshwaran-irulappan',
    author: 'Mageshwaran Irulappan',
    loanContext: 'Investment Property',
    quote:
      'Jay / JP had guided us in buying an investment property. While we were confused about how to proceed further, he navigated us through the maze with options that eventually worked. If you are able to provide the answers, documents quickly that JP asks for, he also ensures you a quick turnaround time. Now looking back at the initial days, JP made us feel why we were so stressed about the process (before engaging him) in the first place. Thanks JP.',
  },
  {
    id: 'inese-hayward',
    author: 'Inese Hayward',
    loanContext: 'First Home Buyer',
    quote:
      'Very good helpful service, fast approval, answered all our questions regarding buying our first home. Definitely recommend to everyone.',
  },
  {
    id: 'shajahan-mohideen',
    author: 'Shajahan Mohideen',
    loanContext: 'First Home Buyer',
    quote:
      'Jay Arumugam was a great guy to deal with our mortgage. He is an outstanding mortgage professional. He provided a very good support through out the process. As a first home buyer we were bit nervous and stressed while waiting for our final approval but he gave us a confidence to be cool and relax. I truly recommend Jay without any hesitation for all mortgage finance needs…..',
  },
  {
    id: 'roger-hayward',
    author: 'roger hayward',
    loanContext: 'First Home Buyer',
    quote:
      'Awesome, very helpful in every step of the way. At any time, we as a family are very grateful to Mr Jayaprakash for helping us get a home loan and to buy our first house. I highly recommend Hardee Mortgage Solutions for everyone who is in need of a loan to accomplish their goals good man',
  },
  {
    id: 'rajesh-maharaj',
    author: 'Rajesh Maharaj',
    loanContext: 'Refinancing',
    quote:
      'Jay has a wonderful personality and does his work so professionally, with respect and integrity and goes out of his way to help , I would surely recommend him , he is great at what he is doing , I was so great full to go with for refinancing , keep up the great work',
  },
  {
    id: 'alwin-prabakaradhas',
    author: 'Alwin Prabakaradhas',
    loanContext: 'Refinancing',
    quote:
      "Jay has been amazing throughout my numerous dealing with him. Always prompt and concise. Came up with several options and suggested the best suits me. We were able to reduce my home interest and save me so much, he told me exactly what to say to my bank, gave his honesty opinion. It's been my pleasure having Jay guide me through the whole process and I will be happy to deal with him in future",
  },
  {
    id: 'akila-maheshwaran',
    author: 'Akila Maheshwaran',
    loanContext: 'Mortgage Finance',
    quote:
      'Mr.Jaya Prakash is very professional in mortgage. Within short period he helped us to get our required loan amount from bank successfully.I have no doubt to say he is the one of the best loan mortgage person.Please reach out to him for any of your mortgage related queries.Once again i thank him for his financial advise and support the he provided us in this journey.',
  },
  {
    id: 'venkatesan-natesan',
    author: 'venkatesan natesan',
    loanContext: 'Mortgage Finance',
    quote:
      'Highly recommend herdee solutions Mr.Jay.He is very professional and friendly.A true legent of the morgage industry.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'Discuss your objectives, current financial situation, borrowing requirements and timeline with Jay Arumugam—with no obligation or lock-in contracts.',
  },
  {
    step: '02',
    title: 'Lender & Option Comparison',
    description:
      'We search across our network of 30+ trustworthy lending institutions to identify loan structures and offers tailored to your circumstances.',
  },
  {
    step: '03',
    title: 'Application & Assessment',
    description:
      'Receive clear guidance on documentation, pre-approval or formal application submission, and responsive updates through lender assessment.',
  },
  {
    step: '04',
    title: 'Settlement & Lifelong Support',
    description:
      'From unconditional approval to settlement and future rate reviews or refinancing, we support both your immediate and long-term finance needs.',
  },
];

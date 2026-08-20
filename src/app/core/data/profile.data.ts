import {
  Certificate,
  Certification,
  Chapter,
  Education,
  Experience,
  Highlight,
  Hobby,
  Language,
  Profile,
  SkillTrack,
  ToolFamily
} from '../models/profile.model';

export const PROFILE: Profile = {
  firstName: 'Lydie',
  lastName: 'Diep',
  headline: 'Digital Marketing & Content Strategy',
  role: 'Global E-Commerce Content & Activation Manager',
  company: 'Chopard',
  tagline: 'Content tells the story. Data settles the argument.',
  location: 'Gilly, Vaud — Switzerland',
  address: 'Route du Molard 36, 1182 Gilly — VD',
  yearsLabel: '8+',
  yearsCaption: 'years in digital, media & content creation',
  intro:
    'Digital marketing data-driven expert, performance oriented and passionate about content strategy. Over eight years across digital advertising, media and content creation — from agency to retail, from specialty coffee to fine jewellery. Today I run the content strategy of chopard.com across 45 locales and 10 languages.',
  email: 'lydie.diep@gmail.com',
  phone: '+41 78 786 63 36',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/lydie-diep-93705411a' }
  ]
};

export const CHAPTERS: readonly Chapter[] = [
  { id: 'profile', index: '01', title: 'Profile' },
  { id: 'expertise', index: '02', title: 'Expertise' },
  { id: 'experience', index: '03', title: 'Experience' },
  { id: 'toolbox', index: '04', title: 'Toolbox' },
  { id: 'education', index: '05', title: 'Education' },
  { id: 'hobbies', index: '06', title: 'Hobbies' },
  { id: 'certificates', index: '07', title: 'Work certificates' },
  { id: 'contact', index: '08', title: 'Contact' }
];

export const HIGHLIGHTS: readonly Highlight[] = [
  { value: '8+', label: 'Years of experience', context: 'Digital, media & content creation' },
  { value: '3', label: 'Industries', context: 'Luxury · FMCG · Digital agency' },
  { value: '45', label: 'Locales, 10 languages', context: 'Global scope on chopard.com' },
  { value: '4 M', label: 'CHF media budget', context: 'B2C & B2B, managed yearly' }
];

export const SKILL_TRACKS: readonly SkillTrack[] = [
  {
    name: 'Content strategy',
    range: '2015 — today',
    years: 11,
    context: 'Creative studios, Batmaid, Nespresso, Chopard'
  },
  {
    name: 'Digital marketing & paid media',
    range: '2018 — today',
    years: 8,
    context: 'SEA, paid social, display, programmatic'
  },
  {
    name: 'Analytics & reporting',
    range: '2018 — today',
    years: 8,
    context: 'GA4, ContentSquare, Power BI, Looker Studio'
  },
  {
    name: 'Project management',
    range: '2018 — today',
    years: 8,
    context: 'Agencies, internal teams, global stakeholders'
  },
  {
    name: 'Graphic design & art direction',
    range: '2011 — 2018',
    years: 7,
    context: 'Freelance, Hémisphère, EcoVisuel, workshops'
  },
  {
    name: 'SEA / SEO / SEM',
    range: '2018 — 2025',
    years: 7,
    context: 'Google Ads & Microsoft Advertising, B2C and B2B'
  },
  {
    name: '360° media strategy',
    range: '2018 — 2025',
    years: 7,
    context: 'Performance, brand, OOH & DOOH'
  },
  {
    name: 'E-commerce & e-retail',
    range: '2019 — today',
    years: 7,
    context: 'SFCC, e-retailers, omnichannel conversion'
  },
  {
    name: 'Budget management',
    range: '2022 — 2025',
    years: 4,
    context: 'Up to CHF 2.9 M yearly performance budget'
  },
  {
    name: 'CRM audience management',
    range: '2022 — 2025',
    years: 4,
    context: 'Adobe Experience Platform, reactivation strategies'
  }
];

export const EXPERIENCES: readonly Experience[] = [
  {
    role: 'Global E-Commerce Content & Activation Manager',
    company: 'Chopard',
    location: 'Meyrin, Geneva',
    period: 'Jun. 2025 — Now',
    logo: 'img/logo-chopard.webp',
    summary:
      'Responsible for developing and executing the global website content strategy for Chopard across 45 locales and 10 languages, in collaboration with a digital agency. Lead key digital activations on chopard.com and newsletters, ensuring an elevated online customer experience by analysing user interactions.',
    highlights: [
      'Global content strategy aligned with brand priorities, optimised for engagement and conversion',
      'Digital activations on chopard.com and newsletters, driven by user interaction analysis',
      'Campaign amplification and content publishing for product launches and seasonal moments',
      'Seamless omnichannel conversion between online journeys and boutiques',
      'Cross-functional collaboration with e-commerce, product and CRM teams'
    ],
    achievements: []
  },
  {
    role: 'Performance Marketing Manager (Digital Media)',
    company: 'Nestlé Nespresso SA',
    location: 'Vevey',
    period: 'Mar. 2022 — Jun. 2025',
    logo: 'img/logo-nespresso.webp',
    summary:
      'Oversaw the planning and execution of digital media campaigns and paid search initiatives for the Swiss market, partnering with agencies to drive sales, revenue, customer reactivation and new member acquisition through CRM strategies.',
    highlights: [
      'Performance campaigns across PPC, paid social and display, with media and creative briefs aligned on the global strategy',
      'Metric monitoring, A/B testing and post-analysis feeding the next strategies',
      'CRM targeting and audience arbitrage to maximise ROAS',
      'Annual performance budget ownership, B2C and B2B paid search accounts',
      'Google Shopping product feed with a tech agency and an SEO expert',
      'Brand media relay during a maternity leave, including OOH and DOOH'
    ],
    achievements: [
      '+30% CRM reactivation in Q1 2023',
      '+3000% ROAS on B2C paid search',
      'More than CHF 2 M revenue on a Q3 coffee campaign',
      'CHF 2.9 M budget in 2025 and CHF 2.6 M in 2024'
    ]
  },
  {
    role: 'Digital Acquisition & E-Retail Project Manager',
    company: 'Nestlé Nespresso SA',
    location: 'Vevey',
    period: 'Aug. 2019 — Feb. 2022',
    logo: 'img/logo-nespresso.webp',
    summary:
      'Three responsibilities: enhancing e-retail visibility, acquiring new customers and managing online points of sale — while protecting brand quality at every retailer.',
    highlights: [
      'Partner management for Fust, MediaMarkt, Microspot, Digitec Galaxus, Nettoshop, Brack and Interdiscount',
      'E-retail asset production with agencies, within the technical constraints of each retailer',
      'Digital content library (DAM) for e-retailers in four languages',
      'Omnichannel boutique presence: dedicated landing page, mobile app, Google My Business',
      'Acquisition campaigns with external partners and third-party data'
    ],
    achievements: [
      '5 new brand pages created at Nespresso e-retailers',
      '72 N-Points (order terminals) created in Google My Business',
      '−15% cost per acquisition vs previous year',
      'Nespresso Store Locator launched following a request for proposal'
    ]
  },
  {
    role: 'Digital Marketing Manager (80%)',
    company: 'FirstPoint Digital Agency',
    location: 'Lausanne area',
    period: 'Aug. 2018 — Jul. 2019',
    logo: 'img/logo-firstpoint.webp',
    summary:
      'Managed client accounts by developing and executing digital strategies across paid and organic channels — SEA, SEO, social media, Google Display Ads and programmatic — with offers tailored to each objective and budget.',
    highlights: [
      'End-to-end ownership of B2B and B2C paid advertising accounts',
      'Detailed monthly reporting and follow-up sessions with actionable recommendations',
      'Data-driven campaign optimisation against agreed objectives'
    ],
    achievements: [
      '15 different client accounts managed along the year',
      'Paid and organic visibility launched for a new actor in the Swiss market',
      '+1000% ROAS generated for a food-industry brand'
    ]
  },
  {
    role: 'Digital Marketing & Visual Communication Assistant',
    company: 'Batmaid — Vanguard Internet SA',
    location: 'Lausanne area',
    period: 'Nov. 2017 — Mar. 2018',
    logo: 'img/logo-batmaid.webp',
    summary:
      'Content, social media and visual communication for Batmaid and the other brands of the group: Avengarde, Gotham Coworking, Hôtel Bristol and Skyblue Club in Verbier.',
    highlights: [
      'Content creation and strategy, event organisation',
      'Instagram and Facebook management, organic and paid',
      'Google Ads and Analytics for reporting, e-mailing on the customer base',
      'Graphic design and digital visibility for events'
    ],
    achievements: []
  },
  {
    role: 'Graphic Design & Art Direction',
    company: 'Freelance · Hémisphère · EcoVisuel · SAWI · CERN',
    location: 'Geneva & Lausanne',
    period: '2011 — 2017',
    logo: '',
    summary:
      'The creative years: visual identity, art direction and digital media as a freelancer, in agencies and in workshops — the matrix behind the way I look at content today.',
    highlights: [
      'Freelance graphic designer, Dec. 2014 — Sep. 2017',
      'Junior Art Director, Hémisphère agency, Geneva, 2017',
      'Graphic design internship, EcoVisuel — responsible communication agency, 2016',
      'Jewellery design, Chopard, Geneva, 2011'
    ],
    achievements: [
      '1st place at the CERN CMS competition, October 2016',
      '1st place at the SAWI × Pilz agency workshop on the Spiralps brand, October 2015'
    ]
  }
];

export const TOOL_FAMILIES: readonly ToolFamily[] = [
  {
    title: 'Digital media',
    tools: [
      'DV360',
      'SA360',
      'Google Ads',
      'Microsoft Advertising',
      'Meta Business Manager',
      'Pinterest Ads',
      'Snapchat BM',
      'LinkedIn Campaign Manager'
    ]
  },
  {
    title: 'Analytics & reporting',
    tools: ['GA4', 'ContentSquare', 'Power BI', 'Looker Studio']
  },
  {
    title: 'PM, CMS, CDP & platforms',
    tools: [
      'Salesforce Commerce Cloud',
      'Adobe Experience Platform',
      'Sprinklr',
      'Jira',
      'Trello',
      'Google Tag Manager',
      'Google My Business',
      'Figma'
    ]
  },
  {
    title: 'Adobe Creative Suite',
    tools: ['Photoshop', 'Illustrator', 'InDesign', 'Premiere Pro']
  },
  {
    title: 'Microsoft 365',
    tools: ['Excel', 'PowerPoint', 'Word', 'OneNote']
  }
];

export const SKILLSET: readonly string[] = [
  'Analytical mindset',
  'Strong communicator',
  'Project management',
  'Multi-tasking',
  'Digital-first & UX',
  'Business-result mindset',
  '360° media strategy',
  'SEA / SEO / SEM',
  'Paid media',
  'Analytics & reporting',
  'Budget management',
  'Content strategy',
  'E-commerce SEO',
  'Content analysis',
  'CRM audience management'
];

export const EDUCATION: readonly Education[] = [
  {
    degree: 'Master in Digital Marketing & Communication',
    school: 'CREA Geneva',
    period: '2017 — 2019',
    mention: 'Graduated with honors',
    logo: 'img/logo-crea.webp'
  },
  {
    degree: 'Digital transformation certification program',
    school: 'Learning 7 — INSEEC Group',
    period: 'Aug. 2018',
    mention: 'Expert level',
    logo: 'img/logo-inseec.webp'
  },
  {
    degree: 'Bachelor in Graphic Design & Digital Media',
    school: 'IPAC Design Geneva',
    period: '2014 — 2017',
    mention: 'Graduated with honors',
    logo: 'img/logo-ipac.webp'
  },
  {
    degree: 'Swiss Federal Maturity',
    school: 'Institut La Gruyère',
    period: '2011 — 2014',
    mention: '',
    logo: 'img/logo-gruyere.webp'
  }
];

export const CERTIFICATIONS: readonly Certification[] = [
  { name: 'Equestrian certificate', issuer: 'Horse riding proficiency', icon: 'horse' },
  { name: 'Seaman certification', issuer: 'Sailing proficiency', icon: 'anchor' },
  { name: 'ECDL Start', issuer: 'European Computer Driving Licence', icon: 'computer' }
];

export const LANGUAGES: readonly Language[] = [
  { name: 'French', level: 'Native', detail: 'Mother tongue', ratio: 1 },
  { name: 'English', level: 'Fluent', detail: 'C1 — full professional', ratio: 0.85 },
  { name: 'Italian', level: 'Beginner', detail: 'A1 — elementary', ratio: 0.25 },
  { name: 'German', level: 'Beginner', detail: 'A1 — elementary', ratio: 0.25 }
];

export const CERTIFICATES: readonly Certificate[] = [
  {
    position: 'Performance Marketing Manager',
    company: 'Nestlé Nespresso SA',
    period: 'Aug. 2019 — May 2025',
    issued: 'Final work certificate · La Tour-de-Peilz, May 31, 2025',
    pages: 2,
    file: 'certificates/nespresso-final-work-certificate-2025.pdf',
    qualities: [
      'Strong professional knowledge',
      'Rational and precise work',
      'Initiative and flexibility',
      'Stress resistance',
      'Clear communication',
      'Collaboration and credibility'
    ],
    signatories: [
      { name: 'Sandrine Boers', role: 'Brand Content & Sustainability Manager' },
      { name: 'Patrick Bovet', role: 'HR Business Partner' }
    ]
  },
  {
    position: 'Performance Marketing Manager',
    company: 'Nestlé Nespresso SA',
    period: 'Intermediate certificate',
    issued: 'La Tour-de-Peilz, August 2, 2024',
    pages: 2,
    file: 'certificates/nespresso-intermediate-certificate-2024-07.pdf',
    qualities: [
      'Proven expertise',
      'Outstanding performance',
      'Enthusiasm and commitment',
      'Meticulously prepared projects',
      'Exemplary team player',
      'Credible presence'
    ],
    signatories: [
      { name: 'Elba Ferreiro', role: 'Brand Communication Manager' },
      { name: 'Cédric Kowalski', role: 'Employee Services Manager' }
    ]
  },
  {
    position: 'Digital Acquisition & E-Retail Project Manager',
    company: 'Nestlé Nespresso SA',
    period: 'Intermediate certificate',
    issued: 'La Tour-de-Peilz, February 1, 2024',
    pages: 2,
    file: 'certificates/nespresso-intermediate-certificate-2024-02.pdf',
    qualities: [
      'Recognised expertise',
      'Continuous learning',
      'Adaptability',
      'Calm under challenging circumstances',
      'Timely communication',
      'Confidence and credibility'
    ],
    signatories: [
      { name: 'Tristan Kohler', role: 'E-Commerce Manager' },
      { name: 'Nadia Fracheboud', role: 'Employee Life Cycle Manager' }
    ]
  }
];

export const HOBBIES: readonly Hobby[] = [
  { title: 'CrossFit lifestyle', quote: 'I train 3 to 4 times a week', icon: 'dumbbell' },
  { title: 'Travel addict', quote: 'The best way to learn', icon: 'plane' },
  { title: 'Animal lover', quote: 'I have 4 cats!', icon: 'paw' },
  { title: 'Cooking chef', quote: 'Indeed, food is so good!', icon: 'chef' }
];

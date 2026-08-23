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
  role: 'Global E-commerce Content & Activation Manager',
  company: 'Chopard',
  tagline: 'Content tells the story. Data settles the argument.',
  location: 'Gilly, Vaud — Switzerland',
  address: 'Route du Molard 36, 1182 Gilly — VD',
  addressUrl:
    'https://www.google.com/maps/search/?api=1&query=Route%20du%20Molard%2036%2C%201182%20Gilly%2C%20Switzerland',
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
  { id: 'experience', index: '02', title: 'Experience' },
  { id: 'certificates', index: '03', title: 'Work certificates' },
  { id: 'expertise', index: '04', title: 'Expertise' },
  { id: 'toolbox', index: '05', title: 'Toolbox' },
  { id: 'education', index: '06', title: 'Education' },
  { id: 'hobbies', index: '07', title: 'Hobbies' },
  { id: 'contact', index: '08', title: 'Contact' }
];

export const HIGHLIGHTS: readonly Highlight[] = [
  { value: '8+', label: 'Years of experience', context: 'Digital, media & content creation' },
  { value: '3', label: 'Industries', context: 'Luxury · FMCG · Digital agency' },
  { value: '45', label: 'Locales, 10 languages', context: 'Global scope on chopard.com' },
  {
    value: '4 M',
    label: 'CHF media budget',
    context: 'B2C & B2B at Nespresso · 2022—2025'
  }
];

export const SKILL_TRACKS: readonly SkillTrack[] = [
  {
    name: 'Project management',
    years: 8.5,
    companies: 'Batmaid · FirstPoint · Nespresso · Chopard'
  },
  {
    name: 'Analytics & reporting',
    years: 8,
    companies: 'FirstPoint · Nespresso · Chopard'
  },
  {
    name: 'Content strategy',
    years: 7.5,
    companies: 'Batmaid · Nespresso · Chopard'
  },
  {
    name: 'Digital marketing & paid media',
    years: 7.5,
    companies: 'Batmaid · FirstPoint · Nespresso'
  },
  {
    name: 'SEA / SEO / SEM',
    years: 7.5,
    companies: 'Batmaid · FirstPoint · Nespresso'
  },
  {
    name: 'Budget management',
    years: 7,
    companies: 'FirstPoint · Nespresso'
  },
  {
    name: 'E-commerce & e-retail',
    years: 5,
    companies: 'FirstPoint · Nespresso · Chopard'
  },
  {
    name: 'CRM audience management',
    years: 4,
    companies: 'FirstPoint · Nespresso'
  },
  {
    name: 'Graphic design & art direction',
    years: 3,
    companies: 'Freelance · Hémisphère · EcoVisuel'
  },
  {
    name: 'Newsletter management',
    years: 2,
    companies: 'Batmaid · Chopard'
  }
];

export const EXPERIENCES: readonly Experience[] = [
  {
    role: 'Global E-commerce Content & Activation Manager',
    company: 'Chopard',
    location: 'Meyrin',
    period: 'Jun. 2025 — Present',
    logo: 'img/logo-chopard.webp',
    responsibilities: [
      {
        title: 'Global Content Strategy',
        text: 'Develop and execute the global website content strategy for Chopard across 45 locales and 10 languages in collaboration with a digital agency. Ensure alignment with brand priorities and optimize content for engagement and conversion.'
      },
      {
        title: 'Digital Activations',
        text: 'Lead key digital activations on chopard.com and newsletters, leveraging user interaction analysis to enhance the online customer experience and drive engagement.'
      },
      {
        title: 'Campaign Amplification',
        text: 'Collaborate with marketing teams to amplify campaign visibility across digital touchpoints. Manage content publishing for product launches and seasonal campaigns to maximize brand impact.'
      },
      {
        title: 'Omnichannel Conversion',
        text: 'Implement strategies that ensure seamless integration between online and offline channels, improving the customer journey and driving conversions globally.'
      },
      {
        title: 'Cross-Functional Collaboration',
        text: 'Work closely with e-commerce, product, and CRM teams to align content initiatives with broader marketing and business objectives.'
      }
    ],
    achievements: []
  },
  {
    role: 'Performance Marketing Manager (Digital Media)',
    company: 'Nestlé Nespresso SA',
    location: 'Vevey',
    period: 'Mar. 2022 — May 2025 · 3 years 3 months',
    logo: 'img/logo-nespresso.webp',
    responsibilities: [
      {
        title: 'Performance Media Campaigns',
        text: 'Develop and execute performance marketing campaigns (PPC, paid social, paid display, etc.) in collaboration with a media agency. Draft clear media and creative briefs aligned with the global strategy and brand priorities. Implement CRM targeting strategies to ensure best ROAS.'
      },
      {
        title: 'Campaign Monitoring',
        text: 'Monitor and analyze media performance metrics, conduct A/B testing, and post-analyze reports to inform future strategies.'
      },
      {
        title: 'Cross-Functional Collaboration',
        text: 'Work with product, e-commerce, and CRM teams to align strategies and improve the customer journey. Use SEA insights to leverage SEO and improve ad quality scores.'
      },
      {
        title: 'Budget Management',
        text: 'Manage annual budgets and allocate resources to maximize ROAS. Monitor B2C and B2B SEA accounts for continuous optimization.'
      },
      {
        title: 'Reporting & Insights',
        text: 'Provide weekly SEA results to the e-commerce team and campaign results to the product team and other stakeholders. Stay up-to-date with industry trends.'
      },
      {
        title: 'Product Feed Management',
        text: 'Oversee product feed management with a tech agency to enhance promotions on Google Shopping. Implement innovative product feed formats and monitor for errors with the tech agency and SEO expert.'
      }
    ],
    achievements: [
      '+30% CRM reactivation in Q1 2023',
      '+3000% ROAS on B2C SEA',
      'Over 2M in revenue ROAS on a Q3 coffee campaign',
      'Managed a budget of over CHF 2.9M in 2025 and CHF 2.6M in 2024'
    ]
  },
  {
    role: 'Digital Acquisition & E-Retail Project Manager',
    company: 'Nestlé Nespresso SA',
    location: 'Vevey, Vaud, Switzerland',
    period: 'Aug. 2019 — Feb. 2022 · 2 years 7 months',
    logo: 'img/logo-nespresso.webp',
    responsibilities: [
      {
        title: 'eRetail Management',
        text: 'Manage Nespresso\'s eRetail presence by ensuring visibility of national promotions across trade digital areas. Collaborate with marketing and Key Account Management teams to define a qualitative media and planning strategy throughout the year. Brief clients such as Fust, MediaMarkt, Microspot, Digitec Galaxus, Nettoshop, Brack, and Interdiscount.ch. Coordinate with agencies to produce eRetail assets while managing each retailer\'s technical constraints.'
      },
      {
        title: 'Omnichannel Presence',
        text: 'Ensure consistent quality and visibility of Nespresso boutiques across digital touchpoints. Create and maintain a dedicated landing page for store information, coordinate updates on the mobile app, and lead activities related to Google My Business (GMB).'
      },
      {
        title: 'Acquisition Campaigns',
        text: 'Lead impactful acquisition campaigns across media and offline channels, collaborating closely with external partners and media agencies to maximize reach and performance.'
      }
    ],
    achievements: [
      'Creation of 5 new brand pages at Nespresso e-retailers',
      'Led the creation of 72 N-Points (order terminals) in Google My Business',
      'Led an acquisition campaign with a third-party partner achieving -15% cost/acquisition vs previous year',
      'Successfully launched the Nespresso Store Locator following an agency RFP'
    ]
  },
  {
    role: 'Digital Marketing Manager (80%)',
    company: 'FirstPoint Digital Agency',
    location: 'Lausanne Area, Switzerland',
    period: 'Aug. 2018 — Jul. 2019 · 1 year',
    logo: 'img/logo-firstpoint.webp',
    responsibilities: [
      {
        title: 'Client Account Management',
        text: 'Oversee client accounts for comprehensive digital strategy management, primarily focusing on Search Engine Advertising (SEA) and SEO, alongside paid social marketing and Google Display Ads, including programmatic campaigns.'
      },
      {
        title: 'Tailored Offers & Strategies',
        text: 'Develop tailored offers and strategies aligned with clients\' goals and budget constraints.'
      },
      {
        title: 'Reporting & Follow-Up',
        text: 'Deliver detailed monthly reports, conducting follow-up sessions to provide recommendations and ensure performance aligns with predefined goals.'
      },
      {
        title: 'Paid Advertising Ownership',
        text: 'Assume responsibility for end-to-end management and optimization of paid advertising accounts for both B2B and B2C companies.'
      }
    ],
    achievements: [
      'Management of 15 client accounts during the year',
      'Successfully launched the visibility of a new actor in the Swiss market with paid advertising (SEA, display, SEM) and organic advertising (SEO, UX optimization, social media calendar presence)',
      'Generated a +1000% ROAS for an actor in the agro-industrial industry'
    ]
  },
  {
    role: 'Digital Marketing & Visual Communication Assistant',
    company: 'Batmaid — Vanguard Internet SA',
    location: 'Lausanne Region, Switzerland',
    period: 'Nov. 2017 — Mar. 2018 · 5 months',
    logo: 'img/logo-batmaid.webp',
    responsibilities: [
      {
        title: 'Graphic Design & Content Marketing',
        text: 'Design and create communication content for Batmaid and define the associated content marketing strategy.'
      },
      {
        title: 'Social Media Management',
        text: 'Monitor the Instagram and Facebook accounts across both paid and organic activity.'
      },
      {
        title: 'Email Marketing',
        text: 'Create and send newsletters and email marketing campaigns to the customer database, based on novelties and promotions.'
      },
      {
        title: 'Reporting & Analytics',
        text: 'Use Google Ads and Google Analytics to report on campaign performance.'
      },
      {
        title: 'Event Organization',
        text: 'Organize events for the brand.'
      },
      {
        title: 'Group Brands Support',
        text: 'Work in parallel for businesses owned by Andreas Schollin-Borg, including Avengarde, Gotham Coworking, Hotel Bristol and Skyblue Club in Verbier, covering graphic design, event strategy and digital event visibility management.'
      }
    ],
    achievements: []
  },
  {
    role: 'Earlier creative positions',
    company: 'Independent · Agence Hémisphère · CERN · EcoVisuel · SAWI · Polycom · Chopard',
    location: 'Geneva & Lausanne regions, Switzerland',
    period: 'Jun. 2011 — Sep. 2017',
    logo: '',
    responsibilities: [
      {
        title: 'Graphic Designer — Freelance, Independent',
        text: 'Dec. 2014 — Sep. 2017 · 2 years 10 months'
      },
      {
        title: 'Junior Art Director, Agence Hémisphère',
        text: 'Jan. 2017 — May 2017 · 5 months · Geneva Region, Switzerland'
      },
      {
        title: 'CERN CMS Contest, CERN',
        text: 'Oct. 2016 · 1 month · Geneva Region, Switzerland. Contest: 1st place obtained.'
      },
      {
        title: 'Graphic Designer Intern, EcoVisuel — Agence de Communication Responsable',
        text: 'Apr. 2016 — Jun. 2016 · 3 months · Geneva Region, Switzerland'
      },
      {
        title: 'Workshop Consultant as Graphic Designer for Pilz Agency, SAWI — Centre suisse d’enseignement du marketing',
        text: 'Oct. 2015 · 1 month · Lausanne Region, Switzerland. Worked with professionals from the SAWI Group and Pilz agency on the Spiralps brand. 1st place obtained.'
      },
      {
        title: 'Interdisciplinary Workshop — Graphic Designer, Polycom',
        text: '2015 · Less than one year'
      },
      {
        title: 'Jewelry Designer, Chopard',
        text: 'Jun. 2011 · 1 month · Geneva Region, Switzerland. 1-week internship: jewellery design.'
      }
    ],
    achievements: []
  }
];

export const TOOL_FAMILIES: readonly ToolFamily[] = [
  {
    title: 'Digital media',
    tools: [
      'DV360',
      'Google Ads',
      'LinkedIn Campaign Manager',
      'Meta Business Manager',
      'Microsoft Advertising',
      'Pinterest Ads',
      'SA360',
      'Snapchat BM'
    ]
  },
  {
    title: 'Analytics & reporting',
    tools: [
      'ContentSquare',
      'GA4',
      'Looker Studio',
      'Power BI'
    ]
  },
  {
    title: 'PM, CMS, CDP & platforms',
    tools: [
      'Adobe Experience Platform',
      'Figma',
      'Google My Business',
      'Google Tag Manager',
      'Jira',
      'Salesforce Commerce Cloud (SFCC)',
      'SFCC Page Designer',
      'Sprinklr',
      'Trello'
    ]
  },
  {
    title: 'Adobe Creative Suite',
    tools: [
      'Illustrator',
      'InDesign',
      'Photoshop',
      'Premiere Pro'
    ]
  },
  {
    title: 'Microsoft 365',
    tools: [
      'Excel',
      'OneNote',
      'PowerPoint',
      'Word'
    ]
  }
];

export const SOFT_SKILLS: readonly string[] = [
  'Analytical mindset',
  'Business result mindset',
  'Digital first & UX',
  'Multi-Tasking',
  'Project Management',
  'Strong Communicator'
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
    period: 'Final work certificate',
    issued: 'Aug. 2019 — May 2025 · La Tour-de-Peilz, May 31, 2025',
    pages: 2,
    file: 'certificates/nespresso-final-work-certificate-2025.pdf',
    qualities: [
      'Clear communication',
      'Collaboration and credibility',
      'Initiative and flexibility',
      'Rational and precise work',
      'Stress resistance',
      'Strong professional knowledge'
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
      'Credible presence',
      'Enthusiasm and commitment',
      'Exemplary team player',
      'Meticulously prepared projects',
      'Outstanding performance',
      'Proven expertise'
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
      'Adaptability',
      'Calm under challenging circumstances',
      'Confidence and credibility',
      'Continuous learning',
      'Recognised expertise',
      'Timely communication'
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

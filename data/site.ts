export type SkillLevel = 'Advanced' | 'Working' | 'Foundational';

export type Skill = {
  name: string;
  level: SkillLevel;
  description: string;
};

export type SkillCategory = {
  name: string;
  icon: string;
  description: string;
  skills: Skill[];
};

export type Experience = {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
};

export type Service = {
  slug: string;
  title: string;
  icon: string;
  description: string;
  useCases: string[];
  benefits: string[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  industry: string;
  summary: string;
  problem: string;
  objective: string;
  role: string;
  technologies: string[];
  strategy: string[];
  implementation: string[];
  results: string[];
  challenges: string[];
  lessons: string[];
  liveUrl: string;
  githubUrl: string;
  relatedServices: string[];
  featured: boolean;
};

export type Achievement = {
  title: string;
  description: string;
  status: 'Verified' | 'Add verified details';
};

export type Testimonial = {
  name: string;
  designation: string;
  company: string;
  project: string;
  testimonial: string;
  image: string;
  url: string;
  isPlaceholder: true;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string | null;
  updatedAt: string | null;
  isDraft: boolean;
  sections: BlogSection[];
};

export const siteConfig = {
  name: 'Deepanshu Kumar Prajapati',
  shortName: 'Deepanshu Prajapati',
  title: 'Entrepreneur, Developer and Technology Consultant',
  description:
    'Personal portfolio of Deepanshu Kumar Prajapati, founder of Scallar IT Solution, web developer, AI and automation enthusiast, digital marketing strategist and technology consultant in India.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  location: 'India',
  profileImage: '/images/profile-placeholder.svg',
  expectedProfileImage:
    '/images/deepanshu-kumar-prajapati.webp',
  profileAlt:
    'Deepanshu Kumar Prajapati – Entrepreneur, Developer and Founder of Scallar IT Solution',
  resumePath:
    '/resume/deepanshu-kumar-prajapati-resume.pdf',
  linkedin:
    'https://www.linkedin.com/in/deepanshu-kumar-prajapati-093a03238/',
  github: process.env.NEXT_PUBLIC_GITHUB_URL || '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  phone: process.env.NEXT_PUBLIC_PHONE || '',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || '',
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL || '',
  company: {
    name: 'Scallar IT Solution',
    url: process.env.NEXT_PUBLIC_SCALLAR_URL || '',
    logo: '/images/scallar-logo-placeholder.svg',
  },
  roles: [
    'Entrepreneur',
    'Founder',
    'Full-Stack Web Developer',
    'AI and Automation Enthusiast',
    'Digital Marketing Strategist',
    'Technology Consultant',
  ],
  keywords: [
    'Deepanshu Kumar Prajapati',
    'Deepanshu Prajapati portfolio',
    'Deepanshu Kumar developer',
    'Founder of Scallar IT Solution',
    'Web developer in India',
    'Next.js developer in India',
    'AI automation consultant',
    'AI chatbot developer',
    'AI voice agent developer',
    'Digital marketing strategist',
    'SEO consultant in India',
    'Technology consultant',
    'Website development consultant',
    'Business automation expert',
    'B.Tech CSE AIML portfolio',
    'Entrepreneur and web developer',
  ],
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Skills', href: '/skills' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  institution: 'Galgotias University',
  period: 'Add verified study period',
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Natural Language Processing',
    'Data Analytics',
    'Web Technologies',
    'Software Development',
    'Cloud Computing',
    'Generative AI',
    'Business applications of technology',
  ],
};

export const experience: Experience[] = [
  {
    role: 'Founder',
    organization: 'Scallar IT Solution',
    period: 'Add verified date range',
    location: 'India',
    summary:
      'Founded a technology and digital solutions venture focused on practical business outcomes across development, automation, marketing and consulting.',
    responsibilities: [
      'Founded and developed a technology and digital solutions company.',
      'Managed client acquisition, requirement analysis, proposals, delivery and support.',
      'Led projects involving websites, applications, SEO, advertising, AI automation, chatbots, voice agents and CRM integrations.',
      'Coordinated developers, designers, marketing professionals, interns and external collaborators.',
      'Created scalable service packages for businesses across multiple industries.',
      'Worked directly with clients to convert business requirements into practical digital solutions.',
    ],
  },
  {
    role: 'Website Developer and Canva Designer Intern',
    organization: 'Numerique Diginautix Pvt. Ltd.',
    period: 'Add verified date range',
    location: 'Add verified location',
    summary:
      'Supported responsive website implementation and client-oriented visual communication.',
    responsibilities: [
      'Contributed to website development and responsive interface creation.',
      'Prepared Canva-based marketing and communication assets.',
      'Collaborated with team members on client-focused deliverables.',
      'Applied visual consistency across web and promotional materials.',
      'Translated requirements into practical design and development tasks.',
    ],
  },
  {
    role: 'Digital Marketing and Advertising',
    organization: 'Independent and collaborative projects',
    period: 'Add verified date range',
    location: 'India',
    summary:
      'Worked on measurable acquisition systems rather than isolated campaign activity.',
    responsibilities: [
      'Supported Google Ads and Meta Ads campaign planning.',
      'Implemented landing-page and conversion-tracking improvements.',
      'Prepared performance reports and optimization recommendations.',
      'Connected advertising activity with website and lead-generation goals.',
    ],
  },
  {
    role: 'SEO and Local Growth Projects',
    organization: 'Multiple industries',
    period: 'Add verified date range',
    location: 'India',
    summary:
      'Worked across technical SEO, local search visibility and content architecture.',
    responsibilities: [
      'Audited websites for technical, on-page and local SEO issues.',
      'Improved site structure, metadata, internal links and local relevance.',
      'Supported Google Business Profile optimization.',
      'Prepared practical roadmaps tied to business priorities.',
    ],
  },
  {
    role: 'AI and Automation Projects',
    organization: 'Independent and Scallar initiatives',
    period: 'Add verified date range',
    location: 'India',
    summary:
      'Explored and implemented useful AI-assisted workflows for customer service, operations and lead handling.',
    responsibilities: [
      'Designed chatbot and voice-agent concepts for business use cases.',
      'Mapped repetitive processes suitable for automation.',
      'Connected APIs, CRM systems and messaging workflows.',
      'Evaluated AI tools based on reliability and business value.',
    ],
  },
  {
    role: 'Freelance Technology Consulting',
    organization: 'Independent',
    period: 'Add verified date range',
    location: 'India',
    summary:
      'Helped businesses clarify requirements and choose appropriate digital solutions.',
    responsibilities: [
      'Conducted requirement discovery and solution planning.',
      'Prepared technical and commercial proposals.',
      'Advised on web, automation, analytics and growth technology.',
      'Coordinated delivery across technical and non-technical stakeholders.',
    ],
  },
];

function skill(
  name: string,
  level: SkillLevel,
  description: string
): Skill {
  return { name, level, description };
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Web Development',
    icon: 'Code2',
    description:
      'Fast, responsive and maintainable web experiences built around business goals.',
    skills: [
      skill('HTML5', 'Advanced', 'Semantic and accessible document structure.'),
      skill('CSS3', 'Advanced', 'Responsive layout, design systems and animation.'),
      skill('JavaScript', 'Advanced', 'Modern browser APIs and application logic.'),
      skill('TypeScript', 'Working', 'Type-safe components, models and integrations.'),
      skill('React', 'Working', 'Composable user interfaces and client-side interactions.'),
      skill('Next.js', 'Working', 'App Router, server rendering, metadata and deployment.'),
      skill('Tailwind CSS', 'Working', 'Utility-driven responsive design systems.'),
      skill('Responsive Web Design', 'Advanced', 'Mobile-first layouts across devices.'),
      skill('REST API Integration', 'Working', 'Secure connection to external platforms.'),
      skill('Git and GitHub', 'Working', 'Version control and collaborative delivery.'),
      skill('Vercel', 'Working', 'Preview, production and edge deployments.'),
      skill('AWS', 'Foundational', 'Cloud hosting and infrastructure fundamentals.'),
      skill('Performance Optimization', 'Working', 'Core Web Vitals and asset optimization.'),
    ],
  },
  {
    name: 'Artificial Intelligence and Automation',
    icon: 'Bot',
    description:
      'Practical AI and workflow systems designed to reduce manual effort and improve response speed.',
    skills: [
      skill('Artificial Intelligence', 'Working', 'Applied AI concepts and solution evaluation.'),
      skill('Machine Learning fundamentals', 'Foundational', 'Core models, data and evaluation concepts.'),
      skill('Generative AI', 'Working', 'Content, reasoning and workflow augmentation.'),
      skill('AI Chatbots', 'Working', 'Customer support and lead-qualification experiences.'),
      skill('AI Voice Agents', 'Working', 'Conversational voice workflow design.'),
      skill('Workflow Automation', 'Working', 'Trigger, action and exception mapping.'),
      skill('n8n', 'Working', 'Low-code workflow orchestration and integrations.'),
      skill('CRM Automation', 'Working', 'Lead routing, follow-up and status synchronization.'),
      skill('WhatsApp Automation', 'Working', 'Message flows and business-process integration.'),
      skill('API Integration', 'Working', 'Connecting platforms and exchanging structured data.'),
      skill('Prompt Engineering', 'Working', 'Reliable task framing and output constraints.'),
      skill('Business Process Automation', 'Working', 'Operational mapping and automation planning.'),
    ],
  },
  {
    name: 'Digital Marketing',
    icon: 'TrendingUp',
    description:
      'Search, advertising and analytics systems that connect visibility with qualified business action.',
    skills: [
      skill('Search Engine Optimization', 'Working', 'Technical, content and authority foundations.'),
      skill('Technical SEO', 'Working', 'Crawlability, rendering, metadata and performance.'),
      skill('Local SEO', 'Working', 'Location relevance and local discovery.'),
      skill('Google Business Profile', 'Working', 'Profile completeness and local conversion paths.'),
      skill('Google Ads', 'Working', 'Campaign structure, landing pages and measurement.'),
      skill('Meta Ads', 'Working', 'Audience, creative and funnel planning.'),
      skill('Social Media Marketing', 'Working', 'Channel-specific content and campaign planning.'),
      skill('Conversion Tracking', 'Working', 'Event and outcome measurement.'),
      skill('GA4', 'Working', 'Events, reports and acquisition analysis.'),
      skill('Google Tag Manager', 'Working', 'Managed tracking deployment.'),
      skill('Lead Generation', 'Working', 'Acquisition journeys and enquiry systems.'),
      skill('Landing Page Optimization', 'Working', 'Message, trust and conversion improvements.'),
      skill('Performance Reporting', 'Working', 'Clear reporting tied to business decisions.'),
    ],
  },
  {
    name: 'Business and Leadership',
    icon: 'BriefcaseBusiness',
    description:
      'Client-facing planning and delivery across technical, commercial and operational work.',
    skills: [
      skill('Entrepreneurship', 'Working', 'Service creation and venture development.'),
      skill('Client Communication', 'Advanced', 'Discovery, expectation setting and updates.'),
      skill('Project Management', 'Working', 'Scope, priorities, dependencies and delivery.'),
      skill('Requirement Analysis', 'Advanced', 'Turning business needs into clear specifications.'),
      skill('Sales and Negotiation', 'Working', 'Value communication and commercial alignment.'),
      skill('Proposal Development', 'Working', 'Structured scope, deliverables and assumptions.'),
      skill('Team Coordination', 'Working', 'Cross-functional ownership and collaboration.'),
      skill('Service Strategy', 'Working', 'Packaging capabilities around customer needs.'),
      skill('Business Development', 'Working', 'Opportunity identification and relationship building.'),
      skill('Problem Solving', 'Advanced', 'Practical decisions under constraints.'),
    ],
  },
];

export const services: Service[] = [
  {
    slug: 'website-development',
    title: 'Website and Web Application Development',
    icon: 'MonitorSmartphone',
    description:
      'Responsive, fast and maintainable websites or applications designed around clear customer journeys.',
    useCases: ['Company websites', 'Client portals', 'Lead-generation platforms'],
    benefits: ['Professional digital presence', 'Scalable architecture', 'Improved usability'],
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    icon: 'ShoppingCart',
    description:
      'Commerce experiences that make product discovery, trust and purchasing straightforward.',
    useCases: ['Product catalogues', 'Online stores', 'Custom commerce workflows'],
    benefits: ['Clear buying journeys', 'Operational integration', 'Mobile-first experience'],
  },
  {
    slug: 'mobile-application-solutions',
    title: 'Mobile Application Solutions',
    icon: 'Smartphone',
    description:
      'Planning and implementation support for mobile-first products and connected business applications.',
    useCases: ['Customer applications', 'Internal tools', 'Service-booking solutions'],
    benefits: ['Improved accessibility', 'Consistent workflows', 'Connected data'],
  },
  {
    slug: 'ai-chatbots',
    title: 'AI Chatbot Development',
    icon: 'MessageSquareText',
    description:
      'Conversational systems for support, qualification, information access and guided customer journeys.',
    useCases: ['FAQ support', 'Lead qualification', 'Internal knowledge access'],
    benefits: ['Faster responses', 'Consistent information', 'Reduced repetitive work'],
  },
  {
    slug: 'ai-voice-agents',
    title: 'AI Voice Agent Development',
    icon: 'AudioLines',
    description:
      'Voice automation concepts and integrations for structured inbound and outbound conversations.',
    useCases: ['Appointment handling', 'Lead follow-up', 'Service enquiries'],
    benefits: ['Extended availability', 'Structured conversations', 'Operational visibility'],
  },
  {
    slug: 'whatsapp-automation',
    title: 'WhatsApp and Business Automation',
    icon: 'Workflow',
    description:
      'Automated workflows connecting customer messages, internal actions and business systems.',
    useCases: ['Lead routing', 'Status updates', 'Follow-up sequences'],
    benefits: ['Reduced manual work', 'Faster hand-offs', 'Consistent processes'],
  },
  {
    slug: 'crm-api-integration',
    title: 'CRM and API Integration',
    icon: 'Cable',
    description:
      'Secure connections between websites, CRMs, marketing tools and operational platforms.',
    useCases: ['Lead synchronization', 'Custom API connections', 'Data hand-offs'],
    benefits: ['Fewer data silos', 'Improved accuracy', 'Better reporting'],
  },
  {
    slug: 'seo',
    title: 'SEO and Local SEO',
    icon: 'SearchCheck',
    description:
      'Technical and local search improvements grounded in relevance, usability and maintainable content.',
    useCases: ['Technical audits', 'Local visibility', 'Content architecture'],
    benefits: ['Improved discoverability', 'Stronger site foundations', 'Clear optimization roadmap'],
  },
  {
    slug: 'paid-advertising',
    title: 'Google Ads and Meta Ads',
    icon: 'MousePointerClick',
    description:
      'Campaign and landing-page systems designed around measurable customer actions.',
    useCases: ['Search campaigns', 'Lead campaigns', 'Retargeting journeys'],
    benefits: ['Clear measurement', 'More relevant traffic', 'Improved campaign learning'],
  },
  {
    slug: 'google-business-profile',
    title: 'Google Business Profile Optimization',
    icon: 'MapPinned',
    description:
      'Profile, category, service and conversion-path improvements for local businesses.',
    useCases: ['Local service companies', 'Healthcare locations', 'Hospitality businesses'],
    benefits: ['Clearer local presence', 'Better customer information', 'Stronger enquiry paths'],
  },
  {
    slug: 'analytics-reporting',
    title: 'Data Analytics and Reporting',
    icon: 'ChartNoAxesCombined',
    description:
      'Practical dashboards and reports that connect activity with decisions.',
    useCases: ['Marketing reports', 'Website analytics', 'Operational dashboards'],
    benefits: ['Shared visibility', 'Faster decisions', 'Consistent measurement'],
  },
  {
    slug: 'technology-consulting',
    title: 'Technology Consulting',
    icon: 'Lightbulb',
    description:
      'Independent planning support for selecting, scoping and implementing appropriate digital systems.',
    useCases: ['Solution discovery', 'Architecture planning', 'Vendor evaluation'],
    benefits: ['Clearer priorities', 'Reduced implementation risk', 'Business-aligned technology'],
  },
];

export const projects: Project[] = [
  {
    slug: 'scallar-it-solution',
    name: 'Scallar IT Solution',
    category: 'Business Solutions',
    industry: 'Technology and professional services',
    summary:
      'Personal venture and integrated technology-services platform founded by Deepanshu.',
    problem:
      'Small and growing businesses often coordinate separate providers for development, marketing, automation and analytics, creating fragmented delivery.',
    objective:
      'Build a practical service platform that connects technology implementation with measurable business needs.',
    role:
      'Founder, solution strategist, client lead and technical delivery contributor.',
    technologies: ['Next.js', 'TypeScript', 'Automation', 'SEO', 'Analytics'],
    strategy: [
      'Package services around customer problems rather than isolated technical tasks.',
      'Create repeatable discovery, proposal and delivery workflows.',
      'Coordinate development, design, marketing and automation capabilities.',
    ],
    implementation: [
      'Defined integrated service categories and client-delivery processes.',
      'Developed technical and marketing solution concepts.',
      'Managed requirements, proposals, execution and client communication.',
    ],
    results: [
      '[Add verified projects delivered]',
      '[Add verified client or industry coverage]',
      '[Add verified operational result]',
    ],
    challenges: [
      'Balancing founder responsibilities with hands-on technical work.',
      'Maintaining consistent delivery across different service categories.',
    ],
    lessons: [
      'Clear problem definition is more valuable than adding unnecessary technology.',
      'Service quality depends on expectation setting as much as implementation.',
    ],
    liveUrl: '',
    githubUrl: '',
    relatedServices: [
      'Website and Web Application Development',
      'AI Chatbot Development',
      'Technology Consulting',
    ],
    featured: true,
  },
  {
    slug: 'gr-solution',
    name: 'GR Solution',
    category: 'Web Development',
    industry: 'TV repair and local services',
    summary:
      'Website development, landing-page optimization, Next.js migration, technical SEO and lead-generation work for Delhi NCR.',
    problem:
      'The service needed a faster, clearer and more search-friendly digital experience across multiple local service areas.',
    objective:
      'Improve technical foundations, service-page usability and enquiry paths without making unsupported ranking claims.',
    role:
      'Website developer, technical SEO contributor and digital lead-generation strategist.',
    technologies: ['Next.js', 'TypeScript', 'Technical SEO', 'GA4', 'Google Ads'],
    strategy: [
      'Map high-intent services and service locations.',
      'Improve page hierarchy, trust elements and enquiry actions.',
      'Plan migration while preserving useful URLs and metadata.',
    ],
    implementation: [
      'Created responsive service and landing-page structures.',
      'Prepared technical SEO and redirect recommendations.',
      'Connected advertising and conversion-measurement requirements.',
    ],
    results: [
      '[Add verified traffic improvement]',
      '[Add verified lead growth]',
      '[Add verified performance score]',
    ],
    challenges: [
      'Organizing many local service combinations without creating duplicate pages.',
      'Balancing conversion content with natural search-focused copy.',
    ],
    lessons: [
      'Local landing pages need genuine service relevance.',
      'Migration planning should begin before development is complete.',
    ],
    liveUrl: '',
    githubUrl: '',
    relatedServices: [
      'Website and Web Application Development',
      'SEO and Local SEO',
      'Google Ads and Meta Ads',
    ],
    featured: true,
  },
  {
    slug: 'dayal-hospitals',
    name: 'Dayal Hospitals',
    category: 'Web Development',
    industry: 'Healthcare',
    summary:
      'Healthcare website and digital-solution work focused on clarity, trust and accessible information.',
    problem:
      'Healthcare visitors need quick access to services, doctors, contact information and confidence-building details.',
    objective:
      'Structure a professional digital experience that makes critical information easier to find.',
    role:
      'Web development and digital-solution contributor.',
    technologies: ['Responsive Web Design', 'SEO', 'Analytics'],
    strategy: [
      'Prioritize patient information and contact journeys.',
      'Use accessible hierarchy and readable content structures.',
      'Plan metadata and service pages around genuine healthcare information.',
    ],
    implementation: [
      'Developed responsive page concepts.',
      'Structured service, facility and contact information.',
      'Prepared optimization recommendations.',
    ],
    results: [
      '[Add verified usability outcome]',
      '[Add verified performance score]',
      '[Add verified enquiry improvement]',
    ],
    challenges: ['Presenting detailed information without overwhelming visitors.'],
    lessons: ['Healthcare design benefits from restraint, clarity and accessibility.'],
    liveUrl: '',
    githubUrl: '',
    relatedServices: ['Website and Web Application Development', 'SEO and Local SEO'],
    featured: true,
  },
  {
    slug: 'aarsi-apparel',
    name: 'Aarsi Apparel',
    category: 'Web Development',
    industry: 'Fashion and e-commerce',
    summary:
      'Fashion and e-commerce digital-presence work combining product presentation with usable buying journeys.',
    problem:
      'Fashion products require strong visual presentation without compromising navigation or mobile performance.',
    objective:
      'Create a coherent brand and commerce experience suitable for product discovery.',
    role:
      'Web and e-commerce solution contributor.',
    technologies: ['E-commerce', 'Responsive Design', 'Analytics'],
    strategy: [
      'Organize product discovery around clear collections.',
      'Balance imagery with performance.',
      'Create visible trust and purchase actions.',
    ],
    implementation: [
      'Prepared responsive commerce layouts.',
      'Structured product, collection and brand content.',
      'Planned conversion measurement.',
    ],
    results: [
      '[Add verified conversion result]',
      '[Add verified performance score]',
      '[Add verified engagement result]',
    ],
    challenges: ['Maintaining visual impact on slower mobile connections.'],
    lessons: ['Product photography and page speed must be planned together.'],
    liveUrl: '',
    githubUrl: '',
    relatedServices: ['E-commerce Development', 'Data Analytics and Reporting'],
    featured: true,
  },
  {
    slug: 'jmk-solutions',
    name: 'JMK Solutions',
    category: 'Business Solutions',
    industry: 'CCTV and electronics services',
    summary:
      'Digital solutions for presenting security, CCTV and electronics services professionally.',
    problem:
      'Technical service offerings needed clearer explanations and stronger enquiry paths.',
    objective:
      'Translate technical capabilities into business and customer benefits.',
    role:
      'Digital-solution and website contributor.',
    technologies: ['Web Development', 'Local SEO', 'Lead Generation'],
    strategy: [
      'Group services by customer problem.',
      'Use simple explanations for technical offerings.',
      'Create direct quotation and contact actions.',
    ],
    implementation: [
      'Structured service content and responsive layouts.',
      'Prepared local-search recommendations.',
      'Improved calls to action.',
    ],
    results: [
      '[Add verified enquiry result]',
      '[Add verified local visibility result]',
    ],
    challenges: ['Explaining technical services to non-technical buyers.'],
    lessons: ['Service pages convert better when they answer practical buyer questions.'],
    liveUrl: '',
    githubUrl: '',
    relatedServices: ['Website and Web Application Development', 'SEO and Local SEO'],
    featured: false,
  },
  {
    slug: 'puru-buildtech',
    name: 'Puru Buildtech',
    category: 'Web Development',
    industry: 'Construction and interiors',
    summary:
      'Construction and interior-service website and branding work.',
    problem:
      'The business needed a credible way to present varied construction and interior capabilities.',
    objective:
      'Create a clear portfolio-led experience with strong service and consultation journeys.',
    role:
      'Website and branding contributor.',
    technologies: ['Web Design', 'Brand Systems', 'SEO'],
    strategy: [
      'Create a visual hierarchy for services and completed work.',
      'Use clear consultation actions.',
      'Build confidence through process and capability content.',
    ],
    implementation: [
      'Developed service and portfolio layouts.',
      'Prepared brand-consistent visual elements.',
      'Structured contact and enquiry paths.',
    ],
    results: [
      '[Add verified project-view result]',
      '[Add verified enquiry result]',
    ],
    challenges: ['Presenting broad services without appearing unfocused.'],
    lessons: ['Strong categorization helps service companies communicate breadth.'],
    liveUrl: '',
    githubUrl: '',
    relatedServices: ['Website and Web Application Development', 'Technology Consulting'],
    featured: false,
  },
  {
    slug: 'divtech-facilities',
    name: 'Divtech Facilities',
    category: 'SEO',
    industry: 'Pest control and local services',
    summary:
      'Local SEO, Google Business Profile and website-audit work for a pest-control business.',
    problem:
      'The local business needed a clearer discovery and enquiry strategy across its website and business profile.',
    objective:
      'Identify practical technical, local and conversion improvements.',
    role:
      'Local SEO and website-audit contributor.',
    technologies: ['Local SEO', 'Google Business Profile', 'Technical Audit'],
    strategy: [
      'Review website, profile and local relevance signals together.',
      'Prioritize fixes by impact and implementation effort.',
      'Align services and locations with real operating coverage.',
    ],
    implementation: [
      'Prepared website and profile audit findings.',
      'Recommended metadata, content and conversion improvements.',
      'Outlined local citation and review-management actions.',
    ],
    results: [
      '[Add verified local visibility improvement]',
      '[Add verified call or enquiry growth]',
    ],
    challenges: ['Avoiding low-value location-page duplication.'],
    lessons: ['Local SEO works best when website and profile information remain consistent.'],
    liveUrl: '',
    githubUrl: '',
    relatedServices: [
      'SEO and Local SEO',
      'Google Business Profile Optimization',
    ],
    featured: false,
  },
  {
    slug: 'hotel-monark',
    name: 'Hotel Monark',
    category: 'Web Development',
    industry: 'Hospitality',
    summary:
      'Professional hospitality website concept and implementation.',
    problem:
      'Prospective guests need useful property information, visual confidence and direct contact or booking actions.',
    objective:
      'Create a refined, mobile-friendly hospitality experience.',
    role:
      'Website concept and implementation contributor.',
    technologies: ['Next.js', 'Responsive Design', 'SEO'],
    strategy: [
      'Lead with property value and essential guest information.',
      'Create clear room, amenity and location sections.',
      'Keep booking and contact actions visible.',
    ],
    implementation: [
      'Designed responsive hospitality layouts.',
      'Structured room and amenity content.',
      'Prepared technical and on-page SEO foundations.',
    ],
    results: [
      '[Add verified booking-enquiry result]',
      '[Add verified performance score]',
    ],
    challenges: ['Balancing large photography with mobile performance.'],
    lessons: ['Hospitality pages need both emotional appeal and practical detail.'],
    liveUrl: '',
    githubUrl: '',
    relatedServices: ['Website and Web Application Development', 'SEO and Local SEO'],
    featured: false,
  },
  {
    slug: 'newonlab',
    name: 'NewOnLab',
    category: 'SEO',
    industry: 'Technology',
    summary:
      'Large-scale SEO, website architecture and Next.js migration strategy.',
    problem:
      'A larger content footprint required a maintainable information architecture and careful migration planning.',
    objective:
      'Prepare a scalable structure that supports search discovery, performance and future publishing.',
    role:
      'Technical SEO and migration-strategy contributor.',
    technologies: ['Next.js', 'Technical SEO', 'Information Architecture'],
    strategy: [
      'Inventory content and map search intent.',
      'Define route, taxonomy and internal-linking rules.',
      'Plan redirects, canonicalization and launch validation.',
    ],
    implementation: [
      'Prepared architecture and migration recommendations.',
      'Defined metadata and indexing controls.',
      'Outlined post-launch technical checks.',
    ],
    results: [
      '[Add verified indexed-page result]',
      '[Add verified organic traffic improvement]',
      '[Add verified performance score]',
    ],
    challenges: ['Preserving useful equity while reorganizing content at scale.'],
    lessons: ['Migration success depends on content inventory and redirect discipline.'],
    liveUrl: '',
    githubUrl: '',
    relatedServices: [
      'Website and Web Application Development',
      'SEO and Local SEO',
      'Technology Consulting',
    ],
    featured: true,
  },
];

export const achievements: Achievement[] = [
  {
    title: 'Founded Scallar IT Solution',
    description:
      'Built a multidisciplinary technology and digital-solutions venture.',
    status: 'Verified',
  },
  {
    title: 'Cross-industry project experience',
    description:
      'Worked on solutions for healthcare, real estate, local services, hospitality, education, construction, e-commerce and professional services.',
    status: 'Verified',
  },
  {
    title: 'End-to-end client delivery',
    description:
      'Managed discovery, proposals, communication, implementation and ongoing support.',
    status: 'Verified',
  },
  {
    title: 'Technical and business integration',
    description:
      'Combined web development, automation, SEO, advertising and analytics in practical client work.',
    status: 'Verified',
  },
  {
    title: 'Certifications and awards',
    description:
      'Add verified certifications, issuing organizations, credential URLs and dates.',
    status: 'Add verified details',
  },
  {
    title: 'Research, hackathons and presentations',
    description:
      'Add verified research papers, hackathons, conference work or public presentations.',
    status: 'Add verified details',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Placeholder client name',
    designation: 'Placeholder designation',
    company: 'Placeholder company',
    project: 'Add verified project',
    testimonial:
      'Placeholder testimonial. Replace this record with written client approval before publishing it as a real review.',
    image: '/images/profile-placeholder.svg',
    url: '',
    isPlaceholder: true,
  },
  {
    name: 'Placeholder collaborator',
    designation: 'Placeholder designation',
    company: 'Placeholder organization',
    project: 'Add verified collaboration',
    testimonial:
      'Placeholder testimonial. Do not represent this content as an authentic review.',
    image: '/images/profile-placeholder.svg',
    url: '',
    isPlaceholder: true,
  },
];

function createPost(
  slug: string,
  title: string,
  description: string,
  category: string,
  sections: BlogSection[]
): BlogPost {
  return {
    slug,
    title,
    description,
    category,
    publishedAt: null,
    updatedAt: null,
    isDraft: true,
    sections,
  };
}

export const blogPosts: BlogPost[] = [
  createPost(
    'ai-automation-for-small-businesses',
    'How AI Automation Can Help Small Businesses Scale',
    'A practical framework for choosing automation opportunities without adding unnecessary complexity.',
    'Artificial Intelligence',
    [
      {
        heading: 'Start with the repetitive work',
        paragraphs: [
          'Useful automation begins with a visible operational problem. Repeated data entry, lead routing, appointment reminders and status updates are often better starting points than an ambitious autonomous system.',
          'The first objective should be a reliable workflow with clear ownership and exception handling.',
        ],
      },
      {
        heading: 'Choose measurable outcomes',
        paragraphs: [
          'A small business should define what better means before selecting a tool. That may include faster response time, fewer missed enquiries or more consistent records.',
        ],
        bullets: [
          'Document the current process.',
          'Estimate frequency and manual effort.',
          'Identify errors and exceptions.',
          'Test one controlled workflow.',
        ],
      },
      {
        heading: 'Keep people in the loop',
        paragraphs: [
          'Human review remains important when a decision affects customers, payments, safety or reputation. Automation should make responsible work easier rather than hide uncertain decisions.',
        ],
      },
    ]
  ),
  createPost(
    'fast-seo-friendly-local-business-website',
    'Why Local Businesses Need a Fast and SEO-Friendly Website',
    'How performance, local relevance and clear enquiry paths work together.',
    'SEO',
    [
      {
        heading: 'The website is part of the service experience',
        paragraphs: [
          'A local customer often visits a website to answer a small number of questions: whether the service is relevant, whether the provider serves the location, whether the business appears credible and how to contact it.',
          'Slow pages or unclear content interrupt that decision.',
        ],
      },
      {
        heading: 'Technical quality supports discovery',
        paragraphs: [
          'Search-friendly rendering, descriptive titles, structured headings and accessible mobile layouts help search engines and people interpret a page.',
        ],
        bullets: [
          'Use one clear purpose per page.',
          'Keep contact actions visible.',
          'Compress and correctly size images.',
          'Maintain consistent business information.',
        ],
      },
      {
        heading: 'Local content should be genuine',
        paragraphs: [
          'Location pages should describe actual coverage, services and customer needs. Repeating the same paragraph across many place names creates little value.',
        ],
      },
    ]
  ),
  createPost(
    'nextjs-vs-traditional-html-business-seo',
    'Next.js vs Traditional HTML Websites for Business SEO',
    'A business-focused comparison of rendering, maintenance, performance and complexity.',
    'Web Development',
    [
      {
        heading: 'Both approaches can be search friendly',
        paragraphs: [
          'Search performance does not come from a framework name alone. Semantic HTML, useful content, crawlable links, metadata and performance remain important in either approach.',
        ],
      },
      {
        heading: 'When Next.js provides value',
        paragraphs: [
          'Next.js is useful when a website needs reusable content models, dynamic routes, application features, server rendering or a larger publishing workflow.',
        ],
        bullets: [
          'Structured project or article pages.',
          'Server-side integrations.',
          'Reusable design systems.',
          'Incremental expansion into application features.',
        ],
      },
      {
        heading: 'Avoid unnecessary complexity',
        paragraphs: [
          'A small static website may not need an application framework. The right decision depends on expected change, integration needs and the team maintaining the site.',
        ],
      },
    ]
  ),
  createPost(
    'google-business-profile-local-leads',
    'How Google Business Profile Helps Generate Local Leads',
    'Practical ways a complete and accurate business profile supports local customer journeys.',
    'Digital Marketing',
    [
      {
        heading: 'Accuracy creates confidence',
        paragraphs: [
          'Customers use business profiles to confirm services, hours, location, contact details and recent activity. Incomplete information creates uncertainty before a conversation begins.',
        ],
      },
      {
        heading: 'Connect the profile and website',
        paragraphs: [
          'The selected website page should continue the same promise as the profile. Service names, operating areas and contact details should remain consistent.',
        ],
        bullets: [
          'Use accurate primary and secondary categories.',
          'Describe real services.',
          'Publish useful updates where appropriate.',
          'Respond professionally to reviews.',
        ],
      },
      {
        heading: 'Measure customer actions',
        paragraphs: [
          'Calls, website visits, direction requests and enquiry submissions should be reviewed together. No single metric provides the complete picture.',
        ],
      },
    ]
  ),
  createPost(
    'building-technology-service-startup-as-student',
    'Building a Technology Service Startup as a Student',
    'Lessons about scope, communication, learning and responsible delivery.',
    'Entrepreneurship',
    [
      {
        heading: 'Learning and delivery happen together',
        paragraphs: [
          'Building a service venture while studying creates a demanding feedback loop. Academic concepts help with technical reasoning, while client work exposes operational and communication constraints.',
        ],
      },
      {
        heading: 'Scope is a leadership responsibility',
        paragraphs: [
          'A founder should not accept every feature simply because it is technically possible. Clear scope protects quality, timelines and client trust.',
        ],
        bullets: [
          'Write assumptions in proposals.',
          'Confirm responsibilities.',
          'Use staged approvals.',
          'Communicate risks early.',
        ],
      },
      {
        heading: 'Build repeatable systems',
        paragraphs: [
          'Templates for discovery, delivery, testing and reporting reduce avoidable variation and leave more time for solving the unique part of each project.',
        ],
      },
    ]
  ),
  createPost(
    'ai-voice-agent-use-cases',
    'AI Voice Agents: Practical Use Cases for Businesses',
    'Where voice automation may help and where human involvement remains essential.',
    'Automation',
    [
      {
        heading: 'Structured conversations are the best starting point',
        paragraphs: [
          'Voice automation is most suitable when the conversation follows a limited process such as confirming an appointment, gathering initial details or sharing a known status.',
        ],
      },
      {
        heading: 'Design for escalation',
        paragraphs: [
          'The system should identify uncertainty, sensitive situations and customer frustration, then transfer or schedule human assistance.',
        ],
        bullets: [
          'Disclose automated interaction where required.',
          'Protect personal information.',
          'Keep call objectives narrow.',
          'Review transcripts and failure patterns.',
        ],
      },
      {
        heading: 'Judge the complete workflow',
        paragraphs: [
          'A voice agent is only useful when the captured information reaches the correct system and a responsible person can act on it.',
        ],
      },
    ]
  ),
  createPost(
    'technical-seo-checklist-modern-websites',
    'Technical SEO Checklist for Modern Websites',
    'A maintainable checklist covering rendering, indexing, metadata, internal links and performance.',
    'SEO',
    [
      {
        heading: 'Confirm discovery and indexing',
        paragraphs: [
          'Important pages should be reachable through internal links, allowed by robots rules and represented accurately in the sitemap.',
        ],
        bullets: [
          'Review robots directives.',
          'Validate canonical URLs.',
          'Inspect redirects and status codes.',
          'Remove accidental noindex tags.',
        ],
      },
      {
        heading: 'Review rendering and metadata',
        paragraphs: [
          'Titles, descriptions, headings and meaningful content should be available in the rendered HTML. Dynamic pages need unique metadata derived from their content.',
        ],
      },
      {
        heading: 'Measure real user experience',
        paragraphs: [
          'Performance work should prioritize useful rendering, responsive interaction and layout stability instead of chasing a score without context.',
        ],
      },
    ]
  ),
  createPost(
    'lessons-building-scallar-it-solution',
    'Lessons Learned While Building Scallar IT Solution',
    'Founder lessons about multidisciplinary delivery, client communication and practical technology.',
    'Startup Lessons',
    [
      {
        heading: 'Integrated services require clear ownership',
        paragraphs: [
          'Development, marketing, analytics and automation can support one business goal, but each workstream still needs an owner, definition of done and shared timeline.',
        ],
      },
      {
        heading: 'Discovery prevents expensive assumptions',
        paragraphs: [
          'A detailed conversation about customers, operations and constraints frequently changes the recommended solution before implementation begins.',
        ],
        bullets: [
          'Clarify the business decision.',
          'Identify current tools.',
          'Define essential integrations.',
          'Agree on measurable acceptance criteria.',
        ],
      },
      {
        heading: 'Useful technology is contextual',
        paragraphs: [
          'A simpler website or workflow that a team can maintain may create more value than a sophisticated system that nobody confidently operates.',
        ],
      },
    ]
  ),
];

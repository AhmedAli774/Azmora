export interface ServiceItem {
  id: string;
  number: string;
  category: 'development' | 'marketing' | 'design';
  categoryLabel: string;
  title: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  tools: string[];
}

export interface CaseStudyItem {
  id: string;
  client: string;
  sector: string;
  year: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  image?: string;
  imageAlt?: string;
}

export interface RoadmapTrack {
  id: 'website' | 'mobile' | 'growth';
  label: string;
  summary: string;
  typicalDuration: string;
  steps: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  name: 'Azmora Technologies',
  domain: 'azmoratechnologies.com',
  email: 'hr@azmoratechnologies.com',
  phoneRaw: '03314466216',
  phoneDisplay: '0331-4466216',
  phoneHref: 'tel:+923314466216',
  addressLine1: 'Suite 302, 3rd Floor, ISE Towers',
  addressLine2: 'Jinnah Avenue, Blue Area, Islamabad 44000, Pakistan',
  fullAddress:
    'Suite 302, 3rd Floor, ISE Towers, Jinnah Avenue, Blue Area, Islamabad 44000, Pakistan',
  hours: 'Monday – Friday · 9:00 AM – 6:00 PM PKT',
};

export const HERO_METRICS = [
  { value: '140+', label: 'Websites & mobile apps shipped' },
  { value: '+210%', label: 'Median organic SEO traffic lift' },
  { value: '3.8x', label: 'Average return on Google & Meta ads' },
  { value: '24 hrs', label: 'Direct Islamabad lead response' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01.',
    category: 'development',
    categoryLabel: 'Website Development',
    title: 'Custom Business Websites, Portals & E-Commerce',
    timeline: '2–5 Weeks',
    summary:
      'We build fast, search-ready corporate websites, custom B2B web portals, and online stores that look sharp on every screen and convert visitors into inquiries.',
    deliverables: [
      'Responsive desktop, tablet, and mobile engineering',
      'Clean Next.js, React, WordPress, or Shopify architecture',
      'Payment gateways, WhatsApp lead hooks, and CRM sync',
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'Shopify', 'WordPress'],
  },
  {
    id: 'mobile-apps',
    number: '02.',
    category: 'development',
    categoryLabel: 'Mobile Applications',
    title: 'iOS & Android Mobile App Engineering',
    timeline: '6–10 Weeks',
    summary:
      'End-to-end native and cross-platform mobile applications built for smooth speed, secure user authentication, and seamless App Store & Google Play approval.',
    deliverables: [
      'Single-codebase Flutter & React Native or native builds',
      'Real-time push alerts, live maps, and wallet checkouts',
      'Scalable cloud backend APIs and crash monitoring',
    ],
    tools: ['Flutter', 'React Native', 'Node.js', 'PostgreSQL', 'Firebase'],
  },
  {
    id: 'seo-growth',
    number: '03.',
    category: 'marketing',
    categoryLabel: 'Search Engine Optimization',
    title: 'Technical SEO, Content & Local Map Ranking',
    timeline: 'Ongoing Monthly',
    summary:
      'Rank above competitors on Google with clean crawl architecture, Core Web Vitals optimization, high-intent keyword pages, and Google Business Profile authority.',
    deliverables: [
      'Complete technical site audit, schema markup & speed fixes',
      'High-converting service pages & editorial keyword strategy',
      'Local Islamabad & international search visibility tracking',
    ],
    tools: ['Search Console', 'Schema.org', 'Ahrefs', 'GA4', 'Core Web Vitals'],
  },
  {
    id: 'digital-marketing',
    number: '04.',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Google Ads, Meta Campaigns & Social Growth',
    timeline: 'Launch in 7 Days',
    summary:
      'Performance-focused ad campaigns across Google Search, Instagram, Facebook, and LinkedIn built with strict conversion tracking and transparent ROAS reporting.',
    deliverables: [
      'High-intent Google Search & Performance Max campaigns',
      'Meta lead-gen creatives, retargeting & WhatsApp funnels',
      'Server-side pixel attribution and weekly cost-per-lead reports',
    ],
    tools: ['Google Ads', 'Meta Business Suite', 'GTM', 'LinkedIn Ads', 'Looker Studio'],
  },
  {
    id: 'uiux-cro',
    number: '05.',
    category: 'design',
    categoryLabel: 'Product Design & CRO',
    title: 'UI/UX Design Systems & Landing Page Optimization',
    timeline: '1–3 Weeks',
    summary:
      'Before a single line of code is written, our designers map user journeys, build interactive Figma prototypes, and eliminate friction across signup and checkout flows.',
    deliverables: [
      'Brand-aligned Figma interfaces & reusable design tokens',
      'Mobile-first navigation & WCAG AA contrast compliance',
      'Conversion audit of existing websites & ad landing pages',
    ],
    tools: ['Figma', 'Tailwind CSS', 'Hotjar', 'A/B Testing'],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'zayna-ecommerce-seo',
    client: 'Zayna Retail Group',
    sector: 'Website Development · Technical SEO',
    year: '2026',
    title: 'Storefront Rebuild & Page-One Organic Growth',
    summary:
      'Replaced a sluggish legacy site with a server-rendered Next.js storefront, fixing 420+ technical SEO bottlenecks and lifting mobile checkout conversions.',
    challenge:
      'Pages took over 6 seconds to load on 4G mobile networks, causing high ad bounce rates and stalled Google rankings.',
    solution:
      'Azmora Technologies rebuilt the frontend with static edge caching, structured product schema, and buyer-intent category landing pages.',
    stack: ['Next.js', 'TypeScript', 'Technical SEO', 'Schema.org', 'GA4'],
    metrics: [
      { value: '+240%', label: 'Organic search clicks' },
      { value: '1.1s', label: 'Mobile load speed' },
      { value: '+64%', label: 'Completed checkouts' },
    ],
    image: '/src/assets/images/case_fintech_platform_1796114679776.jpg',
    imageAlt: 'Analytics workstation displaying website revenue and organic traffic performance',
  },
  {
    id: 'northroute-mobile-app',
    client: 'NorthRoute Courier & Fleet',
    sector: 'Mobile App Development · Cloud API',
    year: '2026',
    title: 'iOS & Android Parcel Booking & Rider App',
    summary:
      'Engineered customer and courier mobile applications featuring live GPS tracking, instant pickup scheduling, and automated WhatsApp/SMS status alerts.',
    challenge:
      'Support agents were overwhelmed by manual delivery status calls, and customers had no mobile self-service.',
    solution:
      'Delivered a Flutter mobile suite backed by a low-latency Node.js API, digital proof-of-delivery signatures, and automated route notifications.',
    stack: ['Flutter', 'Node.js', 'PostgreSQL', 'Google Maps API', 'Firebase'],
    metrics: [
      { value: '45,000+', label: 'Active app installs' },
      { value: '4.8★', label: 'Store user rating' },
      { value: '-52%', label: 'Inbound support calls' },
    ],
    image: '/src/assets/images/case_cloud_logistics_1796114679832.jpg',
    imageAlt: 'Laptop displaying live mobile fleet routing and operational performance metrics',
  },
  {
    id: 'medbridge-digital-growth',
    client: 'MedBridge Clinics Network',
    sector: 'Digital Marketing · Local SEO',
    year: '2025',
    title: 'Full-Funnel Google Ads, Meta & Local Search Engine',
    summary:
      'Combined hyper-local SEO across 18 clinic profiles with tightly segmented Google Search and Meta appointment campaigns.',
    challenge:
      'Previous agencies burned budget on broad keywords without tracking phone calls or confirmed clinic bookings.',
    solution:
      'Built dedicated service landing pages, configured end-to-end call & form conversion tracking, and restructured campaigns by treatment intent.',
    stack: ['Google Ads', 'Meta Ads', 'Local SEO', 'Conversion Tracking', 'Landing Pages'],
    metrics: [
      { value: '+185%', label: 'Booked appointments' },
      { value: '4.2x', label: 'Return on ad spend' },
      { value: '-41%', label: 'Cost per lead' },
    ],
  },
];

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    id: 'website',
    label: 'Launch a Website',
    summary:
      'Ideal for businesses needing a custom corporate website, booking portal, or high-speed e-commerce storefront.',
    typicalDuration: '2 to 5 Weeks',
    steps: [
      {
        step: '01.',
        title: 'Sitemap & Wireframe Lock',
        detail: 'Define pages, buyer messaging, and conversion goals in the first 4 days.',
      },
      {
        step: '02.',
        title: 'Responsive UI Design',
        detail: 'Craft custom layouts verified for desktop, tablet, and mobile viewports.',
      },
      {
        step: '03.',
        title: 'Full-Stack Build & Speed',
        detail: 'Develop clean production code hitting 90+ Google Core Web Vitals scores.',
      },
      {
        step: '04.',
        title: 'SEO Indexing & Handover',
        detail: 'Deploy on your domain with schema markup, GA4 analytics, and training.',
      },
    ],
  },
  {
    id: 'mobile',
    label: 'Build a Mobile App',
    summary:
      'Built for startups and enterprises launching customer or workforce apps on both iOS and Android.',
    typicalDuration: '6 to 10 Weeks',
    steps: [
      {
        step: '01.',
        title: 'Product Flow & API Spec',
        detail: 'Map user journeys, database schemas, and third-party payment or map APIs.',
      },
      {
        step: '02.',
        title: 'Interactive App Prototype',
        detail: 'Review clickable mobile screens on your own phone before engineering begins.',
      },
      {
        step: '03.',
        title: 'Bi-Weekly TestFlight Builds',
        detail: 'Install live staging builds every two weeks on iOS and Android devices.',
      },
      {
        step: '04.',
        title: 'Store Approval & SLA',
        detail: 'Manage App Store & Play Console publishing plus ongoing OS updates.',
      },
    ],
  },
  {
    id: 'growth',
    label: 'Scale SEO & Digital Ads',
    summary:
      'Designed for brands ready to capture page-one Google rankings and profitable paid leads every month.',
    typicalDuration: 'Ads in 7 Days · SEO in 60–120 Days',
    steps: [
      {
        step: '01.',
        title: 'Channel & Keyword Audit',
        detail: 'Uncover competitor gaps, wasted ad spend, and technical crawl blockers.',
      },
      {
        step: '02.',
        title: 'Tracking & Landing Pages',
        detail: 'Install GA4, Meta Pixel, and dedicated high-converting campaign pages.',
      },
      {
        step: '03.',
        title: 'Campaign & Content Rollout',
        detail: 'Launch targeted Google/Meta ads alongside authority SEO content.',
      },
      {
        step: '04.',
        title: 'Weekly ROI Optimization',
        detail: 'Trim underperforming keywords, scale winning creatives, and report real leads.',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Azmora Technologies rebuilt our slow storefront and fixed technical SEO issues two previous vendors missed. Organic inquiries more than doubled within four months.',
    name: 'Tariq Mahmood',
    role: 'Managing Director',
    company: 'Zayna Retail Group',
    outcome: '+240% organic search clicks',
  },
  {
    quote:
      'Having one Islamabad team handle our Flutter customer app, backend APIs, and Google & Meta acquisition campaigns gave us faster releases and clear accountability.',
    name: 'Sanaullah Qureshi',
    role: 'Chief Operating Officer',
    company: 'NorthRoute Courier & Fleet',
    outcome: '45,000+ downloads & 4.2x ad ROI',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'Do you handle website development, mobile apps, and SEO together?',
    answer:
      'Yes. Azmora Technologies handles custom website development, iOS & Android mobile apps, technical SEO, and paid digital marketing under one roof so your engineering and growth never work in silos.',
  },
  {
    question: 'How long does it take to launch a business website or mobile app?',
    answer:
      'A custom business website typically launches in 2 to 5 weeks. Full-featured web portals and cross-platform mobile apps take 6 to 10 weeks with regular staging previews.',
  },
  {
    question: 'How soon do digital marketing and SEO campaigns show results?',
    answer:
      'Google Search and Meta paid ad campaigns start generating tracked leads within 7 to 14 days. Technical and content SEO compounds steadily over 60 to 120 days.',
  },
  {
    question: 'Can we meet your team in person in Islamabad?',
    answer:
      'Yes. You can visit our Blue Area studio at Suite 302, ISE Towers, Jinnah Avenue, Islamabad, or call 03314466216 to book an office or video consultation.',
  },
];

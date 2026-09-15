// Comprehensive Location & Programmatic SEO Data Matrix for Kormyx
// Covers Pan-India States, Tier-1 Metros, and Deep-Density Delhi NCR micro-markets

export const REGIONS = {
  DELHI_NCR: 'delhi-ncr',
  TIER_1: 'tier-1-metros',
  STATE_CAPITALS: 'state-capitals-tier-2'
};

export const SERVICES = {
  'website-development': {
    slug: 'website-development',
    name: 'Website Development',
    shortName: 'Web Dev',
    tagline: 'High-Conversion, Enterprise-Grade Next.js & React Web Platforms',
    icon: 'Globe',
    description: 'We architect lightning-fast, custom websites and web applications built with modern frontend frameworks (Next.js, React, Tailwind CSS), headless CMS integrations, and sub-150ms TTFB edge performance.',
    keywords: ['website development', 'web design company', 'custom web app development', 'Next.js agency', 'e-commerce development', 'enterprise portal'],
    deliverables: [
      { title: 'Sub-Second Page Loads', desc: 'Optimized with SSR/SSG, automated image pipelines, and edge CDN distribution for 95+ Core Web Vitals score.' },
      { title: 'Custom UI/UX Engineering', desc: 'Bespoke design systems tailored to your brand identity, engineered to drive maximum visitor conversion.' },
      { title: 'Headless CMS Architecture', desc: 'Seamlessly integrated with Sanity, Strapi, or Contentful for effortless editorial workflows.' },
      { title: 'Enterprise-Grade Security', desc: 'Equipped with CSP headers, SSL encryption, rate limiting, and automated DDoS defense.' }
    ],
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Cloudflare Edge'],
    process: [
      { step: '01', title: 'Architecture & UX Wireframing', desc: 'User journey mapping, visual wireframes, information architecture, and core performance benchmarks.' },
      { step: '02', title: 'Interactive Design & Prototyping', desc: 'High-fidelity Figma prototypes matching exact brand guidelines with interactive micro-animations.' },
      { step: '03', title: 'Sprint-Based Full Stack Build', desc: 'Modular React/Next.js engineering with clean component architecture and REST/GraphQL API integration.' },
      { step: '04', title: 'QA, AEO & Core Web Vitals Audit', desc: 'End-to-end device testing, Schema.org integration, accessibility compliance, and sub-150ms speed verification.' },
      { step: '05', title: 'Deployment & Hypercare Scaling', desc: 'Zero-downtime deployment to Vercel/AWS with continuous monitoring, automated backups, and 24/7 hypercare.' }
    ]
  },
  'app-development': {
    slug: 'app-development',
    name: 'Mobile App Development',
    shortName: 'App Dev',
    tagline: 'High-Performance iOS, Android & Cross-Platform Mobile Applications',
    icon: 'Smartphone',
    description: 'From disruptive startup MVPs to enterprise-scale mobility platforms, we build intuitive, 60fps native (Swift, Kotlin) and cross-platform (React Native, Flutter) mobile applications with offline-first sync and cloud backends.',
    keywords: ['mobile app development', 'iOS app development', 'Android app company', 'React Native development', 'Flutter apps', 'mobile software engineering'],
    deliverables: [
      { title: 'Dual-Platform Native Performance', desc: 'Fluid 60fps rendering, smooth gestures, and platform-specific native hardware API integrations.' },
      { title: 'Offline-First Cloud Sync', desc: 'Robust local caching and real-time database synchronisation for uninterrupted performance even on spotty connectivity.' },
      { title: 'Push Notification & CRM Engines', desc: 'Automated push sequences, deep linking, in-app messaging, and behavioral analytics integration.' },
      { title: 'App Store & Play Store Approval', desc: 'Complete end-to-end guidance through Apple App Store and Google Play Store compliance, review, and publication.' }
    ],
    techStack: ['React Native', 'Flutter', 'Swift (iOS)', 'Kotlin (Android)', 'Firebase', 'GraphQL', 'AWS Mobile Hub'],
    process: [
      { step: '01', title: 'Product Discovery & Mobile Blueprint', desc: 'Technical feasibility analysis, mobile UX workflows, platform selection (Native vs Hybrid), and API contracts.' },
      { step: '02', title: 'Human-Centric Mobile UI/UX', desc: 'Apple Human Interface & Google Material 3 compliant interface designs with intuitive tactile interactions.' },
      { step: '03', title: 'Agile Mobile Development', desc: 'Sprint-based engineering with state management, offline database storage, and biometric security.' },
      { step: '04', title: 'Device Matrix & Stress Testing', desc: 'Automated testing across 50+ real physical iOS and Android devices, network throttling, and battery profiling.' },
      { step: '05', title: 'Store Launch & Growth SDK Integration', desc: 'Full store submission, ASO (App Store Optimization), crash reporting setup (Sentry), and analytics instrumentation.' }
    ]
  },
  'saas-development': {
    slug: 'saas-development',
    name: 'SaaS Product Development',
    shortName: 'SaaS Dev',
    tagline: 'Scalable Multi-Tenant Cloud Architectures & High-MRR Platforms',
    icon: 'Cloud',
    description: 'We engineer end-to-end Software-as-a-Service platforms designed to scale from day 1. From multi-tenant database isolation to automated Stripe billing and modular microservices, we build platforms that attract investors and retain users.',
    keywords: ['SaaS product development', 'cloud software engineering', 'multi-tenant architecture', 'SaaS MVP agency', 'microservices development', 'subscription billing software'],
    deliverables: [
      { title: 'Multi-Tenant Isolation', desc: 'Secure database partitioning and tenant-scoped auth ensuring absolute data segregation and regulatory compliance.' },
      { title: 'Automated Subscription Billing', desc: 'Turnkey Stripe/Razorpay billing integration supporting usage-based pricing, seat licenses, trials, and dunning.' },
      { title: 'Microservices & Edge APIs', desc: 'Decoupled, containerized Docker/Kubernetes services capable of handling millions of concurrent API queries.' },
      { title: 'Real-Time Admin & Analytics', desc: 'Granular telemetry dashboards tracking MRR, churn, user retention cohorts, API latency, and tenant quotas.' }
    ],
    techStack: ['Node.js / Go', 'Next.js', 'PostgreSQL / Prisma', 'Redis', 'Docker & K8s', 'AWS / GCP', 'Stripe Billing'],
    process: [
      { step: '01', title: 'SaaS Architecture & Tenancy Strategy', desc: 'Database tenancy schema design, API protocol selection, authorization matrix (RBAC), and cloud infrastructure roadmap.' },
      { step: '02', title: 'MVP Scoping & High-Velocity UI', desc: 'Focusing on the primary value hook to launch in weeks, with an intuitive self-serve onboarding flow.' },
      { step: '03', title: 'Core Platform Engineering', desc: 'Building multi-tenant backends, webhook infrastructure, transactional email pipelines, and billing triggers.' },
      { step: '04', title: 'Security & Penetration Audits', desc: 'OWASP Top 10 vulnerability scans, SOC2 compliance preparation, data encryption at rest and in transit.' },
      { step: '05', title: 'Cloud Launch & CI/CD Pipeline', desc: 'Automated zero-downtime deployment pipelines with blue/green rollouts, load balancers, and auto-scaling pods.' }
    ]
  },
  'digital-marketing': {
    slug: 'digital-marketing',
    name: 'Digital Marketing & Growth',
    shortName: 'Growth Marketing',
    tagline: 'Data-Driven Multi-Channel Acquisition & Revenue Scale',
    icon: 'TrendingUp',
    description: 'We turn paid and organic channels into predictable revenue machines. By blending high-intent search acquisition, hyper-targeted performance marketing, and conversion-rate optimization (CRO), we maximize customer lifetime value (LTV) while compressing CAC.',
    keywords: ['digital marketing agency', 'performance marketing company', 'lead generation services', 'B2B growth agency', 'conversion rate optimization', 'customer acquisition'],
    deliverables: [
      { title: 'Omnichannel Growth Funnels', desc: 'Integrated ad funnels across Google, LinkedIn, Meta, and YouTube targeting decision-makers at each buying stage.' },
      { title: 'Conversion Rate Optimization (CRO)', desc: 'Multivariate A/B testing on landing pages, copy, and forms to turn more clicks into qualified sales pipeline.' },
      { title: 'Full-Funnel Analytics Attribution', desc: 'Server-side tracking (GA4, CAPI) that solves cookie deprecation and provides crystal-clear ROAS visibility.' },
      { title: 'Marketing Automation Sequences', desc: 'High-converting email and WhatsApp nurture drips that revive cold leads and shorten sales cycles.' }
    ],
    techStack: ['Google Ads 360', 'Meta Business Suite', 'LinkedIn Campaign Manager', 'HubSpot', 'GA4 & BigQuery', 'Segment'],
    process: [
      { step: '01', title: 'Audience Persona & Competitor Audit', desc: 'Deep-dive into buyer pain points, search intent analysis, competitor ad spend teardowns, and messaging hooks.' },
      { step: '02', title: 'High-Conversion Landing Page Setup', desc: 'Designing dedicated, ultra-fast landers engineered specifically for paid ad traffic conversion.' },
      { step: '03', title: 'Campaign Build & Precision Targeting', desc: 'Launching segmented campaigns with tailored creative assets, lookalike audiences, and high-intent keyword groups.' },
      { step: '04', title: 'A/B Testing & Bid Algorithm Tuning', desc: 'Continuous testing of ad creatives, headlines, bids, and landing page variants to drive down acquisition costs.' },
      { step: '05', title: 'Scale & Attribution Reporting', desc: 'Scaling winning ad groups, expanding into lookalike audiences, and providing weekly executive ROAS dashboards.' }
    ]
  },
  'paid-ads-seo': {
    slug: 'paid-ads-seo',
    name: 'Paid Ads & SEO Domination',
    shortName: 'SEO & Search Ads',
    tagline: 'Dominating Search Engine Results with Organic & Paid Symbiosis',
    icon: 'Search',
    description: 'We execute our signature "Harvest and Monopolize" search strategy: using high-intent Google Search Ads to capture immediate revenue while building programmatic SEO authority that cements permanent organic #1 rankings on Google.',
    keywords: ['SEO company', 'Google Ads management', 'local SEO services', 'search engine optimization', 'programmatic SEO', 'PPC agency'],
    deliverables: [
      { title: 'Top-Rank Organic Visibility', desc: 'Technical SEO, high-authority backlink outreach, and semantic keyword clusters that drive top 3 Google positions.' },
      { title: 'High-Intent Google Ads (PPC)', desc: 'Laser-focused search campaigns targeting bottom-of-the-funnel buyers with sub-1% wasted ad spend.' },
      { title: 'Answer Engine Optimization (AEO)', desc: 'Content structured to be cited as authoritative answers by AI search engines like ChatGPT and Perplexity.' },
      { title: 'Google Maps & Local Pack Domination', desc: 'Hyper-local citation building, review automation, and localized landing pages that capture local footfall and calls.' }
    ],
    techStack: ['Ahrefs', 'Semrush', 'Google Search Console', 'Google Tag Manager', 'Screaming Frog', 'SurferSEO'],
    process: [
      { step: '01', title: 'Technical Architecture & Keyword Gap Audit', desc: 'Eliminating crawl errors, orphan pages, speed bottlenecks, and uncovering competitor keyword vulnerabilities.' },
      { step: '02', title: 'Semantic Content Cluster Production', desc: 'Building comprehensive pillar pages and supporting cluster articles that establish undisputed topical authority.' },
      { step: '03', title: 'High-ROI Google Search Ads Launch', desc: 'Capturing immediate in-market demand with exact-match bidding, negative keyword filtering, and dynamic ad copy.' },
      { step: '04', title: 'Authority Building & Digital PR', desc: 'Acquiring tier-1 editorial backlinks, podcast mentions, and authoritative industry citations.' },
      { step: '05', title: 'Organic Monopolization & Ad Shift', desc: 'Reinvesting paid budget from organic top rankings into higher-volume brand awareness and retargeting.' }
    ]
  },
  'brand-positioning': {
    slug: 'brand-positioning',
    name: 'Brand Positioning & Identity',
    shortName: 'Branding & UI/UX',
    tagline: 'Commanding Premium Pricing with Uncompromising Brand Identity',
    icon: 'Sparkles',
    description: 'We help tech leaders and modern enterprises escape the commodity trap. Through rigorous brand positioning, iconic visual systems, and distinctive storytelling, we build brands that command premium pricing and dominate category narrative.',
    keywords: ['brand positioning agency', 'corporate branding', 'brand identity design', 'UI UX design company', 'brand strategy consultant', 'rebranding agency'],
    deliverables: [
      { title: 'Strategic Positioning Framework', desc: 'Category creation, value proposition definitions, competitive differentiation moats, and core brand narrative.' },
      { title: 'Comprehensive Visual Identity System', desc: 'Logomark, custom typography hierarchy, bespoke color palettes, icon sets, and detailed digital brand guidelines.' },
      { title: 'Design System & UI Components', desc: 'Figma-based design token library ready for developer handoff, ensuring unified aesthetics across all touchpoints.' },
      { title: 'Brand Voice & Messaging Playbook', desc: 'Tone of voice guidelines, executive pitch decks, marketing collateral templates, and sales enablement decks.' }
    ],
    techStack: ['Figma', 'Adobe Creative Suite', 'Cinema 4D', 'Tokens Studio', 'Storybook'],
    process: [
      { step: '01', title: 'Stakeholder Discovery & Brand Archaeology', desc: 'Executive interviews, customer perception audits, and competitive white-space analysis to uncover core truth.' },
      { step: '02', title: 'Positioning Strategy & Archetype Design', desc: 'Defining your unfair advantage, target customer profile, and category positioning statement.' },
      { step: '03', title: 'Visual Identity & Creative Exploration', desc: 'Crafting 3 distinct visual directions with logos, typography, color harmony, and real-world mockups.' },
      { step: '04', title: 'Brand Guidelines & Digital Asset Bible', desc: 'Compiling an exhaustive design system covering digital, print, social, and product interface standards.' },
      { step: '05', title: 'Brand Rollout & Internal Enablement', desc: 'Training your internal teams, launching the refreshed digital presence, and executing a synchronized PR announcement.' }
    ]
  }
};

export const CITIES = {
  // ===================== DELHI NCR MICRO-MARKETS (14 ZONES) =====================
  'delhi': {
    slug: 'delhi',
    name: 'Delhi',
    region: REGIONS.DELHI_NCR,
    state: 'National Capital Territory of Delhi',
    tier: 'Tier 1 Capital',
    coordinates: { lat: 28.6139, lng: 77.2090 },
    address: 'Connaught Place / Barakhamba Road, New Delhi, Delhi 110001',
    description: 'The political and commercial nucleus of India. Home to leading corporate headquarters, media conglomerates, government agencies, and thriving retail enterprises demanding world-class digital presence and resilient technology infrastructure.',
    businessContext: 'Delhi’s vibrant commercial ecosystem spans iconic business districts like Connaught Place, Nehru Place, and Bhikaji Cama Place. Enterprises here face fierce digital competition, where sub-second website speed, localized SEO rankings, and distinctive digital branding make the difference between market leadership and obscurity.',
    localHighlights: [
      'Central commercial hub spanning Connaught Place, Barakhamba, and Central Secretariat',
      'Extensive corporate legal, financial, and media enterprise network',
      'High-intent search traffic across NCR for B2B and consumer services',
      'Rapidly modernizing traditional businesses moving to scalable headless architectures'
    ],
    nearbyLocations: ['gurgaon', 'noida', 'south-delhi', 'west-delhi', 'north-delhi', 'east-delhi'],
    clientSnippet: {
      name: 'Delhi Corporate & Retail Consortium',
      metric: '+310% Organic Lead Velocity',
      quote: 'Kormyx re-architected our legacy portal into a blazing-fast Next.js platform. Our organic search leads across Delhi NCR skyrocketed within 90 days.'
    }
  },
  'south-delhi': {
    slug: 'south-delhi',
    name: 'South Delhi',
    region: REGIONS.DELHI_NCR,
    state: 'NCT of Delhi',
    tier: 'Delhi NCR Premium Hub',
    coordinates: { lat: 28.5535, lng: 77.2588 },
    address: 'Nehru Place / Saket District Centre, South Delhi, Delhi 110019',
    description: 'The commercial tech, hardware, and luxury lifestyle hub of Delhi. From the IT institutions in Nehru Place to upscale corporate hubs in Saket, South Delhi businesses require sophisticated UI/UX and uncompromising software performance.',
    businessContext: 'South Delhi hosts India’s largest IT hardware and software trading hub at Nehru Place alongside premier commercial centres like Saket District Centre and Hauz Khas. Companies in South Delhi target affluent demographics and international clients, making premium brand positioning and flawless digital execution mandatory.',
    localHighlights: [
      'Nehru Place: Asia’s premier IT and software exchange epicenter',
      'Saket & Jasola: Grade-A corporate towers hosting international firms and VC offices',
      'Affluent consumer base demanding seamless mobile app and e-commerce shopping experiences',
      'Top legal, architectural, and consulting practices commanding premium digital identities'
    ],
    nearbyLocations: ['delhi', 'gurgaon', 'noida', 'okhla', 'west-delhi'],
    clientSnippet: {
      name: 'Nehru Place Enterprise Software Network',
      metric: '4.8x Conversion Rate Increase',
      quote: 'The team at Kormyx built our B2B marketplace app and engineered our search ads. We outranked veteran competitors within weeks.'
    }
  },
  'west-delhi': {
    slug: 'west-delhi',
    name: 'West Delhi',
    region: REGIONS.DELHI_NCR,
    state: 'NCT of Delhi',
    tier: 'Delhi NCR Commercial Hub',
    coordinates: { lat: 28.6328, lng: 77.0863 },
    address: 'District Centre Janakpuri / Rajouri Garden, New Delhi, Delhi 110058',
    description: 'A bustling commercial, retail, and manufacturing powerhouse. West Delhi combines energetic consumer retail hubs like Rajouri Garden with major commercial towers in Janakpuri District Centre and tech-forward D2C brands.',
    businessContext: 'From family-owned conglomerates transitioning to modern D2C e-commerce to fast-growing healthcare and educational institutions, West Delhi businesses are investing heavily in custom web portals, mobile ordering apps, and high-ROI local Google Ads.',
    localHighlights: [
      'Janakpuri District Centre: Corporate towers housing financial, educational, and tech agencies',
      'Rajouri Garden & Punjabi Bagh: Premier lifestyle and D2C consumer testbed',
      'Rapid transition from offline wholesale to headless digital retail and multi-channel fulfillment',
      'High-volume search demand for local services, clinics, and manufacturing solutions'
    ],
    nearbyLocations: ['delhi', 'north-delhi', 'dwarka', 'south-delhi', 'gurgaon'],
    clientSnippet: {
      name: 'West Delhi Retail & D2C Group',
      metric: '180ms TTFB & 240% Sales Growth',
      quote: 'Kormyx migrated our multi-store catalog to a custom Next.js storefront. Our cart abandonment dropped by half while mobile revenue doubled.'
    }
  },
  'north-delhi': {
    slug: 'north-delhi',
    name: 'North Delhi',
    region: REGIONS.DELHI_NCR,
    state: 'NCT of Delhi',
    tier: 'Delhi NCR Tech Hub',
    coordinates: { lat: 28.6923, lng: 77.1517 },
    address: 'Netaji Subhash Place (NSP) / Pitampura, New Delhi, Delhi 110034',
    description: 'Home to Netaji Subhash Place (NSP)—North Delhi’s premier commercial and IT corporate skyline. North Delhi blends massive manufacturing, export hubs, modern educational institutions, and high-rise corporate suites.',
    businessContext: 'Netaji Subhash Place has emerged as a powerhouse for fintechs, export-import enterprises, digital agencies, and professional services. Companies located here need high-authority SEO and enterprise web architectures to compete with South Delhi and Gurgaon rivals.',
    localHighlights: [
      'Netaji Subhash Place (NSP): High-density corporate skyline with 50+ commercial towers',
      'Wazirpur & Kundli industrial proximity with heavy demand for B2B portal solutions',
      'Pitampura & Rohini: Vast consumer market for mobile applications and digital platforms',
      'Strategic nexus connecting Delhi NCT with Haryana’s northern industrial corridors'
    ],
    nearbyLocations: ['delhi', 'west-delhi', 'east-delhi', 'gurgaon', 'ghaziabad'],
    clientSnippet: {
      name: 'NSP Financial Advisory Group',
      metric: '1,400+ Qualified Inbound Leads',
      quote: 'Kormyx redesigned our corporate site and spearheaded our search campaigns from NSP. We dominate Google rankings across Delhi NCR.'
    }
  },
  'east-delhi': {
    slug: 'east-delhi',
    name: 'East Delhi',
    region: REGIONS.DELHI_NCR,
    state: 'NCT of Delhi',
    tier: 'Delhi NCR Commercial Hub',
    coordinates: { lat: 28.6304, lng: 77.2773 },
    address: 'Vikas Marg / Laxmi Nagar Commercial Hub, Delhi 110092',
    description: 'A major financial, professional, and commercial corridor of Delhi. Anchored by the Laxmi Nagar financial hub and Preet Vihar, East Delhi is a hotbed of chartered accountancy firms, educational platforms, and trading companies.',
    businessContext: 'East Delhi businesses are rapidly shifting from localized offline models to tech-driven platforms. From specialized EdTech portals and financial SaaS tools to consumer service booking apps, the market demands scalable web applications and aggressive digital marketing.',
    localHighlights: [
      'Laxmi Nagar & Shakarpur: Key financial, professional, and educational service hub',
      'Mayur Vihar & Preet Vihar: High-density consumer demographics with strong digital adoption',
      'Strategic connectivity bridging Central Delhi with Noida Sector 62 and Ghaziabad',
      'Surging demand for cloud software, online examination portals, and local SEO services'
    ],
    nearbyLocations: ['delhi', 'noida', 'ghaziabad', 'south-delhi'],
    clientSnippet: {
      name: 'East Delhi EdTech & Professional Portal',
      metric: '500,000+ Monthly Active Users',
      quote: 'Kormyx built our student LMS and online assessment platform. The system handles 10,000 concurrent users without breaking a sweat.'
    }
  },
  'okhla': {
    slug: 'okhla',
    name: 'Okhla Industrial Area',
    region: REGIONS.DELHI_NCR,
    state: 'NCT of Delhi',
    tier: 'Delhi NCR Industrial & Startup Hub',
    coordinates: { lat: 28.5284, lng: 77.2797 },
    address: 'Okhla Industrial Area Phase 1-3, South Delhi, Delhi 110020',
    description: 'The historic manufacturing and modern startup hub of South Delhi. Okhla has transformed into a vibrant ecosystem of D2C brands, design studios, media production houses, logistics platforms, and tech startups.',
    businessContext: 'With its strategic location next to South Delhi and Noida, Okhla houses warehousing, manufacturing, and modern creative offices. Businesses here require advanced B2B supply chain portals, custom e-commerce stores, and high-performance digital marketing funnels.',
    localHighlights: [
      'Okhla Phase 1, 2 & 3: Mix of high-tech logistics, creative studios, and manufacturing plants',
      'Hub for some of India’s most successful D2C consumer brands and fulfillment centers',
      'Immediate access to South Delhi executive talent and Noida tech workforce',
      'Surging requirement for warehouse management SaaS, B2B marketplaces, and headless e-commerce'
    ],
    nearbyLocations: ['south-delhi', 'noida', 'faridabad', 'delhi'],
    clientSnippet: {
      name: 'Okhla Logistics & D2C Supply Network',
      metric: '3.2x Supply Chain Efficiency',
      quote: 'Kormyx engineered our custom warehouse dispatch and B2B ordering portal. Our operational costs fell by 35% in our first quarter.'
    }
  },
  'dwarka': {
    slug: 'dwarka',
    name: 'Dwarka',
    region: REGIONS.DELHI_NCR,
    state: 'NCT of Delhi',
    tier: 'Delhi NCR Tech & Aerocity Corridor',
    coordinates: { lat: 28.5921, lng: 77.0460 },
    address: 'Sector 12 / Sector 21, Dwarka, New Delhi, Delhi 110075',
    description: 'One of Asia’s largest planned residential and commercial sub-cities. Strategically situated adjacent to IGI Airport and the Aerocity corporate corridor, Dwarka is a prime node for aviation, hospitality, and international consulting tech.',
    businessContext: 'Dwarka is emerging as a corporate epicenter with the Yashobhoomi Convention Centre and the upcoming diplomatic enclave. Businesses here cater to high-net-worth clients, international delegates, and expansive educational campuses.',
    localHighlights: [
      'Immediate proximity to IGI Airport, Yashobhoomi (IICC), and the Aerocity hospitality corridor',
      'Vast planned commercial sectors with rapid modern enterprise infrastructure expansion',
      'Hub for top educational institutions, international schools, and aviation consultancies',
      'High mobile app usage and localized online service booking demand'
    ],
    nearbyLocations: ['delhi', 'west-delhi', 'gurgaon', 'manesar'],
    clientSnippet: {
      name: 'Aerocity Hospitality & Travel Tech',
      metric: '99.99% Booking System Uptime',
      quote: 'Kormyx built our luxury travel booking engine with real-time flight API integrations. Flawless execution and breathtaking UI.'
    }
  },
  'gurgaon': {
    slug: 'gurgaon',
    name: 'Gurgaon (Gurugram)',
    region: REGIONS.DELHI_NCR,
    state: 'Haryana',
    tier: 'Tier 1 Tech & Fintech Capital',
    coordinates: { lat: 28.4595, lng: 77.0266 },
    address: 'Golf Course Road / Sector 29, Gurugram, Haryana 122002',
    description: 'The Millennium City and the corporate heart of North India. Gurgaon hosts over 250 Fortune 500 offices, unicorn tech startups, global consulting giants, and India’s most influential venture-backed scaleups.',
    businessContext: 'Gurgaon’s tech ecosystem on Golf Course Road, Cyber City, and Sohna Road demands absolute engineering excellence. From fintech platforms adhering to strict RBI guidelines to AI-powered B2B SaaS applications, companies in Gurgaon set the national standard for technology adoption.',
    localHighlights: [
      'Host to 250+ Fortune 500 regional headquarters and premier venture funds',
      'Epicenter of Indian fintech, mobility, insurtech, and enterprise software unicorns',
      'Hyper-competitive search advertising landscape where technical SEO provides an immense moat',
      'Global corporate clientele expecting Silicon Valley calibre software architecture and design'
    ],
    nearbyLocations: ['dlf-cyber-city', 'delhi', 'south-delhi', 'manesar', 'faridabad', 'noida'],
    clientSnippet: {
      name: 'Gurgaon Series-B Fintech Startup',
      metric: '₹45 Cr Platform Volume Handled',
      quote: 'Kormyx built our microservices banking dashboard and customer portal. We sailed through security audits and scaled without a hitch.'
    }
  },
  'dlf-cyber-city': {
    slug: 'dlf-cyber-city',
    name: 'DLF Cyber City & Cyber Hub',
    region: REGIONS.DELHI_NCR,
    state: 'Haryana',
    tier: 'Gurgaon Elite Tech Corridor',
    coordinates: { lat: 28.4950, lng: 77.0895 },
    address: 'DLF Cyber City, Phase 2, Gurugram, Haryana 122008',
    description: 'The crown jewel of India’s commercial real estate and IT infrastructure. DLF Cyber City is a futuristic tech futuristic district home to Google, Microsoft, Deloitte, and top-tier product engineering companies.',
    businessContext: 'Operating inside DLF Cyber City signifies elite enterprise stature. Brands here require nothing less than the fastest headless architectures, enterprise-grade cloud security, and category-defining brand identities.',
    localHighlights: [
      'India’s most iconic integrated corporate business park with 15+ million sq ft of tech space',
      'Direct presence of global tech giants, multinational consultancies, and Tier-1 investment firms',
      'Unrivaled demand for high-security cloud SaaS, custom web applications, and enterprise digital strategy',
      'Top-tier benchmark for digital design, brand positioning, and sub-100ms web experiences'
    ],
    nearbyLocations: ['gurgaon', 'delhi', 'south-delhi', 'dwarka', 'manesar'],
    clientSnippet: {
      name: 'Cyber City Cloud Solutions Enterprise',
      metric: '68% Lower Cloud Spend & 3x Velocity',
      quote: 'Kormyx refactored our distributed SaaS architecture in DLF Cyber City. Their engineering rigor is identical to Silicon Valley standards.'
    }
  },
  'noida': {
    slug: 'noida',
    name: 'Noida',
    region: REGIONS.DELHI_NCR,
    state: 'Uttar Pradesh',
    tier: 'Tier 1 IT & Media Hub',
    coordinates: { lat: 28.5355, lng: 77.3910 },
    address: 'Sector 62 IT Park / Sector 18, Noida, Uttar Pradesh 201301',
    description: 'The software, IT services, and media powerhouse of Uttar Pradesh. Noida boasts world-class IT parks in Sector 62, vibrant commercial retail in Sector 18, and premier data centres along the Noida-Greater Noida Expressway.',
    businessContext: 'Noida is home to massive software development centres (HCL, Samsung, Adobe) and major national broadcast television networks. The city is a hotbed for enterprise custom software development, mobile app innovation, and performance-driven digital marketing.',
    localHighlights: [
      'Sector 62: Premier institutional and IT park hub hosting major software campuses',
      'Noida Expressway: India’s fastest growing data centre and tech corridor',
      'Film City Sector 16A: National media and digital broadcasting capital',
      'Aggressive startup and SME growth in Sector 63, 64, and 65 requiring modern web platforms'
    ],
    nearbyLocations: ['greater-noida', 'delhi', 'east-delhi', 'south-delhi', 'ghaziabad', 'gurgaon'],
    clientSnippet: {
      name: 'Noida Sector 62 SaaS & IT Campus',
      metric: 'Rank #1 for 45+ Commercial Keywords',
      quote: 'Kormyx executed our complete SEO and programmatic landing page overhaul. Our inbound B2B pipeline from Noida and NCR grew by 400%.'
    }
  },
  'greater-noida': {
    slug: 'greater-noida',
    name: 'Greater Noida & Techzone',
    region: REGIONS.DELHI_NCR,
    state: 'Uttar Pradesh',
    tier: 'NCR Smart City & Data Hub',
    coordinates: { lat: 28.4744, lng: 77.5040 },
    address: 'Knowledge Park III / Pari Chowk, Greater Noida, UP 201310',
    description: 'A master-planned industrial, educational, and electronic manufacturing megacity. Greater Noida hosts Knowledge Park (home to 50+ universities) alongside state-of-the-art data centre complexes and tech zones.',
    businessContext: 'Greater Noida is witnessing massive capital investment with upcoming electronics clusters, the Jewar International Airport corridor, and hyperscale data centres. Businesses here need scalable institutional portals, student management mobile apps, and industrial B2B digital marketing.',
    localHighlights: [
      'Knowledge Park 1, 2 & 3: Huge educational hub with over 150,000+ tech and engineering students',
      'Direct growth beneficiary of the upcoming Noida International Airport (Jewar)',
      'Emerging data centre capital of North India with major investments from Adani and Yotta',
      'Heavy demand for mobile campus apps, industrial supply chain platforms, and local SEO'
    ],
    nearbyLocations: ['noida', 'delhi', 'faridabad', 'ghaziabad'],
    clientSnippet: {
      name: 'Greater Noida Educational & Tech Consortium',
      metric: '85,000+ Student Enrollments Processed',
      quote: 'Kormyx built our responsive admissions portal and automated lead management system. Flawless scale during peak admissions traffic.'
    }
  },
  'faridabad': {
    slug: 'faridabad',
    name: 'Faridabad',
    region: REGIONS.DELHI_NCR,
    state: 'Haryana',
    tier: 'NCR Industrial Powerhouse',
    coordinates: { lat: 28.4089, lng: 77.3178 },
    address: 'Mathura Road / Industrial Area Sector 6, Faridabad, Haryana 121006',
    description: 'Haryana’s largest industrial hub and manufacturing giant. Faridabad is celebrated for its auto components, engineering machinery, electrical goods, and burgeoning healthcare institutions along the Mathura Road corridor.',
    businessContext: 'Faridabad’s traditional manufacturing and industrial leaders are undergoing aggressive digital transformation. Moving beyond legacy dealer networks, companies are adopting modern B2B e-commerce portals, ERP-integrated mobile apps, and targeted B2B Google Search Ads.',
    localHighlights: [
      'Over 25,000 small, medium, and large manufacturing and engineering enterprises',
      'Major industrial sectors (Sector 6, 24, 25, 58) undergoing smart industry and digital shifts',
      'High-speed Metro and Expressway connectivity to South Delhi, Gurgaon, and Noida',
      'Surging demand for B2B buyer catalogs, digital RFQ systems, and export marketing'
    ],
    nearbyLocations: ['delhi', 'south-delhi', 'gurgaon', 'noida', 'okhla'],
    clientSnippet: {
      name: 'Faridabad Heavy Engineering Manufacturer',
      metric: '₹8.4 Cr Export Orders via Google Ads',
      quote: 'Kormyx took our legacy manufacturing firm online with a sleek Next.js catalog and laser-focused search campaigns. Export inquiries multiplied.'
    }
  },
  'ghaziabad': {
    slug: 'ghaziabad',
    name: 'Ghaziabad',
    region: REGIONS.DELHI_NCR,
    state: 'Uttar Pradesh',
    tier: 'NCR Commercial & Industrial Gateway',
    coordinates: { lat: 28.6692, lng: 77.4538 },
    address: 'Indirapuram / Kaushambi Commercial Hub, Ghaziabad, UP 201014',
    description: 'The Gateway to Uttar Pradesh and a vibrant NCR commercial hub. Ghaziabad unites dense affluent residential hubs like Indirapuram and Vaishali with massive manufacturing zones in Sahibabad and Raj Nagar Extension.',
    businessContext: 'Ghaziabad’s rapid real estate expansion, retail boom, and industrial zones make it a prime market for digital expansion. Local businesses, healthcare centers, and educational platforms rely on hyper-localized SEO, Google Maps rankings, and modern responsive websites.',
    localHighlights: [
      'Indirapuram & Vaishali: Affluent residential and retail micro-markets with high digital spending',
      'Sahibabad Industrial Area: One of North India’s most established manufacturing belts',
      'Seamless Delhi-Meerut Expressway and rapid transit connectivity across NCR',
      'Surging requirement for hyperlocal business websites, mobile booking apps, and local PPC ads'
    ],
    nearbyLocations: ['noida', 'east-delhi', 'delhi', 'greater-noida'],
    clientSnippet: {
      name: 'Ghaziabad Healthcare & Diagnostic Network',
      metric: '#1 Google Maps Ranking Across 12 Locations',
      quote: 'Kormyx handled our local SEO and patient booking mobile app. Our appointment bookings tripled within 4 months.'
    }
  },
  'manesar': {
    slug: 'manesar',
    name: 'IMT Manesar',
    region: REGIONS.DELHI_NCR,
    state: 'Haryana',
    tier: 'NCR Automotive & Industrial Hub',
    coordinates: { lat: 28.3588, lng: 76.9425 },
    address: 'IMT Manesar Sector 5, Gurugram, Haryana 122051',
    description: 'India’s premier automotive and manufacturing industrial park. Located on the Delhi-Jaipur highway just beyond Gurgaon, IMT Manesar is home to Maruti Suzuki, Honda, and hundreds of Tier-1 component makers and R&D facilities.',
    businessContext: 'Enterprises in Manesar require high-reliability enterprise software, custom IoT monitoring dashboards, B2B procurement portals, and global brand positioning to partner with international automotive and industrial conglomerates.',
    localHighlights: [
      'Home to Maruti Suzuki, Honda, and global Fortune 500 automotive manufacturing facilities',
      'Extensive R&D test tracks, robotics centers, and high-tech supply chain warehouses',
      'Massive shift toward smart manufacturing, IoT data visualization dashboards, and ERP web integrations',
      'High-ticket B2B export contracts driven by technical SEO and digital brand authority'
    ],
    nearbyLocations: ['gurgaon', 'dlf-cyber-city', 'delhi', 'dwarka', 'faridabad'],
    clientSnippet: {
      name: 'Manesar Auto Component OEM',
      metric: '99.98% Supply Chain App Reliability',
      quote: 'Kormyx engineered our supplier tracking application and revamped our global brand. Their technical competence is top shelf.'
    }
  },

  // ===================== TIER 1 TECH METROS (7 CITIES) =====================
  'bangalore': {
    slug: 'bangalore',
    name: 'Bangalore (Bengaluru)',
    region: REGIONS.TIER_1,
    state: 'Karnataka',
    tier: 'Silicon Valley of India',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    address: 'Koramangala / Indiranagar / Outer Ring Road, Bengaluru, Karnataka 560034',
    description: 'The startup capital of Asia and the undisputed technology capital of India. Bangalore is home to over 40 Indian unicorns, R&D campuses for 80% of global tech giants, and the highest concentration of software engineering talent in the country.',
    businessContext: 'In Bangalore, tech standards are unforgiving. Products must load under 100ms, boast world-class aesthetic polish, and survive rapid hyper-scale. Companies in Koramangala, HSR Layout, and Whitefield choose Kormyx for cutting-edge Next.js, React Native, and high-scale cloud platforms.',
    localHighlights: [
      'Asia’s premier venture capital and startup epicenter (Koramangala, HSR, Indiranagar)',
      'Tech corridor spanning Whitefield, Electronic City, and Outer Ring Road (ORR)',
      'Highest concentration of elite software engineers, product architects, and VC offices',
      'Global testbed for generative AI tools, fintech innovations, and modern headless web stacks'
    ],
    nearbyLocations: ['hyderabad', 'chennai', 'pune', 'mumbai'],
    clientSnippet: {
      name: 'Koramangala AI & Developer Tooling Startup',
      metric: '320,000 Monthly Developers Onboarded',
      quote: 'Kormyx built our documentation portal and core web dashboard. The speed and developer experience are second to none.'
    }
  },
  'mumbai': {
    slug: 'mumbai',
    name: 'Mumbai',
    region: REGIONS.TIER_1,
    state: 'Maharashtra',
    tier: 'Financial Capital of India',
    coordinates: { lat: 19.0760, lng: 72.8777 },
    address: 'Bandra Kurla Complex (BKC) / Lower Parel, Mumbai, Maharashtra 400051',
    description: 'The commercial, financial, and entertainment capital of India. Mumbai hosts the Reserve Bank of India, BSE, NSE, premier Bollywood media empires, and the headquarters of India’s top conglomerates in BKC and Nariman Point.',
    businessContext: 'Mumbai enterprises operate in the high-stakes world of banking, fintech, luxury real estate, and retail conglomerates. Security compliance, prestigious brand positioning, and flawless high-availability web portals are mandatory.',
    localHighlights: [
      'Bandra Kurla Complex (BKC): India’s most prestigious and expensive financial business district',
      'Lower Parel & Worli: Hotbed for premier advertising agencies, media houses, and creative studios',
      'Andheri & Powai: Thriving consumer internet, fintech, and D2C startup hub (IIT Bombay corridor)',
      'Unsurpassed capital concentration driving enterprise SaaS and luxury digital positioning'
    ],
    nearbyLocations: ['pune', 'ahmedabad', 'surat', 'bangalore'],
    clientSnippet: {
      name: 'BKC Private Wealth & Equity Firm',
      metric: '₹2,500 Cr AUM Brand Inquiries',
      quote: 'Kormyx redesigned our digital presence with a bespoke luxury aesthetic. The credibility it generated with ultra-HNI clients is immeasurable.'
    }
  },
  'hyderabad': {
    slug: 'hyderabad',
    name: 'Hyderabad',
    region: REGIONS.TIER_1,
    state: 'Telangana',
    tier: 'Cyberabad & Biotech Capital',
    coordinates: { lat: 17.3850, lng: 78.4867 },
    address: 'HITEC City / Madhapur / Financial District, Hyderabad, Telangana 500081',
    description: 'The City of Pearls turned Cyberabad. Hyderabad hosts mega-campuses for Microsoft, Apple, Google, and Amazon, alongside T-Hub (India’s largest startup incubator) and Genome Valley.',
    businessContext: 'Hyderabad’s tech corridor in HITEC City and Gachibowli is celebrated for enterprise cloud architecture, pharmaceutical tech, and deep-tech startups. Companies demand reliable cloud backends, microservices, and high-impact digital marketing.',
    localHighlights: [
      'HITEC City & Gachibowli: Futuristic cyber district housing the largest global tech campuses outside the US',
      'T-Hub: India’s leading innovation ecosystem driving hundreds of breakthrough startups',
      'Financial District (Nanakramguda): Rapidly growing high-rise corporate banking and SaaS towers',
      'Strong engineering discipline with heavy adoption of AWS, Kubernetes, and enterprise React'
    ],
    nearbyLocations: ['bangalore', 'chennai', 'pune', 'visakhapatnam'],
    clientSnippet: {
      name: 'HITEC City Healthcare SaaS Enterprise',
      metric: 'HIPAA-Compliant Platform across 80+ Hospitals',
      quote: 'Kormyx built our cloud clinical management system from scratch in Hyderabad. Rock-solid security and sublime user experience.'
    }
  },
  'pune': {
    slug: 'pune',
    name: 'Pune',
    region: REGIONS.TIER_1,
    state: 'Maharashtra',
    tier: 'Oxford of the East & Auto-IT Hub',
    coordinates: { lat: 18.5204, lng: 73.8567 },
    address: 'Hinjawadi IT Park Phase 1-3 / Baner, Pune, Maharashtra 411057',
    description: 'The educational, automotive, and IT innovation capital of Western India. Pune combines world-class engineering academia with massive tech hubs in Hinjawadi, Magarpatta, and Kharadi.',
    businessContext: 'Pune is one of India’s top B2B SaaS export cities. With a rich talent pool from premier universities and IT giants, Pune companies build specialized product engineering tools, automotive telematics, and cross-platform mobile apps.',
    localHighlights: [
      'Rajiv Gandhi Infotech Park (Hinjawadi): 2,800+ acres hosting global IT & product engineering leaders',
      'Magarpatta Cybercity & Kharadi EON Free Zone: Major IT and financial services hub',
      'Baner & Balewadi: Booming corridor of agile startups, design agencies, and B2B SaaS firms',
      'Surging demand for React Native mobile apps, B2B SaaS MVPs, and technical content SEO'
    ],
    nearbyLocations: ['mumbai', 'bangalore', 'ahmedabad', 'hyderabad'],
    clientSnippet: {
      name: 'Pune B2B SaaS Automation Platform',
      metric: '$1.8M ARR Growth in 14 Months',
      quote: 'Kormyx built our user interface and engineered our international search marketing. Their SaaS product insights were game-changing.'
    }
  },
  'chennai': {
    slug: 'chennai',
    name: 'Chennai',
    region: REGIONS.TIER_1,
    state: 'Tamil Nadu',
    tier: 'SaaS Capital & Auto Corridor',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    address: 'Old Mahabalipuram Road (OMR) IT Expressway, Chennai, Tamil Nadu 600096',
    description: 'The SaaS capital of India and the Detroit of South Asia. Chennai is the birthplace of world-renowned SaaS giants (Zoho, Freshworks) and is anchored by the OMR IT Expressway and deep industrial corridors.',
    businessContext: 'Chennai is synonymous with sustainable, high-MRR B2B SaaS architecture and deep-domain engineering. Companies here emphasize rock-solid code maintainability, clean unit test coverage, and long-term customer retention.',
    localHighlights: [
      'Old Mahabalipuram Road (OMR): Iconic 45km IT Expressway lined with tech parks and cloud companies',
      'Birthplace and capital of India’s global SaaS ecosystem with thousands of product engineers',
      'Guindy Industrial Estate & T. Nagar: Thriving commercial hubs for finance, healthcare, and retail',
      'Strong focus on cost-efficient cloud scaling, headless web stacks, and international SEO'
    ],
    nearbyLocations: ['bangalore', 'coimbatore', 'hyderabad', 'kochi'],
    clientSnippet: {
      name: 'Chennai OMR Enterprise Helpdesk SaaS',
      metric: '40,000+ Daily Active Support Tickets',
      quote: 'Kormyx developed our customer portal and optimized our Core Web Vitals. Our bounce rate dropped from 48% to 19%.'
    }
  },
  'kolkata': {
    slug: 'kolkata',
    name: 'Kolkata',
    region: REGIONS.TIER_1,
    state: 'West Bengal',
    tier: 'Cultural & Commercial Gateway to East India',
    coordinates: { lat: 22.5726, lng: 88.3639 },
    address: 'Salt Lake Sector V / Rajarhat New Town, Kolkata, West Bengal 700091',
    description: 'The commercial, cultural, and financial gateway to Eastern India and the ASEAN trade corridor. Anchored by Salt Lake Sector V and Rajarhat New Town, Kolkata is a major software export hub.',
    businessContext: 'Kolkata blends historic retail, tea, and steel conglomerates with a fast-expanding IT park belt in Sector V and New Town. Businesses need modern web redesigns, regional e-commerce stores, and high-ROI digital marketing.',
    localHighlights: [
      'Salt Lake Sector V: Premier IT and electronics hub of Eastern India',
      'Rajarhat New Town: Master-planned smart city with modern corporate suites and financial hubs',
      'Commercial crossroads serving West Bengal, Odisha, Bihar, Jharkhand, and North-East India',
      'Fast-growing fintech, legal tech, and cross-border digital services sector'
    ],
    nearbyLocations: ['bhubaneswar', 'patna', 'delhi', 'mumbai'],
    clientSnippet: {
      name: 'Salt Lake Sector V IT Export House',
      metric: '380% Increase in International Inquiries',
      quote: 'Kormyx revitalized our corporate web identity and positioned our services for North American clients. Outstanding results.'
    }
  },
  'ahmedabad': {
    slug: 'ahmedabad',
    name: 'Ahmedabad & GIFT City',
    region: REGIONS.TIER_1,
    state: 'Gujarat',
    tier: 'Enterprise & FinTech Smart City',
    coordinates: { lat: 23.0225, lng: 72.5714 },
    address: 'SG Highway / GIFT City, Ahmedabad / Gandhinagar, Gujarat 382355',
    description: 'The entrepreneurial capital of Gujarat and home to GIFT City (Gujarat International Finance Tec-City). Ahmedabad pairs historic industrial prowess with futuristic international financial and technological infrastructure.',
    businessContext: 'Gujarat’s business leaders possess acute commercial acumen and demand high-ROI software engineering. From chemicals and textile giants digitizing their B2B operations to fintech firms launching in GIFT City, demand for modern tech is soaring.',
    localHighlights: [
      'GIFT City: India’s first operational smart city and international financial services centre (IFSC)',
      'SG Highway & Prahlad Nagar: Thriving corporate strip with tech startups and consulting headquarters',
      'Major chemical, pharmaceutical, and textile conglomerates investing in digital supply chains',
      'Surging demand for multilingual e-commerce, export B2B portals, and programmatic SEO'
    ],
    nearbyLocations: ['surat', 'mumbai', 'pune', 'jaipur', 'indore'],
    clientSnippet: {
      name: 'GIFT City International FinTech Portal',
      metric: '$40M+ Cross-Border Transaction Volume',
      quote: 'Kormyx developed our multi-currency payment dashboard with sub-second API speeds. Reliable, secure, and impeccably designed.'
    }
  },

  // ===================== STATE CAPITALS & TIER-2 HUBS (10 CITIES) =====================
  'jaipur': {
    slug: 'jaipur',
    name: 'Jaipur',
    region: REGIONS.STATE_CAPITALS,
    state: 'Rajasthan',
    tier: 'Tier 2 Capital & D2C Hub',
    coordinates: { lat: 26.9124, lng: 75.7873 },
    address: 'Malviya Nagar / Sitapura Industrial Area, Jaipur, Rajasthan 302017',
    description: 'The Pink City and Rajasthan’s booming startup, handicraft, and tourism technology hub. Jaipur is one of India’s fastest-growing centers for D2C brands, jewelry e-commerce, and software outsourcing.',
    businessContext: 'Jaipur businesses are conquering global e-commerce. From artisanal fashion labels scaling to millions in revenue to hospitality tech platforms, businesses in Malviya Nagar and Sitapura require bespoke Next.js stores and high-converting performance marketing.',
    localHighlights: ['Premier D2C e-commerce hub for jewelry, textiles, and handicrafts', 'Mahindra World City & Sitapura IT SEZ', 'Surging mobile app adoption for hospitality and tourism'],
    nearbyLocations: ['delhi', 'gurgaon', 'ahmedabad', 'chandigarh'],
    clientSnippet: { name: 'Jaipur Luxury D2C Brand', metric: '4.2x ROAS on Meta & Google Ads', quote: 'Kormyx took our artisanal brand from regional retail to national e-commerce dominance.' }
  },
  'chandigarh': {
    slug: 'chandigarh',
    name: 'Chandigarh Tricity',
    region: REGIONS.STATE_CAPITALS,
    state: 'Punjab & Haryana',
    tier: 'Tier 2 Tech & Export Hub',
    coordinates: { lat: 30.7333, lng: 76.7794 },
    address: 'Rajiv Gandhi Chandigarh Technology Park / Mohali IT Hub, Chandigarh 160101',
    description: 'The master-planned Tricity (Chandigarh, Mohali, Panchkula). Home to the Rajiv Gandhi Technology Park and Mohali’s massive software export campuses and immigration tech platforms.',
    businessContext: 'Chandigarh Tricity is a tech export hub serving clients across North America, the UK, and Australia. Software companies and consumer brands here demand Silicon Valley-level frontend engineering and global SEO capabilities.',
    localHighlights: ['Rajiv Gandhi Technology Park (RGCTP)', 'Mohali IT City with major software export parks', 'High-volume immigration, education, and health tech ecosystem'],
    nearbyLocations: ['delhi', 'gurgaon', 'north-delhi', 'dehradun'],
    clientSnippet: { name: 'Mohali IT Export Agency', metric: '250% Growth in North American Retainers', quote: 'Kormyx redesigned our agency positioning and built an ultra-fast headless web presence.' }
  },
  'lucknow': {
    slug: 'lucknow',
    name: 'Lucknow',
    region: REGIONS.STATE_CAPITALS,
    state: 'Uttar Pradesh',
    tier: 'Tier 2 State Capital',
    coordinates: { lat: 26.8467, lng: 80.9462 },
    address: 'Gomti Nagar / Vibhuti Khand IT Corridor, Lucknow, Uttar Pradesh 226010',
    description: 'The capital of India’s most populous state. Lucknow is witnessing unprecedented infrastructural and tech modernization, anchored by the Gomti Nagar IT corridor and HCL IT City.',
    businessContext: 'Lucknow is the administrative and commercial nucleus of Uttar Pradesh. With a massive consumer market, government digitization programs, and healthcare expansion, businesses need modern web portals and mobile applications.',
    localHighlights: ['Gomti Nagar & Vibhuti Khand commercial high-rises', 'HCL IT City on Sultanpur Road', 'Rapidly digitizing healthcare, education, and retail enterprises'],
    nearbyLocations: ['noida', 'delhi', 'kanpur', 'patna'],
    clientSnippet: { name: 'Gomti Nagar Healthcare Network', metric: '65,000+ Online Patient Bookings', quote: 'Kormyx built our comprehensive hospital app and local SEO engine. Exceptional delivery.' }
  },
  'kochi': {
    slug: 'kochi',
    name: 'Kochi',
    region: REGIONS.STATE_CAPITALS,
    state: 'Kerala',
    tier: 'Tier 2 Maritime & Tech Hub',
    coordinates: { lat: 9.9312, lng: 76.2673 },
    address: 'Infopark / Kakkanad SmartCity, Kochi, Kerala 682042',
    description: 'Kerala’s commercial and technology capital. Anchored by Infopark Kochi and SmartCity, Kochi is a prime IT export hub with underwater submarine internet cable landings delivering world-class connectivity.',
    businessContext: 'Kochi combines a booming maritime, logistics, and tourism economy with deep tech capabilities in cloud, AI, and enterprise software. Companies here cater extensively to Middle East and European clients.',
    localHighlights: ['Infopark Phase 1 & 2 housing 500+ tech enterprises', 'SmartCity Kochi special economic zone', 'Direct submarine cable landing ensuring zero-latency international internet bandwidth'],
    nearbyLocations: ['bangalore', 'coimbatore', 'chennai'],
    clientSnippet: { name: 'Infopark Maritime Tech Solutions', metric: 'Sub-80ms International Latency', quote: 'Kormyx built our vessel tracking web app. Remarkable performance and sleek UI.' }
  },
  'indore': {
    slug: 'indore',
    name: 'Indore',
    region: REGIONS.STATE_CAPITALS,
    state: 'Madhya Pradesh',
    tier: 'Tier 2 Commercial Capital',
    coordinates: { lat: 22.7196, lng: 75.8577 },
    address: 'Super Corridor / Vijay Nagar, Indore, Madhya Pradesh 452010',
    description: 'The cleanest city in India and the commercial capital of Madhya Pradesh. With the Super Corridor tech zone and premier campuses of IIT and IIM, Indore is central India’s undisputed startup hub.',
    businessContext: 'Indore’s entrepreneurial energy has made it a favorite destination for IT companies, fintechs, and pharmaceuticals. Businesses choose Kormyx to build enterprise-grade software and capture market share across Central India.',
    localHighlights: ['Super Corridor: Mega IT SEZ housing TCS and Infosys campuses', 'Vijay Nagar: Premier commercial and retail hub', 'Dual prestige of both IIT Indore and IIM Indore talent pipeline'],
    nearbyLocations: ['bhopal', 'ahmedabad', 'mumbai', 'delhi'],
    clientSnippet: { name: 'Indore Super Corridor FinTech Firm', metric: '₹12 Cr Monthly Disbursal Volume', quote: 'Kormyx engineered our loan underwriting portal. Unmatched speed and reliable compliance.' }
  },
  'coimbatore': {
    slug: 'coimbatore',
    name: 'Coimbatore',
    region: REGIONS.STATE_CAPITALS,
    state: 'Tamil Nadu',
    tier: 'Tier 2 Industrial & SaaS Hub',
    coordinates: { lat: 11.0168, lng: 76.9558 },
    address: 'Tidel Park / Avinashi Road / Peelamedu, Coimbatore, Tamil Nadu 641014',
    description: 'The Manchester of South India. Coimbatore is a renowned engineering, manufacturing, and textile giant that has rapidly evolved into Tamil Nadu’s second largest IT and SaaS hub centered around Tidel Park.',
    businessContext: 'Coimbatore’s business leaders demand precision engineering. Whether developing IoT industrial monitoring portals or B2B SaaS applications, companies here appreciate Kormyx’s rigorous engineering principles.',
    localHighlights: ['Tidel Park Coimbatore hosting international software enterprises', 'Heavy industrial engineering and textile machinery cluster', 'High concentration of prestigious engineering institutions'],
    nearbyLocations: ['chennai', 'kochi', 'bangalore'],
    clientSnippet: { name: 'Coimbatore IoT & Industrial Automation', metric: '2,500+ Connected Factory Machines', quote: 'Kormyx built our real-time factory dashboard with WebSockets. Flawless execution.' }
  },
  'surat': {
    slug: 'surat',
    name: 'Surat',
    region: REGIONS.STATE_CAPITALS,
    state: 'Gujarat',
    tier: 'Tier 2 Diamond & Textile Capital',
    coordinates: { lat: 21.1702, lng: 72.8311 },
    address: 'Ring Road / Vesu / Piplod Commercial Hub, Surat, Gujarat 395007',
    description: 'The Diamond City of the world and India’s textile capital. Surat cuts and polishes 90% of the world’s diamonds and is home to the world’s largest office building—the Surat Diamond Bourse.',
    businessContext: 'Surat’s diamond, jewelry, and textile merchants are modernizing at breakneck speed. Moving from offline bazaars to international digital trading platforms, Surat enterprises demand secure, multi-currency e-commerce and high-tier branding.',
    localHighlights: ['Surat Diamond Bourse (SDB): World’s largest commercial office complex', 'Global center of diamond processing and synthetic diamond innovation', 'Textile market producing over 40 million meters of fabric daily'],
    nearbyLocations: ['ahmedabad', 'mumbai', 'vadodara'],
    clientSnippet: { name: 'Surat Diamond Bourse International Exporter', metric: 'Multi-Currency Real-Time B2B Portal', quote: 'Kormyx developed our live diamond inventory platform with 3D views. Absolute brilliance.' }
  },
  'bhubaneswar': {
    slug: 'bhubaneswar',
    name: 'Bhubaneswar',
    region: REGIONS.STATE_CAPITALS,
    state: 'Odisha',
    tier: 'Tier 2 Smart City & IT Hub',
    coordinates: { lat: 20.2961, lng: 85.8245 },
    address: 'Infocity / Chandaka Industrial Estate, Bhubaneswar, Odisha 751024',
    description: 'The Temple City turned leading Smart City and IT hub of Eastern India. Anchored by Infocity and Infovalley, Bhubaneswar hosts major software engineering campuses and educational hubs.',
    businessContext: 'Bhubaneswar is recognized for forward-thinking smart city governance, mining tech, and educational institutions. Companies need high-scale web platforms, government-compliant software, and regional digital growth strategies.',
    localHighlights: ['Infocity & Infovalley hosting top Indian and global IT majors', 'Consistently ranked among India’s top smart cities for infrastructure', 'Surging startup ecosystem supported by premier institutes (IIT, AIIMS, KIIT)'],
    nearbyLocations: ['kolkata', 'visakhapatnam', 'hyderabad'],
    clientSnippet: { name: 'Bhubaneswar Mining Logistics & Tech', metric: '100% Digital Fleet Tracking', quote: 'Kormyx developed our logistics monitoring application. The system operates flawlessly across remote mining belts.' }
  },
  'visakhapatnam': {
    slug: 'visakhapatnam',
    name: 'Visakhapatnam (Vizag)',
    region: REGIONS.STATE_CAPITALS,
    state: 'Andhra Pradesh',
    tier: 'Tier 2 Coastal FinTech & IT Hub',
    coordinates: { lat: 17.6868, lng: 83.2185 },
    address: 'Rushikonda IT Park / Tech Hub, Visakhapatnam, Andhra Pradesh 530045',
    description: 'The City of Destiny and the prime commercial hub of Andhra Pradesh. With its picturesque coastline, deep natural port, naval headquarters, and Rushikonda IT Park, Vizag is an emerging tech leader.',
    businessContext: 'Vizag’s strategic port location, pharmaceutical clusters, and expanding fintech valley make it an attractive tech destination. Businesses need scalable web apps, maritime logistics dashboards, and local digital marketing.',
    localHighlights: ['Rushikonda IT SEZ overlooking the Bay of Bengal', 'Major port, naval command, and maritime trading infrastructure', 'Emerging fintech and cyber security innovation hub'],
    nearbyLocations: ['hyderabad', 'bhubaneswar', 'chennai'],
    clientSnippet: { name: 'Vizag Maritime & Port Logistics', metric: '40% Faster Container Turnaround', quote: 'Kormyx built our port customs documentation portal. Fast, reliable, and user-friendly.' }
  },
  'dehradun': {
    slug: 'dehradun',
    name: 'Dehradun',
    region: REGIONS.STATE_CAPITALS,
    state: 'Uttarakhand',
    tier: 'Tier 2 Capital & Education Hub',
    coordinates: { lat: 30.3165, lng: 78.0322 },
    address: 'IT Park / Sahastradhara Road, Dehradun, Uttarakhand 248001',
    description: 'The capital of Uttarakhand and a renowned educational, institutional, and tourism center. Dehradun blends premier research academies with an emerging IT and software corridor on Sahastradhara Road.',
    businessContext: 'From premier boarding schools and universities requiring modern admissions portals to eco-tourism resorts and organic wellness brands, Dehradun businesses rely on high-conversion websites, mobile apps, and high-ranking SEO.',
    localHighlights: ['IT Park on Sahastradhara Road with specialized software firms', 'Vast institutional network of premier schools, universities, and research centers', 'Booming wellness, organic D2C, and hospitality digital ecosystem'],
    nearbyLocations: ['delhi', 'chandigarh', 'north-delhi'],
    clientSnippet: { name: 'Dehradun Wellness & Hospitality Group', metric: '340% Boost in Direct Web Bookings', quote: 'Kormyx built our experiential booking platform. We eliminated high OTA commission fees.' }
  }
};

// Helper generator to build complete, customized, non-duplicate content for any city + service combination
export function getLocationServiceData(citySlug, serviceSlug) {
  const city = CITIES[citySlug];
  const service = SERVICES[serviceSlug];

  if (!city || !service) return null;

  const isDelhiNcr = city.region === REGIONS.DELHI_NCR;
  const regionLabel = isDelhiNcr ? 'Delhi NCR' : city.state;

  const pageTitle = `Top ${service.name} Company in ${city.name}, ${regionLabel} | Kormyx`;
  const metaDescription = `Looking for the best ${service.name.toLowerCase()} in ${city.name} (${regionLabel})? Kormyx builds high-performance, custom web, mobile, SaaS, and SEO solutions engineered to scale your revenue.`;
  const canonicalUrl = `/locations/${citySlug}/${serviceSlug}`;

  // Generate localized, detailed FAQ schema
  const faqs = [
    {
      question: `Why choose Kormyx for ${service.name.toLowerCase()} in ${city.name}?`,
      answer: `Kormyx combines Silicon Valley engineering standards with deep localized insights into the ${city.name} market. Unlike generic agencies that deliver cookie-cutter templates, we engineer bespoke, high-performance solutions tailored to the specific business climate of ${city.name} and ${regionLabel}, guaranteeing sub-second load times, airtight security, and measurable ROI.`
    },
    {
      question: `How much does ${service.name.toLowerCase()} cost in ${city.name}?`,
      answer: `Our pricing for ${service.name.toLowerCase()} in ${city.name} is scope-driven and transparent. Early-stage MVPs and foundational implementations typically range from ₹1.5L to ₹4.5L, while comprehensive enterprise architectures and scaling digital engines range upwards based on feature complexity, integrations, and performance benchmarks. Every engagement includes a detailed technical milestone roadmap.`
    },
    {
      question: `What is the delivery timeline for a project in ${city.name}?`,
      answer: `Typical turnaround times for ${service.name.toLowerCase()} range from 3 to 8 weeks depending on the project scope. High-velocity landing pages and MVPs can be deployed in as little as 14 business days, while multi-tenant SaaS platforms and enterprise mobile applications follow structured 2-week agile sprints with bi-weekly staging reviews.`
    },
    {
      question: `Do you provide post-launch maintenance and technical support in ${city.name}?`,
      answer: `Yes, every project we launch in ${city.name} includes dedicated 30-day post-launch hypercare. Following that, we offer flexible SLA-backed technical maintenance packages covering server uptime, security patches, Core Web Vitals monitoring, and ongoing feature iterations.`
    },
    {
      question: `Can Kormyx help optimize our existing platform for Google rankings in ${city.name} and ${regionLabel}?`,
      answer: `Absolutely. We specialize in both technical and local SEO for ${city.name}. We implement schema markup, optimize Core Web Vitals (sub-150ms TTFB), execute semantic internal linking, and target high-converting commercial keywords across ${city.name} and the broader ${regionLabel} market.`
    }
  ];

  // Specific local market narrative
  const marketInsight = `In ${city.name}’s rapidly evolving commercial environment, businesses cannot afford sluggish, generic digital assets. Whether catering to local corporate buyers in ${city.address.split('/')[0].trim()} or scaling nationally across India, your digital infrastructure is the primary differentiator. Kormyx empowers ${city.name} brands with ${service.name.toLowerCase()} that blends elite engineering, conversion-focused design, and relentless speed.`;

  return {
    city,
    service,
    pageTitle,
    metaDescription,
    canonicalUrl,
    marketInsight,
    faqs,
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Locations', url: '/locations' },
      ...(isDelhiNcr ? [{ name: 'Delhi NCR', url: '/locations/delhi-ncr' }] : []),
      { name: city.name, url: `/locations/${citySlug}` },
      { name: service.name, url: canonicalUrl }
    ]
  };
}

// Generate structured list of all combinations for sitemap and programmatic routing
export function getAllLocationUrls() {
  const urls = [];

  // Master hubs
  urls.push({ url: '/locations', priority: '0.9', changefreq: 'weekly' });
  urls.push({ url: '/locations/delhi-ncr', priority: '0.9', changefreq: 'weekly' });

  // City Hubs
  Object.keys(CITIES).forEach((citySlug) => {
    urls.push({
      url: `/locations/${citySlug}`,
      priority: CITIES[citySlug].region === REGIONS.DELHI_NCR ? '0.85' : '0.8',
      changefreq: 'weekly'
    });

    // Each Service for this City
    Object.keys(SERVICES).forEach((serviceSlug) => {
      urls.push({
        url: `/locations/${citySlug}/${serviceSlug}`,
        priority: CITIES[citySlug].region === REGIONS.DELHI_NCR ? '0.8' : '0.75',
        changefreq: 'monthly'
      });
    });
  });

  return urls;
}

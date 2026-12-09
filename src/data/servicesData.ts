export interface ServiceDetail {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroSummary: string;
  overview: string;
  iconName:
    | 'Globe'
    | 'Smartphone'
    | 'BrainCircuit'
    | 'Workflow'
    | 'TrendingUp'
    | 'Layers';
  offerings: {
    id?: string;
    title: string;
    description: string;
  }[];
  keyFeatures: string[];
  businessBenefits: string[];
  developmentApproach: {
    step: string;
    title: string;
    description: string;
  }[];
  technologies: string[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'website-development',
    slug: 'website-development',
    number: '01',
    title: 'Website Development',
    shortTitle: 'Website Development',
    tagline: 'High-Converting, Responsive & Search-Ready Digital Flagships',
    heroSummary:
      'We engineer modern corporate websites, custom business portals, e-commerce platforms, and CMS-powered digital properties built for speed, accessibility, and search visibility.',
    overview:
      'Your website is your primary global storefront and credibility engine. At LOGIC BE YELLOW GICB, we combine user-centric UI/UX design with clean semantic frontend engineering so your brand stands out, loads rapidly across devices, and converts visitors into qualified business enquiries.',
    iconName: 'Globe',
    offerings: [
      {
        title: 'Corporate Websites',
        description:
          'Executive-grade multi-page corporate sites with crisp information architecture, investor/client credibility sections, and unified brand systems.',
      },
      {
        title: 'Business Websites',
        description:
          'Lead-focused service websites engineered with structured landing journeys, interactive enquiry flows, and fast mobile performance.',
      },
      {
        title: 'E-commerce Websites',
        description:
          'Conversion-optimized online storefronts featuring catalog filtering, secure checkout flows, inventory management, and payment gateway readiness.',
      },
      {
        title: 'CMS-based Websites',
        description:
          'Flexible headless and traditional content management architectures empowering marketing teams to publish updates effortlessly.',
      },
      {
        title: 'SEO-Friendly Websites',
        description:
          'Clean semantic HTML, structured schema markup, Core Web Vitals optimization, and Open Graph metadata baked into every release.',
      },
    ],
    keyFeatures: [
      'Mobile-first responsive layout across desktop, tablet, and smartphone viewports',
      'Core Web Vitals and asset optimization for rapid page loads',
      'Clean semantic markup and technical SEO / schema readiness',
      'Accessible WCAG-conscious navigation, forms, and interactive states',
      'Custom visual storytelling aligned to your corporate identity',
    ],
    businessBenefits: [
      'Stronger first impression and elevated enterprise trust',
      'Higher organic discoverability across search engines',
      'Streamlined lead capture with validated enquiry workflows',
      'Lower maintenance friction with modular component systems',
    ],
    developmentApproach: [
      {
        step: '01',
        title: 'Discovery & Sitemap Architecture',
        description: 'Define audience journeys, conversion goals, and clear content hierarchy.',
      },
      {
        step: '02',
        title: 'UI/UX Prototyping & Design System',
        description: 'Craft responsive visual layouts, color tokens, and accessible component specs.',
      },
      {
        step: '03',
        title: 'Engineering & SEO Integration',
        description: 'Build modular code with metadata, performance tuning, and interactive validation.',
      },
      {
        step: '04',
        title: 'QA Testing & Production Launch',
        description: 'Verify cross-browser responsiveness, analytics hooks, and smooth deployment.',
      },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Headless CMS', 'Schema.org', 'Vite'],
  },
  {
    id: 'web-mobile-app-development',
    slug: 'web-mobile-app-development',
    number: '02',
    title: 'Web & Mobile App Development',
    shortTitle: 'Web & Mobile Apps',
    tagline: 'Scalable SaaS Platforms, Enterprise Portals & Native-Grade Mobile Apps',
    heroSummary:
      'From custom web applications and multi-tenant SaaS products to Android and iOS mobile apps, we engineer resilient digital products designed to scale with your user base.',
    overview:
      'Modern businesses and startups require software tailored to their workflows rather than rigid off-the-shelf tools. We architect and build secure web applications, enterprise portals, and cross-platform/native mobile applications with thoughtful UX and maintainable codebases.',
    iconName: 'Smartphone',
    offerings: [
      {
        id: 'web-apps',
        title: 'Custom Web Applications',
        description:
          'Interactive dashboards, customer portals, booking engines, and operational tools built with modern reactive architectures.',
      },
      {
        id: 'mobile-apps',
        title: 'Android Applications',
        description:
          'Reliable, responsive Android mobile applications optimized for diverse screen sizes, offline resilience, and Play Store standards.',
      },
      {
        title: 'iOS Applications',
        description:
          'Polished iOS mobile experiences adhering to Apple human interface guidelines, smooth animations, and secure device integrations.',
      },
      {
        title: 'Enterprise Applications',
        description:
          'Role-based internal platforms, ERP/CRM extensions, and multi-department workflow systems with strict auditability.',
      },
      {
        title: 'SaaS Product Development',
        description:
          'End-to-end multi-tenant SaaS engineering including onboarding, subscription architecture, analytics, and tenant isolation.',
      },
    ],
    keyFeatures: [
      'Modular component-driven frontend and resilient API architecture',
      'Role-based access control (RBAC) and secure authentication patterns',
      'Real-time notifications, sync states, and responsive mobile ergonomics',
      'Automated test coverage and scalable cloud deployment pipelines',
      'Telemetry-ready instrumentation for product iteration',
    ],
    businessBenefits: [
      'Faster time-to-market for new digital products and MVPs',
      'Consistent user experience across web, Android, and iOS',
      'Reduced operational bottlenecks through tailored internal tools',
      'Built-in scalability to support growing users and data volume',
    ],
    developmentApproach: [
      {
        step: '01',
        title: 'Product Scoping & Domain Modeling',
        description: 'Map user personas, core workflows, data schemas, and security boundaries.',
      },
      {
        step: '02',
        title: 'Interactive Wireframes & System Design',
        description: 'Validate flows early while designing APIs and cloud topology.',
      },
      {
        step: '03',
        title: 'Agile Sprint Engineering',
        description: 'Deliver iterative web and mobile builds with continuous review checkpoints.',
      },
      {
        step: '04',
        title: 'Release, Store Readiness & Scaling',
        description: 'Deploy to cloud and mobile app stores with monitoring and ongoing support.',
      },
    ],
    technologies: ['React', 'TypeScript', 'React Native', 'Flutter', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    id: 'ai-engineering-development',
    slug: 'ai-engineering-development',
    number: '03',
    title: 'AI Engineering & Development',
    shortTitle: 'AI Engineering',
    tagline: 'Production Generative AI Systems, Custom Models & Intelligent Products',
    heroSummary:
      'We design and engineer production-grade Generative AI solutions, custom AI applications, RAG knowledge assistants, autonomous AI agents, and LLM integrations.',
    overview:
      'Moving beyond AI prototypes requires careful prompt engineering, retrieval accuracy, latency optimization, guardrails, and clean software integration. Our AI Engineering practice builds dependable AI-powered products and enterprise assistants grounded in your real business data.',
    iconName: 'BrainCircuit',
    offerings: [
      {
        title: 'Generative AI Solutions',
        description:
          'Domain-adapted content synthesis, document summarization, knowledge extraction, and multimodal assistant pipelines.',
      },
      {
        title: 'Custom AI Applications',
        description:
          'End-to-end software products with intelligence embedded at the core—from copilot interfaces to predictive decision dashboards.',
      },
      {
        title: 'AI Chatbots',
        description:
          'Context-aware conversational assistants grounded via Retrieval-Augmented Generation (RAG) for support, sales, and internal ops.',
      },
      {
        title: 'AI Agents',
        description:
          'Goal-oriented multi-step agents capable of tool calling, API orchestration, structured verification, and human-in-the-loop escalation.',
      },
      {
        title: 'AI-Powered Products',
        description:
          'Greenfield SaaS and startup products leveraging foundation models, vector search, and adaptive personalization.',
      },
      {
        title: 'LLM Integration',
        description:
          'Secure integration of commercial or open-weight LLMs into your existing web apps, ERPs, and data pipelines with cost controls.',
      },
    ],
    keyFeatures: [
      'Retrieval-Augmented Generation (RAG) with vector indexing and citation grounding',
      'Multi-provider LLM abstraction with fallback, caching, and token cost governance',
      'Tool-use orchestration with strict schema validation and safety guardrails',
      'Evaluation harnesses to measure accuracy, hallucination resistance, and latency',
      'Privacy-conscious data handling and role-scoped knowledge retrieval',
    ],
    businessBenefits: [
      'Unlock instant answers across large internal document repositories',
      'Launch differentiated AI-native products ahead of competitors',
      'Improve customer responsiveness 24/7 with grounded conversational UX',
      'Maintain engineering control over AI reliability and API spend',
    ],
    developmentApproach: [
      {
        step: '01',
        title: 'AI Use-Case & Feasibility Audit',
        description: 'Identify high-ROI workflows, data readiness, and accuracy requirements.',
      },
      {
        step: '02',
        title: 'Knowledge Pipeline & Model Architecture',
        description: 'Design chunking, embeddings, vector retrieval, and prompt/agent graphs.',
      },
      {
        step: '03',
        title: 'Application Integration & Guardrails',
        description: 'Embed AI endpoints into clean UIs with streaming, logging, and fallbacks.',
      },
      {
        step: '04',
        title: 'Evaluation & Continuous Tuning',
        description: 'Benchmark response quality and iterate prompts/retrieval on live feedback.',
      },
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI / Claude / Gemini APIs', 'LangGraph', 'pgvector', 'Pinecone', 'TypeScript'],
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    number: '04',
    title: 'AI Automation',
    shortTitle: 'AI Automation',
    tagline: 'Autonomous Business Workflows, WhatsApp Bots, CRM Sync & Voice Agents',
    heroSummary:
      'Eliminate repetitive manual tasks with intelligent business process automation, WhatsApp automation, CRM synchronization, AI voice agents, and digital operations assistants.',
    overview:
      'Growing teams lose hundreds of hours every month to manual lead follow-ups, data entry, ticket routing, and disconnected spreadsheets. LOGIC BE YELLOW GICB engineers reliable AI automation pipelines that connect your messaging channels, CRM, and back-office tools into seamless workflows.',
    iconName: 'Workflow',
    offerings: [
      {
        title: 'Business Process Automation',
        description:
          'Automated intake, document parsing, invoice/report routing, and cross-system approvals tailored to your operations.',
      },
      {
        title: 'WhatsApp Automation',
        description:
          'Official WhatsApp Business API workflows for automated lead qualification, appointment booking, order updates, and FAQ resolution.',
      },
      {
        title: 'Workflow Automation',
        description:
          'Event-driven triggers connecting forms, email, Slack/Teams, spreadsheets, and internal APIs with resilient error retries.',
      },
      {
        title: 'CRM Automation',
        description:
          'Automated lead enrichment, pipeline stage updates, follow-up reminders, and AI-drafted outreach synced directly to your CRM.',
      },
      {
        title: 'AI Voice Agents',
        description:
          'Natural conversational voice assistants for inbound call triage, appointment confirmations, and structured information capture.',
      },
      {
        title: 'Intelligent Business Assistants',
        description:
          'Internal executive and operations copilots that summarize metrics, prepare briefs, and trigger approved actions.',
      },
    ],
    keyFeatures: [
      'Human-in-the-loop checkpoints for sensitive approvals and edge cases',
      'Resilient webhook retries, dead-letter logging, and execution audit trails',
      'Seamless CRM, ERP, WhatsApp Business, and calendar integrations',
      'Low-latency conversational voice and messaging orchestration',
      'Modular workflow templates designed for easy future expansion',
    ],
    businessBenefits: [
      'Dramatically faster lead response times across WhatsApp and web channels',
      'Fewer manual copy-paste errors across finance, sales, and operations',
      'Higher team productivity by freeing staff for strategic customer work',
      '24/7 operational continuity without scaling headcount linearly',
    ],
    developmentApproach: [
      {
        step: '01',
        title: 'Operations & Bottleneck Mapping',
        description: 'Trace repetitive workflows, tool touchpoints, and exception paths.',
      },
      {
        step: '02',
        title: 'Automation Blueprint & API Mapping',
        description: 'Design event triggers, AI decision nodes, and fallback safeguards.',
      },
      {
        step: '03',
        title: 'Pipeline Build & Sandbox Testing',
        description: 'Test WhatsApp, CRM, and voice integrations against real scenarios.',
      },
      {
        step: '04',
        title: 'Deployment & Observability',
        description: 'Launch with real-time alerting, usage dashboards, and handover training.',
      },
    ],
    technologies: ['n8n', 'Python', 'Node.js', 'WhatsApp Business API', 'Webhooks', 'CRM APIs', 'Voice AI Pipelines'],
  },
  {
    id: 'digital-marketing-ai',
    slug: 'digital-marketing-ai',
    number: '05',
    title: 'Digital Marketing with AI',
    shortTitle: 'Digital Marketing with AI',
    tagline: 'Next-Generation Growth: SEO, Answer Engine (AEO) & Generative Engine Optimization (GEO)',
    heroSummary:
      'Accelerate brand visibility across traditional search engines and modern AI answer engines through data-driven SEO, AEO, GEO, performance campaigns, and marketing automation.',
    overview:
      'Discovery has evolved beyond blue links—buyers now ask ChatGPT, Perplexity, Gemini, and voice assistants for recommendations. We unite technical SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and AI-accelerated campaign workflows to grow qualified pipeline.',
    iconName: 'TrendingUp',
    offerings: [
      {
        id: 'seo-aeo-geo',
        title: 'Search Engine Optimization (SEO)',
        description:
          'Technical site audits, intent-led keyword architecture, high-authority content structures, and Core Web Vitals optimization.',
      },
      {
        title: 'Answer Engine Optimization (AEO)',
        description:
          'Structured FAQ schemas, direct-answer formatting, and entity clarity engineered to win featured snippets and voice answers.',
      },
      {
        title: 'Generative Engine Optimization (GEO)',
        description:
          'Authoritative, citation-ready digital footprints structured so AI search and generative assistants accurately reference your brand.',
      },
      {
        title: 'Social Media Marketing',
        description:
          'Consistent brand storytelling, visual campaign calendars, and audience engagement across LinkedIn, Instagram, YouTube, and X.',
      },
      {
        title: 'Content Marketing',
        description:
          'Research-backed whitepapers, product guides, landing copy, and thought-leadership articles built with human editorial rigor.',
      },
      {
        title: 'Performance Marketing',
        description:
          'ROI-focused paid search and social acquisition funnels with clear attribution, landing page testing, and conversion tracking.',
      },
      {
        title: 'AI-Powered Marketing Automation',
        description:
          'Personalized email/WhatsApp nurture sequences, audience segmentation, and analytics reporting powered by intelligent workflows.',
      },
    ],
    keyFeatures: [
      'Unified SEO + AEO + GEO strategy for both search and AI discovery',
      'Structured JSON-LD schema and semantic entity optimization',
      'AI-assisted creative testing paired with human brand governance',
      'Full-funnel conversion tracking from ad click to CRM enquiry',
      'Transparent monthly reporting focused on qualified leads and ROI',
    ],
    businessBenefits: [
      'Future-proof brand visibility across search engines and AI assistants',
      'Higher conversion efficiency from aligned landing pages and ads',
      'Consistent multi-channel presence without overwhelming internal teams',
      'Data-backed visibility into what drives customer acquisition',
    ],
    developmentApproach: [
      {
        step: '01',
        title: 'Digital Audit & Visibility Baseline',
        description: 'Benchmark technical SEO, AI citation presence, and competitor positioning.',
      },
      {
        step: '02',
        title: 'Channel & Content Strategy',
        description: 'Build integrated SEO/AEO/GEO roadmaps and performance campaign funnels.',
      },
      {
        step: '03',
        title: 'Execution & Automation Wiring',
        description: 'Publish optimized assets, launch targeted ads, and connect CRM nurture flows.',
      },
      {
        step: '04',
        title: 'Analytics, Attribution & Optimization',
        description: 'Refine messaging, bids, and schemas based on real conversion performance.',
      },
    ],
    technologies: ['Google Analytics 4', 'Search Console', 'JSON-LD Schema', 'Meta & Google Ads', 'CRM Nurture', 'AI Content Ops'],
  },
  {
    id: 'full-stack-development',
    slug: 'full-stack-development',
    number: '06',
    title: 'Full Stack Development',
    shortTitle: 'Full Stack Development',
    tagline: 'End-to-End Frontend, Backend, Database, API & Cloud Infrastructure Engineering',
    heroSummary:
      'Complete software engineering spanning intuitive user interfaces, robust backend microservices, scalable database architecture, secure APIs, cloud deployment, and long-term maintenance.',
    overview:
      'Great digital products depend on seamless harmony between user experience, backend logic, data integrity, and cloud reliability. Our Full Stack Development teams take ownership across the entire technical stack so you never have to coordinate fragmented vendors.',
    iconName: 'Layers',
    offerings: [
      {
        title: 'Frontend Development',
        description:
          'Accessible, responsive interfaces crafted in React, Next.js, TypeScript, and Tailwind CSS with crisp state management.',
      },
      {
        title: 'Backend Development',
        description:
          'High-throughput server applications, business logic layers, authentication services, and background job workers.',
      },
      {
        title: 'Database Architecture',
        description:
          'Normalized relational schemas, NoSQL document stores, vector indexes, query optimization, and automated backup strategies.',
      },
      {
        title: 'API Development',
        description:
          'Well-documented REST and GraphQL APIs, third-party payment/CRM integrations, rate limiting, and versioned contracts.',
      },
      {
        title: 'Cloud Deployment',
        description:
          'Containerized CI/CD pipelines, environment parity, SSL/TLS security, and auto-scaling infrastructure on AWS, GCP, or Azure.',
      },
      {
        title: 'Application Maintenance',
        description:
          'Proactive dependency updates, uptime monitoring, security patching, performance profiling, and iterative feature enhancements.',
      },
    ],
    keyFeatures: [
      'Clean TypeScript & Python codebases with strict typing and linting',
      'Zero-downtime deployment patterns and automated CI/CD workflows',
      'Secure data encryption in transit and at rest with OWASP awareness',
      'Modular API contracts ready for web, mobile, and AI client apps',
      'Dedicated SLA-aligned maintenance and technical support options',
    ],
    businessBenefits: [
      'Single accountable engineering partner from UI pixel to cloud server',
      'Predictable scalability as traffic, features, and integrations expand',
      'Lower technical debt through clean architecture and documentation',
      'Long-term peace of mind with structured post-launch maintenance',
    ],
    developmentApproach: [
      {
        step: '01',
        title: 'Architecture Blueprint & Tech Selection',
        description: 'Align stack choices with workload, compliance, and budget targets.',
      },
      {
        step: '02',
        title: 'Database & API Contract Design',
        description: 'Establish resilient data models and documented endpoints before parallel build.',
      },
      {
        step: '03',
        title: 'Full-Stack Implementation & Testing',
        description: 'Build frontend and backend modules in synchronized sprints with code reviews.',
      },
      {
        step: '04',
        title: 'Cloud Release & Lifecycle Care',
        description: 'Deploy with observability, automated backups, and ongoing maintenance.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS / Azure'],
  },
];

export const NAVIGATION_SERVICE_LINKS = [
  { label: 'Website Development', path: '/services/website-development' },
  { label: 'Web Application Development', path: '/services/web-mobile-app-development#web-apps' },
  { label: 'Mobile App Development', path: '/services/web-mobile-app-development#mobile-apps' },
  { label: 'Full Stack Development', path: '/services/full-stack-development' },
  { label: 'AI Engineering & Development', path: '/services/ai-engineering-development' },
  { label: 'AI Automation & AI Agents', path: '/services/ai-automation' },
  { label: 'Digital Marketing with AI', path: '/services/digital-marketing-ai' },
  { label: 'SEO, AEO & GEO', path: '/services/digital-marketing-ai#seo-aeo-geo' },
];

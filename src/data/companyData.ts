export interface EditableStat {
  id: string;
  value: string;
  label: string;
  placeholderNote: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department:
    | 'Leadership Team'
    | 'Technical Team'
    | 'AI Engineering Team'
    | 'Development Team'
    | 'Marketing Team'
    | 'Training & Academic Team';
  bio: string;
  linkedinUrl: string;
  isPlaceholder: boolean;
}

export interface ClientSlot {
  id: string;
  name: string;
  industry: string;
  summary: string;
  isPlaceholder: boolean;
}

export interface TestimonialSlot {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  isPlaceholder: boolean;
}

export interface CaseStudySlot {
  id: string;
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  outcomePlaceholder: string;
  tags: string[];
  isPlaceholder: boolean;
}

export const COMPANY_INFO = {
  brandName: 'LOGIC BE YELLOW GICB',
  shortBrand: 'LogicBee Yellow GICB',
  tagline: 'Advanced Technology | AI Engineering | Digital Transformation | Startup Enablement',
  positioningStatement:
    'We are a technology-driven company focused on building scalable software solutions, implementing AI-powered business automation, and enabling startups through technology, talent and strategic support.',
  heroHeadline: 'Engineering Technology. Empowering Businesses. Enabling Startups.',
  heroDescription:
    'We build intelligent digital solutions through advanced software engineering, AI automation, and technology-driven business innovation. From startups to established enterprises, we help businesses transform ideas into scalable digital products.',
  contact: {
    addressPlaceholder: '[Office Street Address, Tech Park / Innovation Hub, City, State, PIN — Editable Placeholder]',
    emailPlaceholder: 'contact@logicbeeyellowgicb.example',
    phonePlaceholder: '+91 [00000 00000 — Editable Phone Placeholder]',
    hoursPlaceholder: 'Monday – Saturday | 9:30 AM – 6:30 PM IST (Editable)',
    mapQueryPlaceholder: 'Bengaluru, India',
  },
  socialLinks: [
    { name: 'LinkedIn', href: '#linkedin-placeholder', label: 'LinkedIn (Configure URL)' },
    { name: 'X / Twitter', href: '#x-placeholder', label: 'X / Twitter (Configure URL)' },
    { name: 'YouTube', href: '#youtube-placeholder', label: 'YouTube (Configure URL)' },
    { name: 'Instagram', href: '#instagram-placeholder', label: 'Instagram (Configure URL)' },
  ],
};

/**
 * Editable statistics placeholders — replace with verified company figures before launch.
 */
export const HOME_STATS_PLACEHOLDERS: EditableStat[] = [
  {
    id: 'stat-projects',
    value: '[XX+]',
    label: 'Projects Delivered',
    placeholderNote: 'Editable Placeholder',
  },
  {
    id: 'stat-clients',
    value: '[XX+]',
    label: 'Clients & Partners',
    placeholderNote: 'Editable Placeholder',
  },
  {
    id: 'stat-startups',
    value: '[XX+]',
    label: 'Startups Enabled',
    placeholderNote: 'Editable Placeholder',
  },
  {
    id: 'stat-talent',
    value: '[XXX+]',
    label: 'Learners & Talent Trained',
    placeholderNote: 'Editable Placeholder',
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    category: 'Frontend & UI Engineering',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Flutter', 'React Native'],
  },
  {
    category: 'Backend & API Systems',
    items: ['Node.js', 'Python (FastAPI / Django)', 'GraphQL', 'REST APIs', 'Microservices'],
  },
  {
    category: 'AI, LLMs & Automation',
    items: ['OpenAI / Frontier LLMs', 'LangChain / LangGraph', 'RAG Pipelines', 'AI Voice & Chat Agents', 'n8n / Workflow Engines'],
  },
  {
    category: 'Data, Cloud & DevOps',
    items: ['PostgreSQL', 'MongoDB', 'Vector Databases', 'AWS / GCP / Azure', 'Docker & CI/CD'],
  },
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    title: 'AI-First Engineering',
    description:
      'Every architecture is designed for modern intelligence—integrating LLMs, workflow automation, and resilient cloud foundations.',
  },
  {
    title: 'Startup-Ready Execution',
    description:
      'Through StartupaaS, founders get dedicated product teams and shared infrastructure without heavy upfront operational overhead.',
  },
  {
    title: 'End-to-End Ownership',
    description:
      'From UI/UX discovery and full-stack build to AI marketing, compliance support, and talent pipelines under one roof.',
  },
  {
    title: 'Transparent Governance',
    description:
      'Clear milestone planning, clean code standards, honest engagement models, and responsive engineering support.',
  },
];

export const CLIENT_LOGO_SLOTS: ClientSlot[] = [
  {
    id: 'client-1',
    name: '[Client Organization 01]',
    industry: 'FinTech & SaaS',
    summary: 'Editable partner logo slot — replace with verified client brand asset.',
    isPlaceholder: true,
  },
  {
    id: 'client-2',
    name: '[Client Organization 02]',
    industry: 'Healthcare Technology',
    summary: 'Editable partner logo slot — replace with verified client brand asset.',
    isPlaceholder: true,
  },
  {
    id: 'client-3',
    name: '[Client Organization 03]',
    industry: 'E-Commerce & Retail',
    summary: 'Editable partner logo slot — replace with verified client brand asset.',
    isPlaceholder: true,
  },
  {
    id: 'client-4',
    name: '[Client Organization 04]',
    industry: 'EdTech & Higher Education',
    summary: 'Editable partner logo slot — replace with verified client brand asset.',
    isPlaceholder: true,
  },
  {
    id: 'client-5',
    name: '[Client Organization 05]',
    industry: 'Logistics & Supply Chain',
    summary: 'Editable partner logo slot — replace with verified client brand asset.',
    isPlaceholder: true,
  },
  {
    id: 'client-6',
    name: '[Client Organization 06]',
    industry: 'Enterprise Services',
    summary: 'Editable partner logo slot — replace with verified client brand asset.',
    isPlaceholder: true,
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'testimonial-1',
    quote:
      '[Editable Client Testimonial Placeholder — Insert verified feedback describing how LOGIC BE YELLOW GICB delivered software engineering or AI automation value.]',
    author: '[Client Representative Name]',
    role: '[Role / Title]',
    organization: '[Client Company Name]',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-2',
    quote:
      '[Editable Startup Founder Testimonial Placeholder — Insert verified quote from a StartupaaS partner covering product launch speed and team collaboration.]',
    author: '[Founder Name]',
    role: '[Co-Founder & CEO]',
    organization: '[Startup Venture Name]',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-3',
    quote:
      '[Editable Academic Partner Testimonial Placeholder — Insert verified feedback from a college dean or placement director on industry training outcomes.]',
    author: '[Academic Director Name]',
    role: '[Dean / Placement Head]',
    organization: '[Partner Institution Name]',
    isPlaceholder: true,
  },
];

export const CASE_STUDY_SLOTS: CaseStudySlot[] = [
  {
    id: 'case-1',
    title: 'AI-Automated Customer & CRM Pipeline [Sample Template]',
    industry: 'B2B Operations',
    challenge:
      'High manual lead triage volume across WhatsApp, web forms, and internal CRM tools.',
    solution:
      'Architecture blueprint combining custom LLM intent routing, WhatsApp Business automation, and CRM webhook synchronization.',
    outcomePlaceholder: '[Insert verified turnaround time & conversion metrics once approved]',
    tags: ['AI Agents', 'CRM Automation', 'WhatsApp API'],
    isPlaceholder: true,
  },
  {
    id: 'case-2',
    title: 'StartupaaS Multi-Tenant SaaS MVP Launch [Sample Template]',
    industry: 'SaaS / Venture Build',
    challenge:
      'Early-stage founders needed a production web platform without building an internal engineering office from scratch.',
    solution:
      'Allocated full-stack pod, UI/UX design system, cloud deployment pipeline, and DPIIT startup documentation guidance.',
    outcomePlaceholder: '[Insert verified launch timeline & adoption metrics once approved]',
    tags: ['StartupaaS', 'Full Stack', 'Cloud SaaS'],
    isPlaceholder: true,
  },
  {
    id: 'case-3',
    title: 'Campus AI Innovation Lab & Placement Track [Sample Template]',
    industry: 'Higher Education',
    challenge:
      'Aligning final-year engineering curriculum with generative AI and production full-stack practices.',
    solution:
      'Structured industry-oriented workshops, capstone project mentoring, and technical readiness assessments.',
    outcomePlaceholder: '[Insert verified student cohort & placement figures once approved]',
    tags: ['College Programs', 'GenAI Workshops', 'Placement Readiness'],
    isPlaceholder: true,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'lead-1',
    name: '[Founder / Managing Director Name]',
    designation: 'Founder & Chief Executive Officer (Placeholder)',
    department: 'Leadership Team',
    bio: 'Leads corporate strategy, Startup-as-a-Service (StartupaaS) partnerships, and enterprise technology transformation initiatives.',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
  {
    id: 'lead-2',
    name: '[Co-Founder / CTO Name]',
    designation: 'Chief Technology Officer (Placeholder)',
    department: 'Leadership Team',
    bio: 'Oversees distributed software architecture, AI engineering standards, cloud security, and technical delivery governance.',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
  {
    id: 'tech-1',
    name: '[Principal Solutions Architect Name]',
    designation: 'Head of Technical Architecture (Placeholder)',
    department: 'Technical Team',
    bio: 'Designs scalable multi-tenant cloud architectures, high-availability databases, and enterprise API integrations.',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
  {
    id: 'ai-1',
    name: '[Lead AI Engineer Name]',
    designation: 'Lead AI & Automation Architect (Placeholder)',
    department: 'AI Engineering Team',
    bio: 'Specializes in LLM orchestration, retrieval-augmented generation (RAG), autonomous agents, and AI voice workflows.',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
  {
    id: 'dev-1',
    name: '[Senior Full Stack Lead Name]',
    designation: 'Lead Full Stack & Mobile Engineer (Placeholder)',
    department: 'Development Team',
    bio: 'Leads frontend, backend, and cross-platform mobile product pods delivering production web and SaaS platforms.',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
  {
    id: 'mkt-1',
    name: '[Digital Growth Lead Name]',
    designation: 'Head of AI Digital Marketing (Placeholder)',
    department: 'Marketing Team',
    bio: 'Drives integrated SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and performance campaigns.',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
  {
    id: 'acad-1',
    name: '[Head of Training & Academics Name]',
    designation: 'Director — Training & College Programs (Placeholder)',
    department: 'Training & Academic Team',
    bio: 'Directs industry-aligned technical bootcamps, college MoU partnerships, AI innovation labs, and placement mentorship.',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
];

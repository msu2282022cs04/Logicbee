import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Eye,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import aboutTechHubImg from '../assets/illustrations/about-tech-hub.jpg';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import {
  COMPANY_INFO,
  TEAM_MEMBERS,
  TECH_STACK_CATEGORIES,
  WHY_CHOOSE_US_ITEMS,
} from '../data/companyData';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description: COMPANY_INFO.positioningStatement,
  });

  const coreValues = [
    {
      icon: Cpu,
      title: 'Engineering Excellence',
      text: 'Clean architecture, rigorous testing, and dependable code standards across every software and AI build.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparency & Integrity',
      text: 'Honest commercial engagement models, realistic timelines, and clear milestone visibility.',
    },
    {
      icon: HeartHandshake,
      title: 'Client & Founder Empathy',
      text: 'Partnering alongside startups and enterprises as invested long-term technology builders.',
    },
    {
      icon: Award,
      title: 'Continuous Learning',
      text: 'Advancing applied AI capabilities while preparing students and engineers for modern industry roles.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="About LOGIC BE YELLOW GICB"
        title="Innovating Today. Building Scalable Tomorrow."
        description={COMPANY_INFO.positioningStatement}
        actions={
          <>
            <Button to="/services" variant="primary">
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/startup-enablement" variant="secondary-dark">
              StartupaaS Program
            </Button>
          </>
        }
        visual={
          <div className="overflow-hidden rounded-2xl border border-[#FFD400]/30 shadow-[0_0_32px_-8px_rgba(255,212,0,0.22)]">
            <img
              src={aboutTechHubImg}
              alt="LOGIC BE YELLOW GICB corporate technology center"
              className="w-full aspect-video object-cover"
            />
          </div>
        }
        sticker={
          <BeeSticker
            pose="welcome"
            className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 w-28 sm:w-36 z-10"
          />
        }
      />

      {/* Company Overview, Vision & Mission */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-xl lb-card p-8 sm:p-10">
            <SectionHeading
              align="left"
              eyebrow="Company Overview"
              title="Technology, Talent &"
              highlight="Venture Enablement"
              description="LOGIC BE YELLOW GICB operates at the intersection of enterprise software engineering, applied Artificial Intelligence, and startup ecosystem enablement."
            />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-slate-300 leading-relaxed">
              <p>
                We partner with established businesses seeking digital modernization and AI-driven
                process automation—delivering corporate websites, custom web and mobile platforms,
                LLM integrations, WhatsApp &amp; CRM automation, and AI-powered digital growth (SEO,
                AEO &amp; GEO).
              </p>
              <p>
                Simultaneously, our Startup-as-a-Service (StartupaaS) model removes heavy upfront
                office and recruitment costs for founders, while our Training &amp; Placement and
                College Programs build industry-ready AI and Full Stack talent.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl lb-card p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFD400] text-[#05060A] shadow-[0_0_18px_rgba(255,212,0,0.3)]">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-gold-highlight">Our Vision</h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                To be a trusted global engineering and AI transformation partner where ambitious
                businesses modernize seamlessly, promising startups launch without infrastructure
                barriers, and emerging tech talent thrives.
              </p>
            </div>

            <div className="rounded-xl lb-card-blue p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#00D4FF]/15 border border-[#00D4FF]/40 text-[#00D4FF]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-white">Our Mission</h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                To deliver dependable full-stack software, practical AI automation, transparent
                StartupaaS partnerships, and hands-on technical education that create measurable
                value for clients, founders, and academic institutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#05060A] border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Core Values"
            title="Principles That Guide"
            highlight="Every Engagement"
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val) => (
              <div key={val.title} className="rounded-xl lb-card lb-card-hover p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400]">
                  <val.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-subheading text-base font-bold text-white">{val.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise & Capabilities */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Our Expertise & Capabilities"
            title="Core Engineering"
            highlight="Capabilities"
            description="Multidisciplinary product teams covering design, full-stack systems, AI engineering, and growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Full Stack & SaaS Builds',
                points: [
                  'Corporate & E-Commerce Web Platforms',
                  'Multi-Tenant SaaS & Enterprise Portals',
                  'Android & iOS Mobile Applications',
                  'Cloud Deployment & API Architecture',
                ],
              },
              {
                title: 'AI Engineering & Automation',
                points: [
                  'Generative AI & Custom RAG Systems',
                  'Autonomous AI Agents & Voice Bots',
                  'WhatsApp Business & CRM Automation',
                  'AI-Driven SEO, AEO & GEO Growth',
                ],
              },
              {
                title: 'StartupaaS & Academic Programs',
                points: [
                  'Dedicated Extended Engineering Pods',
                  'Cost + Margin & Profit-Sharing Models',
                  'DPIIT, MSME & Startup Compliance Support',
                  'College AI Labs & Placement Tracks',
                ],
              },
            ].map((block) => (
              <div key={block.title} className="rounded-xl lb-card p-7">
                <h3 className="font-subheading text-lg font-bold text-[#FFD400]">{block.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TECH_STACK_CATEGORIES.map((cat) => (
              <div key={cat.category} className="rounded-xl lb-card-blue p-5">
                <div className="flex items-center gap-2 font-subheading font-bold text-sm text-white mb-3">
                  <Layers className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                  {cat.category}
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {cat.items.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach + Why Choose Us */}
      <section className="py-20 bg-[#05060A] lb-glow-ambient text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              theme="dark"
              eyebrow="Our Approach"
              title="Structured Execution From"
              highlight="Blueprint to Scale"
            />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  step: '01',
                  title: 'Discover & Architect',
                  desc: 'Align business goals, technical feasibility, user journeys, and compliance scope.',
                },
                {
                  step: '02',
                  title: 'Design & Prototype',
                  desc: 'Craft clean, accessible UI/UX systems and validate core flows early.',
                },
                {
                  step: '03',
                  title: 'Engineer & Automate',
                  desc: 'Build reliable full-stack services, AI workflows, and automated QA pipelines.',
                },
                {
                  step: '04',
                  title: 'Launch, Measure & Scale',
                  desc: 'Deploy cleanly to cloud, track outcomes, and support continuous iterations.',
                },
              ].map((phase) => (
                <div key={phase.step} className="rounded-xl lb-card-blue p-6">
                  <span className="font-subheading text-xs font-bold tracking-widest text-[#00D4FF]">
                    STEP {phase.step}
                  </span>
                  <h3 className="mt-3 font-subheading text-lg font-bold text-white">{phase.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{phase.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              theme="dark"
              eyebrow="Why Choose LogicBee Yellow GICB?"
              title="Built for Long-Term"
              highlight="Reliability"
            />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_CHOOSE_US_ITEMS.map((item) => (
                <div key={item.title} className="rounded-xl lb-card p-6">
                  <h3 className="font-subheading text-base font-bold text-[#FFD400]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Leadership & Team Introduction"
            title="Leadership"
            highlight="Directory"
            description="Profile slots below are editable placeholders ready for verified leadership biographies and portraits."
            rightSlot={
              <Button to="/team" variant="secondary-light">
                View Full Team Directory
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.slice(0, 3).map((member) => (
              <div
                key={member.id}
                className="rounded-xl lb-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-12 w-12 rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400] flex items-center justify-center">
                      <Users className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded bg-[#00D4FF]/10 px-2.5 py-1 text-[11px] font-medium text-[#00D4FF] border border-[#00D4FF]/25">
                      Editable Profile
                    </span>
                  </div>
                  <h3 className="mt-4 font-subheading text-base font-bold text-white">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#FFD400]">{member.designation}</p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

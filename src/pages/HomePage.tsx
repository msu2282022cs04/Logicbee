import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Handshake,
  Layers,
  Rocket,
  ShieldCheck,
  Users,
} from 'lucide-react';
import heroAiCoreImg from '../assets/illustrations/hero-ai-core.jpg';
import aboutTechHubImg from '../assets/illustrations/about-tech-hub.jpg';
import startupRocketImg from '../assets/illustrations/startup-rocket-launchpad.jpg';
import trainingAiLabImg from '../assets/illustrations/training-ai-lab.jpg';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { EnquiryForm } from '../components/EnquiryForm';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceIcon } from '../components/ServiceIcon';
import {
  CLIENT_LOGO_SLOTS,
  COMPANY_INFO,
  HOME_STATS_PLACEHOLDERS,
  TECH_STACK_CATEGORIES,
  WHY_CHOOSE_US_ITEMS,
} from '../data/companyData';
import { SERVICES_DATA } from '../data/servicesData';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: 'LOGIC BE YELLOW GICB | Engineering Technology. Empowering Businesses. Enabling Startups.',
    description: COMPANY_INFO.heroDescription,
  });

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#05060A] lb-glow-ambient text-white border-b border-[#FFD400]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="inline-flex items-center rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 font-subheading text-xs font-semibold tracking-wider text-[#FFD400] uppercase shadow-[0_0_16px_rgba(255,212,0,0.12)]">
                {COMPANY_INFO.tagline}
              </p>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.1] text-white">
                Engineering Technology.{' '}
                <span className="text-gold-highlight">Empowering Businesses.</span>{' '}
                Enabling Startups.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                {COMPANY_INFO.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button to="/services" variant="primary" size="lg">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="secondary-dark" size="lg">
                  Start Your Project
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="overflow-hidden rounded-2xl border border-[#00D4FF]/30 shadow-[0_0_36px_-8px_rgba(0,212,255,0.28)] bg-[#090E1E]">
                <img
                  src={heroAiCoreImg}
                  alt="Technology and AI systems visualization"
                  className="w-full aspect-video object-cover"
                />
              </div>
              <BeeSticker
                pose="hero"
                className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 w-28 sm:w-36 lg:w-44 z-10"
              />
            </div>
          </div>

          {/* Clean Statistics Row */}
          <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_STATS_PLACEHOLDERS.map((stat) => (
              <div key={stat.id} className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-gold-highlight">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-medium text-[#00D4FF]/80">
                    ({stat.placeholderNote})
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#0A0D14] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                align="left"
                eyebrow="About Us"
                title="Technology-Driven Engineering &"
                highlight="Startup Enablement"
                description={COMPANY_INFO.positioningStatement}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl lb-card p-5">
                  <h3 className="font-subheading font-semibold text-[#FFD400] text-base">
                    Software &amp; AI Solutions
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                    Scalable websites, custom SaaS applications, LLM integrations, and business
                    process automation.
                  </p>
                </div>
                <div className="rounded-xl lb-card-blue p-5">
                  <h3 className="font-subheading font-semibold text-[#00D4FF] text-base">
                    Startup &amp; Talent Ecosystem
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                    StartupaaS dedicated pods, compliance guidance, industry training, and college
                    partnerships.
                  </p>
                </div>
              </div>

              <div>
                <Button to="/about" variant="secondary-light">
                  More About Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="overflow-hidden rounded-2xl border border-[#FFD400]/25 shadow-[0_0_32px_-10px_rgba(255,212,0,0.2)]">
                <img
                  src={aboutTechHubImg}
                  alt="Modern corporate technology center"
                  loading="lazy"
                  className="w-full aspect-video object-cover"
                />
              </div>
              <BeeSticker
                pose="welcome"
                className="absolute -bottom-6 -left-2 sm:-bottom-8 sm:-left-4 w-24 sm:w-32 z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="bg-[#05060A] py-20 lg:py-24 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Our Services"
            title="Core Technology &"
            highlight="AI Capabilities"
            description="Six structured engineering practices built to take products from architecture to measurable market adoption."
            rightSlot={
              <Button to="/services" variant="outline-light">
                View All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-xl lb-card lb-card-hover p-7"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400] shadow-[0_0_16px_rgba(255,212,0,0.16)]">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-subheading text-xs font-semibold text-[#00D4FF]/80">{service.number}</span>
                  </div>

                  <h3 className="font-subheading text-lg font-bold text-white group-hover:text-[#FFD400] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {service.heroSummary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                    {service.offerings.slice(0, 3).map((item) => (
                      <li key={item.title} className="text-xs font-medium text-slate-400">
                        &bull; {item.title}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-subheading text-sm font-semibold text-[#00D4FF] group-hover:text-[#FFD400] transition-colors">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STARTUP ENABLEMENT (STARTUPAAS) */}
      <section className="relative overflow-hidden bg-[#0A0D14] lb-glow-ambient text-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 font-subheading text-xs font-semibold tracking-wider text-[#FFD400] uppercase">
                <Rocket className="h-4 w-4" aria-hidden="true" />
                <span>Startup Enablement &mdash; StartupaaS</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-white">
                Your Technology Partner.{' '}
                <span className="text-gold-highlight">Your Extended Development Team.</span>
              </h2>

              <p className="text-base text-slate-300 leading-relaxed">
                Launch and scale your startup without the overhead of renting office space,
                managing utilities, or recruiting an internal engineering department from scratch.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  'Dedicated Full Stack & AI Engineers',
                  'Shared Technology Infrastructure',
                  'Cost + Margin & Profit-Sharing Models',
                  'DPIIT, Registration & Grant Guidance',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-[#00D4FF] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button to="/startup-enablement" variant="primary" size="lg">
                  Explore StartupaaS
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/contact?type=Startup+Partnership+Enquiry"
                  variant="secondary-dark"
                  size="lg"
                >
                  Partner With Us
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="overflow-hidden rounded-2xl border border-[#FFD400]/30 shadow-[0_0_36px_-8px_rgba(255,212,0,0.25)]">
                <img
                  src={startupRocketImg}
                  alt="Startup enablement launch visual"
                  loading="lazy"
                  className="w-full aspect-video object-cover"
                />
              </div>
              <BeeSticker
                pose="startup"
                className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 w-28 sm:w-36 lg:w-40 z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING & PLACEMENT + COLLEGE PROGRAMS */}
      <section className="bg-[#05060A] py-20 lg:py-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Talent & Academic Ecosystem"
            title="Training, Placement &"
            highlight="College Partnerships"
            description="Preparing students and professionals for real-world software engineering and AI careers."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Training & Placement */}
            <div className="rounded-xl lb-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-56 overflow-hidden border-b border-white/10 relative">
                  <img
                    src={trainingAiLabImg}
                    alt="Engineers collaborating in a training lab"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <BeeSticker
                    pose="learning"
                    className="absolute bottom-2 right-2 w-24 sm:w-28 z-10"
                  />
                </div>
                <div className="p-7 space-y-3">
                  <p className="font-subheading text-xs font-bold tracking-wider text-[#00D4FF] uppercase">
                    Training &amp; Placement
                  </p>
                  <h3 className="font-subheading text-2xl font-bold text-white">
                    Build Your Future in Technology.
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Hands-on tracks covering Full Stack Development with AI, Python, Generative AI,
                    Prompt Engineering, AI Agents, real-time industry projects, internships, and
                    placement assistance.
                  </p>
                </div>
              </div>
              <div className="px-7 pb-7">
                <Button to="/training-placement" variant="secondary-light">
                  Explore Training Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* College Programs */}
            <div className="rounded-xl lb-card-blue p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#00D4FF]/15 border border-[#00D4FF]/35 text-[#00D4FF]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-subheading text-xs font-bold tracking-wider text-[#FFD400] uppercase">
                  College Programs
                </p>
                <h3 className="font-subheading text-2xl font-bold text-white">
                  Bridging the Gap Between Academics and Industry.
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Institutional programs designed for colleges and universities to bring modern
                  software engineering and AI capabilities directly to campus.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {[
                    'Industry-Oriented Training',
                    'AI & GenAI Workshops',
                    'Campus AI Innovation Labs',
                    'Faculty Development Programs',
                    'Hackathons & Innovation Events',
                    'Technology MoU Partnerships',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-200 font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#FFD400] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 flex flex-wrap gap-3">
                <Button to="/college-programs" variant="secondary-light">
                  Explore College Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/contact?type=College+Partnership+Enquiry" variant="outline-light">
                  Academic Enquiry
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK & WHY CHOOSE US */}
      <section className="bg-[#0A0D14] py-20 lg:py-24 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <SectionHeading
              eyebrow="Technology Stack"
              title="Modern Engineering"
              highlight="Tools & Platforms"
              description="Reliable frameworks, AI orchestration layers, and cloud infrastructure tailored to each workload."
            />
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECH_STACK_CATEGORIES.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl lb-card-blue lb-card-hover p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Layers className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />
                    <h3 className="font-subheading font-bold text-base text-white">{group.category}</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    {group.items.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Why Organizations Partner With"
              highlight="LOGIC BE YELLOW GICB"
            />
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_US_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-xl lb-card lb-card-hover p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400] mb-4">
                    {idx === 0 && <Cpu className="h-5 w-5" aria-hidden="true" />}
                    {idx === 1 && <Rocket className="h-5 w-5" aria-hidden="true" />}
                    {idx === 2 && <Users className="h-5 w-5" aria-hidden="true" />}
                    {idx === 3 && <ShieldCheck className="h-5 w-5" aria-hidden="true" />}
                  </div>
                  <h3 className="font-subheading text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR CLIENTS & OUR TEAM */}
      <section className="bg-[#05060A] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            align="left"
            eyebrow="Our Clients"
            title="Client Portfolio &"
            highlight="Case Study Framework"
            description="Partner logo slots and case studies are prepared as editable placeholders until verified client approvals are provided."
            rightSlot={
              <div className="flex flex-wrap gap-3">
                <Button to="/clients" variant="outline-light">
                  View Clients Page
                </Button>
                <Button to="/team" variant="secondary-light">
                  Meet Our Team
                </Button>
              </div>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_LOGO_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="rounded-xl bg-[#0E121B] border border-dashed border-[#FFD400]/30 p-6 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-subheading text-sm font-bold text-white">
                    <Handshake className="h-4 w-4 text-[#FFD400]" aria-hidden="true" />
                    {slot.name}
                  </span>
                  <span className="rounded bg-[#00D4FF]/10 px-2 py-0.5 text-[11px] font-medium text-[#00D4FF] border border-[#00D4FF]/25">
                    Editable Slot
                  </span>
                </div>
                <p className="mt-2 font-subheading text-xs font-semibold text-[#FFD400]">{slot.industry}</p>
                <p className="mt-1 text-xs text-slate-300">{slot.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT US */}
      <section className="bg-[#0A0D14] py-20 lg:py-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                align="left"
                eyebrow="Contact Us"
                title="Start a Conversation"
                highlight="With Our Team"
                description="Reach out for custom software engineering, AI automation, StartupaaS partnerships, training cohorts, or college MoUs."
              />

              <div className="rounded-xl lb-card p-6 space-y-3 text-sm text-slate-300">
                <div className="flex items-center gap-2 font-subheading font-semibold text-[#FFD400]">
                  <Building2 className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                  <span>LOGIC BE YELLOW GICB</span>
                </div>
                <p>
                  <strong className="text-white">Email:</strong>{' '}
                  <span className="break-all">{COMPANY_INFO.contact.emailPlaceholder}</span>
                </p>
                <p>
                  <strong className="text-white">Phone:</strong>{' '}
                  {COMPANY_INFO.contact.phonePlaceholder}
                </p>
                <p>
                  <strong className="text-white">Address:</strong>{' '}
                  {COMPANY_INFO.contact.addressPlaceholder}
                </p>
              </div>

              <Button to="/contact" variant="outline-light">
                Open Full Contact Page
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                title="Send an Enquiry"
                subtitle="Choose your enquiry type and share your requirements below."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

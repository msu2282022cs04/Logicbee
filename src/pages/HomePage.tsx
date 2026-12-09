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
      <section className="bg-[#0B1633] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold tracking-widest text-[#FFD400] uppercase">
                {COMPANY_INFO.tagline}
              </p>

              <h1 className="text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight">
                Engineering Technology.{' '}
                <span className="text-[#FFD400]">Empowering Businesses.</span>{' '}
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

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-700/80 shadow-xl bg-[#090E1E]">
                <img
                  src={heroAiCoreImg}
                  alt="Technology and AI systems visualization"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>
          </div>

          {/* Clean Statistics Row */}
          <div className="mt-14 pt-10 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_STATS_PLACEHOLDERS.map((stat) => (
              <div key={stat.id} className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-[#FFD400]">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    ({stat.placeholderNote})
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-white py-20 lg:py-24">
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
                <div className="rounded-xl bg-[#F8FAFC] p-5 border border-slate-200">
                  <h3 className="font-semibold text-[#0F172A] text-base">
                    Software &amp; AI Solutions
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    Scalable websites, custom SaaS applications, LLM integrations, and business
                    process automation.
                  </p>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] p-5 border border-slate-200">
                  <h3 className="font-semibold text-[#0F172A] text-base">
                    Startup &amp; Talent Ecosystem
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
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

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <img
                  src={aboutTechHubImg}
                  alt="Modern corporate technology center"
                  loading="lazy"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="bg-[#F8FAFC] py-20 lg:py-24 border-y border-slate-200">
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
                className="group flex flex-col justify-between rounded-xl bg-white p-7 border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1633] text-[#FFD400]">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{service.number}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#003B8E] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {service.heroSummary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                    {service.offerings.slice(0, 3).map((item) => (
                      <li key={item.title} className="text-xs font-medium text-slate-600">
                        &bull; {item.title}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#003B8E]">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STARTUP ENABLEMENT (STARTUPAAS) */}
      <section className="bg-[#0B1633] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#FFD400] uppercase">
                <Rocket className="h-4 w-4" aria-hidden="true" />
                <span>Startup Enablement &mdash; StartupaaS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Your Technology Partner.{' '}
                <span className="text-[#FFD400]">Your Extended Development Team.</span>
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
                    <CheckCircle2 className="h-4 w-4 text-[#FFD400] shrink-0" aria-hidden="true" />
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

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-700/80 shadow-xl">
                <img
                  src={startupRocketImg}
                  alt="Startup enablement launch visual"
                  loading="lazy"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING & PLACEMENT + COLLEGE PROGRAMS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Talent & Academic Ecosystem"
            title="Training, Placement &"
            highlight="College Partnerships"
            description="Preparing students and professionals for real-world software engineering and AI careers."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Training & Placement */}
            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-56 overflow-hidden border-b border-slate-200">
                  <img
                    src={trainingAiLabImg}
                    alt="Engineers collaborating in a training lab"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 space-y-3">
                  <p className="text-xs font-bold tracking-wider text-[#003B8E] uppercase">
                    Training &amp; Placement
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F172A]">
                    Build Your Future in Technology.
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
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
            <div className="rounded-xl bg-white border border-slate-200 p-7 sm:p-8 flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1633] text-[#FFD400]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold tracking-wider text-[#003B8E] uppercase">
                  College Programs
                </p>
                <h3 className="text-2xl font-bold text-[#0F172A]">
                  Bridging the Gap Between Academics and Industry.
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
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
                      className="flex items-center gap-2 text-sm text-[#0F172A] font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#003B8E] shrink-0" aria-hidden="true" />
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
      <section className="bg-[#F8FAFC] py-20 lg:py-24 border-y border-slate-200">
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
                  className="rounded-xl bg-white p-6 border border-slate-200"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Layers className="h-5 w-5 text-[#003B8E]" aria-hidden="true" />
                    <h3 className="font-bold text-base text-[#0F172A]">{group.category}</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#475569]">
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
                  className="rounded-xl bg-white p-6 border border-slate-200"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1633] text-[#FFD400] mb-4">
                    {idx === 0 && <Cpu className="h-5 w-5" aria-hidden="true" />}
                    {idx === 1 && <Rocket className="h-5 w-5" aria-hidden="true" />}
                    {idx === 2 && <Users className="h-5 w-5" aria-hidden="true" />}
                    {idx === 3 && <ShieldCheck className="h-5 w-5" aria-hidden="true" />}
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR CLIENTS & OUR TEAM */}
      <section className="bg-white py-20 lg:py-24">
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
                className="rounded-xl bg-[#F8FAFC] border border-dashed border-slate-300 p-6 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                    <Handshake className="h-4 w-4 text-[#003B8E]" aria-hidden="true" />
                    {slot.name}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-slate-500 border border-slate-200">
                    Editable Slot
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[#003B8E]">{slot.industry}</p>
                <p className="mt-1 text-xs text-[#475569]">{slot.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT US */}
      <section className="bg-[#F8FAFC] py-20 lg:py-24 border-t border-slate-200">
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

              <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-3 text-sm text-[#475569]">
                <div className="flex items-center gap-2 font-semibold text-[#0F172A]">
                  <Building2 className="h-4 w-4 text-[#003B8E]" aria-hidden="true" />
                  <span>LOGIC BE YELLOW GICB</span>
                </div>
                <p>
                  <strong className="text-[#0F172A]">Email:</strong>{' '}
                  <span className="break-all">{COMPANY_INFO.contact.emailPlaceholder}</span>
                </p>
                <p>
                  <strong className="text-[#0F172A]">Phone:</strong>{' '}
                  {COMPANY_INFO.contact.phonePlaceholder}
                </p>
                <p>
                  <strong className="text-[#0F172A]">Address:</strong>{' '}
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

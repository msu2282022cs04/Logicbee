import {
  ArrowRight,
  Building,
  CheckCircle2,
  Cpu,
  FileCheck2,
  Handshake,
  Info,
  Landmark,
  ShieldCheck,
  Users,
} from 'lucide-react';
import startupRocketImg from '../assets/illustrations/startup-rocket-launchpad.jpg';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import {
  ENGAGEMENT_MODELS,
  SHARED_INFRASTRUCTURE_BENEFITS,
  STARTUP_GRANTS_FUNDING_SUPPORT,
  STARTUP_PARTNERSHIP_ITEMS,
  STARTUP_REGISTRATION_SUPPORT,
} from '../data/programsData';
import { usePageMeta } from '../hooks/usePageMeta';

export function StartupEnablementPage() {
  usePageMeta({
    title: 'Startup Enablement (StartupaaS) | Extended Development Team & Venture Support',
    description:
      'Startup-as-a-Service (StartupaaS) by LOGIC BE YELLOW GICB: dedicated product engineering teams, shared infrastructure, registration coordination, and funding & grant assistance.',
  });

  return (
    <div>
      <PageHeader
        eyebrow="Startup-as-a-Service (StartupaaS)"
        title="Your Technology Partner. Your Extended Development Team."
        description="Have a startup idea but worried about the cost of building and managing a technology team? We help startups launch and scale their businesses without the burden of setting up their own development infrastructure, hiring developers, or managing operational expenses."
        actions={
          <>
            <Button
              to="/contact?type=Startup+Partnership+Enquiry&subject=StartupaaS+Partnership+Enquiry"
              variant="primary"
              size="lg"
            >
              Launch With StartupaaS
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <a
              href="#engagement-models"
              className="inline-flex items-center justify-center rounded-lg border border-[#00D4FF]/35 bg-white/5 px-6 py-3 font-subheading text-sm sm:text-base font-medium text-white hover:bg-[#00D4FF]/10 hover:text-[#00D4FF] transition-colors"
            >
              View Engagement Models
            </a>
          </>
        }
        visual={
          <div className="overflow-hidden rounded-2xl border border-[#FFD400]/30 shadow-[0_0_32px_-8px_rgba(255,212,0,0.25)]">
            <img
              src={startupRocketImg}
              alt="Startup enablement launch visual"
              className="w-full aspect-video object-cover"
            />
          </div>
        }
        sticker={
          <BeeSticker
            pose="startup"
            className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 w-28 sm:w-36 z-10"
          />
        }
      />

      {/* A. Startup Technology Partnership */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="A. Startup Technology Partnership"
            title="Dedicated Product"
            highlight="Engineering Teams"
            description="Access multidisciplinary product builders aligned directly to your startup roadmap without recruitment overhead."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STARTUP_PARTNERSHIP_ITEMS.map((item, idx) => (
              <div key={item.title} className="rounded-xl lb-card lb-card-hover p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400]">
                    {idx % 2 === 0 ? (
                      <Users className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <span className="font-subheading text-xs font-semibold text-[#00D4FF]/80">0{idx + 1}</span>
                </div>
                <h3 className="font-subheading text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. Shared Technology Infrastructure */}
      <section className="py-20 bg-[#05060A] border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="B. Shared Technology Infrastructure"
              title="Zero Fixed Facility"
              highlight="Setup Burden"
              description="Focus startup capital on product validation and customer growth rather than office leases and administrative overhead."
            />
            <div className="rounded-xl lb-card-blue p-5 flex items-start gap-3">
              <Building className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-slate-300 leading-relaxed">
                LOGIC BE YELLOW GICB provides workspace, engineering tooling, connectivity, and
                technical governance inside one shared StartupaaS environment.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {SHARED_INFRASTRUCTURE_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl lb-card p-5 flex items-start gap-3.5"
              >
                <CheckCircle2 className="h-5 w-5 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-subheading text-base font-bold text-white">{benefit.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Flexible Development Engagement Model */}
      <section id="engagement-models" className="scroll-mt-24 py-20 bg-[#0A0D14] lb-glow-ambient text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="C. Flexible Development Engagement Model"
            title="Commercial"
            highlight="Partnership Models"
            description="Structured to align engineering velocity with startup capital efficiency under formal agreements."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <div
                key={model.id}
                className={`rounded-xl p-8 flex flex-col justify-between ${
                  idx === 0
                    ? 'lb-card border-[#FFD400]/50'
                    : 'lb-card-blue'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-subheading text-xs font-bold uppercase tracking-wider text-[#FFD400]">
                      {model.badge}
                    </span>
                    <Handshake className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-subheading text-2xl font-bold text-white">{model.title}</h3>
                  <p className="mt-1 font-subheading text-sm font-medium text-[#00D4FF]">{model.subtitle}</p>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {model.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {model.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="h-4 w-4 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-xs text-slate-300 flex items-start gap-2">
                  <Info className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{model.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D & E. Registration Support & Funding & Grant Assistance */}
      <section className="py-20 bg-[#05060A] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div
              id="registration-support"
              className="scroll-mt-24 rounded-xl lb-card-blue p-8"
            >
              <div className="inline-flex items-center gap-2 font-subheading text-xs font-bold tracking-wider text-[#00D4FF] uppercase mb-3">
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                <span>D. Startup Launch &amp; Registration Support</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-white">
                Entity Setup &amp; Compliance Coordination
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Structured documentation and registration support alongside product development.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STARTUP_REGISTRATION_SUPPORT.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-lg bg-[#05060A] p-3.5 border border-[#00D4FF]/25 text-xs sm:text-sm font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="grants-funding"
              className="scroll-mt-24 rounded-xl lb-card text-white p-8"
            >
              <div className="inline-flex items-center gap-2 font-subheading text-xs font-bold tracking-wider text-[#FFD400] uppercase mb-3">
                <Landmark className="h-4 w-4" aria-hidden="true" />
                <span>E. Funding &amp; Grant Assistance</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-white">Startup Grants &amp; Funding Guidance</h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Structured guidance for grant discovery, pitch preparation, and incubation pathways.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STARTUP_GRANTS_FUNDING_SUPPORT.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-lg bg-[#05060A] p-3.5 border border-[#FFD400]/25 text-xs sm:text-sm font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/30 px-4 py-3 text-xs text-amber-200 flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Notice:</strong> We provide structured guidance and readiness support;
                  grant approvals and funding decisions rest solely with respective agencies and
                  investors and are never guaranteed.
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Partner With Us"
                title="Discuss Your"
                highlight="StartupaaS Plan"
                description="Share your startup idea, target timeline, and preferred engagement model."
              />
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                defaultEnquiryType="Startup Partnership Enquiry"
                defaultSubject="StartupaaS Technology Partnership"
                title="Startup Partnership Enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

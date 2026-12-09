import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import servicesCloudAiImg from '../assets/illustrations/services-cloud-ai.jpg';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES_DATA } from '../data/servicesData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES_DATA.find((item) => item.slug === slug);

  usePageMeta({
    title: service ? `${service.title} | Services` : 'Service Not Found',
    description: service?.heroSummary,
  });

  if (!service) {
    return (
      <section className="py-24 bg-[#05060A] text-center px-4">
        <div className="mx-auto max-w-xl rounded-xl lb-card p-10 space-y-5">
          <h1 className="font-display text-2xl font-semibold text-white">Service Page Not Found</h1>
          <p className="text-sm text-slate-300">
            The requested service could not be located. Browse our six core services below.
          </p>
          <Button to="/services" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Services
          </Button>
        </div>
      </section>
    );
  }

  const otherServices = SERVICES_DATA.filter((item) => item.slug !== service.slug);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#05060A] lb-glow-ambient text-white border-b border-[#FFD400]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-subheading text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-[#FFD400] mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 font-subheading text-xs font-bold tracking-widest text-[#FFD400] uppercase">
                <ServiceIcon name={service.iconName} className="h-4 w-4" />
                <span>Service {service.number}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
                {service.title}
              </h1>
              <p className="font-subheading text-base sm:text-lg font-medium text-[#00D4FF]">{service.tagline}</p>
              <p className="text-base text-slate-300 leading-relaxed">{service.heroSummary}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  to={`/contact?type=Project+Enquiry&subject=${encodeURIComponent(
                    `Project Enquiry: ${service.title}`
                  )}`}
                  variant="primary"
                  size="lg"
                >
                  Start {service.shortTitle} Enquiry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/startup-enablement" variant="secondary-dark" size="lg">
                  StartupaaS Team Option
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="overflow-hidden rounded-2xl border border-[#00D4FF]/30 shadow-[0_0_32px_-8px_rgba(0,212,255,0.28)]">
                <img
                  src={servicesCloudAiImg}
                  alt={`${service.title} visualization`}
                  className="w-full aspect-video object-cover"
                />
              </div>
              <BeeSticker
                pose="learning"
                className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 w-24 sm:w-32 z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview & Offerings */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            align="left"
            eyebrow="Service Overview"
            title="Scope &"
            highlight="Capabilities"
            description={service.overview}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.offerings.map((offering) => (
              <div
                key={offering.title}
                id={offering.id}
                className="scroll-mt-24 rounded-xl lb-card lb-card-hover p-6"
              >
                <h2 className="font-subheading text-base font-bold text-[#FFD400]">{offering.title}</h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {offering.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features & Business Benefits */}
      <section className="py-20 bg-[#05060A] border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl lb-card-blue p-8">
            <h2 className="font-subheading text-xl font-bold text-[#00D4FF] mb-5">Key Features</h2>
            <ul className="space-y-3">
              {service.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300">
                  <CheckCircle2 className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl lb-card p-8">
            <h2 className="font-subheading text-xl font-bold text-[#FFD400] mb-5">Business Benefits</h2>
            <ul className="space-y-3">
              {service.businessBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-200">
                  <CheckCircle2 className="h-5 w-5 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Development Approach & Technologies */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <SectionHeading
              eyebrow="Our Development Approach"
              title="Delivery"
              highlight="Methodology"
            />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.developmentApproach.map((phase) => (
                <div
                  key={phase.step}
                  className="rounded-xl lb-card-blue p-6"
                >
                  <span className="inline-block font-subheading text-xs font-bold text-[#00D4FF]">
                    STEP {phase.step}
                  </span>
                  <h3 className="mt-2 font-subheading text-base font-bold text-white">{phase.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl lb-card p-8">
            <h2 className="font-subheading text-xl font-bold text-white mb-4">Technologies Used</h2>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-[#05060A] border border-[#00D4FF]/30 px-3.5 py-1.5 text-sm font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#05060A] lb-glow-ambient text-white border-t border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Ready to Start Your <span className="text-gold-highlight">{service.title}</span> Project?
          </h2>
          <p className="text-base text-slate-300">
            Share your requirements to receive a tailored technical plan and timeline.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-1">
            <Button
              to={`/contact?type=Project+Enquiry&subject=${encodeURIComponent(
                `Project Enquiry: ${service.title}`
              )}`}
              variant="primary"
            >
              Project Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/services" variant="secondary-dark">
              Compare Services
            </Button>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-14 bg-[#0A0D14] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-subheading text-lg font-bold text-white mb-5">Other Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                className="rounded-xl lb-card lb-card-hover p-4"
              >
                <span className="font-subheading text-[11px] font-semibold text-[#00D4FF]">{item.number}</span>
                <p className="mt-1 font-subheading text-sm font-bold text-white">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

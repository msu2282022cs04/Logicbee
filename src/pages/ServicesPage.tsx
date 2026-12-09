import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import servicesCloudAiImg from '../assets/illustrations/services-cloud-ai.jpg';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES_DATA } from '../data/servicesData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta({
    title: 'Services | Software, AI Engineering, Automation & Digital Growth',
    description:
      'Explore Website Development, Web & Mobile App Development, AI Engineering, AI Automation, Digital Marketing with AI (SEO, AEO & GEO), and Full Stack Development.',
  });

  return (
    <div>
      <PageHeader
        eyebrow="Our Services"
        title="Technology & AI Services Built for Scale"
        description="Six core practices delivering modern websites, enterprise apps, generative AI systems, workflow automation, and digital growth."
        actions={
          <>
            <Button to="/contact?type=Project+Enquiry" variant="primary" size="lg">
              Start Your Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/startup-enablement" variant="secondary-dark" size="lg">
              StartupaaS Team Option
            </Button>
          </>
        }
        visual={
          <div className="overflow-hidden rounded-2xl border border-[#00D4FF]/30 shadow-[0_0_32px_-8px_rgba(0,212,255,0.28)]">
            <img
              src={servicesCloudAiImg}
              alt="Cloud architecture and AI engineering systems"
              className="w-full aspect-video object-cover"
            />
          </div>
        }
        sticker={
          <BeeSticker
            pose="learning"
            className="absolute -bottom-6 -left-2 sm:-bottom-8 sm:-left-4 w-28 sm:w-36 z-10"
          />
        }
      />

      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Categories"
            title="End-to-End"
            highlight="Engineering Capabilities"
            description="Select a category to inspect offerings, development methodology, and technologies used."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="rounded-xl lb-card lb-card-hover p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400] shadow-[0_0_14px_rgba(255,212,0,0.16)]">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-subheading text-xs font-semibold text-[#00D4FF]/80">
                      SERVICE {service.number}
                    </span>
                  </div>

                  <h2 className="font-subheading text-xl font-bold text-white">{service.title}</h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {service.heroSummary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {service.offerings.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#00D4FF] shrink-0" aria-hidden="true" />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 font-subheading text-sm font-semibold text-[#00D4FF] hover:text-[#FFD400] transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?type=Project+Enquiry&subject=${encodeURIComponent(service.title)}`}
                    className="rounded-lg bg-[#FFD400] px-3.5 py-1.5 font-subheading text-xs font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#05060A] lb-glow-ambient text-white border-t border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Need Help Scoping Your <span className="text-gold-highlight">Technology Roadmap?</span>
          </h2>
          <p className="text-base text-slate-300">
            Speak with our solutions architects to align scope, timeline, and engineering stack.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-1">
            <Button to="/contact?type=Project+Enquiry" variant="primary">
              Request Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/startup-enablement" variant="secondary-dark">
              Explore StartupaaS
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

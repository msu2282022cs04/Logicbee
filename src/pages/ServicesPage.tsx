import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import servicesCloudAiImg from '../assets/illustrations/services-cloud-ai.jpg';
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
          <div className="overflow-hidden rounded-2xl border border-slate-700/80 shadow-xl">
            <img
              src={servicesCloudAiImg}
              alt="Cloud architecture and AI engineering systems"
              className="w-full aspect-video object-cover"
            />
          </div>
        }
      />

      <section className="py-20 bg-[#F8FAFC]">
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
                className="rounded-xl bg-white border border-slate-200 p-7 shadow-xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1633] text-[#FFD400]">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      SERVICE {service.number}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#0F172A]">{service.title}</h2>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {service.heroSummary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {service.offerings.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0F172A]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#003B8E] shrink-0" aria-hidden="true" />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003B8E] hover:text-[#0B1633]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?type=Project+Enquiry&subject=${encodeURIComponent(service.title)}`}
                    className="rounded-lg bg-[#FFD400] px-3.5 py-1.5 text-xs font-semibold text-[#0B1633] hover:bg-[#F5C400] transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0B1633] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Need Help Scoping Your Technology Roadmap?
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

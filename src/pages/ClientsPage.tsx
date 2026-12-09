import { useState } from 'react';
import { ArrowRight, Building2, FileText, Handshake, Info, Quote } from 'lucide-react';
import clientsNetworkImg from '../assets/illustrations/clients-global-network.jpg';
import { Button } from '../components/Button';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import {
  CASE_STUDY_SLOTS,
  CLIENT_LOGO_SLOTS,
  TESTIMONIAL_SLOTS,
} from '../data/companyData';
import { usePageMeta } from '../hooks/usePageMeta';

const INDUSTRIES = [
  'All Industries',
  'FinTech & SaaS',
  'Healthcare Technology',
  'E-Commerce & Retail',
  'EdTech & Higher Education',
  'Logistics & Supply Chain',
  'Enterprise Services',
];

export function ClientsPage() {
  usePageMeta({
    title: 'Our Clients | Portfolio, Case Study Templates & Partner Showcase',
    description:
      'LOGIC BE YELLOW GICB client logo showcase, industry-wise portfolio framework, case study templates, and editable testimonial slots.',
  });

  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');

  const filteredClients =
    selectedIndustry === 'All Industries'
      ? CLIENT_LOGO_SLOTS
      : CLIENT_LOGO_SLOTS.filter((c) => c.industry === selectedIndustry);

  return (
    <div>
      <PageHeader
        eyebrow="Our Clients"
        title="Client Portfolio & Case Studies"
        description="Structured client logo, testimonial, and case study slots prepared to display verified partner records accurately."
        visual={
          <div className="overflow-hidden rounded-2xl border border-slate-700/80 shadow-xl">
            <img
              src={clientsNetworkImg}
              alt="Global enterprise connectivity visual"
              className="w-full aspect-video object-cover"
            />
          </div>
        }
      />

      {/* Authenticity Notice + Industry Filter */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-5 py-4 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Authenticity Notice:</strong> No client logos, endorsements, or partnerships
              are fabricated here. All slots below are editable placeholders ready for verified
              client approvals.
            </span>
          </div>

          <SectionHeading
            eyebrow="Client Logo Showcase"
            title="Industry-Wise"
            highlight="Client Portfolio"
          />

          <div className="flex flex-wrap justify-center gap-2">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedIndustry === ind
                    ? 'bg-[#0B1633] text-[#FFD400]'
                    : 'bg-white text-[#475569] border border-slate-200 hover:border-slate-300'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map((slot) => (
              <div
                key={slot.id}
                className="rounded-xl bg-white p-6 border border-dashed border-slate-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#003B8E] border border-slate-200">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      Editable Logo Slot
                    </span>
                  </div>
                  <h2 className="mt-4 text-base font-bold text-[#0F172A] flex items-center gap-1.5">
                    <Handshake className="h-4 w-4 text-[#003B8E]" aria-hidden="true" />
                    {slot.name}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#003B8E]">{slot.industry}</p>
                  <p className="mt-2 text-sm text-[#475569]">{slot.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Case Studies & Highlights"
            title="Solution"
            highlight="Templates"
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CASE_STUDY_SLOTS.map((cs) => (
              <div
                key={cs.id}
                className="rounded-xl bg-[#F8FAFC] p-6 border border-slate-200 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#003B8E]">
                      {cs.industry}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">Template Slot</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A]">{cs.title}</h3>
                  <p className="text-sm text-[#475569]">
                    <strong className="text-[#0F172A]">Challenge:</strong> {cs.challenge}
                  </p>
                  <p className="text-sm text-[#475569]">
                    <strong className="text-[#0F172A]">Solution:</strong> {cs.solution}
                  </p>
                  <p className="rounded-lg bg-white p-3 border border-slate-200 text-xs text-slate-600 font-medium">
                    <FileText className="inline h-3.5 w-3.5 mr-1 text-[#003B8E]" aria-hidden="true" />
                    {cs.outcomePlaceholder}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-1.5">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white px-2.5 py-1 text-[11px] font-medium text-[#0F172A] border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#0B1633] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            theme="dark"
            eyebrow="Client Testimonials"
            title="Partner Feedback"
            highlight="Slots"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TESTIMONIAL_SLOTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-[#13224A] border border-slate-700/80 p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#FFD400] mb-4" aria-hidden="true" />
                  <p className="text-sm text-slate-200 leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-700">
                  <p className="text-sm font-bold text-[#FFD400]">{item.author}</p>
                  <p className="text-xs text-slate-300">
                    {item.role} &bull; {item.organization}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button to="/contact" variant="primary" size="lg">
              Start a Conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

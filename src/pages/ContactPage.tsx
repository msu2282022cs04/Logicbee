import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { EnquiryForm, type EnquiryType } from '../components/EnquiryForm';
import { PageHeader } from '../components/PageHeader';
import { COMPANY_INFO } from '../data/companyData';
import { usePageMeta } from '../hooks/usePageMeta';

const VALID_TYPES: EnquiryType[] = [
  'Project Enquiry',
  'Startup Partnership Enquiry',
  'Training & Placement Enquiry',
  'College Partnership Enquiry',
  'General Enquiry',
];

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us | Project, StartupaaS, Training & College Enquiries',
    description:
      'Contact LOGIC BE YELLOW GICB for software development, AI engineering, StartupaaS partnerships, training & placement, or college MoU enquiries.',
  });

  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type') as EnquiryType | null;
  const subjectParam = searchParams.get('subject') ?? '';

  const initialType: EnquiryType =
    typeParam && VALID_TYPES.includes(typeParam) ? typeParam : 'Project Enquiry';

  const [selectedType, setSelectedType] = useState<EnquiryType>(initialType);

  return (
    <div>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's Build Something Together"
        description="Select an enquiry type below to connect with our software engineering, StartupaaS, training, or academic partnership teams."
      />

      <section className="py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Quick Enquiry Tabs */}
          <div className="flex flex-wrap gap-2">
            {VALID_TYPES.slice(0, 4).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedType(tab)}
                className={`rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedType === tab
                    ? 'bg-[#0B1633] text-[#FFD400]'
                    : 'bg-white text-[#475569] border border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Info & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-[#0B1633] text-white p-7 border border-slate-800 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[#FFD400]">Contact Information</h2>
                  <p className="mt-1 text-xs text-slate-300">
                    Editable placeholders ready for verified company contact details.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#FFD400]">Office Address</p>
                      <p className="mt-0.5 text-slate-200">
                        {COMPANY_INFO.contact.addressPlaceholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#FFD400]">Email Address</p>
                      <p className="mt-0.5 text-slate-200 break-all">
                        {COMPANY_INFO.contact.emailPlaceholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#FFD400]">Phone Number</p>
                      <p className="mt-0.5 text-slate-200">
                        {COMPANY_INFO.contact.phonePlaceholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#FFD400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase text-[#FFD400]">Working Hours</p>
                      <p className="mt-0.5 text-slate-200">
                        {COMPANY_INFO.contact.hoursPlaceholder}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white p-6 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0F172A]">Office Location Map</h3>
                  <span className="text-[11px] font-medium text-slate-500">Editable Embed</span>
                </div>
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                  <iframe
                    title="LOGIC BE YELLOW GICB Location Map Placeholder"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      COMPANY_INFO.contact.mapQueryPlaceholder
                    )}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                    className="h-56 w-full border-0"
                  />
                </div>
                <p className="text-xs text-slate-500 flex items-start gap-1.5">
                  <Info className="h-3.5 w-3.5 text-[#003B8E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Configure <code className="font-mono">mapQueryPlaceholder</code> in{' '}
                    <code className="font-mono">src/data/companyData.ts</code>.
                  </span>
                </p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                key={selectedType}
                defaultEnquiryType={selectedType}
                defaultSubject={subjectParam}
                title={selectedType}
                subtitle="Complete the fields below to submit your enquiry."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

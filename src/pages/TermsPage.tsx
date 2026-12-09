import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { COMPANY_INFO } from '../data/companyData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions',
    description: 'Terms and Conditions governing website usage and engagements with LOGIC BE YELLOW GICB.',
  });

  return (
    <div>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        description="Effective Date: [Insert Official Effective Date — Editable Placeholder]"
      />

      <section className="py-16 bg-[#F8FAFC]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-white p-8 sm:p-10 border border-slate-200 space-y-6 text-sm sm:text-base text-[#475569] leading-relaxed">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">1. Acceptance of Terms</h2>
              <p className="mt-2">
                By accessing this website operated by {COMPANY_INFO.brandName}, you agree to comply
                with these Terms &amp; Conditions and applicable laws.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">2. Commercial Services &amp; StartupaaS</h2>
              <p className="mt-2">
                Software engineering, AI engineering, digital marketing, and Startup-as-a-Service
                (StartupaaS) engagements—under Cost + Margin or Project Profit-Sharing models—are
                governed by separate formal agreements. Development services are commercial
                engagements and are not offered free of charge.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">3. Registration &amp; Grant Guidance</h2>
              <p className="mt-2">
                Registration coordination and Funding &amp; Grant Assistance are advisory services.
                Grant approvals and investment decisions rest exclusively with third-party agencies
                and investors, and funding is never guaranteed.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">4. Intellectual Property &amp; Contact</h2>
              <p className="mt-2">
                The LogicBee official logo, wordmark, and bee icon remain the property of{' '}
                {COMPANY_INFO.brandName}. Jurisdiction: [Editable Jurisdiction Placeholder]. For
                inquiries, visit{' '}
                <Link to="/contact" className="font-semibold text-[#003B8E] underline">
                  Contact Us
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

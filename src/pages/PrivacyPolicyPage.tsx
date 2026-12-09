import { Link } from 'react-router-dom';
import { BeeSticker } from '../components/BeeSticker';
import { PageHeader } from '../components/PageHeader';
import { COMPANY_INFO } from '../data/companyData';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy',
    description: 'Privacy Policy for LOGIC BE YELLOW GICB corporate website and enquiry services.',
  });

  return (
    <div>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description="Effective Date: [Insert Official Effective Date — Editable Placeholder]"
        sticker={<BeeSticker pose="welcome" className="hidden sm:block w-28 lg:w-32" />}
      />

      <section className="py-16 bg-[#0A0D14]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl lb-card p-8 sm:p-10 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
            <div>
              <h2 className="font-subheading text-lg font-bold text-[#FFD400]">1. Overview</h2>
              <p className="mt-2">
                {COMPANY_INFO.brandName} respects your privacy and handles personal or business
                enquiry information responsibly.
              </p>
            </div>

            <div>
              <h2 className="font-subheading text-lg font-bold text-[#FFD400]">2. Information You Provide</h2>
              <p className="mt-2">
                When completing an enquiry form, we request your name, email address, phone number,
                organization name, subject, and message solely to respond to your request.
              </p>
            </div>

            <div>
              <h2 className="font-subheading text-lg font-bold text-[#FFD400]">3. Data Usage &amp; Confidentiality</h2>
              <p className="mt-2">
                We do not sell or rent contact details to third parties. Project concepts and
                technical specifications shared during consultations are treated confidentially.
              </p>
            </div>

            <div>
              <h2 className="font-subheading text-lg font-bold text-[#FFD400]">4. Contact for Privacy Requests</h2>
              <p className="mt-2">
                Contact{' '}
                <span className="font-semibold text-white">
                  {COMPANY_INFO.contact.emailPlaceholder}
                </span>{' '}
                or visit our{' '}
                <Link to="/contact" className="font-semibold text-[#00D4FF] hover:text-[#FFD400] underline">
                  Contact Us
                </Link>{' '}
                page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

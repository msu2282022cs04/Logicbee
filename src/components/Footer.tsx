import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/companyData';

const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Team', to: '/team' },
      { label: 'Our Clients', to: '/clients' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Website Development', to: '/services/website-development' },
      { label: 'App Development', to: '/services/web-mobile-app-development' },
      { label: 'AI Engineering', to: '/services/ai-engineering-development' },
      { label: 'AI Automation', to: '/services/ai-automation' },
      { label: 'Digital Marketing', to: '/services/digital-marketing-ai' },
    ],
  },
  {
    title: 'Startup Support',
    links: [
      { label: 'StartupaaS', to: '/startup-enablement' },
      { label: 'Registration Support', to: '/startup-enablement#registration-support' },
      { label: 'DPIIT Support', to: '/startup-enablement#registration-support' },
      { label: 'Grants & Funding', to: '/startup-enablement#grants-funding' },
    ],
  },
  {
    title: 'Learning',
    links: [
      { label: 'Training & Placement', to: '/training-placement' },
      { label: 'College Programs', to: '/college-programs' },
      { label: 'Internship', to: '/training-placement#program-types' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-conditions' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#05060A] text-white border-t border-[#FFD400]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Row: Brand & CTA */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-lg space-y-3">
            <Link to="/" className="inline-block">
              <BrandLogo variant="dark-bg" size="sm" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              {COMPANY_INFO.positioningStatement}
            </p>
            <p className="font-subheading text-xs font-semibold tracking-wider text-[#FFD400] uppercase">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl lb-card p-5">
            <div>
              <p className="font-subheading text-xs font-semibold uppercase tracking-wider text-[#00D4FF]">
                Start a Conversation
              </p>
              <p className="mt-0.5 font-subheading text-base font-bold text-white">
                Partner with LOGIC BE YELLOW GICB
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFD400] px-5 py-2.5 font-subheading text-sm font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all whitespace-nowrap"
            >
              Let&apos;s Build Together
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 5-Column Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-12">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-subheading text-xs font-bold tracking-wider text-[#FFD400] uppercase mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-sm text-slate-300 hover:text-[#00D4FF] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright & Social Links */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-white/10 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} LOGIC BE YELLOW GICB. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-2">
            {COMPANY_INFO.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                title={social.label}
                aria-label={social.label}
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="rounded-md border border-[#00D4FF]/25 bg-[#0E121B] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-[#FFD400]/60 hover:text-[#FFD400] transition-colors"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

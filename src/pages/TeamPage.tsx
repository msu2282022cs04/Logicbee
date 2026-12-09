import { useState } from 'react';
import { ArrowRight, ExternalLink, Info, UserRound } from 'lucide-react';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { PageHeader } from '../components/PageHeader';
import { TEAM_MEMBERS, type TeamMember } from '../data/companyData';
import { usePageMeta } from '../hooks/usePageMeta';

const DEPARTMENTS: Array<'All Teams' | TeamMember['department']> = [
  'All Teams',
  'Leadership Team',
  'Technical Team',
  'AI Engineering Team',
  'Development Team',
  'Marketing Team',
  'Training & Academic Team',
];

export function TeamPage() {
  usePageMeta({
    title: 'Our Team | Leadership, AI Engineering & Delivery Specialists',
    description:
      'Meet the Leadership, Technical, AI Engineering, Development, Marketing, and Training & Academic teams at LOGIC BE YELLOW GICB.',
  });

  const [activeDept, setActiveDept] = useState<'All Teams' | TeamMember['department']>('All Teams');

  const visibleDepartments =
    activeDept === 'All Teams'
      ? DEPARTMENTS.filter((d): d is TeamMember['department'] => d !== 'All Teams')
      : [activeDept];

  return (
    <div>
      <PageHeader
        eyebrow="Our Team"
        title="The Builders Behind LOGIC BE YELLOW GICB"
        description="Organized across Leadership, Technical Architecture, AI Engineering, Development, Marketing, and Training & Academic teams."
        sticker={<BeeSticker pose="welcome" className="w-28 sm:w-36 lg:w-44" />}
      />

      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-xl bg-[#FFD400]/10 border border-[#FFD400]/30 px-5 py-4 text-xs sm:text-sm text-amber-200 flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD400]" aria-hidden="true" />
            <span>
              <strong>Editable Profile Placeholders:</strong> Portraits, verified names, and LinkedIn
              links can be updated in <code className="font-mono">src/data/companyData.ts</code>.
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`rounded-lg px-4 py-2 font-subheading text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeDept === dept
                    ? 'bg-[#FFD400] text-[#05060A] font-semibold lb-btn-gold-glow'
                    : 'bg-[#0E121B] text-slate-300 border border-white/15 hover:border-[#00D4FF]/50 hover:text-[#00D4FF]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="space-y-12">
            {visibleDepartments.map((department) => {
              const members = TEAM_MEMBERS.filter((m) => m.department === department);
              return (
                <div key={department} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h2 className="font-display text-2xl font-semibold text-white">{department}</h2>
                    <span className="font-subheading text-xs font-semibold uppercase tracking-wider text-[#00D4FF]">
                      {members.length} {members.length === 1 ? 'Slot' : 'Slots'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {members.map((member) => (
                      <article
                        key={member.id}
                        className="rounded-xl lb-card lb-card-hover p-6 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div
                              aria-label="Profile photograph placeholder"
                              className="h-16 w-16 rounded-xl bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400] flex items-center justify-center shrink-0"
                            >
                              <UserRound className="h-8 w-8" aria-hidden="true" />
                            </div>
                            <span className="rounded bg-[#00D4FF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#00D4FF] border border-[#00D4FF]/25">
                              Editable Profile
                            </span>
                          </div>

                          <h3 className="mt-4 font-subheading text-lg font-bold text-white">{member.name}</h3>
                          <p className="mt-0.5 text-xs font-semibold text-[#FFD400]">
                            {member.designation}
                          </p>
                          <p className="mt-3 text-sm text-slate-300 leading-relaxed">{member.bio}</p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                          <span className="text-xs text-slate-400">{member.department}</span>
                          <a
                            href={member.linkedinUrl}
                            onClick={(e) => e.preventDefault()}
                            title="LinkedIn Profile Link Placeholder"
                            className="inline-flex items-center gap-1 font-subheading text-xs font-semibold text-[#00D4FF] hover:text-[#FFD400] transition-colors"
                          >
                            <span>LinkedIn</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <Button to="/contact" variant="primary" size="lg">
              Connect With Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

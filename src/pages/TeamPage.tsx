import { useState } from 'react';
import { ArrowRight, ExternalLink, Info, UserRound } from 'lucide-react';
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
      />

      <section className="py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-5 py-4 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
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
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeDept === dept
                    ? 'bg-[#0B1633] text-[#FFD400]'
                    : 'bg-white text-[#475569] border border-slate-200 hover:border-slate-300'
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
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h2 className="text-2xl font-bold text-[#0F172A]">{department}</h2>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#003B8E]">
                      {members.length} {members.length === 1 ? 'Slot' : 'Slots'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {members.map((member) => (
                      <article
                        key={member.id}
                        className="rounded-xl bg-white p-6 border border-slate-200 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div
                              aria-label="Profile photograph placeholder"
                              className="h-16 w-16 rounded-xl bg-[#0B1633] text-[#FFD400] flex items-center justify-center shrink-0"
                            >
                              <UserRound className="h-8 w-8" aria-hidden="true" />
                            </div>
                            <span className="rounded bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                              Editable Profile
                            </span>
                          </div>

                          <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{member.name}</h3>
                          <p className="mt-0.5 text-xs font-semibold text-[#003B8E]">
                            {member.designation}
                          </p>
                          <p className="mt-3 text-sm text-[#475569] leading-relaxed">{member.bio}</p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs text-slate-500">{member.department}</span>
                          <a
                            href={member.linkedinUrl}
                            onClick={(e) => e.preventDefault()}
                            title="LinkedIn Profile Link Placeholder"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#003B8E] hover:text-[#0B1633]"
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

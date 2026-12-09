import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import trainingAiLabImg from '../assets/illustrations/training-ai-lab.jpg';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import { COLLEGE_PROGRAMS_LIST } from '../data/programsData';
import { usePageMeta } from '../hooks/usePageMeta';

export function CollegeProgramsPage() {
  usePageMeta({
    title: 'College Programs | Bridging the Gap Between Academics and Industry',
    description:
      'Campus-to-Corporate programs, AI Innovation Labs, Full Stack & GenAI workshops, Faculty Development Programs, Hackathons, and Technology MoU partnerships.',
  });

  return (
    <div>
      <PageHeader
        eyebrow="College Programs"
        title="Bridging the Gap Between Academics and Industry."
        description="Institutional partnerships helping colleges establish AI Innovation Labs, run industry-focused workshops, host hackathons, and improve placement readiness."
        actions={
          <>
            <a
              href="#college-enquiry"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFD400] px-6 py-3 font-subheading text-sm sm:text-base font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all"
            >
              Partner With Us (MoU)
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Button to="/training-placement" variant="secondary-dark" size="lg">
              Training Tracks
            </Button>
          </>
        }
        visual={
          <div className="overflow-hidden rounded-2xl border border-[#00D4FF]/30 shadow-[0_0_32px_-8px_rgba(0,212,255,0.28)]">
            <img
              src={trainingAiLabImg}
              alt="University technology training and innovation lab"
              className="w-full aspect-video object-cover"
            />
          </div>
        }
        sticker={
          <BeeSticker
            pose="learning"
            className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 w-28 sm:w-36 z-10"
          />
        }
      />

      {/* 10 College Initiatives */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Institutional Offerings"
            title="Campus Enablement"
            highlight="Programs"
            description="Structured initiatives aligned to academic calendars, student skill outcomes, and industry hiring expectations."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLLEGE_PROGRAMS_LIST.map((item, idx) => (
              <div key={item.title} className="rounded-xl lb-card lb-card-hover p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/35 text-[#FFD400]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-subheading text-xs font-semibold text-[#00D4FF]/80">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="font-subheading text-base font-bold text-white">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MoU Advantage */}
      <section className="py-16 bg-[#05060A] lb-glow-ambient text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-subheading text-xs font-bold tracking-widest text-[#FFD400] uppercase">
              Institutional MoU Advantage
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Establish an AI &amp; Full-Stack Innovation Program on Campus
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {[
                'Semester & Boot-Camp Formats',
                'Deployed Student Capstones',
                'Faculty Upskilling Workshops',
                'Industry Mentors & Hackathon Jury',
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-[#00D4FF] shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href="#college-enquiry"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFD400] px-6 py-3 font-subheading text-sm font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all"
            >
              Request MoU Proposal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* College Partnership Enquiry */}
      <section id="college-enquiry" className="scroll-mt-24 py-20 bg-[#0A0D14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="College Partnership Enquiry"
              title="Connect With Our"
              highlight="Academic Team"
              description="Deans, HoDs, and Placement Officers can submit institutional details below."
            />
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultEnquiryType="College Partnership Enquiry"
              defaultSubject="College Program & MoU Partnership Enquiry"
              title="College & University Partnership Form"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

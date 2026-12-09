import { ArrowRight, Award, BookOpen, Briefcase, CheckCircle2, Clock, Code2 } from 'lucide-react';
import trainingAiLabImg from '../assets/illustrations/training-ai-lab.jpg';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import {
  TRAINING_PILLARS,
  TRAINING_PROGRAM_TYPES,
  TRAINING_TRACKS,
} from '../data/programsData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TrainingPlacementPage() {
  usePageMeta({
    title: 'Training & Placement | Build Your Future in Technology',
    description:
      'Industry-oriented Full Stack Development with AI, Python, Generative AI, Prompt Engineering, AI Automation & Agent Development, Real-Time Projects, Internships, and Placement Assistance.',
  });

  return (
    <div>
      <PageHeader
        eyebrow="Training & Placement"
        title="Build Your Future in Technology."
        description="Mentor-led software engineering and AI programs combining hands-on coding, real-time industry projects, internships, and structured placement assistance."
        actions={
          <>
            <a
              href="#training-enquiry"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFD400] px-6 py-3 font-subheading text-sm sm:text-base font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all"
            >
              Apply / Enquire Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Button to="/college-programs" variant="secondary-dark" size="lg">
              College Programs
            </Button>
          </>
        }
        visual={
          <div className="overflow-hidden rounded-2xl border border-[#00D4FF]/30 shadow-[0_0_32px_-8px_rgba(0,212,255,0.28)]">
            <img
              src={trainingAiLabImg}
              alt="Engineers collaborating in a training studio"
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

      {/* Pillars */}
      <section className="bg-[#0A0D14] border-b border-white/10 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {TRAINING_PILLARS.map((pillar) => (
            <div
              key={pillar}
              className="flex items-center gap-2.5 rounded-lg lb-card px-4 py-3 font-subheading text-xs sm:text-sm font-semibold text-white"
            >
              <CheckCircle2 className="h-4 w-4 text-[#FFD400] shrink-0" aria-hidden="true" />
              <span>{pillar}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Course Cards */}
      <section className="py-20 bg-[#05060A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Course Tracks"
            title="Industry-Aligned"
            highlight="Training Curriculum"
            description="Practical tracks structured to build deployable software engineering and AI portfolios."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRAINING_TRACKS.map((track) => (
              <div
                key={track.title}
                className="rounded-xl lb-card lb-card-hover p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-subheading text-xs font-bold uppercase tracking-wider text-[#00D4FF]">
                      {track.level}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                      <Clock className="h-3.5 w-3.5 text-[#FFD400]" aria-hidden="true" />
                      {track.duration}
                    </span>
                  </div>

                  <h2 className="mt-3 font-subheading text-lg font-bold text-white">{track.title}</h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{track.description}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                    {track.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                        <Code2 className="h-4 w-4 text-[#FFD400] shrink-0" aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <a
                    href="#training-enquiry"
                    className="inline-flex items-center gap-1.5 font-subheading text-sm font-semibold text-[#00D4FF] hover:text-[#FFD400] transition-colors"
                  >
                    Request Syllabus &amp; Schedule
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Pathway */}
      <section className="py-20 bg-[#0A0D14] lb-glow-ambient text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Learning Pathway"
            title="From Foundations to"
            highlight="Career Readiness"
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                icon: BookOpen,
                title: 'Core Engineering',
                desc: 'Coding labs covering TypeScript, Python, databases, and Git workflows.',
              },
              {
                step: '02',
                icon: Code2,
                title: 'AI Integration',
                desc: 'Build LLM-backed features, RAG assistants, prompt workflows, and agents.',
              },
              {
                step: '03',
                icon: Briefcase,
                title: 'Industry Projects',
                desc: 'Ship deployed capstone projects and internship sprints under mentor review.',
              },
              {
                step: '04',
                icon: Award,
                title: 'Placement Assistance',
                desc: 'Portfolio polish, technical mock interviews, resume review, and hiring support.',
              },
            ].map((stage) => (
              <div key={stage.step} className="rounded-xl lb-card-blue p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD400] text-[#05060A]">
                    <stage.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-subheading text-xs font-bold text-[#00D4FF]">STAGE {stage.step}</span>
                </div>
                <h3 className="font-subheading text-base font-bold text-white">{stage.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Types + Enquiry Form */}
      <section id="program-types" className="scroll-mt-24 py-20 bg-[#05060A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              eyebrow="Program Formats"
              title="Available"
              highlight="Program Types"
            />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {TRAINING_PROGRAM_TYPES.map((prog) => (
                <div key={prog.title} className="rounded-xl lb-card p-5">
                  <h3 className="font-subheading text-sm font-bold text-[#FFD400]">{prog.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {prog.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div id="training-enquiry" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Training Enquiry"
                title="Enroll or Request"
                highlight="Corporate Training"
                description="Share your preferred track or cohort requirement and our academic counselors will respond."
              />
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                defaultEnquiryType="Training & Placement Enquiry"
                defaultSubject="Training & Placement Program Enquiry"
                title="Training & Placement Enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

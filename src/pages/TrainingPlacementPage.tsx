import { ArrowRight, Award, BookOpen, Briefcase, CheckCircle2, Clock, Code2 } from 'lucide-react';
import trainingAiLabImg from '../assets/illustrations/training-ai-lab.jpg';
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFD400] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B1633] hover:bg-[#F5C400] transition-colors"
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
          <div className="overflow-hidden rounded-2xl border border-slate-700/80 shadow-xl">
            <img
              src={trainingAiLabImg}
              alt="Engineers collaborating in a training studio"
              className="w-full aspect-video object-cover"
            />
          </div>
        }
      />

      {/* Pillars */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {TRAINING_PILLARS.map((pillar) => (
            <div
              key={pillar}
              className="flex items-center gap-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 px-4 py-3 text-xs sm:text-sm font-semibold text-[#0F172A]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#003B8E] shrink-0" aria-hidden="true" />
              <span>{pillar}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Course Cards */}
      <section className="py-20 bg-[#F8FAFC]">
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
                className="rounded-xl bg-white p-7 border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#003B8E]">
                      {track.level}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {track.duration}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-[#0F172A]">{track.title}</h2>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">{track.description}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                    {track.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2 text-xs sm:text-sm text-[#0F172A]">
                        <Code2 className="h-4 w-4 text-[#003B8E] shrink-0" aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href="#training-enquiry"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003B8E] hover:text-[#0B1633]"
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
      <section className="py-20 bg-[#0B1633] text-white">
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
              <div key={stage.step} className="rounded-xl bg-[#13224A] border border-slate-700/80 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD400] text-[#0B1633]">
                    <stage.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-[#FFD400]">STAGE {stage.step}</span>
                </div>
                <h3 className="text-base font-bold">{stage.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Types + Enquiry Form */}
      <section id="program-types" className="scroll-mt-24 py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              eyebrow="Program Formats"
              title="Available"
              highlight="Program Types"
            />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {TRAINING_PROGRAM_TYPES.map((prog) => (
                <div key={prog.title} className="rounded-xl bg-[#F8FAFC] p-5 border border-slate-200">
                  <h3 className="text-sm font-bold text-[#0F172A]">{prog.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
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

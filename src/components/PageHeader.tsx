import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  visual?: ReactNode;
  sticker?: ReactNode;
}

/**
 * Consistent dark obsidian-gold-blue header banner used across inner pages.
 */
export function PageHeader({ eyebrow, title, description, actions, visual, sticker }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#05060A] lb-glow-ambient text-white border-b border-[#FFD400]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {visual ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 font-subheading text-xs font-semibold tracking-wider text-[#FFD400] uppercase shadow-[0_0_16px_rgba(255,212,0,0.12)]">
                {eyebrow}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
                {title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {description}
              </p>
              {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
            </div>
            <div className="lg:col-span-6 relative">
              {visual}
              {sticker}
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <p className="inline-flex items-center rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 font-subheading text-xs font-semibold tracking-wider text-[#FFD400] uppercase shadow-[0_0_16px_rgba(255,212,0,0.12)]">
                {eyebrow}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
                {title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{description}</p>
              {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
            </div>
            {sticker && <div className="shrink-0 flex justify-end">{sticker}</div>}
          </div>
        )}
      </div>
    </section>
  );
}

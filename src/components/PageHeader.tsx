import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  visual?: ReactNode;
}

/**
 * Consistent minimal dark-navy corporate header banner used across inner pages.
 */
export function PageHeader({ eyebrow, title, description, actions, visual }: PageHeaderProps) {
  return (
    <section className="bg-[#0B1633] text-white border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {visual ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold tracking-widest text-[#FFD400] uppercase">
                {eyebrow}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {description}
              </p>
              {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
            </div>
            <div className="lg:col-span-6">{visual}</div>
          </div>
        ) : (
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold tracking-widest text-[#FFD400] uppercase">
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{description}</p>
            {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
          </div>
        )}
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  theme: _theme = 'dark',
  rightSlot,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && !rightSlot && 'items-center text-center mx-auto max-w-3xl',
        Boolean(rightSlot) && 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn(align === 'center' && !rightSlot && 'flex flex-col items-center')}>
        {eyebrow && (
          <span className="inline-flex items-center rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 font-subheading text-xs font-semibold tracking-wider text-[#FFD400] uppercase mb-3 shadow-[0_0_16px_rgba(255,212,0,0.12)]">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-white">
          {title}{' '}
          {highlight && <span className="text-gold-highlight">{highlight}</span>}
        </h2>
        {description && (
          <p className="mt-3 text-base sm:text-lg leading-relaxed max-w-2xl text-slate-300">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}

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
  theme = 'light',
  rightSlot,
  className,
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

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
          <span
            className={cn(
              'text-xs font-bold tracking-widest uppercase mb-2.5',
              isDark ? 'text-[#FFD400]' : 'text-[#003B8E]'
            )}
          >
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            'text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight',
            isDark ? 'text-white' : 'text-[#0F172A]'
          )}
        >
          {title}{' '}
          {highlight && (
            <span className={isDark ? 'text-[#FFD400]' : 'text-[#0B1633]'}>{highlight}</span>
          )}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-3 text-base sm:text-lg leading-relaxed max-w-2xl',
              isDark ? 'text-slate-300' : 'text-[#475569]'
            )}
          >
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}

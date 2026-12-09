import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

type ButtonVariant = 'primary' | 'secondary-dark' | 'secondary-light' | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & {
  to: string;
};

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#FFD400] text-[#05060A] hover:bg-[#F5B800] font-semibold border border-[#FFD400] lb-btn-gold-glow font-subheading',
  'secondary-dark':
    'bg-white/5 text-white hover:bg-[#00D4FF]/10 hover:text-[#00D4FF] hover:border-[#00D4FF]/60 border border-[#FFD400]/35 font-medium font-subheading',
  'secondary-light':
    'bg-[#0E121B] text-[#FFD400] hover:bg-[#141A28] border border-[#FFD400]/45 hover:border-[#FFD400] font-semibold shadow-[0_0_16px_rgba(255,212,0,0.12)] font-subheading',
  'outline-light':
    'bg-transparent text-slate-100 hover:bg-[#00D4FF]/10 hover:text-[#00D4FF] border border-[#00D4FF]/35 hover:border-[#00D4FF]/70 font-semibold font-subheading',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3 text-sm sm:text-base',
};

export function Button(props: LinkButtonProps | ActionButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400] cursor-pointer',
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

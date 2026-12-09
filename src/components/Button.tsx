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
    'bg-[#FFD400] text-[#0B1633] hover:bg-[#F5C400] font-semibold border border-[#FFD400] shadow-xs',
  'secondary-dark':
    'bg-transparent text-white hover:bg-white/10 border border-white/30 font-medium',
  'secondary-light':
    'bg-[#0B1633] text-white hover:bg-[#13224A] border border-[#0B1633] font-semibold shadow-xs',
  'outline-light':
    'bg-white text-[#0B1633] hover:bg-slate-50 border border-slate-300 font-semibold',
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

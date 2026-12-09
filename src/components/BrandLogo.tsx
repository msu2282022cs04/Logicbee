import logicBgLogo from '../assets/logos/logic-bg.png';
import logicWhiteLogo from '../assets/logos/logic.jpeg';
import logicIcon from '../assets/logos/logic-icon.png';
import { cn } from '../utils/cn';

interface BrandLogoProps {
  variant?: 'dark-bg' | 'light-bg' | 'white-box' | 'icon';
  showGicbBadge?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Displays the official LogicBee brand assets strictly unaltered:
 * - Preserves original royal-blue colors, typography, and bee icon
 * - Preserves natural aspect ratio (object-contain, height-driven sizing)
 */
export function BrandLogo({
  variant = 'light-bg',
  showGicbBadge = true,
  size = 'md',
  className,
}: BrandLogoProps) {
  const heightClasses = {
    sm: 'h-7',
    md: 'h-8 sm:h-9',
    lg: 'h-10',
  };

  if (variant === 'icon') {
    return (
      <img
        src={logicIcon}
        alt="LogicBee official bee icon"
        className={cn(heightClasses[size], 'w-auto object-contain select-none', className)}
      />
    );
  }

  if (variant === 'light-bg') {
    return (
      <div className={cn('inline-flex items-center gap-3', className)}>
        <img
          src={logicBgLogo}
          alt="LogicBee official logo"
          className={cn(heightClasses[size], 'w-auto object-contain select-none')}
        />
        {showGicbBadge && (
          <span className="hidden sm:inline-flex items-center border-l border-slate-200 pl-3 text-[11px] font-bold tracking-wider text-[#0B1633] uppercase">
            Yellow GICB
          </span>
        )}
      </div>
    );
  }

  if (variant === 'white-box') {
    return (
      <div className={cn('inline-flex items-center gap-3', className)}>
        <span className="inline-flex items-center rounded-lg bg-white px-2.5 py-1.5 border border-slate-200">
          <img
            src={logicWhiteLogo}
            alt="LogicBee official logo"
            className={cn(heightClasses[size], 'w-auto object-contain select-none')}
          />
        </span>
        {showGicbBadge && (
          <span className="text-xs font-bold tracking-wider text-[#FFD400] uppercase">
            Yellow GICB
          </span>
        )}
      </div>
    );
  }

  // Dark background variant (e.g. footer): clean white container preserves official logo colors unaltered
  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <span className="inline-flex items-center rounded-lg bg-white px-3 py-1.5">
        <img
          src={logicBgLogo}
          alt="LogicBee official logo"
          className={cn(heightClasses[size], 'w-auto object-contain select-none')}
        />
      </span>
      {showGicbBadge && (
        <span className="text-xs font-bold tracking-wider text-[#FFD400] uppercase">
          Yellow GICB
        </span>
      )}
    </div>
  );
}

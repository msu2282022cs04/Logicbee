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
    sm: 'h-8',
    md: 'h-9 sm:h-10',
    lg: 'h-11',
  };

  if (variant === 'icon') {
    return (
      <img
        src={logicIcon}
        alt="LogicBee official bee icon"
        className={cn(heightClasses[size], 'w-auto object-contain select-none brightness-[1.85] saturate-[1.2] drop-shadow-[0_0_10px_rgba(56,189,248,0.28)]', className)}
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
          <span className="hidden sm:inline-flex items-center border-l border-white/15 pl-3 font-subheading text-[11px] font-semibold tracking-[0.14em] text-[#FFD400] uppercase">
            Yellow GICB
          </span>
        )}
      </div>
    );
  }

  if (variant === 'white-box') {
    return (
      <div className={cn('inline-flex items-center gap-3', className)}>
        <img
          src={logicWhiteLogo}
          alt="LogicBee official logo"
          className={cn(heightClasses[size], 'w-auto object-contain select-none')}
        />
        {showGicbBadge && (
          <span className="font-subheading text-xs font-semibold tracking-[0.14em] text-[#FFD400] uppercase">
            Yellow GICB
          </span>
        )}
      </div>
    );
  }

  // Dark background variant: blends seamlessly into the dark header and footer with zero container box
  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <img
        src={logicBgLogo}
        alt="LogicBee official logo"
        className={cn(
          heightClasses[size],
          'w-auto object-contain select-none brightness-[1.85] saturate-[1.2] drop-shadow-[0_0_10px_rgba(56,189,248,0.28)]'
        )}
      />
      {showGicbBadge && (
        <span className="hidden sm:inline-flex items-center border-l border-white/15 pl-3 font-subheading text-[11px] font-semibold tracking-[0.14em] text-[#FFD400] uppercase">
          Yellow GICB
        </span>
      )}
    </div>
  );
}

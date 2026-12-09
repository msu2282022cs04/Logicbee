import beeHeroImg from '../assets/stickers/bee-hero.png';
import beeLearningImg from '../assets/stickers/bee-learning.png';
import beeStartupImg from '../assets/stickers/bee-startup.png';
import beeWelcomeImg from '../assets/stickers/bee-welcome.png';
import { cn } from '../utils/cn';

export type BeePose = 'hero' | 'welcome' | 'learning' | 'startup';

const POSE_ASSETS: Record<BeePose, { src: string; alt: string }> = {
  hero: {
    src: beeHeroImg,
    alt: 'LogicBee 3D mascot sticker',
  },
  welcome: {
    src: beeWelcomeImg,
    alt: 'LogicBee 3D mascot waving welcome sticker',
  },
  learning: {
    src: beeLearningImg,
    alt: 'LogicBee 3D mascot with holographic digital book sticker',
  },
  startup: {
    src: beeStartupImg,
    alt: 'LogicBee 3D mascot launching rocket sticker',
  },
};

interface BeeStickerProps {
  pose: BeePose;
  className?: string;
}

/**
 * Renders the consistent Cute Smart 3D Bee mascot sticker in a page-appropriate pose
 * with subtle golden & neon-blue ambient glow, strictly non-interactive so it never blocks UI.
 */
export function BeeSticker({ pose, className }: BeeStickerProps) {
  const asset = POSE_ASSETS[pose];
  return (
    <img
      src={asset.src}
      alt={asset.alt}
      loading="lazy"
      draggable={false}
      className={cn(
        'pointer-events-none select-none object-contain drop-shadow-[0_10px_24px_rgba(0,212,255,0.22)]',
        className
      )}
    />
  );
}

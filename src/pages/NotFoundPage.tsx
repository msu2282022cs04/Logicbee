import { ArrowLeft } from 'lucide-react';
import { BeeSticker } from '../components/BeeSticker';
import { Button } from '../components/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The page you requested could not be found on LOGIC BE YELLOW GICB.',
  });

  return (
    <section className="py-24 bg-[#05060A] lb-glow-ambient px-4 text-center">
      <div className="mx-auto max-w-lg rounded-xl lb-card p-10 space-y-5">
        <div className="flex justify-center">
          <BeeSticker pose="welcome" className="w-28" />
        </div>
        <span className="inline-block rounded-md bg-[#FFD400]/15 border border-[#FFD400]/40 px-3 py-1 font-subheading text-xs font-bold text-[#FFD400]">
          404
        </span>
        <h1 className="font-display text-2xl font-semibold text-white">Page Not Found</h1>
        <p className="text-sm text-slate-300">
          The requested page does not exist. Return to the homepage to explore our services.
        </p>
        <Button to="/" variant="primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Home
        </Button>
      </div>
    </section>
  );
}

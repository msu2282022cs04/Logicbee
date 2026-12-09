import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The page you requested could not be found on LOGIC BE YELLOW GICB.',
  });

  return (
    <section className="py-24 bg-[#F8FAFC] px-4 text-center">
      <div className="mx-auto max-w-lg rounded-xl bg-white p-10 border border-slate-200 space-y-5">
        <span className="inline-block rounded-md bg-[#0B1633] px-3 py-1 text-xs font-bold text-[#FFD400]">
          404
        </span>
        <h1 className="text-2xl font-bold text-[#0F172A]">Page Not Found</h1>
        <p className="text-sm text-[#475569]">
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

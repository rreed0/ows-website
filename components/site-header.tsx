import Link from 'next/link';
import { SiteNavigation } from '@/components/site-navigation';
import { business } from '@/lib/site-data';
import owsLogo from '@/public/images/ows_logo.png';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/95">
      <div className="container-shell flex items-center justify-between gap-6 py-2.5">
        <Link href="/" className="shrink-0">
          <img
            src={owsLogo.src}
            alt={`${business.name} Home`}
            width={owsLogo.width}
            height={owsLogo.height}
            className="h-16 w-auto sm:h-[72px]"
            loading="eager"
            decoding="async"
          />
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={business.phoneHref}
            className="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {business.phoneDisplay}
          </a>
          <Link href="/contact" className="inline-flex rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
            Free Estimate
          </Link>
        </div>
      </div>
      <SiteNavigation />
    </header>
  );
}

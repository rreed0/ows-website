import Link from 'next/link';
import { business, navItems } from '@/lib/site-data';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="text-xl font-bold text-slate-950 dark:text-slate-50">{business.name}</h2>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
            Serving {business.serviceArea} with water filtration, well water, wastewater, septic, and public water system support.
          </p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">License Number: {business.license}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {business.addressLine1}, {business.cityStateZip} · {business.phoneDisplay}
          </p>
          <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
            © 2026 Oregon Water Services, Inc., all rights reserved.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-3">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-slate-950 dark:hover:text-slate-50">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

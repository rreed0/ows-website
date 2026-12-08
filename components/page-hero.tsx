import Link from 'next/link';

export function PageHero({
  title,
  subtitle,
  image,
  primaryHref = '/contact',
  primaryLabel = 'Contact Us',
}: {
  title: string;
  subtitle: string;
  image: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${image})` }} />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(2,6,23,0.94))]" />
      <div className="section-shell relative py-20 sm:py-24 lg:py-28">
        <div className="max-w-4xl">
          <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm font-medium text-brand-500">
            Call today for your free estimate
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{subtitle}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href={primaryHref} className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-brand-400">
              {primaryLabel}
            </Link>
            <a href="tel:+15413421718" className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10">
              Call (541) 342-1718
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

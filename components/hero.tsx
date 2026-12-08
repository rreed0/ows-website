import Link from 'next/link';

type HeroProps = {
  title: string;
  subtitle?: string;
  imageUrl: string;
  logo?: { src: string; alt: string; width: number; height: number };
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
};

export function Hero({ title, subtitle, imageUrl, logo, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(2,6,23,0.95),rgba(15,23,42,0.86))]" />
      <div className={`container-shell relative ${logo ? 'py-12 sm:py-16' : 'py-20 sm:py-24 lg:py-28'}`}>
        <div className="mx-auto max-w-4xl text-center">
          {logo ? (
            <img
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="mx-auto mb-6 h-auto w-36 sm:w-48 lg:w-56"
            />
          ) : null}
          <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm font-medium text-brand-500">
            Call today for your free estimate
          </p>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-200">
              {subtitle}
            </p>
          ) : null}
          {(primaryCta || secondaryCta) ? (
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {primaryCta ? (
                <Link href={primaryCta.href} className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-brand-400">
                  {primaryCta.label}
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link href={secondaryCta.href} className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10">
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

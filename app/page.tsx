import Link from 'next/link';
import { ContactPanel } from '@/components/contact-panel';
import { Hero } from '@/components/hero';
import { SectionHeading } from '@/components/section-heading';
import { ServiceCard } from '@/components/service-card';
import { business, homepage, servicePages } from '@/lib/site-data';
import owsLogo from '@/public/images/ows_logo.png';

export default function HomePage() {
  return (
    <main>
      <Hero
        title={homepage.title}
        subtitle={homepage.subtitle}
        imageUrl={business.heroImage}
        logo={{ ...owsLogo, alt: business.name }}
        primaryCta={{ href: '/contact', label: 'Contact Us' }}
      />

      <section className="bg-white dark:bg-slate-950">
        <div className="container-shell py-12">
          <div className="card p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-500">Office update</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">{homepage.pandemicNoticeTitle}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{homepage.pandemicNotice}</p>
            <Link href="/contact" className="mt-6 inline-flex rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Services" className="container-shell section-pad grid auto-rows-fr gap-6 lg:grid-cols-5 lg:gap-4 xl:gap-5">
        {servicePages.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </section>

      <section className="bg-white dark:bg-slate-950">
        <div className="container-shell grid gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Water services" title={homepage.ctaTitle} body={homepage.ctaSubtitle} />
            <div className="prose-copy mt-6">
              <p>{homepage.ctaBody}</p>
              <p>
                Reach out to us today to schedule water services at your home or place of business{' '}
                <a className="font-semibold text-brand-700 dark:text-brand-500" href={business.phoneHref}>
                  {business.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="card p-8">
            <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">{homepage.trustTitle}</h3>
            <div className="prose-copy mt-4">
              <p>{homepage.trustBody}</p>
              <ul>
                {homepage.trustList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-6">{homepage.storefront}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Why choose us" title={homepage.whyTitle} body={homepage.whyBody} />
          </div>

          <div className="space-y-4">
            {homepage.certifications.map((item, index) => (
              <div key={item} className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-slate-950">
                  {index + 1}
                </span>
                <div className="pt-3 text-slate-100">{item}</div>
              </div>
            ))}
            <p className="pt-2 text-slate-300">
              Get the help you need with septic system services and more. Call{' '}
              <a href={business.phoneHref} className="font-semibold text-white underline decoration-white/30 underline-offset-4">
                {business.phoneDisplay}
              </a>{' '}
              today to speak with a qualified water service provider based in Eugene, OR and serving surrounding areas.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${business.wastewaterImage})` }} />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.92),rgba(2,6,23,0.8))]" />
        <div className="container-shell relative flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">Wastewater services</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{homepage.wastewaterCtaTitle}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-200">{homepage.wastewaterCtaSubtitle}</p>
          </div>
          <Link href="/services/septic-system-repair-services" className="inline-flex rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-slate-100">
            Learn More
          </Link>
        </div>
      </section>

      <ContactPanel />
    </main>
  );
}

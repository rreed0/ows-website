import type { Metadata } from 'next';
import { ContactPanel } from '@/components/contact-panel';
import { Hero } from '@/components/hero';
import { contactPage, business } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Oregon Water Services, Inc. for septic, filtration, well water, and public water system services in Eugene, OR.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main>
      <Hero
        title={contactPage.heroTitle}
        subtitle={contactPage.eyebrow}
        imageUrl={business.heroImage}
        primaryCta={{ href: business.phoneHref, label: `Call ${business.phoneDisplay}` }}
      />

      <section className="container-shell section-pad">
        <div className="card p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-500">{contactPage.sectionTitle}</p>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">{contactPage.body}</p>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{contactPage.cta}</p>
        </div>
      </section>

      <ContactPanel />
    </main>
  );
}

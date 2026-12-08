import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { business, testimonials } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Read customer feedback for Oregon Water Services, Inc. in Eugene, OR and surrounding areas.',
  alternates: { canonical: '/testimonials' },
};

export default function TestimonialsPage() {
  return (
    <main>
      <Hero
        title="We Would Love to Hear Back from You"
        subtitle="Feedback from customers across well water, septic, filtration, and pump work."
        imageUrl={business.heroImage}
        primaryCta={{ href: '/contact', label: 'Contact Us' }}
      />

      <section aria-label="Testimonials" className="container-shell section-pad grid gap-6 lg:grid-cols-2">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name + testimonial.quote.slice(0, 12)} className="card p-8">
            <div className="text-brand-700 dark:text-brand-500">★★★★★</div>
            <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-200">“{testimonial.quote}”</p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{testimonial.name}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { SectionHeading } from '@/components/section-heading';
import { aboutPage, business } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Oregon Water Services, Inc. and the water and wastewater services they provide in Eugene, OR and surrounding areas.',
  alternates: { canonical: '/about-us' },
};

export default function AboutPage() {
  return (
    <main>
      <Hero
        title={aboutPage.heroTitle}
        subtitle="Serving customers in Eugene, Florence, and surrounding areas with potable and non-potable water services."
        imageUrl={business.heroImage}
        primaryCta={{ href: '/contact', label: 'Contact Us' }}
      />

      <section className="container-shell section-pad">
        <div className="card p-8 sm:p-10">
          <SectionHeading eyebrow="About Oregon Water Services, Inc." title="Experienced in both potable and non-potable water systems" />
          <div className="prose-copy mt-6">
            {aboutPage.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell pb-20">
        <div className="card p-8 sm:p-10">
          <SectionHeading title={aboutPage.historyTitle} />
          <div className="prose-copy mt-6">
            {aboutPage.historyBody.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>License Number: {business.license}</p>
          </div>
        </div>
      </section>
    </main>
  );
}

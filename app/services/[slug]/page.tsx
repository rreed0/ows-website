import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Hero } from '@/components/hero';
import { SectionHeading } from '@/components/section-heading';
import { business, getServiceBySlug, servicePages } from '@/lib/site-data';

export async function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <Hero
        title={service.heroTitle}
        subtitle={service.heroSubtitle ?? service.introTitle}
        imageUrl={service.imageUrl}
        primaryCta={{ href: '/contact', label: 'Contact Us' }}
        secondaryCta={{ href: business.phoneHref, label: `Call ${business.phoneDisplay}` }}
      />

      <section className="container-shell section-pad">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card p-8 sm:p-10">
            <SectionHeading eyebrow={service.title} title={service.introTitle} />
            <div className="prose-copy mt-6">
              {service.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="card p-8 sm:p-10">
            {service.sectionTitle ? <SectionHeading title={service.sectionTitle} /> : null}
            <div className="prose-copy mt-6">
              {service.sectionIntro ? <p>{service.sectionIntro}</p> : null}
              {service.bullets?.length ? (
                <ul className="mb-6">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              <p>{service.closing}</p>
              <p>License Number: {business.license}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

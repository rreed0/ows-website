import Link from 'next/link';
import type { ServicePage } from '@/lib/site-data';

export function ServiceCard({ service }: { service: ServicePage }) {
  const titleId = `service-card-${service.slug}`;

  return (
    <Link
      href={`/services/${service.slug}`}
      aria-labelledby={titleId}
      className="card block overflow-hidden hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 motion-safe:transition motion-safe:hover:-translate-y-1 dark:focus-visible:outline-brand-500"
    >
      <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${service.imageUrl})` }} />
      <div className="p-8 lg:p-4 xl:p-5">
        <h2 id={titleId} className="text-2xl font-bold tracking-tight text-slate-950 lg:text-lg xl:text-xl dark:text-slate-50">{service.title}</h2>
      </div>
    </Link>
  );
}

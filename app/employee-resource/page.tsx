import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { business, employeeResource } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Employee Resource',
  description: 'Password-protected employee resource area.',
  alternates: { canonical: '/employee-resource' },
};

export default function EmployeeResourcePage() {
  return (
    <main>
      <Hero title="Employee Resource" subtitle={employeeResource.title} imageUrl={business.heroImage} />
      <section className="container-shell section-pad">
        <div className="card max-w-3xl p-8 sm:p-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">{employeeResource.title}</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{employeeResource.subtitle}</p>
          <form className="mt-8 space-y-4">
            <input type="password" placeholder="Password" />
            <button type="button" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Enter
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

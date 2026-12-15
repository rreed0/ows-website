import { ContactForm } from '@/components/contact-form';
import { business } from '@/lib/site-data';

export function ContactPanel() {
  return (
    <section className="bg-slate-100 dark:bg-slate-950">
      <div className="container-shell grid gap-8 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="card p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-500">Request a free estimate</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50">Tell us how we can help</h2>

          <ContactForm />
        </div>

        <div className="rounded-[28px] bg-slate-950 p-8 text-white shadow-soft sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">Oregon Water Services, Inc.</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight">Talk to a local water services provider</h3>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Call to schedule a free consultation, get directions, or stop by the office during regular business hours.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-slate-400">Phone</div>
              <a href={business.phoneHref} className="mt-1 block text-xl font-semibold text-white hover:text-brand-400">
                {business.phoneDisplay}
              </a>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-slate-400">Address</div>
              <a href={business.directionsHref} target="_blank" rel="noreferrer" className="mt-1 block text-lg font-medium text-white hover:text-brand-400">
                {business.addressLine1}
                <br />
                {business.cityStateZip}
              </a>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-slate-400">Hours</div>
              <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-slate-200">
                {business.hours.map(([day, hours]) => (
                  <div key={day} className="contents">
                    <span>{day}</span>
                    <span className="text-right">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

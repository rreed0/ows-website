import { ContactAttachment } from '@/components/contact-attachment';
import { business, servicePages } from '@/lib/site-data';

export function ContactPanel() {
  return (
    <section className="bg-slate-100 dark:bg-slate-950">
      <div className="container-shell grid gap-8 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="card p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-500">Request a free estimate</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50">Tell us how we can help</h2>

          <form className="mt-8 grid gap-4 sm:grid-cols-2">
            <input placeholder="Full name" name="name" />
            <input placeholder="Phone number" name="phone" />
            <input placeholder="Email address" name="email" className="sm:col-span-2" />
            <div className="relative sm:col-span-2">
              <select name="service" className="appearance-none pr-10" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {servicePages.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 h-1.5 w-1.5 -translate-y-1 rotate-45 border-b border-r border-current" />
            </div>
            <textarea className="min-h-[160px] sm:col-span-2" placeholder="Tell us about your project or system issue" name="message" />
            <ContactAttachment />
            <button type="button" className="rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-brand-400 sm:w-fit">
              Send Request
            </button>
          </form>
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

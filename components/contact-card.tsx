import { business } from '@/lib/site-data';

export function ContactCard() {
  return (
    <div className="card bg-slate-950 p-8 text-white shadow-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">Contact</p>
      <h3 className="mt-3 text-3xl font-bold tracking-tight">Talk to a local expert</h3>
      <p className="mt-4 text-lg leading-8 text-slate-300">
        Call us directly for a free consultation, directions, or to schedule service.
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
          <div className="mt-2 space-y-1 text-white">
            {business.hours.map(([day, hours]) => (
              <div key={day}>
                <span className="font-medium">{day}:</span> {hours}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

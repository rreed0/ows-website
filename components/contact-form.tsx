'use client';

import { useState, type FormEvent } from 'react';
import { ContactAttachment } from '@/components/contact-attachment';
import { contactServices, readContactRequest } from '@/lib/contact';
import { business } from '@/lib/site-data';

type SubmitStatus = 'idle' | 'sending' | 'sent' | { error: string };

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [formKey, setFormKey] = useState(0);
  const sending = status === 'sending';

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const data = new FormData(event.currentTarget);
    const request = readContactRequest(data);
    if (request.error) {
      setStatus({ error: request.error });
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(event.currentTarget.action, { method: 'POST', body: data });
      const result = await response.json();
      if (!response.ok || !result.sent) {
        setStatus({ error: result.error || 'We couldn’t send your request. Please try again.' });
        return;
      }
      // Reset the inputs and the attachment picker together after delivery.
      setFormKey((key) => key + 1);
      setStatus('sent');
    } catch {
      setStatus({ error: `We couldn’t confirm delivery. Please try again or call ${business.phoneDisplay}.` });
    }
  }

  return (
    <form action="/api/contact" method="post" encType="multipart/form-data" onSubmit={submitRequest} className="mt-8">
      <fieldset key={formKey} disabled={sending} className="grid min-w-0 gap-4 sm:grid-cols-2" onChange={() => setStatus('idle')}>
        <input placeholder="Full name" aria-label="Full name" name="name" autoComplete="name" maxLength={150} required />
        <input placeholder="Phone number" aria-label="Phone number" name="phone" type="tel" autoComplete="tel" maxLength={50} required />
        <input placeholder="Email address" aria-label="Email address" name="email" type="email" autoComplete="email" maxLength={254} required className="sm:col-span-2" />
        <div className="relative sm:col-span-2">
          <select name="service" aria-label="Select a service" required className="appearance-none pr-10" defaultValue="">
            <option value="" disabled>Select a service</option>
            {contactServices.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>
          <span aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 h-1.5 w-1.5 -translate-y-1 rotate-45 border-b border-r border-current" />
        </div>
        <textarea className="min-h-[160px] sm:col-span-2" placeholder="Tell us about your project or system issue" aria-label="Project or system issue" name="message" maxLength={10000} required />
        <ContactAttachment />
        <button type="submit" className="rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-brand-400 disabled:cursor-wait disabled:opacity-70 sm:w-fit">
          {sending ? 'Sending…' : 'Send Request'}
        </button>
      </fieldset>
      {typeof status === 'object' && <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-300">{status.error}</p>}
      {status === 'sent' && <p role="status" className="mt-4 text-sm text-brand-700 dark:text-brand-500">Thank you! Your request has been sent.</p>}
    </form>
  );
}

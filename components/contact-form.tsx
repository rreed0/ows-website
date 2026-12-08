export function ContactForm() {
  return (
    // Update email address //
    <form action="mailto:office@example.com" className="grid gap-4 sm:grid-cols-2">
      <input
        name="name"
        required
        className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-600 dark:border-slate-700 dark:focus:border-brand-500"
        placeholder="Full name"
      />
      <input
        name="phone"
        required
        className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-600 dark:border-slate-700 dark:focus:border-brand-500"
        placeholder="Phone number"
      />
      <input
        name="email"
        type="email"
        className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-600 sm:col-span-2 dark:border-slate-700 dark:focus:border-brand-500"
        placeholder="Email address"
      />
      <textarea
        name="message"
        required
        className="min-h-[180px] rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-600 sm:col-span-2 dark:border-slate-700 dark:focus:border-brand-500"
        placeholder="Tell us how we can help"
      />
      <button type="submit" className="rounded-full bg-slate-950 px-6 py-3 text-base font-semibold text-white transition hover:bg-slate-800 sm:w-fit">
        Send Request
      </button>
    </form>
  );
}

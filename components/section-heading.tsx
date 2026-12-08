export function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-500">{eyebrow}</p> : null}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 sm:text-4xl">{title}</h2>
      {body ? (
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{body}</p>
      ) : null}
    </div>
  );
}

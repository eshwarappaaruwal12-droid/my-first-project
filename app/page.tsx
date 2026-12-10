/**
 * Temporary token preview for build step 1 QA.
 * Replaced by the real Home page in step 3 (04 §1).
 */

const swatches = [
  { name: "base", className: "bg-base" },
  { name: "alt", className: "bg-alt" },
  { name: "card", className: "bg-card" },
  { name: "inverse (Forest)", className: "bg-inverse" },
  { name: "leaf", className: "bg-leaf" },
  { name: "accent (Spring)", className: "bg-accent" },
  { name: "border", className: "bg-border" },
];

const typeScale = [
  { name: "display", className: "font-heading text-display" },
  { name: "h1", className: "font-heading text-h1" },
  { name: "h2", className: "font-heading text-h2" },
  { name: "h3", className: "font-heading text-h3" },
  { name: "lead", className: "text-lead text-leaf" },
  { name: "body", className: "text-body" },
  { name: "small", className: "text-small text-secondary" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-content px-gutter py-section">
      <p className="eyebrow text-secondary">Build step 1 · Token preview</p>
      <h1 className="mt-4 text-display">
        Property Registration &amp; Documentation Services in Bangalore
      </h1>
      <p className="mt-6 max-w-body text-lead text-leaf">Making Property Click.</p>

      <section aria-labelledby="colours" className="mt-16">
        <h2 id="colours" className="text-h3">
          Colours (placeholder values until doc 02)
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {swatches.map((s) => (
            <li key={s.name} className="text-small">
              <div className={`h-20 rounded-lg border border-border ${s.className}`} />
              <span className="mt-2 block text-secondary">{s.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type" className="mt-16">
        <h2 id="type" className="text-h3">
          Type scale
        </h2>
        <ul className="mt-6 space-y-6">
          {typeScale.map((t) => (
            <li key={t.name} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:items-baseline">
              <span className="eyebrow text-secondary">{t.name}</span>
              <span className={t.className}>Simplifying property paperwork</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="surfaces" className="mt-16">
        <h2 id="surfaces" className="text-h3">
          Surfaces &amp; radius
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-card p-8 shadow-card transition-[translate,box-shadow] duration-base ease-out hover:-translate-y-1 hover:shadow-hover">
            <p className="font-heading text-h3">Card · rounded-xl</p>
            <p className="mt-2 text-secondary">Hover lifts −4px with the hover shadow.</p>
          </div>
          <div className="rounded-xl bg-inverse p-8 text-on-inverse">
            <p className="eyebrow text-accent">Our Belief</p>
            <p className="mt-2 font-heading text-h3">
              “Every property holds a dream. Every dream deserves a simpler journey.”
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

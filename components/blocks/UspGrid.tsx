import { usps } from "@/content/usps";

/** Why choose ARTH: 2×2 grid of USP cards (04 §1.5). */
export function UspGrid({ items = usps }: { items?: typeof usps }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((usp) => (
        <li key={usp.number} className="rounded-xl bg-card p-8 shadow-card md:p-10">
          <p className="eyebrow text-leaf">{usp.number}</p>
          <h3 className="mt-4 text-h3">{usp.title}</h3>
          <p className="mt-2 text-secondary">{usp.body}</p>
        </li>
      ))}
    </ul>
  );
}

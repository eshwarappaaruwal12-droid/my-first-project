import { usps } from "@/content/usps";
import { cn } from "@/lib/utils";

type UspItem = { number?: string; title: string; body: string };

/**
 * USP cards. Home/About: 2×2 grid of the four USPs (04 §1.5).
 * Short service pages: 4 columns with page-specific wording (04 §4).
 */
export function UspGrid({ items = usps, columns = 2 }: { items?: UspItem[]; columns?: 2 | 4 }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", columns === 4 && "lg:grid-cols-4")}>
      {items.map((usp, i) => (
        <li
          key={usp.title}
          className={cn("rounded-xl bg-card p-8 shadow-card", columns === 2 && "md:p-10")}
        >
          <p className="eyebrow text-leaf">{usp.number ?? String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-4 text-h3">{usp.title}</h3>
          <p className="mt-2 text-secondary">{usp.body}</p>
        </li>
      ))}
    </ul>
  );
}

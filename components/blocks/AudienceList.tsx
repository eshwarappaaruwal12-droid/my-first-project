import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { audienceHref, type Audience } from "@/content/audiences";

/** Who we serve rows (04 §1.4): title, one line, "→" that moves 6px on row hover. */
export function AudienceList({ audiences }: { audiences: Audience[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {audiences.map((a) => (
        <li key={a.id}>
          <Link
            href={audienceHref(a.id)}
            className="group/row flex h-full items-center gap-6 rounded-xl bg-card p-6 shadow-card transition-[translate,box-shadow] duration-base ease-out hover:-translate-y-1 hover:shadow-hover motion-reduce:hover:translate-y-0 md:p-8"
          >
            <span className="flex-1">
              <span className="block font-heading text-h3 font-semibold">{a.title}</span>
              <span className="mt-2 block text-small text-secondary">{a.line}</span>
            </span>
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="size-6 shrink-0 text-brand transition-transform duration-base ease-out group-hover/row:translate-x-1.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Container } from "./Container";

export type Crumb = { label: string; href?: string };

/**
 * Inner pages only (04 §Global): "← Back" plus a breadcrumb, under the nav.
 * "Back" goes to the parent page rather than browser history, so it works
 * without JS and when the visitor landed here from search.
 * BreadcrumbList JSON-LD is added in the SEO pass (step 9).
 */
export function BackBar({ backHref, crumbs }: { backHref: string; crumbs: Crumb[] }) {
  return (
    <div className="bg-base">
      <Container>
        <div className="flex min-h-11 items-center gap-4 text-small">
          <Link
            href={backHref}
            className="group/back -ml-1 inline-flex min-h-touch items-center gap-1.5 px-1 font-medium text-brand"
          >
            <ArrowLeft
              aria-hidden
              strokeWidth={1.5}
              className="size-4 transition-transform duration-fast ease-out group-hover/back:-translate-x-0.75"
            />
            Back
          </Link>
          <span aria-hidden className="h-4 w-px bg-border" />
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex items-center gap-1 text-secondary">
              {crumbs.map((crumb, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex min-w-0 items-center gap-1">
                    {crumb.href && !last ? (
                      <Link href={crumb.href} className="truncate hover:text-primary">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={last ? "page" : undefined}
                        className="truncate text-primary"
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!last ? (
                      <ChevronRight aria-hidden strokeWidth={1.5} className="size-3.5 shrink-0" />
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </Container>
    </div>
  );
}

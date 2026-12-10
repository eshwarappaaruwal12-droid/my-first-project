import { Building2, FilePen, FileSearch, Landmark, ReceiptIndianRupee } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { serviceHref, type Service } from "@/content/services";

/**
 * Placeholder art per service until mascot poses / illustrations exist.
 * TODO(brand): swap for mascot poses or service images (320×200).
 */
const serviceIcons: Record<string, LucideIcon> = {
  "property-registration": FilePen,
  "get-documents": FileSearch,
  "building-plan-approval": Building2,
  "property-tax": ReceiptIndianRupee,
  "e-khata": Landmark,
};

export function ServiceVisual({ slug }: { slug: string }) {
  const Icon = serviceIcons[slug] ?? FilePen;
  return (
    <div
      aria-hidden
      className="flex aspect-[320/200] w-full items-center justify-center rounded-lg bg-alt"
    >
      <Icon strokeWidth={1.25} className="size-16 text-brand/70" />
    </div>
  );
}

/** One row of the Services overview list (04 §2.2). */
export function ServiceRow({ service }: { service: Service }) {
  const titleId = `service-${service.slug}`;
  return (
    <article
      aria-labelledby={titleId}
      className="grid items-center gap-8 rounded-xl bg-card p-6 shadow-card sm:p-8 md:grid-cols-[1fr_17.5rem] md:p-10 lg:grid-cols-[1fr_20rem] lg:gap-12"
    >
      <div>
        <p className="eyebrow text-secondary">{service.number}</p>
        {/* h3 for heading order (section H2 is "Explore Our Services"); styled at h2 size per spec. */}
        <h3 id={titleId} className="mt-4 text-h2">
          {service.name}
        </h3>
        <p className="mt-4 max-w-body text-secondary">{service.description}</p>
        <Button href={serviceHref(service.slug)} arrow className="mt-8">
          Explore {service.name}
        </Button>
      </div>
      <ServiceVisual slug={service.slug} />
    </article>
  );
}

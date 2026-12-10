import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { serviceHref, type Service } from "@/content/services";

/** One service card (04 §1.3): number, title, summary, "Explore … ›". */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group/card relative flex h-full flex-col rounded-xl bg-card p-6 shadow-card transition-[translate,box-shadow] duration-base ease-out hover:-translate-y-1 hover:shadow-hover motion-reduce:hover:translate-y-0">
      <p className="eyebrow text-secondary">{service.number}</p>
      <h3 className="mt-6 text-h3">{service.name}</h3>
      <p className="mt-3 flex-1 text-small text-secondary">{service.summary}</p>
      <Link
        href={serviceHref(service.slug)}
        className="mt-6 inline-flex min-h-touch items-center gap-1 text-small font-medium text-brand after:absolute after:inset-0 after:rounded-xl"
      >
        {service.exploreLabel}
        <ChevronRight
          aria-hidden
          strokeWidth={1.5}
          className="size-4 transition-transform duration-base ease-out group-hover/card:translate-x-0.5"
        />
      </Link>
    </article>
  );
}

/**
 * Desktop: 5 columns. Tablet: horizontal scroller with peeking cards.
 * Mobile: stacked.
 */
export function ServiceCardRow({ services }: { services: readonly Service[] }) {
  return (
    <ul className="grid gap-4 md:-mx-gutter md:flex md:snap-x md:snap-mandatory md:scroll-px-gutter md:gap-4 md:overflow-x-auto md:px-gutter md:py-2 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-5 lg:overflow-visible lg:px-0">
      {services.map((service) => (
        <li key={service.slug} className="md:w-[38%] md:shrink-0 md:snap-start lg:w-auto">
          <ServiceCard service={service} />
        </li>
      ))}
    </ul>
  );
}

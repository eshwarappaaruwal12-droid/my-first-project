import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { serviceHref, services } from "@/content/services";

/** "Explore other services": pill links to the other four services (04 §3.9, §4.6). */
export function OtherServices({ current }: { current: string }) {
  const others = services.filter((s) => s.slug !== current);
  return (
    <Section labelledBy="other-services-title" spacing="compact" className="pt-0 md:pt-0">
      <div className="flex flex-col items-center gap-6 border-t border-border pt-12 md:pt-16">
        <h2 id="other-services-title" className="text-h3">
          Explore other services
        </h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Button href={serviceHref(s.slug)} variant="secondary">
                {s.name}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Section, type SectionTone } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ButtonPair } from "@/components/ui/ButtonPair";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ctaBand } from "@/content/home";
import { site } from "@/content/site";

type Action = { label: string; href: string };

/**
 * Closing call-to-action band (04 §Global). Defaults to the standard copy;
 * pages can override title, description and buttons.
 */
export function CtaBand({
  id = "cta",
  title = ctaBand.title,
  description = ctaBand.description,
  primary = { label: "Explore our services", href: "/services" },
  secondary = { label: "Get assistance", href: "/contact" },
  showContact = false,
  tone = "alt",
}: {
  id?: string;
  title?: ReactNode;
  description?: ReactNode;
  primary?: Action;
  secondary?: Action;
  /** Home: phone · email · Bengaluru row above the buttons. */
  showContact?: boolean;
  tone?: Extract<SectionTone, "alt" | "inverse">;
}) {
  const dark = tone === "inverse";
  const contactClass = dark
    ? "text-on-inverse/80 hover:text-on-inverse"
    : "text-secondary hover:text-primary";

  return (
    <Section tone={tone} labelledBy={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        title={title}
        description={description}
        tone={dark ? "dark" : "light"}
      />
      {showContact ? (
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-small">
          <li>
            <a
              href={site.phone.href}
              className={`inline-flex min-h-touch items-center gap-2 transition-colors duration-fast ${contactClass}`}
            >
              <Phone aria-hidden strokeWidth={1.5} className="size-4" />
              {site.phone.display}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.email}`}
              className={`inline-flex min-h-touch items-center gap-2 transition-colors duration-fast ${contactClass}`}
            >
              <Mail aria-hidden strokeWidth={1.5} className="size-4" />
              {site.email}
            </a>
          </li>
          <li
            className={`inline-flex min-h-touch items-center gap-2 ${dark ? "text-on-inverse/80" : "text-secondary"}`}
          >
            <MapPin aria-hidden strokeWidth={1.5} className="size-4" />
            {site.city}
          </li>
        </ul>
      ) : null}
      <ButtonPair className={showContact ? "mt-8" : "mt-10"}>
        <Button href={primary.href} tone={dark ? "dark" : "light"} size="lg" arrow>
          {primary.label}
        </Button>
        <Button href={secondary.href} tone={dark ? "dark" : "light"} variant="secondary" size="lg">
          {secondary.label}
        </Button>
      </ButtonPair>
    </Section>
  );
}

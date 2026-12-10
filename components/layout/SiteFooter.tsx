import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { footerColumns, legalLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { Container } from "./Container";

const linkClass =
  "inline-flex min-h-touch items-center text-small text-on-inverse/75 transition-colors duration-fast hover:text-on-inverse";

function ColumnTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 eyebrow text-on-inverse/60">{children}</h2>;
}

/** Site footer (04 §Global): Forest band, link columns, giant wordmark, legal bar. */
export function SiteFooter() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.legalName}, ${site.address}`,
  )}`;

  const contactItems = [
    { icon: Phone, label: site.phone.display, href: site.phone.href },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: site.city, href: mapsHref, external: true },
  ];

  return (
    <footer className="overflow-hidden bg-inverse text-on-inverse">
      <Container className="pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex min-h-touch items-center"
              aria-label={`${site.name} home`}
            >
              <Logo tone="dark" />
            </Link>
            <p className="mt-3 max-w-xs text-small text-on-inverse/75">
              {site.tagline} Essential property paperwork, coordinated by one team in {site.city}.
            </p>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <ColumnTitle>{col.title}</ColumnTitle>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <ColumnTitle>Contact</ColumnTitle>
            <ul>
              {contactItems.map(({ icon: Icon, label, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`${linkClass} gap-2 [overflow-wrap:anywhere]`}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon aria-hidden strokeWidth={1.5} className="size-4 shrink-0" />
                    {label}
                    {external ? <span className="sr-only"> (opens Google Maps)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* TODO(brand): replace with the wordmark SVG once supplied. */}
        <p
          aria-hidden
          className="mt-16 mb-6 font-heading text-wordmark font-semibold text-accent select-none md:mt-20"
        >
          ARTH
        </p>

        <div className="border-t border-on-inverse/15 py-8">
          <div className="flex flex-col gap-2 text-small text-on-inverse/75 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {site.copyrightYear} {site.legalName}
            </p>
            <ul className="-ml-2 flex items-center sm:ml-0">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`${linkClass} px-2`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 max-w-body text-small text-on-inverse/60">{site.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}

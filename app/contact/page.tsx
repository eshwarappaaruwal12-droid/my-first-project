import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { BackBar } from "@/components/layout/BackBar";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { site } from "@/content/site";
import { mascotSrc } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Talk to the ARTH team about property registration, documents, approvals, property tax or e-Khata in Bengaluru. Call, email or request a callback.",
  alternates: { canonical: "/contact" },
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.legalName}, ${site.address}`,
)}`;

const cards: {
  icon: LucideIcon;
  title: string;
  detail: string;
  href: string;
  external?: boolean;
}[] = [
  { icon: Phone, title: "Call us", detail: site.phone.display, href: site.phone.href },
  { icon: Mail, title: "Email us", detail: site.email, href: `mailto:${site.email}` },
  // TODO(03 §9): full street address.
  { icon: MapPin, title: "Visit us", detail: site.address, href: mapsHref, external: true },
];

export default function ContactPage() {
  const peek = mascotSrc("peek", { fallback: false });
  const success = mascotSrc("idle");

  return (
    <>
      <BackBar backHref="/" crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      {/* 1. Header */}
      <section aria-labelledby="page-title" className="bg-base pt-12 pb-12 md:pt-20 md:pb-16">
        <Container size="copy" className="text-center">
          <p className="eyebrow text-secondary">Contact Us</p>
          <h1 id="page-title" className="mt-4 text-h1">
            Talk to the ARTH team.
          </h1>
          <p className="mx-auto mt-5 max-w-body text-lead text-secondary">
            Tell us what you need help with and we&rsquo;ll get back to you.
          </p>
        </Container>
      </section>

      {/* 2. Contact cards */}
      <Container size="row">
        <ul className="grid gap-4 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, detail, href, external }) => (
            <li key={title}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group/card flex h-full flex-col rounded-xl bg-card p-6 shadow-card transition-[translate,box-shadow] duration-base ease-out hover:-translate-y-1 hover:shadow-hover motion-reduce:hover:translate-y-0 md:p-8"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-pill bg-alt text-brand">
                  <Icon aria-hidden strokeWidth={1.5} className="size-5.5" />
                </span>
                <span className="mt-6 flex items-center gap-1 font-heading text-h3 font-semibold">
                  {title}
                  {external ? (
                    <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-5 text-secondary" />
                  ) : null}
                </span>
                <span className="mt-2 [overflow-wrap:anywhere] text-secondary">{detail}</span>
                {external ? (
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </Container>

      {/* 3. Enquiry form */}
      <Section labelledBy="form-title" size="form">
        <div className="relative">
          {peek ? (
            // Peeks from behind the card's top-right edge (06).
            <Image
              src={peek}
              alt=""
              width={180}
              height={180}
              className="mascot-peek absolute -top-28 right-2 h-36 w-auto object-contain sm:-right-10"
            />
          ) : null}
          <div className="relative rounded-xl bg-card p-6 shadow-card sm:p-10">
            <h2 id="form-title" className="text-h3">
              Request a callback
            </h2>
            <p className="mt-2 mb-8 text-small text-secondary">
              Fields are required unless marked optional.
            </p>
            <EnquiryForm successMascotSrc={success} />
          </div>
        </div>
        <p className="mt-6 text-center text-small text-secondary">{site.disclaimer}</p>
      </Section>
    </>
  );
}

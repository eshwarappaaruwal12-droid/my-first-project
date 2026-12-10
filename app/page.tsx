/**
 * Temporary component + token preview for build steps 1–2 QA.
 * Replaced by the real Home page in step 3 (04 §1).
 */
import { Mail, Phone } from "lucide-react";
import { BackBar } from "@/components/layout/BackBar";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ButtonPair } from "@/components/ui/ButtonPair";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/content/site";

const swatches = [
  { name: "base", className: "bg-base" },
  { name: "alt", className: "bg-alt" },
  { name: "card", className: "bg-card" },
  { name: "inverse (Forest)", className: "bg-inverse" },
  { name: "leaf", className: "bg-leaf" },
  { name: "accent (Spring)", className: "bg-accent" },
  { name: "border", className: "bg-border" },
];

const typeScale = [
  { name: "display", className: "font-heading text-display" },
  { name: "h1", className: "font-heading text-h1" },
  { name: "h2", className: "font-heading text-h2" },
  { name: "h3", className: "font-heading text-h3" },
  { name: "lead", className: "text-lead text-leaf" },
  { name: "body", className: "text-body" },
  { name: "small", className: "text-small text-secondary" },
];

export default function Home() {
  return (
    <>
      <BackBar
        backHref="/"
        crumbs={[{ label: "Services", href: "/services" }, { label: "Registration" }]}
      />

      <Section labelledBy="preview-title" size="copy">
        <SectionHeading
          as="h1"
          size="display"
          id="preview-title"
          eyebrow="Build steps 1–2 · Component preview"
          title="Property Registration & Documentation Services in Bangalore"
        />
        <p className="mt-6 text-center text-lead text-leaf">Making Property Click.</p>
        <ButtonPair className="mt-10">
          <Button href="/services" arrow size="lg">
            Explore our services
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Get assistance
          </Button>
        </ButtonPair>
      </Section>

      <Section tone="alt" labelledBy="buttons-title">
        <SectionHeading
          id="buttons-title"
          title="Buttons & links"
          description="Primary, Secondary and Accent, at two sizes. Hover darkens the fill; press scales to 0.98."
        />
        <div className="mt-12 flex flex-col items-center gap-6">
          <ButtonPair>
            <Button arrow>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="accent">Accent</Button>
            <Button disabled>Disabled</Button>
          </ButtonPair>
          <ButtonPair>
            <Button href={site.phone.href} variant="secondary" icon={<Phone />}>
              {site.phone.display}
            </Button>
            <Button href={`mailto:${site.email}`} variant="secondary" icon={<Mail />}>
              {site.email}
            </Button>
          </ButtonPair>
          <div className="flex flex-wrap justify-center gap-x-8">
            <TextLink href="/about">Know more about ARTH</TextLink>
            <TextLink href="#why">Why choose ARTH?</TextLink>
          </div>
        </div>
      </Section>

      <Section tone="inverse" labelledBy="dark-title">
        <SectionHeading
          id="dark-title"
          tone="dark"
          eyebrow="On-dark variants"
          title="Need Help With Property Registration in Bangalore?"
          description="Buttons and links on Forest backgrounds."
        />
        <ButtonPair className="mt-10">
          <Button tone="dark" arrow>
            Talk to our team
          </Button>
          <Button tone="dark" variant="secondary">
            Call us
          </Button>
          <Button tone="dark" variant="accent">
            Accent
          </Button>
        </ButtonPair>
        <div className="mt-6 flex justify-center">
          <TextLink href="/faqs" tone="dark">
            View all FAQs
          </TextLink>
        </div>
      </Section>

      <Section labelledBy="tokens-title">
        <SectionHeading
          id="tokens-title"
          align="start"
          title="Tokens"
          description="Placeholder values until doc 02 arrives."
        />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {swatches.map((s) => (
            <li key={s.name} className="text-small">
              <div className={`h-20 rounded-lg border border-border ${s.className}`} />
              <span className="mt-2 block text-secondary">{s.name}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-12 space-y-6">
          {typeScale.map((t) => (
            <li key={t.name} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:items-baseline">
              <span className="eyebrow text-secondary">{t.name}</span>
              <span className={t.className}>Simplifying property paperwork</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

import {
  CalendarCheck,
  FilePen,
  FileText,
  FolderOpen,
  Landmark,
  Receipt,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Hero } from "@/components/blocks/Hero";
import { OtherServices } from "@/components/blocks/OtherServices";
import { UspGrid } from "@/components/blocks/UspGrid";
import { BackBar } from "@/components/layout/BackBar";
import { Section } from "@/components/layout/Section";
import { MascotVisual } from "@/components/motion/MascotVisual";
import { Button } from "@/components/ui/Button";
import { ButtonPair } from "@/components/ui/ButtonPair";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqsForService } from "@/content/faqs";
import type { ShortServicePage } from "@/content/service-pages";
import type { Service } from "@/content/services";
import { site } from "@/content/site";

const icons: Record<ShortServicePage["help"]["items"][number]["icon"], LucideIcon> = {
  documents: FileText,
  application: FilePen,
  followup: CalendarCheck,
  payment: Wallet,
  receipt: Receipt,
  records: FolderOpen,
  office: Landmark,
};

/** Short service page template (04 §4): Approvals, Property Tax, e-Khata. */
export function ServicePageShort({ page, service }: { page: ShortServicePage; service: Service }) {
  const faqs = faqsForService(page.slug);

  return (
    <>
      {/* 1. Back bar */}
      <BackBar
        backHref="/services"
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortName }]}
      />

      {/* 2. Hero */}
      <Hero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        body={page.hero.line}
        actions={
          <ButtonPair>
            <Button href="/contact" size="lg" arrow>
              Get assistance
            </Button>
            <Button href={site.phone.href} variant="secondary" size="lg">
              Call us
            </Button>
          </ButtonPair>
        }
        visual={<MascotVisual pose="idle" ratio="service" priority />}
      />

      {/* 3. What we help with */}
      <Section tone="alt" labelledBy="help-title">
        <SectionHeading id="help-title" title="What we help with." />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {page.help.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="rounded-xl bg-card p-8 shadow-card">
                <span className="inline-flex size-12 items-center justify-center rounded-pill bg-alt text-brand">
                  <Icon aria-hidden strokeWidth={1.5} className="size-6" />
                </span>
                <h3 className="mt-6 text-h3">{item.title}</h3>
                <p className="mt-2 text-secondary">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* 4. How ARTH helps */}
      <Section labelledBy="helps-title">
        <SectionHeading id="helps-title" title="How ARTH helps." />
        <div className="mt-12">
          <UspGrid items={page.howHelps.items} columns={4} />
        </div>
      </Section>

      {/* 5. FAQs */}
      <Section labelledBy="faq-title" size="copy" className="pt-0 md:pt-0">
        <SectionHeading id="faq-title" title="Questions? Answers." />
        <div className="mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      {/* 6. Other services */}
      <OtherServices current={page.slug} />

      {/* 7. CTA band */}
      <CtaBand id="service-cta" />
    </>
  );
}

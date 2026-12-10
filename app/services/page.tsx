import type { Metadata } from "next";
import { BeliefQuote } from "@/components/blocks/BeliefQuote";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Hero } from "@/components/blocks/Hero";
import { ProcessSteps } from "@/components/blocks/ProcessSteps";
import { ServiceRow } from "@/components/blocks/ServiceRow";
import { BackBar } from "@/components/layout/BackBar";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";
import { servicesPage } from "@/content/servicesPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Property registration, document retrieval, building plan approval, property tax and e-Khata services in Bangalore. One team for all your property paperwork.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const { howItWorks, cta } = servicesPage;

  return (
    <>
      <BackBar backHref="/" crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} />

      {/* 1. Header */}
      <Hero
        titleSize="h1"
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        tagline={servicesPage.lead}
        body={servicesPage.body}
        meta={
          <ul
            aria-label="Services"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 eyebrow text-secondary"
          >
            {servicesPage.keywords.map((k, i) => (
              <li key={k} className="flex items-center gap-3">
                {i > 0 ? <span aria-hidden className="size-1 rounded-pill bg-leaf" /> : null}
                {/* e-Khata keeps its lowercase "e" (04 §2: "e-KHATA"). */}
                <span className={k === "e-Khata" ? "normal-case" : undefined}>
                  {k === "e-Khata" ? "e-KHATA" : k}
                </span>
              </li>
            ))}
          </ul>
        }
      />

      {/* 2. Service list */}
      <Section labelledBy="list-title" size="row" className="pt-0">
        <SectionHeading
          id="list-title"
          title={servicesPage.list.title}
          description={servicesPage.list.description}
        />
        <ul className="mt-12 flex flex-col gap-6">
          {services.map((service) => (
            <li key={service.slug}>
              <ServiceRow service={service} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. Brand quote */}
      <BeliefQuote
        id="services-quote"
        quote={servicesPage.quote.quote}
        attribution={servicesPage.quote.attribution}
      />

      {/* 4. How it works */}
      <Section labelledBy="how-title">
        <SectionHeading id="how-title" eyebrow={howItWorks.eyebrow} title={howItWorks.title} />
        <ProcessSteps steps={howItWorks.steps} className="mx-auto mt-14 max-w-row" />
      </Section>

      {/* 5. CTA */}
      <CtaBand
        id="services-cta"
        title={cta.title}
        description={cta.description}
        primary={cta.primary}
        secondary={{ label: "Call us", href: site.phone.href }}
      />
    </>
  );
}

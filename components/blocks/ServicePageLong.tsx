import { CircleCheck } from "lucide-react";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Hero } from "@/components/blocks/Hero";
import { OtherServices } from "@/components/blocks/OtherServices";
import { ProcessSteps } from "@/components/blocks/ProcessSteps";
import { BackBar } from "@/components/layout/BackBar";
import { Section } from "@/components/layout/Section";
import { MascotVisual } from "@/components/motion/MascotVisual";
import { Button } from "@/components/ui/Button";
import { ButtonPair } from "@/components/ui/ButtonPair";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { faqsForService } from "@/content/faqs";
import type { LongServicePage } from "@/content/service-pages";
import type { Service } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const contactHref = "/contact";

/** Long service page template (04 §3): Registration and Get Documents. */
export function ServicePageLong({ page, service }: { page: LongServicePage; service: Service }) {
  const faqs = faqsForService(page.slug);
  const typeCols = page.types.items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <>
      {/* 1. Back bar */}
      <BackBar
        backHref="/services"
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortName }]}
      />

      {/* 2. Hero */}
      <Hero
        titleSize="h1"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        tagline={page.hero.lead}
        body={page.hero.body}
        actions={
          <ButtonPair>
            <Button href={contactHref} size="lg" arrow>
              Get assistance
            </Button>
            <Button href={site.phone.href} variant="secondary" size="lg">
              Call us
            </Button>
          </ButtonPair>
        }
        visual={<MascotVisual pose="idle" ratio="service" priority />}
      />

      {/* 3. What is it */}
      <Section tone="alt" labelledBy="what-title" size="copy">
        <SectionHeading id="what-title" title={page.whatIs.title} />
        <div className="mx-auto mt-8 flex max-w-body flex-col gap-5 text-lead text-secondary">
          {page.whatIs.body.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </Section>

      {/* 4. Types grid */}
      <Section labelledBy="types-title">
        <SectionHeading id="types-title" title={page.types.title} />
        <ul className={cn("mt-12 grid gap-4 sm:grid-cols-2", typeCols)}>
          {page.types.items.map((item) => (
            <li key={item.title} className="flex flex-col rounded-xl bg-card p-8 shadow-card">
              <h3 className="text-h3">{item.title}</h3>
              <p className="mt-3 text-secondary">{item.body}</p>
              {item.list ? (
                <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-5 text-small">
                  {item.list.map((li) => (
                    <li key={li} className="flex items-start gap-2">
                      <CircleCheck
                        aria-hidden
                        strokeWidth={1.5}
                        className="mt-0.5 size-4 shrink-0 text-leaf"
                      />
                      {li}
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.link ? (
                <div className="mt-auto pt-4">
                  <TextLink href={item.link.href}>{item.link.label}</TextLink>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. How it works */}
      <Section tone="alt" labelledBy="how-title">
        <SectionHeading id="how-title" title={page.howItWorks.title} />
        <ProcessSteps steps={page.howItWorks.steps} className="mt-14" />
        <div className="mt-12 flex justify-center">
          <Button href={contactHref} size="lg" arrow>
            Share your requirement
          </Button>
        </div>
      </Section>

      {/* 6. Requirements */}
      <Section labelledBy="req-title">
        <SectionHeading id="req-title" title={page.requirements.title} />
        <ul
          className={cn(
            "mt-12 grid gap-4 sm:grid-cols-2",
            page.requirements.items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2",
          )}
        >
          {page.requirements.items.map((item) => (
            <li key={item.title} className="flex gap-4 rounded-xl bg-card p-6 shadow-card md:p-8">
              <CircleCheck aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-leaf" />
              <div>
                <h3 className="font-heading text-lead font-semibold">{item.title}</h3>
                <p className="mt-2 text-small text-secondary">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-body text-center text-small text-secondary">
          {page.requirements.note}
        </p>
      </Section>

      {/* 7. Charges (never fixed prices, 04 §3.7) */}
      <Section tone="alt" labelledBy="charges-title" size="copy">
        <SectionHeading id="charges-title" title={page.charges.title} />
        <div className="mx-auto mt-8 flex max-w-body flex-col gap-5 text-lead text-secondary">
          {page.charges.body.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button href={contactHref} size="lg" arrow>
            Get an estimate
          </Button>
        </div>
      </Section>

      {/* 8. FAQs */}
      <Section labelledBy="faq-title" size="copy">
        <SectionHeading id="faq-title" title="Frequently Asked Questions" />
        <div className="mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      {/* 9. Other services */}
      <OtherServices current={page.slug} />

      {/* 10. CTA (Forest) */}
      <CtaBand
        id="service-cta"
        tone="inverse"
        title={page.cta.title}
        description={page.cta.body}
        primary={{ label: "Talk to our team", href: contactHref }}
        secondary={{ label: "Call us", href: site.phone.href }}
      />
    </>
  );
}

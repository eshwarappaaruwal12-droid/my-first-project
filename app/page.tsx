import type { Metadata } from "next";
import { AudienceList } from "@/components/blocks/AudienceList";
import { BeliefQuote } from "@/components/blocks/BeliefQuote";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Hero } from "@/components/blocks/Hero";
import { ServiceCardRow } from "@/components/blocks/ServiceCards";
import { StatRow } from "@/components/blocks/StatRow";
import { TestimonialMarquee } from "@/components/blocks/TestimonialMarquee";
import { UspGrid } from "@/components/blocks/UspGrid";
import { Section } from "@/components/layout/Section";
import { MascotVisual } from "@/components/motion/MascotVisual";
import { Button } from "@/components/ui/Button";
import { ButtonPair } from "@/components/ui/ButtonPair";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { audiences } from "@/content/audiences";
import { faqs, homeFaqIds } from "@/content/faqs";
import { belief, homeAbout, homeAudiences, homeHero, homeServices, stats } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = {
  title: { absolute: `${homeHero.title} | ${site.name}` },
  description:
    "Property registration, document retrieval, building plan approval, property tax and e-Khata help in Bengaluru, coordinated by one accountable team.",
  alternates: { canonical: "/" },
};

const homeFaqs = homeFaqIds
  .map((id) => faqs.find((f) => f.id === id))
  .filter((f) => f !== undefined);

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Hero
        eyebrow={homeHero.eyebrow}
        title={homeHero.title}
        tagline={homeHero.tagline}
        body={homeHero.body}
        actions={
          <ButtonPair>
            <Button href={homeHero.primary.href} size="lg" arrow>
              {homeHero.primary.label}
            </Button>
            <Button href={homeHero.secondary.href} variant="secondary" size="lg">
              {homeHero.secondary.label}
            </Button>
          </ButtonPair>
        }
        visual={<MascotVisual pose="idle" wave priority />}
      />

      {/* 2. About ARTH */}
      <Section tone="alt" labelledBy="about-title">
        <SectionHeading id="about-title" title={homeAbout.title} description={homeAbout.body} />
        <div className="mt-6 flex flex-wrap justify-center gap-x-8">
          {homeAbout.links.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
        </div>
        <StatRow stats={stats} className="mx-auto mt-14 max-w-copy" />
      </Section>

      {/* 3. Our services */}
      <Section labelledBy="services-title">
        <SectionHeading
          id="services-title"
          title={homeServices.title}
          description={homeServices.description}
        />
        <div className="mt-12">
          <ServiceCardRow services={services} />
        </div>
        <div className="mt-12 flex justify-center">
          <Button href={homeServices.cta.href} variant="secondary" size="lg">
            {homeServices.cta.label}
          </Button>
        </div>
      </Section>

      {/* 4. Who we serve */}
      <Section tone="alt" labelledBy="audiences-title">
        <SectionHeading id="audiences-title" title={homeAudiences.title} align="start" />
        <div className="mt-10">
          <AudienceList audiences={audiences} />
        </div>
        <div className="mt-6">
          <TextLink href={homeAudiences.link.href}>{homeAudiences.link.label}</TextLink>
        </div>
      </Section>

      {/* 5. Why choose ARTH */}
      <Section id="why" labelledBy="why-title" size="row">
        <SectionHeading id="why-title" title="Why Choose ARTH?" />
        <div className="mt-12">
          <UspGrid />
        </div>
      </Section>

      {/* 6. Testimonials: full-bleed, so not wrapped in <Section> */}
      <section aria-labelledby="testimonials-title" className="bg-base pb-section">
        <TestimonialMarquee
          title="What Our Clients Say"
          titleId="testimonials-title"
          items={testimonials}
        />
      </section>

      {/* 7. Our belief */}
      <BeliefQuote
        id="belief"
        eyebrow={belief.eyebrow}
        quote={belief.quote}
        attribution={belief.attribution}
      />

      {/* 8. FAQs */}
      <Section labelledBy="faqs-title" size="row">
        <SectionHeading id="faqs-title" title="Frequently Asked Questions" />
        <div className="mx-auto mt-12 max-w-copy">
          <FaqAccordion items={homeFaqs} />
          <div className="mt-6 flex justify-center">
            <TextLink href="/faqs">View all FAQs</TextLink>
          </div>
        </div>
      </Section>

      {/* 9. CTA band */}
      <CtaBand showContact />
    </>
  );
}

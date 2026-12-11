import type { Metadata } from "next";
import { BeliefQuote } from "@/components/blocks/BeliefQuote";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Hero } from "@/components/blocks/Hero";
import { StatRow } from "@/components/blocks/StatRow";
import { UspGrid } from "@/components/blocks/UspGrid";
import { BackBar } from "@/components/layout/BackBar";
import { Section } from "@/components/layout/Section";
import { MascotVisual } from "@/components/motion/MascotVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { belief, stats } from "@/content/home";

export const metadata: Metadata = {
  title: "About ARTH",
  description:
    "ARTH helps property owners, businesses and professionals in Bengaluru manage property documentation, registrations and government processes.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <BackBar backHref="/" crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />

      {/* 1. Header (04 §6) */}
      <Hero
        titleSize="h1"
        eyebrow="About ARTH"
        title="Simplifying Property Paperwork in Bengaluru."
        body="ARTH helps property owners, businesses and professionals manage property documentation, registrations and government processes. One accountable team coordinates requirements, office follow-ups and work updates."
        // TODO(brand): team photo or mascot (04 §6).
        visual={<MascotVisual pose="idle" priority />}
      />

      {/* 2. Stats */}
      <Section tone="alt" labelledBy="stats-title">
        <h2 id="stats-title" className="sr-only">
          ARTH in numbers
        </h2>
        <StatRow stats={stats} className="mx-auto max-w-copy" />
      </Section>

      {/* 3. Why choose ARTH */}
      <Section id="why" labelledBy="why-title" size="row">
        <SectionHeading id="why-title" title="Why Choose ARTH?" />
        <div className="mt-12">
          <UspGrid />
        </div>
      </Section>

      {/* 4. Our belief */}
      <BeliefQuote
        id="belief"
        eyebrow={belief.eyebrow}
        quote={belief.quote}
        attribution={belief.attribution}
      />

      {/* 5. CTA */}
      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import { Briefcase, Handshake, House, TrendingUp, type LucideIcon } from "lucide-react";
import { CtaBand } from "@/components/blocks/CtaBand";
import { SplitRow } from "@/components/blocks/SplitRow";
import { BackBar } from "@/components/layout/BackBar";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ButtonPair } from "@/components/ui/ButtonPair";
import { audiences } from "@/content/audiences";

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "Property paperwork support in Bengaluru for businesses, individuals, channel partners and investors: registrations, documents, approvals and more.",
  alternates: { canonical: "/who-we-serve" },
};

/** TODO(brand): replace with mascot poses or audience images. */
const icons: Record<string, LucideIcon> = {
  business: Briefcase,
  individuals: House,
  "channel-partners": Handshake,
  investors: TrendingUp,
};

function AudienceVisual({ id }: { id: string }) {
  const Icon = icons[id] ?? Briefcase;
  return (
    <div
      aria-hidden
      className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-card shadow-card"
    >
      <span className="inline-flex size-28 items-center justify-center rounded-pill bg-alt">
        <Icon strokeWidth={1.25} className="size-12 text-brand/80" />
      </span>
    </div>
  );
}

export default function WhoWeServePage() {
  return (
    <>
      <BackBar backHref="/" crumbs={[{ label: "Home", href: "/" }, { label: "Who We Serve" }]} />

      <section aria-labelledby="page-title" className="bg-base pt-12 md:pt-20">
        <Container size="copy" className="text-center">
          <p className="eyebrow text-secondary">Who We Serve</p>
          <h1 id="page-title" className="mt-4 text-h1">
            Property Solutions for Every Stakeholder.
          </h1>
        </Container>
      </section>

      {/* Image side alternates right, left, right, left; tones alternate (04 §5). */}
      {audiences.map((a, i) => (
        <SplitRow
          key={a.id}
          id={a.id}
          tone={i % 2 === 0 ? "base" : "alt"}
          reverse={i % 2 === 1}
          title={a.title}
          body={a.line}
          visual={<AudienceVisual id={a.id} />}
          actions={
            <ButtonPair align="start">
              <Button href="/contact" arrow>
                Talk to our team
              </Button>
              <Button href="/services" variant="secondary">
                See relevant services
              </Button>
            </ButtonPair>
          }
        />
      ))}

      <CtaBand />
    </>
  );
}

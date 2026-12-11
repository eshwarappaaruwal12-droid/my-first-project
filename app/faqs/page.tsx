import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks/CtaBand";
import { FaqBrowser } from "@/components/blocks/FaqBrowser";
import { BackBar } from "@/components/layout/BackBar";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about property registration, documents, approvals, property tax and e-Khata in Bengaluru, and how ARTH can help.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <>
      <BackBar backHref="/" crumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]} />

      <section aria-labelledby="page-title" className="bg-base pt-12 md:pt-20">
        <Container size="copy" className="text-center">
          <p className="eyebrow text-secondary">FAQs</p>
          <h1 id="page-title" className="mt-4 text-h1">
            Property Paperwork FAQs.
          </h1>
          <p className="mx-auto mt-5 max-w-body text-lead text-secondary">
            Tap a question to see the answer.
          </p>
        </Container>
      </section>

      <Section labelledBy="all-faqs-title" size="copy">
        <h2 id="all-faqs-title" className="sr-only">
          All questions
        </h2>
        <FaqBrowser faqs={faqs} />
      </Section>

      <CtaBand
        id="faqs-cta"
        title="Still have questions?"
        description="Talk to the ARTH team."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Call us", href: site.phone.href }}
      />
    </>
  );
}

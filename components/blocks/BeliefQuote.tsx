import { Section } from "@/components/layout/Section";

/** Large brand quote on Forest (04 §1.7, §2.3, §6.4). */
export function BeliefQuote({
  id,
  eyebrow,
  quote,
  attribution,
}: {
  id: string;
  eyebrow?: string;
  quote: string;
  attribution: string;
}) {
  return (
    <Section tone="inverse" size="copy" labelledBy={eyebrow ? `${id}-title` : undefined}>
      <figure className="text-center">
        {eyebrow ? (
          <h2 id={`${id}-title`} className="eyebrow font-body text-accent">
            {eyebrow}
          </h2>
        ) : null}
        <blockquote className="mt-6 font-heading text-h2 font-medium text-on-inverse">
          <p>“{quote}”</p>
        </blockquote>
        <figcaption className="mt-8 text-small text-on-inverse/75">{attribution}</figcaption>
      </figure>
    </Section>
  );
}

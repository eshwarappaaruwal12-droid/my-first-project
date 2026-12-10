import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";

/**
 * Page hero (04): centred eyebrow, H1, tagline, body and buttons, with an
 * optional visual below. Text is visible on the first frame (06 rule 4);
 * only the visual animates.
 */
export function Hero({
  eyebrow,
  title,
  tagline,
  body,
  actions,
  meta,
  visual,
  titleSize = "display",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  tagline?: ReactNode;
  body?: ReactNode;
  actions?: ReactNode;
  /** Extra line under the actions, e.g. the keyword strip on /services. */
  meta?: ReactNode;
  visual?: ReactNode;
  titleSize?: "display" | "h1";
}) {
  return (
    <section aria-labelledby="page-title" className="bg-base pt-12 pb-section md:pt-20">
      <Container size="copy" className="text-center">
        {eyebrow ? <p className="eyebrow text-secondary">{eyebrow}</p> : null}
        <h1
          id="page-title"
          className={titleSize === "display" ? "mt-4 text-display" : "mt-4 text-h1"}
        >
          {title}
        </h1>
        {tagline ? <p className="mt-5 text-lead font-medium text-leaf">{tagline}</p> : null}
        {body ? <p className="mx-auto mt-5 max-w-body text-body text-secondary">{body}</p> : null}
        {actions ? <div className="mt-9">{actions}</div> : null}
        {meta ? <div className="mt-9">{meta}</div> : null}
      </Container>
      {visual ? (
        <Container size="hero" className="mt-14 md:mt-16">
          {visual}
        </Container>
      ) : null}
    </section>
  );
}

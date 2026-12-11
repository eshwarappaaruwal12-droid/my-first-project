import type { ReactNode } from "react";
import { Section, type SectionTone } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

/**
 * Text + visual side by side (04 §5). `reverse` puts the visual on the left.
 * On mobile the visual always sits below the text.
 */
export function SplitRow({
  id,
  tone = "base",
  title,
  body,
  actions,
  visual,
  reverse = false,
}: {
  id: string;
  tone?: SectionTone;
  title: ReactNode;
  body: ReactNode;
  actions?: ReactNode;
  visual: ReactNode;
  reverse?: boolean;
}) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className={cn(reverse && "md:order-2")}>
          <h2 id={`${id}-title`} className="text-h2">
            {title}
          </h2>
          <p className="mt-4 max-w-body text-lead text-secondary">{body}</p>
          {actions ? <div className="mt-8">{actions}</div> : null}
        </div>
        <div className={cn(reverse && "md:order-1")}>{visual}</div>
      </div>
    </Section>
  );
}

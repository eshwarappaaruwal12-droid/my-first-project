"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import type { Faq } from "@/content/faqs";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * FAQ accordion (06): "+" rotates 45° to "×"; the answer's height animates
 * and fades. Closed answers stay in the HTML (SEO) but are inert.
 */
export function FaqAccordion({
  items,
  defaultOpen = items.slice(0, 1).map((f) => f.id),
  headingLevel = "h3",
}: {
  items: Faq[];
  defaultOpen?: string[];
  headingLevel?: "h2" | "h3";
}) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(defaultOpen));
  const baseId = useId();
  const Heading = headingLevel;

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <MotionConfig reducedMotion="user">
      <div className="border-t border-border">
        {items.map((faq) => {
          const isOpen = open.has(faq.id);
          const buttonId = `${baseId}-${faq.id}-q`;
          const panelId = `${baseId}-${faq.id}-a`;
          return (
            <div key={faq.id} className="border-b border-border">
              <Heading>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(faq.id)}
                  className="group/faq flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-heading text-lead font-medium"
                >
                  <span>{faq.question}</span>
                  <span
                    aria-hidden
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-pill border border-border text-brand transition-colors duration-fast group-hover/faq:border-brand"
                  >
                    <Plus
                      strokeWidth={1.5}
                      className={cn(
                        "size-4.5 transition-transform duration-medium ease-in-out",
                        isOpen && "rotate-45",
                      )}
                    />
                  </span>
                </button>
              </Heading>
              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={!isOpen}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: duration.medium, ease: ease.inOut }}
                className="overflow-hidden"
              >
                <p className="max-w-body pr-14 pb-6 text-secondary">{faq.answer}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}

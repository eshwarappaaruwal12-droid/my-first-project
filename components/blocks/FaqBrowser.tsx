"use client";

import { useState } from "react";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import type { Faq, FaqCategory } from "@/content/faqs";
import { cn } from "@/lib/utils";

const filters: { label: string; value: FaqCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Registration", value: "registration" },
  { label: "Get Documents", value: "get-documents" },
  { label: "Approvals", value: "approvals" },
  { label: "Property Tax", value: "property-tax" },
  { label: "e-Khata", value: "e-khata" },
];

/** All FAQs with optional filter chips (04 §7). Without JS, "All" shows. */
export function FaqBrowser({ faqs }: { faqs: Faq[] }) {
  const [active, setActive] = useState<FaqCategory | "all">("all");
  const shown = active === "all" ? faqs : faqs.filter((f) => f.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter questions by service" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = active === f.value;
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f.value)}
              className={cn(
                "inline-flex min-h-touch items-center rounded-pill border px-4 text-small font-medium transition-colors duration-fast",
                on
                  ? "border-brand bg-brand text-on-inverse"
                  : "border-border bg-card text-primary hover:border-brand",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-6 text-small text-secondary">
        {shown.length} {shown.length === 1 ? "question" : "questions"}
      </p>
      <div className="mt-4">
        {/* key resets open state when the filter changes; first item opens. */}
        <FaqAccordion key={active} items={shown} />
      </div>
    </div>
  );
}

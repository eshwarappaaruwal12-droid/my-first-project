import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type ProcessStep = { title: string; body: string };

/**
 * Numbered process steps (04 §2.4, §3.5). Each step's 2px top line fills
 * Forest left→right, in order, as the section scrolls through the viewport
 * (06). Pure CSS scroll-driven animation (see .process-fill in globals.css);
 * without support, or with reduced motion, the lines are simply filled.
 */
export function ProcessSteps({ steps, className }: { steps: ProcessStep[]; className?: string }) {
  const cols =
    steps.length >= 5 ? "lg:grid-cols-5" : steps.length === 4 ? "lg:grid-cols-4" : "md:grid-cols-3";

  return (
    <ol
      className={cn("process-steps grid gap-x-6 gap-y-10 sm:grid-cols-2", cols, className)}
      style={{ "--step-count": steps.length } as CSSProperties}
    >
      {steps.map((step, i) => (
        <li key={step.title} style={{ "--step-index": i } as CSSProperties}>
          <div aria-hidden className="relative h-0.5 overflow-hidden rounded-pill bg-border">
            <div className="process-fill absolute inset-0 origin-left bg-brand" />
          </div>
          <p className="mt-6 eyebrow text-leaf">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 text-h3">{step.title}</h3>
          <p className="mt-2 text-secondary">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

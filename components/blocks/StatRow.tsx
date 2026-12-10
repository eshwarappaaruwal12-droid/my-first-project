"use client";

import { useEffect, useRef } from "react";
import type { Stat } from "@/content/home";
import { cn } from "@/lib/utils";

const DURATION_MS = 1200; // 06: count up over 1.2s, ease-out

const format = (n: number, pad = 0) => String(n).padStart(pad, "0");
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Stats row with count-up (06). The final value is in the server HTML
 * (SEO / no-JS); the count-up rewrites the text directly, so React never
 * re-renders. Only runs when the row starts below the fold.
 */
export function StatRow({ stats, className }: { stats: Stat[]; className?: string }) {
  const rowRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(row.querySelectorAll<HTMLElement>("[data-count]"));
    if (nodes.length === 0) return;

    let frame = 0;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          // Already on screen at load: keep the final values, no flash.
          if (entry.isIntersecting) return observer.disconnect();
          nodes.forEach((n) => (n.textContent = format(0, Number(n.dataset.pad))));
          return;
        }
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION_MS);
          nodes.forEach((n) => {
            const target = Number(n.dataset.count);
            n.textContent = format(Math.round(target * easeOut(t)), Number(n.dataset.pad));
          });
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    observer.observe(row);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      nodes.forEach(
        (n) => (n.textContent = format(Number(n.dataset.count), Number(n.dataset.pad))),
      );
    };
  }, []);

  return (
    <dl ref={rowRef} className={cn("grid gap-8 sm:grid-cols-3 sm:gap-6", className)}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
          <dt className="order-2 text-small text-secondary">{stat.label}</dt>
          <dd className="order-1 font-heading text-h1 font-semibold text-brand tabular-nums">
            {stat.value === null ? (
              // TODO: real number from the client.
              <span>[XXX]</span>
            ) : (
              <span data-count={stat.value} data-pad={stat.pad ?? 0}>
                {format(stat.value, stat.pad)}
              </span>
            )}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}

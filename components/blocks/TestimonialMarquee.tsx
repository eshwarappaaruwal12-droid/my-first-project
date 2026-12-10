"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const SPEED_PX_PER_S = 30; // 06

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full w-[min(22rem,80vw)] flex-col rounded-xl bg-card p-6 shadow-card md:w-96 md:p-8">
      <p className="eyebrow text-leaf">{t.service}</p>
      <blockquote className="mt-4 flex-1 text-body">“{t.quote}”</blockquote>
      <figcaption className="mt-6 text-small">
        <span className="font-medium text-primary">{t.name}</span>
        <span className="text-secondary">
          {" "}
          · {t.role} · {site.city}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Full-bleed testimonial row (04 §1.6, 06). CSS-driven marquee at ~30px/s,
 * duplicated list for a seamless loop, pauses on hover and focus-within,
 * and has a pause button for keyboard users (07). Reduced motion: a static
 * horizontal scroller with one copy of the list.
 */
export function TestimonialMarquee({
  title,
  titleId,
  items,
}: {
  title: string;
  titleId: string;
  items: Testimonial[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  // Set the loop duration from the real width so speed stays ~30px/s.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const seconds = track.scrollWidth / 2 / SPEED_PX_PER_S;
      track.style.animationDuration = `${Math.round(seconds)}s`;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  return (
    <div>
      <div className="mx-auto w-full px-gutter">
        <div className="mx-auto flex max-w-content items-end justify-between gap-6">
          <h2 id={titleId} className="text-h2">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex size-touch shrink-0 items-center justify-center rounded-pill border border-border text-brand transition-colors duration-fast hover:border-brand motion-reduce:hidden"
          >
            {paused ? (
              <Play aria-hidden strokeWidth={1.5} className="size-4.5" />
            ) : (
              <Pause aria-hidden strokeWidth={1.5} className="size-4.5" />
            )}
            <span className="sr-only">{paused ? "Play testimonials" : "Pause testimonials"}</span>
          </button>
        </div>
      </div>

      <div className="group/marquee mt-10 overflow-hidden py-4 motion-reduce:overflow-x-auto motion-reduce:px-gutter">
        <ul
          ref={trackRef}
          className={cn(
            "flex w-max animate-marquee motion-reduce:animate-none",
            "group-focus-within/marquee:[animation-play-state:paused] group-hover/marquee:[animation-play-state:paused]",
          )}
          // Inline so it beats the animation shorthand's default play state.
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {[0, 1].map((copy) =>
            items.map((t, i) => (
              <li
                key={`${copy}-${i}`}
                aria-hidden={copy === 1 || undefined}
                className={cn("pr-4", copy === 1 && "motion-reduce:hidden")}
              >
                <TestimonialCard t={t} />
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  );
}

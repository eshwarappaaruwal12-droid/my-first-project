"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const MOBILE_QUERY = "(max-width: 47.99rem)"; // below Tailwind md

/**
 * Floating WhatsApp pill (04 §Global, 06).
 * Entrance is pure CSS (slides up 12px + fades, 2s after load) so it also
 * shows without JS. On mobile it collapses to an icon after the first scroll.
 */
export function ChatPill() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onScroll = () => {
      if (mq.matches && window.scrollY > 0) {
        setCollapsed(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside aria-label="Chat with ARTH">
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "fixed right-4 bottom-4 z-30 inline-flex min-h-touch animate-chat-in items-center gap-2.5 rounded-pill border border-border bg-card text-small font-medium text-primary shadow-hover motion-reduce:animate-none sm:right-6 sm:bottom-6",
          "transition-colors duration-fast hover:border-brand",
          collapsed ? "size-13 justify-center" : "py-2.5 pr-5 pl-4",
        )}
      >
        {collapsed ? (
          <>
            <MessageCircle aria-hidden strokeWidth={1.5} className="size-5.5 text-brand" />
            <span
              aria-hidden
              className="absolute top-2.5 right-2.5 size-2.5 rounded-pill border-2 border-card bg-leaf"
            />
          </>
        ) : (
          <span
            aria-hidden
            className="size-2.5 shrink-0 animate-pulse-soft rounded-pill bg-leaf motion-reduce:animate-none"
          />
        )}
        <span className={cn(collapsed && "sr-only")}>We&rsquo;re online, chat with us</span>
        <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
      </a>
    </aside>
  );
}

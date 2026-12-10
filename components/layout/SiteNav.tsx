"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { contactLink, isActive, mainNav } from "@/content/navigation";
import { site } from "@/content/site";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const DESKTOP_QUERY = "(min-width: 64rem)"; // Tailwind lg

/**
 * Site header (04 §Global, 06):
 * - bottom border + stronger blur fade in after 8px of scroll
 * - Spring Green bar slides under the active link (layoutId)
 * - mobile: hamburger opens a full-screen sheet, links stagger up
 */
export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetId = useId();

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  // While the sheet is open: lock page scroll, make the rest of the page
  // inert (keeps focus inside the header + sheet), close on Escape, and
  // close if the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const header = headerRef.current;
    const toggle = toggleRef.current;
    const others = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && el !== header && el.id !== sheetId && el.tagName !== "SCRIPT",
    );
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    others.forEach((el) => (el.inert = true));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onMq = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);

    return () => {
      document.body.style.overflow = previousOverflow;
      others.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      toggle?.focus({ preventScroll: true });
    };
  }, [open, sheetId]);

  const close = () => setOpen(false);
  const solid = scrolled || open;

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-40 border-b transition-[border-color,background-color,backdrop-filter] duration-medium ease-out",
          solid
            ? "border-border bg-base/85 backdrop-blur-lg"
            : "border-transparent bg-base/70 backdrop-blur-md",
        )}
      >
        <div className="mx-auto w-full px-gutter">
          <div className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-6">
            <Link
              href="/"
              onClick={close}
              className="-ml-1 inline-flex min-h-touch items-center px-1"
              aria-label={`${site.name} home`}
            >
              <Logo />
            </Link>

            <nav aria-label="Main" className="hidden self-stretch lg:block">
              <ul className="flex h-full items-stretch gap-1">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href} className="relative flex items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "inline-flex min-h-touch items-center px-3 text-small transition-colors duration-fast",
                          active ? "font-medium text-primary" : "text-secondary hover:text-primary",
                        )}
                      >
                        {item.label}
                      </Link>
                      {active ? (
                        <motion.span
                          layoutId="nav-active-bar"
                          aria-hidden
                          className="absolute inset-x-3 -bottom-px h-0.5 rounded-pill bg-accent"
                          transition={{ duration: duration.medium, ease: ease.out }}
                        />
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Button
                href={contactLink.href}
                variant="accent"
                className="hidden sm:inline-flex"
                aria-current={isActive(pathname, contactLink.href) ? "page" : undefined}
              >
                {contactLink.label}
              </Button>
              <button
                ref={toggleRef}
                type="button"
                className="-mr-2 inline-flex size-touch items-center justify-center rounded-pill text-primary lg:hidden"
                aria-expanded={open}
                aria-controls={sheetId}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? (
                  <X aria-hidden strokeWidth={1.5} className="size-6" />
                ) : (
                  <Menu aria-hidden strokeWidth={1.5} className="size-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sibling of <header>, not a child: the header's backdrop-filter would
          otherwise become the containing block for this fixed sheet. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id={sheetId}
            key="sheet"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-base lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.medium, ease: ease.out }}
          >
            <nav aria-label="Main" className="px-gutter pt-6 pb-10">
              <motion.ul
                className="flex flex-col"
                initial="hidden"
                animate="shown"
                variants={{ shown: { transition: { staggerChildren: 0.04 } } }}
              >
                {[...mainNav, contactLink].map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      variants={{ hidden: { opacity: 0, y: 8 }, shown: { opacity: 1, y: 0 } }}
                      transition={{ duration: duration.medium, ease: ease.out }}
                      className="border-b border-border"
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-16 items-center font-heading text-h3",
                          active ? "text-brand" : "text-primary",
                        )}
                      >
                        {active ? (
                          <span aria-hidden className="mr-3 h-5 w-0.5 rounded-pill bg-accent" />
                        ) : null}
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
              <div className="mt-8 flex flex-col gap-3">
                <Button href={site.phone.href} variant="secondary" size="lg">
                  Call {site.phone.display}
                </Button>
                <Button
                  href={site.whatsapp}
                  variant="primary"
                  size="lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </Button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}

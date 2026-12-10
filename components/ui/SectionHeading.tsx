import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Eyebrow + heading + optional sub copy, used at the top of most sections.
 * Pass `as="h1"` for page heroes (one H1 per page, 07 §SEO).
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  size,
  align = "center",
  tone = "light",
  className,
}: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  /** Visual size; defaults to match the tag. */
  size?: "display" | "h1" | "h2" | "h3";
  align?: "center" | "start";
  tone?: "light" | "dark";
  className?: string;
}) {
  const visual = size ?? (Tag === "h1" ? "h1" : Tag === "h3" ? "h3" : "h2");
  const sizeClass = {
    display: "text-display",
    h1: "text-h1",
    h2: "text-h2",
    h3: "text-h3",
  }[visual];

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-copy items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("eyebrow", tone === "light" ? "text-secondary" : "text-accent")}>
          {eyebrow}
        </p>
      ) : null}
      <Tag id={id} className={cn(sizeClass, tone === "dark" && "text-on-inverse")}>
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            "max-w-body text-lead",
            tone === "light" ? "text-secondary" : "text-on-inverse/80",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

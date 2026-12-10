import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerSize } from "./Container";

export type SectionTone = "base" | "alt" | "inverse";

const tones: Record<SectionTone, string> = {
  base: "bg-base text-primary",
  alt: "bg-alt text-primary",
  inverse: "bg-inverse text-on-inverse",
};

/**
 * A full-width page band (04: "Background column"). Pages alternate
 * tones so sections read as separate bands.
 */
export function Section({
  tone = "base",
  size = "content",
  id,
  labelledBy,
  spacing = "default",
  className,
  innerClassName,
  children,
}: {
  tone?: SectionTone;
  size?: ContainerSize;
  id?: string;
  /** id of the section's heading, for aria-labelledby. */
  labelledBy?: string;
  spacing?: "default" | "compact" | "none";
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone}
      className={cn(
        tones[tone],
        spacing === "default" && "py-section",
        spacing === "compact" && "py-12 md:py-16",
        "scroll-mt-20",
        className,
      )}
    >
      <Container size={size} className={innerClassName}>
        {children}
      </Container>
    </section>
  );
}

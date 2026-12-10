import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "content" | "row" | "hero" | "copy" | "body" | "article" | "form";

const sizes: Record<ContainerSize, string> = {
  content: "max-w-content", // 1200px page width
  row: "max-w-row", // 1100px service rows
  hero: "max-w-hero", // 980px hero visuals
  copy: "max-w-copy", // 900px centred copy blocks
  body: "max-w-body", // 720px body text
  article: "max-w-article", // 680px articles
  form: "max-w-form", // 640px form card
};

/**
 * Centres content with the page gutter. The max width applies to the
 * content box, so gutters never eat into it.
 */
export function Container({
  size = "content",
  as: Tag = "div",
  className,
  children,
}: {
  size?: ContainerSize;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full px-gutter", className)}>
      <div className={cn("mx-auto w-full", sizes[size])}>{children}</div>
    </Tag>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Primary + Secondary buttons side by side; wraps on narrow screens. */
export function ButtonPair({
  children,
  align = "center",
  className,
}: {
  children: ReactNode;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3",
        align === "center" ? "justify-center" : "justify-start",
        className,
      )}
    >
      {children}
    </div>
  );
}

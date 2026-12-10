import { cn } from "@/lib/utils";

/**
 * ARTH logo.
 * TODO(brand): swap the text wordmark for brand/logo/arth-logo.svg
 * (and arth-logo-ivory.svg when tone="dark") once the files are supplied.
 */
export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-heading text-h3 font-semibold tracking-tight",
        tone === "light" ? "text-brand" : "text-on-inverse",
        className,
      )}
    >
      ARTH
    </span>
  );
}

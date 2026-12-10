import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type TextLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & {
  children: ReactNode;
  /** "dark" for Forest backgrounds. */
  tone?: "light" | "dark";
  /** Show the trailing "›" chevron (default true). */
  chevron?: boolean;
};

/**
 * "Know more about ARTH ›" style link (06): underline draws left→right
 * on hover and the chevron nudges 2px.
 */
export function TextLink({
  children,
  tone = "light",
  chevron = true,
  className,
  ...rest
}: TextLinkProps) {
  return (
    <Link
      className={cn(
        "group/link inline-flex min-h-touch items-center gap-1 font-medium",
        tone === "light" ? "text-brand" : "text-accent",
        className,
      )}
      {...rest}
    >
      <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-fast after:ease-out group-hover/link:after:scale-x-100">
        {children}
      </span>
      {chevron ? (
        <ChevronRight
          aria-hidden
          strokeWidth={1.5}
          className="size-4 transition-transform duration-fast ease-out group-hover/link:translate-x-0.5"
        />
      ) : null}
    </Link>
  );
}

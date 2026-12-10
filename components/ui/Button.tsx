import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "accent";
export type ButtonTone = "light" | "dark";
export type ButtonSize = "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  /** "dark" = on Forest backgrounds (the On-dark variants in 04). */
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Trailing arrow that nudges 3px right on hover (06). */
  arrow?: boolean;
  /** Leading icon, e.g. <Phone />. Rendered decoratively. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps> & { href: string };

type NativeButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & { href?: undefined };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const base =
  "group/button inline-flex min-h-touch shrink-0 items-center justify-center gap-2 rounded-pill font-medium whitespace-nowrap select-none " +
  "transition-[background-color,border-color,color,scale] duration-fast ease-out " +
  "active:scale-98 active:duration-press " +
  "disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  md: "px-5 text-small",
  lg: "min-h-12 px-6 text-body",
};

const variants: Record<ButtonTone, Record<ButtonVariant, string>> = {
  light: {
    primary: "bg-brand text-on-inverse hover:bg-brand-hover",
    secondary: "border border-brand text-brand hover:bg-brand/6",
    accent: "bg-accent text-on-accent hover:bg-accent-hover",
  },
  dark: {
    primary: "bg-on-inverse text-brand hover:bg-alt",
    secondary:
      "border border-on-inverse/50 text-on-inverse hover:border-on-inverse hover:bg-on-inverse/8",
    accent: "bg-accent text-on-accent hover:bg-accent-hover",
  },
};

export function buttonClasses({
  variant = "primary",
  tone = "light",
  size = "md",
  className,
}: Pick<CommonProps, "variant" | "tone" | "size" | "className"> = {}) {
  return cn(base, sizes[size], variants[tone][variant], className);
}

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

export function Button(props: ButtonProps) {
  const { variant, tone, size, arrow, icon, className, children, ...rest } = props;
  const classes = buttonClasses({ variant, tone, size, className });

  const content = (
    <>
      {icon ? (
        <span aria-hidden className="-ml-0.5 inline-flex size-4.5 [&_svg]:size-full">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden
          strokeWidth={1.5}
          className="-mr-1 size-4.5 transition-transform duration-fast ease-out group-hover/button:translate-x-0.75"
        />
      ) : null}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as LinkButtonProps;
    if (isExternal(href)) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as NativeButtonProps;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}

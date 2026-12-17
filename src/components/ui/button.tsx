import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "danger";
export type Surface = "light" | "dark";

type StyleProps = {
  variant?: ButtonVariant;
  surface?: Surface;
  /** Full width of its container (mobile CTAs). */
  block?: boolean;
  /** Trailing glyph pushed to the right edge, e.g. "→". */
  trailing?: ReactNode;
};

// F2-06 Button: 52 px tall, 16 px side padding, 2 px border, radius 0.
// Hover = instant colour swap (state, not motion); pressed = 4 px shift in `fast`.
const base =
  "inline-flex min-h-13 items-center justify-between gap-4 border-default px-4 text-left type-ui-button " +
  "transition-transform duration-(--motion-duration-fast) ease-standard active:translate-y-1 " +
  "disabled:pointer-events-none disabled:border-concrete disabled:bg-concrete disabled:text-muted " +
  "aria-disabled:pointer-events-none aria-disabled:border-concrete aria-disabled:bg-concrete aria-disabled:text-muted";

const variants: Record<ButtonVariant, Record<Surface, string>> = {
  primary: {
    light: "border-ink bg-accent text-on-accent hover:bg-ink hover:text-paper",
    dark: "border-accent bg-accent text-on-accent hover:border-paper hover:bg-paper hover:text-ink",
  },
  secondary: {
    light: "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
    dark: "border-paper bg-transparent text-paper hover:bg-paper hover:text-ink",
  },
  danger: {
    light: "border-error bg-error text-paper hover:border-ink hover:bg-ink",
    dark: "border-error bg-error text-paper hover:border-paper hover:bg-paper hover:text-ink",
  },
};

export function buttonClasses({
  variant = "primary",
  surface = "light",
  block = false,
}: Omit<StyleProps, "trailing"> = {}) {
  return cn(base, variants[variant][surface], block && "w-full");
}

function Content({
  children,
  trailing,
}: {
  children: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <>
      <span>{children}</span>
      {trailing ? <span aria-hidden="true">{trailing}</span> : null}
    </>
  );
}

type ButtonProps = StyleProps & ComponentProps<"button">;

export function Button({
  variant,
  surface,
  block,
  trailing,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonClasses({ variant, surface, block }), className)}
      {...rest}
    >
      <Content trailing={trailing}>{children}</Content>
    </button>
  );
}

type ButtonLinkProps = StyleProps & ComponentProps<typeof Link>;

export function ButtonLink({
  variant,
  surface,
  block,
  trailing,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonClasses({ variant, surface, block }), className)}
      {...rest}
    >
      <Content trailing={trailing}>{children}</Content>
    </Link>
  );
}

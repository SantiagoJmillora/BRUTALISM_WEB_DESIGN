import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { Surface } from "./button";

type TextLinkProps = ComponentProps<typeof Link> & {
  surface?: Surface;
  /** "body" = Link component (SemiBold 16–18); "small" = footer credits (Regular 14–15). */
  size?: "body" | "small";
};

/**
 * F2-06 Link: always underlined; hover = ink highlight + paper text (inverted on dark).
 * Visual height 24 px; the hit area is 44 px (F3-07) through an invisible ::after that extends
 * 10 px above and below, so the hover block stays 24 px and nothing shifts.
 */
export function TextLink({
  surface = "light",
  size = "body",
  className,
  ...rest
}: TextLinkProps) {
  return (
    <Link
      className={cn(
        "relative -mx-1 inline-block px-1 underline decoration-from-font underline-offset-(--space-1)",
        size === "body" ? "type-link" : "type-small",
        "after:absolute after:inset-x-0 after:top-1/2 after:h-full after:min-h-(--touch-min) after:-translate-y-1/2 after:content-['']",
        surface === "light"
          ? "text-ink hover:bg-ink hover:text-paper"
          : "text-paper hover:bg-paper hover:text-ink",
        className,
      )}
      {...rest}
    />
  );
}

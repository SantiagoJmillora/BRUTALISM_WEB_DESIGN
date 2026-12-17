import { cn } from "@/lib/cn";

type LogoProps = {
  /** Height class, e.g. "h-8.5" (34 px, nav) or "h-14" (56 px, footer). Width follows the ratio. */
  className?: string;
  /** Accessible name. Leave empty when the surrounding link already has one. */
  label?: string;
};

/**
 * OPUS logotype (traced SVG, one path). Served once as a sprite from /brand/opus-logo.svg; it
 * takes the current text colour, so `text-ink` / `text-paper` switch it (Logo · Color=Ink/Paper).
 */
export function Logo({ className, label }: LogoProps) {
  return (
    <svg
      viewBox="0 0 1800 1156"
      className={cn("aspect-1800/1156 w-auto shrink-0", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <use href="/brand/opus-logo.svg#logo" />
    </svg>
  );
}

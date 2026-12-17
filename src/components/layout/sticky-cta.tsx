"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { ctaLabel, routes } from "@/lib/site";

/** Id of the element that, once on screen, hides the sticky CTA (the footer with its own CTA). */
export const STICKY_CTA_HIDE_TARGET = "site-footer";

/**
 * Sticky CTA (F2-06): primary button with 16 px insets, fixed to the bottom below `lg`.
 * It slides away while the footer is visible, so it never covers the footer CTA or the disclaimer.
 * Rendered last in the DOM so it does not interrupt the reading order (F3-07).
 */
export function StickyCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById(STICKY_CTA_HIDE_TARGET);
    if (!target) return;
    // Edge-adjacent counts as "intersecting" with a ratio of 0: require part of the footer on screen.
    const observer = new IntersectionObserver(
      ([entry]) =>
        setHidden(entry.isIntersecting && entry.intersectionRatio > 0),
      { threshold: [0, 0.01] },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={hidden}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 p-4 transition-transform duration-(--motion-duration-base) ease-standard lg:hidden",
        hidden && "translate-y-full",
      )}
    >
      <ButtonLink href={routes.book} trailing="→" block>
        {ctaLabel}
      </ButtonLink>
    </div>
  );
}

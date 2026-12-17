"use client";

import { type ReactNode, useId, useState } from "react";
import { LG_QUERY, useMediaQuery } from "@/lib/use-media-query";

type AccordionProps = {
  title: string;
  children: ReactNode;
  /** Open by default from this breakpoint up (F5-03: project data is open on desktop). */
  openFrom?: "lg";
  /** Heading level of the trigger, to fit the page outline. */
  headingLevel?: 2 | 3;
};

/**
 * Accordion (F2-06): 56 px header (heading-3 + "+"/"−") on 2 px ink rules; closed by default
 * on mobile. A real <button aria-expanded> controls a region; the content is hidden, not removed.
 */
export function Accordion({
  title,
  children,
  openFrom,
  headingLevel = 2,
}: AccordionProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const isDesktop = useMediaQuery(LG_QUERY);
  // null = untouched: the breakpoint decides; after a click, the user does.
  const [choice, setChoice] = useState<boolean | null>(null);
  const open = choice ?? (openFrom === "lg" && isDesktop);
  const id = useId();
  // Untouched + openFrom: CSS decides the visible state (closed below lg, open from lg), so the
  // server HTML is already right on desktop and nothing shifts at hydration (CLS).
  const cssDriven = choice === null && openFrom === "lg";

  return (
    <div className="border-t-default border-b-default border-ink">
      <Heading>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={() => setChoice(!open)}
          className="flex min-h-14 w-full items-center justify-between text-left type-heading-3 text-ink"
        >
          {title}
          {cssDriven ? (
            <span aria-hidden="true" className="type-heading-2">
              <span className="lg:hidden">+</span>
              <span className="hidden lg:inline">−</span>
            </span>
          ) : (
            <span aria-hidden="true" className="type-heading-2">
              {open ? "−" : "+"}
            </span>
          )}
        </button>
      </Heading>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        hidden={cssDriven ? undefined : !open}
        className={cssDriven ? "hidden lg:block" : undefined}
      >
        {children}
      </div>
    </div>
  );
}

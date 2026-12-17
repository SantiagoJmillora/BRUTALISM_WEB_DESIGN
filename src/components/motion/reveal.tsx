"use client";

import { type ElementType, type ReactNode, useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, motionTokens, useGSAP } from "@/lib/motion";

/*
 * Reveal primitives (docs/motion-specs.md › Global). Each one:
 * - renders the final, readable state in the HTML (no JS → everything is visible);
 * - hides only while `html[data-motion="pending"]` (motion allowed, before hydration), see globals.css;
 * - sets its start state in a layout effect and animates `transform`/`opacity` only;
 * - does nothing under reduced motion, and cleans up through useGSAP (gsap.context + revert).
 */

type Trigger = "load" | "scroll";

const SCROLL_START = {
  line: "top 85%",
  rows: "top 85%",
  image: "top 85%",
} as const;

/**
 * Headline reveal: each line `translateY 100%→0` inside an `overflow: hidden` mask,
 * stagger `line`, `slow` · `enter`. Lines are given explicitly (no runtime text splitting),
 * so the break points are the designed ones and screen readers get the plain text.
 */
export function LineReveal({
  lines,
  as: Tag = "span",
  trigger = "scroll",
  delay = 0,
  className,
  lineClassName,
}: {
  lines: ReactNode[];
  as?: ElementType;
  trigger?: Trigger;
  /** Extra delay in `stagger-line` steps (Studio manifesto after "2006"). */
  delay?: number;
  className?: string;
  lineClassName?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const { duration, ease, staggerLine } = motionTokens();
        gsap.from("[data-motion-line]", {
          yPercent: 100,
          duration: duration.slow,
          ease: ease.enter,
          stagger: staggerLine,
          delay: delay * staggerLine,
          scrollTrigger:
            trigger === "scroll"
              ? { trigger: root.current, start: SCROLL_START.line }
              : undefined,
        });
      });
    },
    { scope: root },
  );

  return (
    <Tag ref={root} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden">
          <span
            data-motion-line=""
            data-motion-hide=""
            className={cn("block", lineClassName)}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Rows reveal: direct children `opacity 0→1` + `translateY 16px→0`, stagger `line`,
 * `base` · `enter` (proof strip, recognition, key facts). `max` caps the staggered rows;
 * the rest appear with the last one.
 */
export function RowsReveal({
  as: Tag = "div",
  children,
  className,
  max = 6,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const { duration, ease, staggerLine, rise } = motionTokens();
        const rows = gsap.utils.toArray<HTMLElement>(
          root.current?.children ?? [],
        );
        gsap.from(rows, {
          autoAlpha: 0,
          y: rise,
          duration: duration.base,
          ease: ease.enter,
          stagger: (index) => Math.min(index, max - 1) * staggerLine,
          scrollTrigger: { trigger: root.current, start: SCROLL_START.rows },
        });
      });
    },
    { scope: root },
  );

  return (
    <Tag ref={root} className={className} data-motion-rows="">
      {children}
    </Tag>
  );
}

/**
 * Image reveal + optional P2 inner parallax.
 * - Reveal: an ink block over the image `scaleX 1→0` (origin right), `slow` · `standard`,
 *   at `top 85%`.
 * - P2 (`parallax`): the image sits at `scale` inside the `overflow: hidden` frame and travels
 *   `-range%→+range%` while the frame crosses the viewport (scrub, linear).
 * The frame must have its own size (aspect ratio or fixed height): this wraps a `fill` image.
 */
export function ImageReveal({
  children,
  className,
  reveal = true,
  parallax,
}: {
  children: ReactNode;
  className?: string;
  reveal?: boolean;
  parallax?: { range: number; scale: number };
}) {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const block = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const { duration, ease } = motionTokens();
        if (reveal) {
          gsap.fromTo(
            block.current,
            { scaleX: 1, autoAlpha: 1 },
            {
              scaleX: 0,
              duration: duration.slow,
              ease: ease.standard,
              transformOrigin: "100% 50%",
              scrollTrigger: {
                trigger: root.current,
                start: SCROLL_START.image,
              },
            },
          );
        }
        if (parallax) {
          gsap.fromTo(
            inner.current,
            { yPercent: -parallax.range, scale: parallax.scale },
            {
              yPercent: parallax.range,
              scale: parallax.scale,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} data-motion-inner="" className="absolute inset-0">
        {children}
      </div>
      {reveal ? (
        <span
          ref={block}
          data-motion-block=""
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-0 bg-ink"
        />
      ) : null}
    </div>
  );
}

/**
 * P1 layer parallax: the layer moves at `speed` × the scroll (0.7 photo, 0.45 type) while its
 * trigger (the hero) scrolls out: `y` goes from 0 to `(1 - speed) × trigger height`.
 * Optional `fadeUntil` fades the layer `1→0` over that share of the scroll (hero headline: 0.6).
 */
export function ParallaxLayer({
  children,
  className,
  speed,
  fadeUntil,
}: {
  children: ReactNode;
  className?: string;
  speed: "photo" | "type" | number;
  fadeUntil?: number;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const layer = root.current;
      const trigger = layer?.parentElement;
      if (!layer || !trigger) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const factor =
          typeof speed === "number" ? speed : motionTokens().parallax[speed];
        const scrollTrigger = {
          trigger,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        if (factor !== 1) {
          gsap.to(layer, {
            y: () => (1 - factor) * trigger.offsetHeight,
            ease: "none",
            scrollTrigger: { ...scrollTrigger, invalidateOnRefresh: true },
          });
        }
        if (fadeUntil) {
          gsap.to(layer, {
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: { ...scrollTrigger, end: `${fadeUntil * 100}% top` },
          });
        }
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}

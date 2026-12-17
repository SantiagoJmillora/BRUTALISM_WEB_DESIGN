"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);

export { gsap, ScrollTrigger, useGSAP };

/** Motion is allowed (gsap.matchMedia condition). Under reduced motion nothing is animated. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** `breakpoint/lg` as a media query, for desktop-only motion. */
export const MOTION_LG = "(width >= 64rem)";

export type MotionTokens = {
  duration: { fast: number; base: number; slow: number; xslow: number };
  ease: { standard: string; enter: string; exit: string };
  staggerLine: number;
  parallax: { photo: number; type: number };
  /** Rows reveal travel (`space/4`), in px. */
  rise: number;
};

let cache: MotionTokens | null = null;

function cssVar(styles: CSSStyleDeclaration, name: string) {
  return styles.getPropertyValue(name).trim();
}

/** "200ms" | "0.2s" → seconds. */
function seconds(value: string) {
  const number = Number.parseFloat(value);
  if (Number.isNaN(number)) return 0;
  return value.endsWith("ms") ? number / 1000 : number;
}

/** "1rem" | "16px" → px. */
function pixels(value: string, rootFontSize: number) {
  const number = Number.parseFloat(value);
  if (Number.isNaN(number)) return 0;
  return value.endsWith("rem") ? number * rootFontSize : number;
}

/** Registers a GSAP ease from a `cubic-bezier(x1, y1, x2, y2)` token value. */
function bezierEase(id: string, value: string) {
  const points = value.match(/-?\d*\.?\d+/g);
  if (!points || points.length !== 4) return "none";
  CustomEase.create(id, points.join(","));
  return id;
}

/**
 * Reads the motion tokens from `src/styles/tokens.css` (the single source of truth), so the motion
 * layer never carries its own numbers. Read once, with motion allowed (the reduced-motion block
 * zeroes durations, but under reduced motion this layer does not animate at all).
 */
export function motionTokens(): MotionTokens {
  if (cache) return cache;
  const styles = getComputedStyle(document.documentElement);
  cache = {
    duration: {
      fast: seconds(cssVar(styles, "--motion-duration-fast")),
      base: seconds(cssVar(styles, "--motion-duration-base")),
      slow: seconds(cssVar(styles, "--motion-duration-slow")),
      xslow: seconds(cssVar(styles, "--motion-duration-xslow")),
    },
    ease: {
      standard: bezierEase(
        "opus-standard",
        cssVar(styles, "--motion-easing-standard"),
      ),
      enter: bezierEase("opus-enter", cssVar(styles, "--motion-easing-enter")),
      exit: bezierEase("opus-exit", cssVar(styles, "--motion-easing-exit")),
    },
    staggerLine: seconds(cssVar(styles, "--motion-stagger-line")),
    parallax: {
      photo: Number.parseFloat(cssVar(styles, "--motion-parallax-photo")) || 1,
      type: Number.parseFloat(cssVar(styles, "--motion-parallax-type")) || 1,
    },
    rise: pixels(
      cssVar(styles, "--space-4"),
      Number.parseFloat(styles.fontSize),
    ),
  };
  return cache;
}

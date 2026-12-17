"use client";

import { useEffect } from "react";

/**
 * Clears the pre-hydration `data-motion="pending"` flag (set by the inline script in the root
 * layout). It sits after the page in the root layout, and passive effects run after every layout
 * effect of the commit, so all reveals already hold their start states when the flag goes.
 * Root level on purpose: every route group (site, booking, admin) gets it.
 */
export function MotionReady() {
  useEffect(() => {
    delete document.documentElement.dataset.motion;
  }, []);
  return null;
}

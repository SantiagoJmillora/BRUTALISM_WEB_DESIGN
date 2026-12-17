"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import {
  gsap,
  MOTION_OK,
  motionTokens,
  ScrollTrigger,
  useGSAP,
} from "@/lib/motion";

/**
 * Motion layer (F6-05, language A · Mechanical, docs/motion-specs.md).
 * - Lenis smooth scroll on wheel only (touch keeps native scroll: iOS is never hijacked),
 *   driven by the GSAP ticker so ScrollTrigger and Lenis share one loop.
 * - Route change: the ink panel uncovers the new page (`scaleY 1→0`, origin top, `base` · `exit`).
 *   The "cover" half needs a delayed navigation; App Router has no stable hook for it yet, so only
 *   the uncover half runs (decision logged in DECISIONS.md).
 * - Reduced motion: none of the above (gsap.matchMedia reverts everything if the setting changes).
 * Children set their initial states in layout effects (before this one), then the
 * `data-motion="pending"` flag set by the inline script in the root layout is cleared.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const firstPath = useRef(pathname);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const lenis = new Lenis({
        autoRaf: false,
        anchors: true,
        stopInertiaOnNavigate: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
    return () => media.revert();
  });

  useEffect(() => {
    delete document.documentElement.dataset.motion;
  }, []);

  useGSAP(
    () => {
      if (pathname === firstPath.current) return;
      firstPath.current = pathname;
      ScrollTrigger.refresh();
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const { duration, ease } = motionTokens();
        gsap.fromTo(
          panel.current,
          { scaleY: 1, autoAlpha: 1 },
          {
            scaleY: 0,
            duration: duration.base,
            ease: ease.exit,
            transformOrigin: "50% 0%",
            onComplete: () => gsap.set(panel.current, { autoAlpha: 0 }),
          },
        );
      });
    },
    { dependencies: [pathname] },
  );

  return (
    <>
      {children}
      <div
        ref={panel}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-50 bg-ink"
      />
    </>
  );
}

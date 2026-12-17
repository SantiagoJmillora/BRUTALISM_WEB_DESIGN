"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, motionTokens, useGSAP } from "@/lib/motion";
import { ctaLabel, navLinks, routes } from "@/lib/site";

/**
 * Nav (F2-06 mobile, F5-02 desktop). Fixed at the top, `layout/nav-height` tall.
 * - Surface: Dark on Home (it sits on the hero photo), Light elsewhere.
 * - Below `lg`: logo + "Menu" toggle; the open menu is an ink panel (focus trapped, Esc closes).
 * - From `lg`: logo · Projects · Studio · primary CTA (the mobile sticky CTA is not rendered).
 */
export function SiteNav() {
  const pathname = usePathname();
  const dark = pathname === routes.home;
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // Close the menu on navigation (state reset during render, no effect needed).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Open: ink sheet `translateY -100%→0` (`base` · `enter`), items fade in by `stagger-line`.
  // Close is an instant hide (the sheet is gone in one frame; no motion on the way out).
  useGSAP(
    () => {
      if (!open) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const { duration, ease, staggerLine } = motionTokens();
        gsap.from(panelRef.current, {
          yPercent: -100,
          duration: duration.base,
          ease: ease.enter,
        });
        gsap.from(panelRef.current?.querySelectorAll("li") ?? [], {
          opacity: 0, // opacity only: the first link takes focus while it fades in
          duration: duration.base,
          ease: ease.enter,
          stagger: staggerLine,
        });
      });
    },
    { dependencies: [open], revertOnUpdate: true },
  );

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
        return;
      }
      if (event.key !== "Tab" || !panel || !toggleRef.current) return;
      // Trap focus inside toggle + panel links.
      const items = [
        toggleRef.current,
        ...panel.querySelectorAll<HTMLElement>("a"),
      ];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    // Closing when the viewport reaches `lg` keeps the desktop nav clean.
    const desktop = window.matchMedia("(width >= 64rem)");
    const onDesktop = () => desktop.matches && close(false);

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open, close]);

  const inkBar = dark || open;

  return (
    <header
      data-surface={inkBar ? "dark" : "light"}
      className={cn(
        "fixed inset-x-0 top-0 z-40",
        inkBar ? "bg-ink text-paper" : "bg-paper text-ink",
      )}
    >
      <div
        className={cn(
          "relative z-10 border-b-hairline",
          inkBar ? "border-muted bg-ink" : "border-ink bg-paper",
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-(--layout-nav-height) max-w-(--layout-max-width) items-center justify-between gap-8 px-(--grid-margin)"
        >
          <Link
            href={routes.home}
            aria-label="OPUS — home"
            className="-my-1.5 flex min-h-(--touch-min) items-center"
          >
            <Logo className="h-8.5" />
          </Link>

          <ul className="ml-auto hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  current={isCurrent(pathname, link.href)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* Wrapper owns the visibility: the button's own display class must not fight `hidden`. */}
          <div className="hidden lg:block">
            <ButtonLink
              href={routes.book}
              surface={inkBar ? "dark" : "light"}
              trailing="→"
              className="w-span-3"
            >
              {ctaLabel}
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 min-h-(--touch-min) px-2 type-link whitespace-nowrap lg:hidden"
          >
            {open ? "Close ✕" : "Menu"}
          </button>
        </nav>
      </div>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="bg-ink px-(--grid-margin) pt-6 pb-6 lg:hidden"
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={
                  isCurrent(pathname, link.href) ? "page" : undefined
                }
                className="block py-0.5 type-heading-1 text-paper hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={routes.book}
              className="block py-0.5 type-heading-1 text-accent hover:underline"
            >
              {ctaLabel}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  href,
  current,
  children,
}: {
  href: string;
  current: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="flex min-h-(--touch-min) items-center type-ui-button underline-offset-(--space-1) hover:underline aria-[current=page]:underline"
    >
      {children}
    </Link>
  );
}

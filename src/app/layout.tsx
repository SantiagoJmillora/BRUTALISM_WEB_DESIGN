import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { fontVariables } from "./fonts";
import { MotionReady } from "@/components/motion/motion-ready";
import { legal, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: siteName, template: `%s — ${siteName}` },
  description: `Architecture and landscape, designed as one. ${legal.disclaimer}`,
  // Concept project: never compete with the official site in search results (CLAUDE.md §11).
  robots: { index: false, follow: false, nocache: true },
  openGraph: { type: "website", siteName, locale: "en" },
};

export const viewport: Viewport = {
  themeColor: "#111111", // color/ink — metadata needs a literal value.
  colorScheme: "light",
};

/**
 * Runs before hydration: with motion allowed, flags reveal targets as pending (hidden, see
 * globals.css) so they do not flash, and clears the flag after 4 s whatever happens.
 */
const motionInit = `(function(){var d=document.documentElement;if(!window.matchMedia("(prefers-reduced-motion: no-preference)").matches)return;d.dataset.motion="pending";setTimeout(function(){delete d.dataset.motion},4000)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the motion-init script sets data-motion on <html> before hydration.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <Script id="motion-init" strategy="beforeInteractive">
          {motionInit}
        </Script>
        <a
          href="#main"
          className="fixed top-2 left-2 z-50 flex min-h-(--touch-min) -translate-y-24 items-center bg-accent px-4 type-ui-button text-on-accent focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
        <MotionReady />
      </body>
    </html>
  );
}

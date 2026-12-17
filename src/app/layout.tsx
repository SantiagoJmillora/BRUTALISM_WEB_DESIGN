import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-2 left-2 z-50 -translate-y-24 bg-accent px-4 py-3 type-ui-button text-on-accent focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

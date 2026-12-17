import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPUS — Concept redesign",
  description:
    "Unofficial concept redesign of the OPUS website. Not affiliated with or endorsed by OPUS.",
  // Concept project: never compete with the official site in search results.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}

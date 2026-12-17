import { Barlow, Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";

// F2-01 typography A. Static families: only the weights the text styles use are loaded.

/** Display (Black 900) and headings (Bold 700). */
export const barlowCondensed = Barlow_Condensed({
  weight: ["700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-barlow-condensed",
});

/** Body text (Regular 400) and UI / strong text (SemiBold 600). */
export const barlow = Barlow({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-barlow",
});

/** Data and metadata (Regular 400). Not preloaded: never above the fold as LCP text. */
export const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
  preload: false,
});

export const fontVariables = [
  barlowCondensed.variable,
  barlow.variable,
  ibmPlexMono.variable,
].join(" ");

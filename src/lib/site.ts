/** Site-wide constants: routes, navigation and the required legal copy (CLAUDE.md §11). */

export const routes = {
  home: "/",
  projects: "/projects",
  studio: "/studio",
  book: "/book",
  credits: "/credits",
  admin: "/admin",
} as const;

export const navLinks = [
  { href: routes.projects, label: "Projects" },
  { href: routes.studio, label: "Studio" },
] as const;

export const ctaLabel = "Book a consultation";

export const legal = {
  disclaimer:
    "Unofficial concept redesign. Not affiliated with or endorsed by OPUS.",
  bookingNotice: "Concept project — bookings are not sent to OPUS.",
} as const;

export const siteName = "OPUS — Concept redesign";

/** Base URL for metadata: the Vercel production domain when deployed, localhost otherwise. */
export function siteUrl(): URL {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(host ? `https://${host}` : "http://localhost:3000");
}

"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/lib/site";

/** Footer heading: "Have a project?" everywhere; Studio closes with "Your project could be next." */
export function FooterHeading() {
  const pathname = usePathname();
  const text =
    pathname === routes.studio
      ? "Your project could be next."
      : "Have a project?";
  return <h2 className="type-heading-1">{text}</h2>;
}

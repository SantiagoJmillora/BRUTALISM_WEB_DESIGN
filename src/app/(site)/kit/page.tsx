import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Kit } from "./kit";

export const metadata: Metadata = { title: "Component kit (dev)" };

/** Dev-only gallery of the F2-06 components and their states, for visual QA. Not shipped. */
export default function KitPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Kit />;
}

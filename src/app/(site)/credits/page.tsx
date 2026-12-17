import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link";
import { photoCredits } from "@/content/credits";
import { legal } from "@/lib/site";

export const metadata: Metadata = {
  title: "Photo credits",
  description:
    "Sources and photographers of the images used in this concept redesign.",
};

export default function CreditsPage() {
  return (
    <div className="page-grid gap-y-8 pt-[calc(var(--layout-nav-height)+var(--space-section)/2)] pb-(--space-section)">
      <header className="col-span-full flex flex-col gap-4 lg:col-span-8">
        <h1 className="type-heading-1">Photo credits</h1>
        <p className="type-body-l text-muted">
          All project images belong to OPUS and to the photographers below. They
          come from the project pages of opusestudio.com and are used here only
          to present this concept. {legal.disclaimer}
        </p>
      </header>

      <ul className="col-span-full lg:col-span-8">
        {photoCredits.map((credit) => (
          <li
            key={credit.project}
            className="flex flex-col gap-1 border-t-hairline border-ink py-3 md:flex-row md:items-baseline md:justify-between md:gap-6"
          >
            <span className="type-link">{credit.project}</span>
            <span className="type-small text-muted md:text-right">
              {credit.photographers.length > 0
                ? credit.photographers.join(", ")
                : "Credited on the OPUS project page"}
              {" · "}
              <TextLink
                href={credit.source}
                size="small"
                rel="noopener noreferrer"
                target="_blank"
              >
                source
                <span className="sr-only">
                  : {credit.project} on opusestudio.com (opens in a new tab)
                </span>
              </TextLink>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

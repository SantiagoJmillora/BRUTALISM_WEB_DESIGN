import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { TextLink } from "@/components/ui/text-link";
import { ctaLabel, legal, navLinks, routes } from "@/lib/site";
import { FooterHeading } from "./footer-heading";
import { STICKY_CTA_HIDE_TARGET } from "./sticky-cta";

/**
 * Footer (F2-06 mobile, F5-02 desktop): ink surface, logo, heading + dark primary CTA,
 * links, the concept disclaimer (CLAUDE.md §11) and the photo-credits link.
 * Desktop: logo/heading/CTA in cols 1–8, links in cols 9–12, rule, disclaimer + credits.
 */
export function SiteFooter() {
  return (
    <footer
      id={STICKY_CTA_HIDE_TARGET}
      data-surface="dark"
      className="bg-ink text-paper"
    >
      <div className="page-grid gap-y-4 pt-10 pb-8 lg:gap-y-6 lg:pt-24 lg:pb-12">
        <div className="col-span-full flex flex-col items-start gap-4 lg:col-span-8 lg:gap-6">
          <Logo className="h-14" label="OPUS" />
          <FooterHeading />
          <ButtonLink
            href={routes.book}
            surface="dark"
            trailing="→"
            className="w-full lg:w-span-4"
          >
            {ctaLabel}
          </ButtonLink>
        </div>

        <nav
          aria-label="Footer"
          className="col-span-full lg:col-span-4 lg:col-start-9 lg:row-start-1"
        >
          <ul className="flex flex-col gap-4">
            {[...navLinks, { href: routes.book, label: ctaLabel }].map(
              (link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="-my-2.5 inline-block py-2.5 type-body-l-strong hover:underline lg:type-heading-3"
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="col-span-full flex flex-col gap-4 lg:mt-14 lg:flex-row lg:items-baseline lg:justify-between lg:border-t-hairline lg:border-concrete lg:pt-6">
          <p className="type-small text-concrete">{legal.disclaimer}</p>
          <TextLink
            href={routes.credits}
            surface="dark"
            size="small"
            className="w-fit"
          >
            Photo credits →
          </TextLink>
        </div>
      </div>
    </footer>
  );
}

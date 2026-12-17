import { RouteFocus } from "@/components/layout/route-focus";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { StickyCta } from "@/components/layout/sticky-cta";
import { MotionProvider } from "@/components/motion/motion-provider";

/**
 * Public pages (Home, Projects, Project detail, Studio, Credits): fixed nav, content, footer,
 * and the mobile sticky CTA last in the DOM. Booking and Admin have their own focused layouts.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <SiteNav />
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <StickyCta />
      <RouteFocus />
    </MotionProvider>
  );
}

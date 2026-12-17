import { legal } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Concept notice (F2-06, CLAUDE.md §11): visible on every booking step and the confirmation. */
export function ConceptNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "bg-concrete px-3 py-2 type-small-strong text-ink",
        className,
      )}
    >
      {legal.bookingNotice}
    </p>
  );
}

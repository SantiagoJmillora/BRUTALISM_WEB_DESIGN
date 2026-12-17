import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Surface } from "./button";

export type Spec = { label: string; value: ReactNode };

type SpecListProps = {
  items: Spec[];
  surface?: Surface;
  /** Draw the closing rule under the last row (Accordion content). */
  closed?: boolean;
  className?: string;
};

/**
 * Spec row (F2-06): mono caption label in a fixed 124 px column (31 × 4) + SemiBold value,
 * on a 1 px top rule; ink on light, concrete rules and paper values on dark.
 * Semantics: a description list.
 */
export function SpecList({
  items,
  surface = "light",
  closed = false,
  className,
}: SpecListProps) {
  const dark = surface === "dark";
  return (
    <dl
      className={cn(
        closed && "border-b-hairline",
        dark ? "border-concrete" : "border-ink",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "flex gap-0 border-t-hairline py-3",
            dark ? "border-concrete" : "border-ink",
          )}
        >
          <dt
            className={cn(
              "w-31 shrink-0 pt-0.5 type-caption uppercase",
              dark ? "text-concrete" : "text-muted",
            )}
          >
            {item.label}
          </dt>
          <dd
            className={cn(
              "min-w-0 type-link",
              dark ? "text-paper" : "text-ink",
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

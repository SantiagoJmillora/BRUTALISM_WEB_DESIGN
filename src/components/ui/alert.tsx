import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";

type AlertKind = "error" | "success";

type AlertProps = {
  kind: AlertKind;
  children: ReactNode;
  className?: string;
  /** "alert" interrupts (slot taken, error summary); "status" is polite (success). */
  role?: "alert" | "status";
  ref?: Ref<HTMLDivElement>;
};

/**
 * Alert (F2-06): 2 px border in error/success, SemiBold text, always icon + text
 * (orange accent and red error are close, so colour never carries the meaning alone).
 * Focusable (tabIndex -1) so forms can move focus to the summary on submit.
 */
export function Alert({ kind, children, className, role, ref }: AlertProps) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role={role ?? (kind === "error" ? "alert" : "status")}
      className={cn(
        "flex gap-2 border-default bg-paper px-4 py-3.5 type-link",
        kind === "error"
          ? "border-error text-error"
          : "border-success text-success",
        className,
      )}
    >
      <span aria-hidden="true">{kind === "error" ? "⚠" : "✓"}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

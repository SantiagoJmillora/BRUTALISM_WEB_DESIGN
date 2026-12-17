import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "@/lib/cn";

/*
 * Input (F2-06): label always visible (small, SemiBold), 52 px field, 1 px ink border,
 * focus = 2 px ink border and no ring (Santiago, F2-06), 16 px text (no iOS zoom),
 * error = 2 px error border + "⚠" + message, disabled = concrete.
 * The second pixel of the border is an inset shadow, so focus and error never shift the text.
 */
const control =
  "w-full border-hairline border-ink bg-paper px-4 type-body text-ink placeholder:text-muted " +
  "focus:shadow-[inset_0_0_0_var(--border-width-hairline)_var(--color-ink)] focus-visible:outline-none " +
  "disabled:cursor-not-allowed disabled:bg-concrete disabled:text-muted " +
  "aria-invalid:border-error aria-invalid:shadow-[inset_0_0_0_var(--border-width-hairline)_var(--color-error)] aria-invalid:focus:field-invalid-focus";

type FieldShellProps = {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
};

function FieldShell({
  id,
  label,
  error,
  hint,
  disabled,
  children,
}: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={cn(
          "type-small-strong",
          disabled ? "text-muted" : "text-ink",
        )}
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="type-small-strong text-error">
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      ) : null}
      {hint}
    </div>
  );
}

type BaseProps = { label: string; error?: string };

function describedBy(id: string, error?: string, extra?: string) {
  return (
    [error ? `${id}-error` : null, extra].filter(Boolean).join(" ") || undefined
  );
}

export function TextField({
  label,
  error,
  id,
  className,
  ...rest
}: BaseProps & ComponentProps<"input">) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldShell
      id={fieldId}
      label={label}
      error={error}
      disabled={rest.disabled}
    >
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, error)}
        className={cn(control, "h-13", className)}
        {...rest}
      />
    </FieldShell>
  );
}

type SelectFieldProps = BaseProps &
  ComponentProps<"select"> & { placeholder?: string };

export function SelectField({
  label,
  error,
  id,
  className,
  placeholder,
  children,
  ...rest
}: SelectFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldShell
      id={fieldId}
      label={label}
      error={error}
      disabled={rest.disabled}
    >
      <div className="relative">
        <select
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fieldId, error)}
          className={cn(control, "h-13 appearance-none pr-10", className)}
          {...rest}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {children}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 type-body"
        >
          ▾
        </span>
      </div>
    </FieldShell>
  );
}

type TextareaFieldProps = BaseProps &
  ComponentProps<"textarea"> & { maxLength: number; value: string };

/** Textarea with a live "n / max" counter (mono caption), announced only through its label link. */
export function TextareaField({
  label,
  error,
  id,
  className,
  maxLength,
  value,
  ...rest
}: TextareaFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const counterId = `${fieldId}-count`;
  return (
    <FieldShell
      id={fieldId}
      label={label}
      error={error}
      disabled={rest.disabled}
      hint={
        <p id={counterId} className="type-caption text-muted">
          {value.length} / {maxLength}
        </p>
      }
    >
      <textarea
        id={fieldId}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, error, counterId)}
        className={cn(control, "min-h-26 resize-y py-3.5", className)}
        {...rest}
      />
    </FieldShell>
  );
}

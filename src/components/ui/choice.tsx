import Link from "next/link";
import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "@/lib/cn";

/*
 * Chip and Slot (F2-06) as native radio groups (F3-07): a <fieldset> of real radios gives one
 * tab stop per group and arrow-key movement for free. The radio is visually hidden; its label is
 * the chip. Selected = ink fill + paper text; hover = concrete; disabled/taken = concrete + muted.
 */

type Option = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
  srLabel?: string;
};

type RadioGroupProps = {
  name: string;
  legend: string;
  /** Hide the legend visually when a heading already names the group. */
  legendHidden?: boolean;
  options: Option[];
  value: string | null;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
  children?: never;
};

const chipBase =
  "inline-flex cursor-pointer items-center border-hairline border-ink bg-paper type-link text-ink select-none " +
  "hover:bg-concrete peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper " +
  "peer-focus-visible:focus-ring " +
  "peer-disabled:cursor-not-allowed peer-disabled:border-concrete peer-disabled:bg-concrete peer-disabled:text-muted";

function RadioGroup({
  name,
  legend,
  legendHidden,
  options,
  value,
  onChange,
  error,
  className,
  itemClass,
  renderLabel,
}: RadioGroupProps & {
  itemClass: string;
  renderLabel?: (option: Option, checked: boolean) => ReactNode;
}) {
  // ids are prefixed with useId so two groups (or a field) on one page can never collide.
  const uid = useId();
  const errorId = `${uid}-error`;
  return (
    <fieldset
      aria-describedby={error ? errorId : undefined}
      className="min-w-0"
    >
      <legend
        className={legendHidden ? "sr-only" : "mb-3 type-small-strong text-ink"}
      >
        {legend}
      </legend>
      <div className={cn("flex flex-wrap gap-2", className)}>
        {options.map((option) => {
          const id = `${uid}-${option.value}`;
          const checked = value === option.value;
          return (
            <div key={option.value} className="relative">
              <input
                id={id}
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                disabled={option.disabled}
                onChange={() => onChange(option.value)}
                className="peer sr-only"
              />
              <label htmlFor={id} className={cn(chipBase, itemClass)}>
                {renderLabel ? renderLabel(option, checked) : option.label}
                {option.srLabel ? (
                  <span className="sr-only"> {option.srLabel}</span>
                ) : null}
              </label>
            </div>
          );
        })}
      </div>
      {error ? (
        <p id={errorId} className="mt-2 type-small-strong text-error">
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/** Chip · Choice (48 px): booking project type and stage. */
export function ChoiceChips(props: RadioGroupProps) {
  return <RadioGroup {...props} itemClass="min-h-12 px-4" />;
}

/** Slot · Time (110 × 48): a taken time is disabled and struck through. */
export function TimeSlots(props: RadioGroupProps) {
  return (
    <RadioGroup
      {...props}
      className={cn(
        "grid grid-cols-[repeat(auto-fill,minmax(--spacing(26),1fr))] gap-2",
        props.className,
      )}
      itemClass="min-h-12 w-full justify-center peer-disabled:line-through"
    />
  );
}

/** Slot · Day (56 × 64): weekday in mono caption over the date in heading-3. */
export function DaySlots(
  props: RadioGroupProps & {
    options: (Option & { weekday: string; day: string })[];
  },
) {
  return (
    <RadioGroup
      {...props}
      className={cn("focus-room flex-nowrap overflow-x-auto", props.className)}
      itemClass="group min-h-16 w-14 flex-col justify-center gap-0"
      renderLabel={(option, checked) => {
        const dayOption = option as Option & { weekday: string; day: string };
        return (
          <>
            <span
              className={cn(
                "type-caption uppercase",
                checked ? "text-paper" : "text-muted group-hover:text-ink",
              )}
            >
              {dayOption.weekday}
            </span>
            <span className="type-heading-3">{dayOption.day}</span>
          </>
        );
      }}
    />
  );
}

/** Chip · Filter (44 px) as a link: the Projects filters are URLs (?type=), not form state. */
export function FilterChip({
  selected,
  className,
  ...rest
}: ComponentProps<typeof Link> & { selected: boolean }) {
  return (
    <Link
      aria-current={selected ? "page" : undefined}
      className={cn(
        "inline-flex min-h-(--touch-min) items-center border-hairline px-3 type-link whitespace-nowrap",
        selected
          ? "border-ink bg-ink text-paper"
          : "border-ink bg-paper text-ink hover:bg-concrete",
        className,
      )}
      {...rest}
    />
  );
}

/**
 * Joins class names, skipping falsy values. A plain join (no tailwind-merge): a consumer
 * `className` adds classes but cannot reliably override a base utility of the same property.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

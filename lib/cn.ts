type ClassValue = string | number | false | null | undefined;

/** Joins truthy class fragments with a single space. No dedupe/merge — keep call sites non-conflicting. */
export function cn(...classes: readonly ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

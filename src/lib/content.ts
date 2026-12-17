import type { MonthText } from "@/content/types";

/**
 * True for a value that still waits for a real fact: empty, or holding a
 * "[PLACEHOLDER]" anywhere, so "mailto:[EMAIL]" counts too.
 */
export function isPlaceholder(value: string | undefined): boolean {
  return !value || /\[[^\]]+\]/.test(value);
}

const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2025-01" -> "Jan 2025". Placeholders and other text pass through unchanged. */
export function formatMonth(value: MonthText): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  return monthFormat.format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1)));
}

/** A start–end range, with "present" swapped for its label from site.ts. */
export function formatRange(
  start: MonthText,
  end: MonthText | "present",
  presentLabel: string,
): string {
  const endText = end === "present" ? presentLabel : formatMonth(end);
  return `${formatMonth(start)} – ${endText}`;
}

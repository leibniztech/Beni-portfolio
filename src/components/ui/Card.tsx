import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /**
   * "notched" cuts a rounded notch out of the top-right corner for a corner
   * action (see NotchCorner). It drops the hairline, which would break at the
   * cut, and sits on the warm surface tone instead.
   */
  variant?: "plain" | "notched";
};

/**
 * A list item card on the paper ground, no shadow.
 * No hover lift: these cards are not links, and a lift would suggest they are.
 */
export function Card({ children, className = "", variant = "plain" }: Props) {
  const look =
    variant === "notched"
      ? "relative bg-surface"
      : "border border-border bg-card";
  return (
    <li className={`reveal rounded-2xl p-7 ${look} ${className}`}>
      {children}
    </li>
  );
}

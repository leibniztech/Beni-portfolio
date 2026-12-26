import type { ReactNode } from "react";
import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/content";

/*
 * Pill buttons follow Magic UI's Interactive Hover Button
 * (https://21st.dev/@dillionverma/components/interactive-hover-button):
 * a light pill with a dot before the label. On hover or keyboard focus the dot
 * floods the pill, the label slides out to the right and a copy with an arrow
 * slides in from the right. Primary floods terracotta, secondary floods ink.
 * Only transform and opacity animate, and reduced motion makes it an instant swap.
 */
const pills = {
  primary: {
    look: "border-accent/50 bg-card text-foreground",
    dot: "bg-accent",
    filled: "text-accent-foreground",
  },
  secondary: {
    look: "border-foreground/20 bg-card text-foreground",
    dot: "bg-foreground",
    filled: "text-background",
  },
};

const pillShape =
  "relative isolate inline-flex min-h-12 items-center overflow-hidden rounded-full border pr-7 pl-12 font-semibold shadow-[0_1px_2px_rgb(34_29_24/0.06)]";
const swap =
  "transition-[translate,opacity] duration-300 ease-out-soft motion-reduce:duration-0";
const inline = {
  look: "underline decoration-accent/60 decoration-2 underline-offset-4",
  motion: "transition-colors duration-180 hover:decoration-accent",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: "inline" | keyof typeof pills;
  className?: string;
};

function Arrow({ kind }: { kind: "down" | "right" | "out" }) {
  const paths = {
    down: "M6 2v8M2.5 6.5 6 10l3.5-3.5",
    right: "M2 6h8M6.5 2.5 10 6l-3.5 3.5",
    out: "M4 2h6v6M10 2 2 10",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="size-3 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[kind]} />
    </svg>
  );
}

/**
 * While the href is still a [PLACEHOLDER], this renders a faded, inert span so
 * the page never ships a dead link or one that pretends to work.
 * Off-site URLs open in a new tab and say so.
 */
export function TextLink({
  href,
  children,
  variant = "inline",
  className = "",
}: Props) {
  const placeholder = isPlaceholder(href);
  const external = /^https?:\/\//.test(href);
  const arrow = external ? "out" : href.startsWith("#") ? "down" : "right";
  const newTab = external && (
    <span className="sr-only"> ({site.labels.newTab})</span>
  );
  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  if (variant === "inline") {
    const base = `inline-flex min-h-11 items-center gap-2 font-medium ${inline.look} ${className}`;
    if (placeholder) {
      return (
        <span
          aria-disabled="true"
          className={`${base} cursor-not-allowed opacity-50`}
        >
          {children}
        </span>
      );
    }
    return (
      <a href={href} className={`${base} ${inline.motion}`} {...linkProps}>
        {children}
        {external && (
          <>
            <Arrow kind="out" />
            {newTab}
          </>
        )}
      </a>
    );
  }

  const pill = pills[variant];
  const dot = (
    <span
      aria-hidden="true"
      className={`absolute top-1/2 left-6 -z-10 size-2 -translate-y-1/2 rounded-full ${pill.dot}`}
    />
  );

  if (placeholder) {
    return (
      <span
        aria-disabled="true"
        className={`${pillShape} ${pill.look} cursor-not-allowed opacity-50 ${className}`}
      >
        {dot}
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      className={`group ${pillShape} ${pill.look} active:scale-[0.97] transition-transform duration-180 ease-out-soft ${className}`}
      {...linkProps}
    >
      {/* The dot scales up (transform only) until it covers the whole pill. */}
      <span
        aria-hidden="true"
        className={`absolute top-1/2 left-6 -z-10 size-2 -translate-y-1/2 rounded-full ${pill.dot} transition-[scale] duration-500 ease-out-soft group-hover:scale-[60] group-focus-visible:scale-[60] motion-reduce:duration-0`}
      />
      <span
        className={`inline-flex items-center gap-2 ${swap} group-hover:translate-x-12 group-hover:opacity-0 group-focus-visible:translate-x-12 group-focus-visible:opacity-0`}
      >
        {children}
        {newTab}
      </span>
      {/* Decorative copy that slides in over the fill; screen readers hear the label once. */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 flex items-center justify-center gap-2 ${pill.filled} translate-x-12 opacity-0 ${swap} group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100`}
      >
        {children}
        <Arrow kind={arrow} />
      </span>
    </a>
  );
}

"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { NavItem, Site } from "@/content/types";
import { sectionOf, useActiveSection } from "@/lib/useActiveSection";

type Props = {
  items: NavItem[];
  labels: Site["navLabels"];
};

/** Menu button and link list for screens narrower than the lg breakpoint. */
export function MobileMenu({ items, labels }: Props) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    // Past lg the desktop nav takes over, so a menu left open would be stranded.
    const wide = window.matchMedia("(min-width: 64rem)");
    function onWide(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.menuClose : labels.menuOpen}
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 items-center justify-center rounded-full border border-foreground bg-background transition-transform duration-180 ease-out-soft active:scale-90"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <nav
        id={panelId}
        aria-label={labels.primary}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-background motion-safe:animate-drop"
      >
        <ul className="flex flex-col px-6 py-2">
          {items.map((item) => {
            const current = active === sectionOf(item.href);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 py-3 font-medium transition-colors duration-180 hover:text-foreground ${
                    current ? "text-foreground" : "text-muted"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full bg-accent transition-opacity duration-180 ${
                      current ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

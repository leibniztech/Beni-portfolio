"use client";

import type { NavItem } from "@/content/types";
import { sectionOf, useActiveSection } from "@/lib/useActiveSection";

type Props = {
  items: NavItem[];
  label: string;
};

/** The nav for wide screens. The current section's link stays underlined. */
export function DesktopNav({ items, label }: Props) {
  const active = useActiveSection();

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-5 text-sm font-medium">
        {items.map((item) => {
          const current = active === sectionOf(item.href);
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current ? "location" : undefined}
                className={`relative block py-2 transition-colors duration-180 after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-180 after:ease-out-soft hover:text-foreground hover:after:scale-x-100 ${
                  current ? "text-foreground after:scale-x-100" : "text-muted after:scale-x-0"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

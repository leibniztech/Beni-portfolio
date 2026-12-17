import { useEffect, useState } from "react";
import { SECTION_IDS, type SectionId } from "@/content/types";

/**
 * The section crossing a thin band just above the middle of the screen.
 * The hero is watched too, so scrolling back to the top clears the nav.
 */
export function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of SECTION_IDS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

/** "#about" -> "about", for comparing a nav href with the active section. */
export function sectionOf(href: `#${SectionId}`): SectionId {
  return href.slice(1) as SectionId;
}

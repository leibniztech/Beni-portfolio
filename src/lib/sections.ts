import { site } from "@/content/site";
import type { NavItem, SectionId } from "@/content/types";

/**
 * Sections whose Notion database has no published entries yet.
 * They stay off the page and out of the nav until something is added.
 */
const isEmpty: Partial<Record<SectionId, boolean>> = {
  certifications: site.certifications.length === 0,
  blog: site.blog.length === 0,
};

export function isShown(id: SectionId): boolean {
  return !isEmpty[id];
}

/** The nav items for sections that are on the page. */
export const visibleNav: NavItem[] = site.nav.filter((item) =>
  isShown(item.href.slice(1) as SectionId),
);

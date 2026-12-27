import type { NavStrings } from "@/types/portfolio";

export interface NavLink {
  key: keyof NavStrings;
  href: string;
}

/** Single-page section anchors, shared by navigation and footer. */
export const sectionLinks: readonly NavLink[] = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "work", href: "#work" },
  { key: "contact", href: "#contact" },
];

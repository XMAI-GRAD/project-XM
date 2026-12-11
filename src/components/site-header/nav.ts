import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** The five numbered destinations (SPEC Part 1, Sitemap), shared by the header and the menu. */
const pages = [
  { key: "about", path: "gioi-thieu" },
  { key: "sectors", path: "linh-vuc-dich-vu" },
  { key: "network", path: "mang-luoi-khong-gian" },
  { key: "projects", path: "du-an-su-kien" },
  { key: "collaborate", path: "hop-tac-lien-he" },
] as const;

export type NavKey = (typeof pages)[number]["key"];

export interface NavItem {
  key: NavKey;
  number: string; // "01"…"05"
  href: string;
  label: string;
}

export const navItems = (lang: Locale, nav: Dictionary["nav"]): NavItem[] =>
  pages.map((page, i) => ({
    key: page.key,
    number: String(i + 1).padStart(2, "0"),
    href: `/${lang}/${page.path}`,
    label: nav[page.key],
  }));

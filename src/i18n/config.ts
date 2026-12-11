// v2 is Vietnamese-only (SPEC Part 3, Language). Routes keep the /vi prefix, so adding
// a language later is a matter of listing it here and adding its dictionary.
export const locales = ["vi"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "vi";

export const localeCookie = "NEXT_LOCALE";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

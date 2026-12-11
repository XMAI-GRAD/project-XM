import vi from "./dictionaries/vi.json";
import type { Locale } from "./config";

export type Dictionary = typeof vi;

const dictionaries: Record<Locale, Dictionary> = { vi };

export const getDictionary = (lang: Locale) => dictionaries[lang];

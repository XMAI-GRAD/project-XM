import { noBreakAll } from "@/content/no-break";
import vi from "./dictionaries/vi.json";
import type { Locale } from "./config";

export type Dictionary = typeof vi;

const dictionaries: Record<Locale, Dictionary> = { vi: noBreakAll(vi) };

export const getDictionary = (lang: Locale) => dictionaries[lang];

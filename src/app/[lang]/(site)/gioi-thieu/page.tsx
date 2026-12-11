import type { Metadata } from "next";
import { AboutPage } from "@/features/about/about-page";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return pageMetadata(lang, "/gioi-thieu", getDictionary(lang).nav.about);
}

/** 01 Giới thiệu: the Centre, its timeline, the five roofs, governance, operators. */
export default async function Page() {
  return <AboutPage lang={await getLocale()} />;
}

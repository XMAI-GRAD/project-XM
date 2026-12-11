import type { Metadata } from "next";
import { getPage } from "@/content";
import { SectorsPage } from "@/features/sectors/sectors-page";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    await getLocale(),
    "/linh-vuc-dich-vu",
    getPage("sectors").title,
  );
}

/** 02 Lĩnh vực & Dịch vụ: the five fields and the three service groups. */
export default async function Page() {
  return <SectorsPage lang={await getLocale()} />;
}

import type { Metadata } from "next";
import { getPage } from "@/content";
import { NetworkPage } from "@/features/network/network-page";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    await getLocale(),
    "/mang-luoi-khong-gian",
    getPage("network").title,
  );
}

/** 03 Mạng lưới Không gian: the member spaces on our map, with a list. */
export default async function Page() {
  return <NetworkPage lang={await getLocale()} />;
}

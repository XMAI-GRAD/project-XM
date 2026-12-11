import type { Metadata } from "next";
import { Suspense } from "react";
import { getPage } from "@/content";
import { CollaboratePage } from "@/features/collaborate/collaborate-page";
import { flowFromParam } from "@/features/collaborate/flow-form";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    await getLocale(),
    "/hop-tac-lien-he",
    getPage("collaborate").title,
  );
}

/** `?luong=1|2|3` opens that flow; any other value is ignored. */
async function Opened({
  searchParams,
}: {
  searchParams: PageProps<"/[lang]/hop-tac-lien-he">["searchParams"];
}) {
  const { luong } = await searchParams;
  return (
    <CollaboratePage
      lang={await getLocale()}
      initial={flowFromParam(luong, getPage("collaborate").flows.length)}
    />
  );
}

/** 05 Hợp tác & Liên hệ: the three flows' forms and the four-step process. */
export default async function Page({
  searchParams,
}: PageProps<"/[lang]/hop-tac-lien-he">) {
  const lang = await getLocale();
  return (
    <Suspense fallback={<CollaboratePage lang={lang} initial={null} />}>
      <Opened searchParams={searchParams} />
    </Suspense>
  );
}

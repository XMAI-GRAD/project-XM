import type { Metadata } from "next";
import { getPage } from "@/content";
import { ProjectsPage } from "@/features/projects/projects-page";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    await getLocale(),
    "/du-an-su-kien",
    getPage("projects").title,
  );
}

/** 04 Dự án & Sự kiện: the filters, the 2027 events, the archive, the media library. */
export default async function Page() {
  return <ProjectsPage lang={await getLocale()} />;
}

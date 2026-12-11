import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { HomeHeader } from "@/features/home/home-header";
import s from "@/features/home/home.module.css";
import { Opening } from "@/features/home/opening";
import { HomeOpeningMotion } from "@/features/home/opening-motion";
import { HomeSectionLink } from "@/features/home/section-link";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await getLocale(), "");
}

/**
 * Home, interim (issue #99): the opening slide still morphs its wordmark into the
 * header logo; the v2 sections (SPEC Part 1, Screens) land from issue #102 on.
 */
export default async function HomePage() {
  const lang = await getLocale();
  const { home } = getDictionary(lang);
  return (
    <>
      <HomeOpeningMotion className={s.home}>
        <HomeSectionLink
          href={`/${lang}#home-content-${lang}`}
          className={s.skipLink}
        >
          {home.skipToContent}
        </HomeSectionLink>
        <Opening lang={lang} />
        <div
          className={`${s.board} ${s.interimBoard}`}
          data-home-design="web-02"
        >
          <HomeHeader lang={lang} />
          <main id={`home-content-${lang}`} tabIndex={-1} className={s.interim}>
            <h1 className={s.interimTitle}>{home.building}</h1>
            <p>{home.buildingNote}</p>
          </main>
        </div>
      </HomeOpeningMotion>
      <SiteFooter lang={lang} />
    </>
  );
}

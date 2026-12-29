import type { Metadata } from "next";
import { LazyPhotos } from "@/components/brand/lazy-photos";
import { SiteFooter } from "@/components/site-footer/site-footer";
import { SiteHeader } from "@/components/site-header/site-header";
import s from "@/features/home/home.module.css";
import { Opening } from "@/features/home/opening";
import { HomeOpeningMotion } from "@/features/home/opening-motion";
import { HomeSectionLink } from "@/features/home/section-link";
import { FeaturedProjects } from "@/features/home/v2/featured-projects";
import { FieldsList } from "@/features/home/v2/fields-list";
import { Collaborate } from "@/features/home/v2/collaborate";
import { Core } from "@/features/home/v2/core";
import { Hero } from "@/features/home/v2/hero";
import { Manifesto } from "@/features/home/v2/manifesto";
import { Milestones } from "@/features/home/v2/milestones";
import { Profile } from "@/features/home/v2/profile";
import { Services } from "@/features/home/v2/services";
import { Talks } from "@/features/home/v2/talks";
import { Teaser } from "@/features/home/v2/teaser";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await getLocale(), "");
}

/**
 * Home: the opening slide morphs its wordmark into the fixed header's logo, then the
 * sections in the order of SPEC Part 1, Screens → Home.
 *
 * The header stays outside `.home`: the opening moves the board with a transform, and
 * `.home` is a size container (its comp units), which Chrome paints as its own stacking
 * layer. Inside either, the fixed header would be pinned to the board or painted under
 * the footer. It stays inside the motion host, where the opening finds its logo.
 */
export default async function HomePage() {
  const lang = await getLocale();
  const { home } = getDictionary(lang);
  return (
    <>
      <HomeOpeningMotion className={s.host}>
        <LazyPhotos />
        <HomeSectionLink
          href={`/${lang}#home-content-${lang}`}
          className={s.skipLink}
        >
          {home.skipToContent}
        </HomeSectionLink>
        <SiteHeader lang={lang} id={`home-entry-${lang}`} />
        <div className={s.home}>
          <Opening lang={lang} />
          <div className={s.board} data-home-design="web-02">
            <main id={`home-content-${lang}`} tabIndex={-1} className={s.main}>
              <Hero lang={lang} />
              <Core />
              <Milestones lang={lang} />
              <Manifesto />
              <FieldsList lang={lang} />
              <FeaturedProjects lang={lang} />
              <Profile lang={lang} />
              <Teaser lang={lang} />
              <Services lang={lang} />
              <Talks lang={lang} />
              <Collaborate lang={lang} />
            </main>
          </div>
        </div>
      </HomeOpeningMotion>
      <SiteFooter lang={lang} />
    </>
  );
}

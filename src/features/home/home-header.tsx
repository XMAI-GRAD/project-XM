import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Logo, logoBox } from "./art";
import { HomeHeaderMotion } from "./header-motion";
import s from "./home.module.css";
import { at } from "./place";
import { HomeSectionLink } from "./section-link";

/**
 * Interim header (issue #99): the logo the opening wordmark morphs into. The v2 header
 * (email, search, links 01–05, Menu) replaces it in issue #101.
 */
export function HomeHeader({ lang }: { lang: Locale }) {
  const { home } = getDictionary(lang);
  const site = getPage("site");
  return (
    <HomeHeaderMotion
      id={`home-entry-${lang}`}
      className={`${s.section} ${s.header}`}
    >
      <HomeSectionLink
        href={`/${lang}#home-entry-${lang}`}
        className={`${s.at} ${s.logo}`}
        style={at(logoBox)}
        aria-label={site.brand[lang]}
        data-header-logo
        data-brand-return-label={home.backToHeader}
      >
        <Logo />
      </HomeSectionLink>
    </HomeHeaderMotion>
  );
}

import { HomeSectionLink } from "./section-link";
import { LogoWordmarkArt } from "@/components/brand/art/logo-wordmark";
import s from "./home.module.css";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * The opening slide (WEB-01): the wordmark on ivory. opening-motion.tsx moves it into
 * the header logo as the page scrolls. Under reduced motion the opening is hidden.
 */
export function Opening({ lang }: { lang: Locale }) {
  const { home } = getDictionary(lang);
  return (
    <section
      className={s.opening}
      aria-label={getPage("site").brand}
      data-opening
      data-home-design="web-01"
      data-header="ivory"
    >
      <div className={s.wordmark} data-opening-origin>
        <HomeSectionLink
          href={`/${lang}#home-entry-${lang}`}
          data-opening-logo
          aria-label={home.enterHomepage}
        >
          <LogoWordmarkArt />
        </HomeSectionLink>
      </div>
      <div className={s.backdrop} data-opening-backdrop aria-hidden="true" />
    </section>
  );
}

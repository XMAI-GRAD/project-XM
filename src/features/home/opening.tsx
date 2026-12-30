import { HomeSectionLink } from "./section-link";
import { FrameWideBaseArt } from "@/components/brand/art/frame-wide-base";
import { FrameWideRoofArt } from "@/components/brand/art/frame-wide-roof";
import { LogoWordmarkArt } from "@/components/brand/art/logo-wordmark";
import s from "./home.module.css";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * The opening slide (WEB-01): the wordmark on ivory, between the printed roof and base.
 * As the page scrolls, opening-motion.tsx moves the wordmark into the header logo and the
 * roof and base onto the hero drawing. Under reduced motion the opening is hidden.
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
      <div className={s.frame} data-opening-frame aria-hidden="true">
        <div className={`columns ${s.frameGrid}`}>
          {/* The entrance moves the boxes, the scroll moves the drawings in them. */}
          <div data-opening-half>
            <FrameWideRoofArt />
          </div>
          <div data-opening-half>
            <FrameWideBaseArt />
          </div>
        </div>
      </div>
    </section>
  );
}

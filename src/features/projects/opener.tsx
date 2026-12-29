import { ChevronBarArt } from "@/components/brand/art/chevron-bar";
import { navItems } from "@/components/site-header/nav";
import { getPage } from "@/content";
import { SectionMotion } from "@/features/home/motion/section-motion";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import s from "./shared.module.css";

/** The page's opening: its title, and the chevron bar with its chapter number. */
export function Opener({
  lang,
  className = "",
}: {
  lang: Locale;
  className?: string;
}) {
  const page = getPage("projects");
  const { nav } = getDictionary(lang);
  const chapter = navItems(lang, nav).find((item) => item.key === "projects")!;
  return (
    <SectionMotion
      className={`${s.opener} ${className}`}
      data-header="ivory"
      aria-labelledby="projects-title"
    >
      <div className={`columns ${s.openerGrid}`}>
        <div className={s.titles}>
          <p className={`type-subheading ${s.subtitle}`} lang="en" data-text>
            {page.subtitle}
          </p>
          <h1
            id="projects-title"
            className={`type-page-title ${s.title}`}
            data-unfold
          >
            {page.title}
          </h1>
        </div>
        <span
          className={`type-kicker ${s.chapter}`}
          aria-hidden="true"
          data-text
        >
          <ChevronBarArt />
          {chapter.number}
        </span>
      </div>
    </SectionMotion>
  );
}

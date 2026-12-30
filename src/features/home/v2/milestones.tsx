import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectionMotion } from "../motion/section-motion";
import { MilestonesLine } from "./milestones-motion";
import s from "./milestones.module.css";

/**
 * Home section 3 (DESIGN.md 7.1): the milestones, one line across the whole screen with
 * every year and its text on it.
 */
export function Milestones({ lang }: { lang: Locale }) {
  const { timeline } = getPage("about");
  const { home } = getDictionary(lang);
  return (
    <section
      className={s.milestones}
      aria-labelledby="home-milestones-title"
      data-header="ivory"
    >
      <SectionMotion as="div" className="columns">
        <h2
          id="home-milestones-title"
          className={`type-headline ${s.title}`}
          data-unfold
        >
          {timeline.title}
        </h2>
      </SectionMotion>
      <MilestonesLine items={timeline.items} label={home.milestonesList} />
    </section>
  );
}

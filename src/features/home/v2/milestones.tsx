import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectionMotion } from "../motion/section-motion";
import { MilestonesLine } from "./milestones-motion";
import s from "./milestones.module.css";

/**
 * Home section 3 (DESIGN.md 7.1): the milestones. A line across the whole screen with a
 * mark for every year, then all the entries as ruled rows with their years set large.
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
      <MilestonesLine years={timeline.items.map((item) => item.year)} />
      <div className="columns">
        <ol className={s.list} aria-label={home.milestonesList}>
          {timeline.items.map((item) => (
            <li key={item.year}>
              <SectionMotion as="div" className={s.row}>
                <span className={s.rule} data-rule aria-hidden="true" />
                <time
                  dateTime={item.year}
                  className={`type-number ${s.year}`}
                  data-text
                >
                  {item.year}
                </time>
                <p className={`type-body ${s.text}`} data-text>
                  {item.body}
                </p>
              </SectionMotion>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

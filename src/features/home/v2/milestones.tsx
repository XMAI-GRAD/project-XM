import type { CSSProperties } from "react";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectionMotion } from "../motion/section-motion";
import s from "./milestones.module.css";

/**
 * Home section 3 (DESIGN.md 7.1): the milestones, one line across the whole screen with
 * every year and its text on it. Below 1024px the line runs down beside the years.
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
      <ol
        className={s.list}
        style={{ "--count": timeline.items.length } as CSSProperties}
        aria-label={home.milestonesList}
      >
        {timeline.items.map((item) => (
          <li key={item.year} className={s.item}>
            <svg
              viewBox="0 0 10 10"
              className={s.tick}
              aria-hidden="true"
              focusable="false"
            >
              <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
            </svg>
            <SectionMotion as="div">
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
    </section>
  );
}

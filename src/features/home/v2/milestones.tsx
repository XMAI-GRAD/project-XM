import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  AboutYear2019,
  AboutYear2022,
  AboutYear2023,
  AboutYear2025,
  type ArtComponent,
} from "../art";
import { MilestonesMotion } from "./milestones-motion";
import { ROW, milestoneSlots, windingPath } from "./milestones-layout";
import s from "./milestones.module.css";

/** The designer's year badges. A year without one gets a plain arch in its tone. */
const BADGE: Record<string, ArtComponent> = {
  "2019": AboutYear2019,
  "2022": AboutYear2022,
  "2023": AboutYear2023,
  "2025": AboutYear2025,
};
/** Card wipe colors, all accents with navy type. */
const TONES = [
  "mauve",
  "sunflower",
  "lime",
  "frosted",
  "mauve100",
  "lime",
] as const;

/**
 * Home's milestones (plan: Home 6, after the network): the 2019–2025 timeline from
 * `data/about.yaml`, on seashell. A winding line runs down the page; the designer's
 * year badges sit on it, swaying left and right, and each year's card takes the
 * opposite side. On narrow screens the line straightens to a spine. The line draws as
 * you scroll; cards wipe up on arrival and, on hover or keyboard focus, fill with an
 * accent (CSS, so it is instant under reduced motion).
 */
export function Milestones({ lang }: { lang: Locale }) {
  const { timeline } = getPage("about");
  const { home } = getDictionary(lang);
  const slots = milestoneSlots(timeline.items.length);
  return (
    <MilestonesMotion className={s.milestones}>
      <h2 id="home-milestones-title" className={s.title}>
        {timeline.title}
      </h2>
      <ol
        className={s.track}
        aria-label={home.milestonesList}
        style={{ "--rows": timeline.items.length } as React.CSSProperties}
      >
        <svg
          className={s.line}
          viewBox={`0 0 100 ${timeline.items.length * ROW}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
          data-line
        >
          <path d={windingPath(slots)} />
        </svg>
        <span className={s.spine} aria-hidden="true" data-spine />
        {timeline.items.map((item, i) => {
          const slot = slots[i];
          const Badge = BADGE[item.year];
          return (
            <li
              key={item.year}
              className={s.item}
              data-side={slot.side}
              style={{ "--x": `${slot.x}%` } as React.CSSProperties}
              data-item
            >
              <span className={s.badge} aria-hidden="true" data-badge>
                {Badge ? (
                  <Badge className={s.art} />
                ) : (
                  <span className={`${s.arch} ${s[TONES[i]]}`} />
                )}
              </span>
              {/* Focusable so the hover fill plays for keyboard users too. */}
              <div className={`${s.card} ${s[TONES[i]]}`} tabIndex={0}>
                <span className={s.fill} aria-hidden="true" />
                <span className={s.clip}>
                  <time className={s.year} dateTime={item.year} data-year>
                    {item.year}
                  </time>
                </span>
                <p className={s.body} data-body>
                  {item.body}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </MilestonesMotion>
  );
}
